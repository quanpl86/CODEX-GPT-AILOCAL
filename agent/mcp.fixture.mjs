import readline from 'node:readline';
// Deterministic JSON-RPC fixture: no network, filesystem access or app state.
for await(const line of readline.createInterface({input:process.stdin})){
 const request=JSON.parse(line);if(request.id===undefined)continue;
 let result;
 if(request.method==='initialize')result={protocolVersion:request.params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:'hub-test-fixture',version:'1'}};
 else if(request.method==='tools/list')result={tools:[{name:'status',inputSchema:{type:'object',properties:{},additionalProperties:false}}]};
 else if(request.method==='tools/call'&&request.params.name==='status')result={content:[{type:'text',text:'FIXTURE_STATUS_OK'}]};
 else{process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:request.id,error:{code:-32601,message:'Unknown method'}})+'\n');continue;}
 process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:request.id,result})+'\n');
}
