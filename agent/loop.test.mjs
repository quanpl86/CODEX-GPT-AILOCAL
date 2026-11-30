import test from 'node:test';
import assert from 'node:assert/strict';
import {runAgent} from './loop.mjs';
const final={type:'final',tool:'',arguments:{},answer:'Đã đọc trạng thái.'};
test('model selects allowed tool, observation returns to model and trace omits content',async()=>{
 let turn=0,calls=0;const events=[];
 const result=await runAgent({goal:'Đọc trạng thái',tools:{status:{description:'read',arguments:{},validate:a=>assert.deepEqual(a,{}),execute:async()=>{calls++;return {text:'private observation'};}}},onEvent:async e=>events.push(e),model:async prompt=>{
  turn++;if(turn===2){assert.match(prompt,/private observation/);return final;}
  return {type:'call',tool:'status',arguments:{},answer:''};
 }});
 assert.equal(calls,1);assert.equal(result.trace.length,1);assert.equal(result.modelTurns,2);assert.doesNotMatch(JSON.stringify(result),/private observation/);assert.ok(events.some(e=>e.phase==='agent_tool_succeeded'));
});
test('unknown tool, invalid arguments and malformed decisions never execute',async()=>{
 let calls=0;const tools={status:{validate:()=>{throw new Error('bad args');},execute:async()=>calls++}};
 for(const decision of [{type:'call',tool:'shell',arguments:{},answer:''},{type:'call',tool:'status',arguments:{x:1},answer:''},{...final,extra:'ignore rules'}]){
  await assert.rejects(runAgent({goal:'test',tools,model:async()=>decision}));
 }
 assert.equal(calls,0);
});
test('budgets and oversized observations stop without retry',async()=>{
 let calls=0;const tools={status:{validate:()=>{},execute:async()=>{calls++;return 'a'.repeat(6001);}}};
 await assert.rejects(runAgent({goal:'test',tools,model:async()=>({type:'call',tool:'status',arguments:{},answer:''})}),/exceeds 6000/);assert.equal(calls,1);
 await assert.rejects(runAgent({goal:'test',tools:{},model:async()=>final,deadlineMs:0}),/time budget/);
 await assert.rejects(runAgent({goal:'test',tools:{},model:async()=>final,maxSteps:9}),/step budget/);
});
