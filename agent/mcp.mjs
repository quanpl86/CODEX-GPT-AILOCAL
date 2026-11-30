import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';

// The host chooses executable/arguments. Model text never reaches a shell.
export class LocalMcp {
  constructor(spec){this.spec=spec;this.client=null;this.transport=null;}
  async connect(){
    if(this.client)return;
    const client=new Client({name:'hub-local-agent',version:'0.1.0'});
    const transport=new StdioClientTransport({...this.spec,stderr:'pipe',maxBufferSize:1048576});
    // Drain diagnostics without storing potentially sensitive server output.
    transport.stderr?.on('data',()=>{});
    try{await client.connect(transport,{timeout:20000});this.client=client;this.transport=transport;}
    catch(error){await transport.close();throw error;}
  }
  async tools(){await this.connect();const result=await this.client.listTools({}, {timeout:15000});return result.tools;}
  async call(name,args={}){await this.connect();return this.client.callTool({name,arguments:args},{timeout:20000});}
  async close(){if(this.client){await this.client.close();this.client=null;}else if(this.transport)await this.transport.close();this.transport=null;}
}
