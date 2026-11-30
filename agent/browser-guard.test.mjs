import test from 'node:test';
import assert from 'node:assert/strict';
import guard from './browser-guard.mjs';
test('network guard allows exact preview origin and blocks other ports, external URLs and websockets',async()=>{
 const old=process.env.HUB_AGENT_BROWSER_ORIGIN;process.env.HUB_AGENT_BROWSER_ORIGIN='http://127.0.0.1:54321';
 let route,websocket;const context={route:async(_,f)=>route=f,routeWebSocket:async(_,f)=>websocket=f};
 try{
  await guard({page:{context:()=>context,on:()=>{}}});
  for(const [url,expected] of [['http://127.0.0.1:54321/a','allow'],['http://127.0.0.1:8765','block'],['https://example.com','block'],['file:///C:/Windows/win.ini','block']]){
   let actual;await route({request:()=>({url:()=>url}),fetch:async options=>{assert.equal(options.maxRedirects,0);return {status:()=>200};},fulfill:()=>actual='allow',abort:()=>actual='block'});assert.equal(actual,expected);
  }
  let closed=false;websocket({close:()=>closed=true});assert.equal(closed,true);
  let redirected=false;await route({request:()=>({url:()=>process.env.HUB_AGENT_BROWSER_ORIGIN}),fetch:async()=>({status:()=>302,headers:()=>({location:'https://example.com'})}),abort:()=>redirected=true,fulfill:()=>assert.fail('redirect must not be fulfilled')});assert.equal(redirected,true);
 }finally{if(old===undefined)delete process.env.HUB_AGENT_BROWSER_ORIGIN;else process.env.HUB_AGENT_BROWSER_ORIGIN=old;}
});
