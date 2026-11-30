import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {LocalMcp} from './mcp.mjs';
test('pinned SDK negotiates stdio, lists tools, calls status and closes owned server',async()=>{
 const client=new LocalMcp({command:process.execPath,args:[fileURLToPath(new URL('./mcp.fixture.mjs',import.meta.url))],env:{}});
 try{assert.deepEqual((await client.tools()).map(t=>t.name),['status']);const result=await client.call('status',{});assert.equal(result.content[0].text,'FIXTURE_STATUS_OK');}finally{await client.close();}
 assert.equal(client.client,null);
});
