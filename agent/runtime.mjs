import {readFile,lstat,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {runAgent} from './loop.mjs';
import {LocalMcp} from './mcp.mjs';
import {projectEnvironment} from '../web/adapters.mjs';
const directory=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(directory);
export function emptyArguments(args){if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).length)throw new Error('This tool accepts no arguments');}
export async function runProjectAgent(job,{bridge,previews,onEvent}){
 const file=path.join(root,'hub/agent-config.json');
 if((await lstat(file)).isSymbolicLink())throw new Error('Linked agent configuration rejected');
 const config=JSON.parse(await readFile(file,'utf8'));
 if(!config.enabledProjects?.includes(job.project))throw new Error('Local Agent chưa được cấp quyền cho dự án này');
 const context=await bridge({action:'context',project:job.project,agent:'local'});
 const tools=Object.create(null),clients=[];
 const env={...projectEnvironment(),BLENDER_HOST:'127.0.0.1',BLENDER_PORT:'9876'};
 const add=(name,description,args,validate,execute)=>{tools[name]={description,arguments:args,validate,execute};};
 const mcpTool=async(client,name,args)=>{
  const result=await client.call(name,args);
  if(result.isError)throw new Error(`MCP ${name} reported failure`);
  return result;
 };
 let primaryError;
 try{
  for(const service of ['blender','blockbench'])if(job.capabilities.includes(service)){
   const spec=config.mcp?.[service];
   if(!spec||!path.isAbsolute(spec.command)||!Array.isArray(spec.args)||!spec.args.every(a=>typeof a==='string'))throw new Error(`Missing trusted ${service} command`);
   const client=new LocalMcp({...spec,cwd:context.root,env});clients.push(client);
   const remote=service==='blender'?'get_addon_status':'get_status';
   if(!(await client.tools()).some(t=>t.name===remote))throw new Error(`MCP missing ${remote}`);
   add(`${service}_status`,`${service}: read current application/addon status. This does not verify project binding or authorize editing.`,{},emptyArguments,()=>mcpTool(client,remote,{}));
  }
  if(job.capabilities.includes('files')){
   if(!job.files?.length)throw new Error('Select explicit relative files first');
   add('project_read_file','Read exactly one operator-selected project source file.',{file:job.files},args=>{
    if(Object.keys(args).length!==1||!job.files.includes(args.file))throw new Error('File outside operator allowlist');
   },args=>bridge({action:'document',project:job.project,file:args.file}));
  }
  if(job.capabilities.includes('browser')){
   const record=await previews.record(job.project);
   if(!record||record.root!==context.root||!await previews.verify(record))throw new Error('Start and verify this project preview first');
   const origin=`http://127.0.0.1:${record.port}`;
   const output=path.join(root,'hub/web-state/agent-browser');await mkdir(output,{recursive:true});
   const browser=new LocalMcp({command:process.execPath,args:[path.join(directory,'node_modules/@playwright/mcp/cli.js'),'--browser','chrome','--isolated','--block-service-workers','--no-webmcp','--snapshot-mode','none','--image-responses','omit','--init-page',path.join(directory,'browser-guard.mjs'),'--output-dir',output,'--timeout-action','5000'],cwd:context.root,env:{...env,HUB_AGENT_BROWSER_ORIGIN:origin}});clients.push(browser);
   const catalog=await browser.tools();
   const browserCall=(name,args)=>mcpTool(browser,name,args);
   add('browser_open','Open the verified project preview in a separate Chrome session and read the actual page snapshot.',{},emptyArguments,async()=>{await browserCall('browser_navigate',{url:origin});return browserCall('browser_snapshot',{});});
   for(const name of ['browser_snapshot','browser_console_messages']){
    if(!catalog.some(t=>t.name===name))throw new Error(`Missing browser tool ${name}`);
    add(name,'Read the project page accessibility snapshot or console.',{},emptyArguments,()=>browserCall(name,name==='browser_console_messages'?{level:'error'}:{}));
   }
   add('browser_click','Click a project page element by ref from the latest snapshot.',{ref:'snapshot element ref, e.g. e12'},args=>{
    if(Object.keys(args).length!==1||typeof args.ref!=='string'||!/^e\d+$/.test(args.ref))throw new Error('Invalid element reference');
   },async args=>{await browserCall('browser_click',{ref:args.ref,element:'project element'});return browserCall('browser_snapshot',{});});
  }
  if(!Object.keys(tools).length)throw new Error('Select at least one capability');
  return await runAgent({goal:job.message,tools,onEvent,model:async(prompt,schema)=>{
   const result=await bridge({action:'agentTurn',project:job.project,prompt,schema});
   if(result.done_reason==='length')throw new Error('Local Agent output truncated; nothing executed');
   return JSON.parse(result.message?.content||'');
  }});
 }catch(error){primaryError=error;throw error;}
 finally{
  const closed=await Promise.allSettled(clients.map(client=>client.close()));
  const errors=closed.filter(result=>result.status==='rejected').map(result=>result.reason);
  if(errors.length)throw new AggregateError(primaryError?[primaryError,...errors]:errors,'Agent MCP cleanup failed; inspect owned processes before another run');
 }
}
