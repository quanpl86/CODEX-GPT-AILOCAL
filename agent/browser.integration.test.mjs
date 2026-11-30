import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {chromium} from 'playwright';
import guard from './browser-guard.mjs';
test('real isolated Chrome blocks cross-origin requests and redirects before they reach the server',async()=>{
 let leaked=0;const other=http.createServer((req,res)=>{leaked++;res.end('private');});
 await new Promise(r=>other.listen(0,'127.0.0.1',r));const external=`http://127.0.0.1:${other.address().port}`;
 const server=http.createServer((req,res)=>{if(req.url==='/redirect'){res.writeHead(302,{Location:external});res.end();}else res.end('<!doctype html><title>Agent boundary fixture</title><h1>Allowed</h1>');});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 const previous=process.env.HUB_AGENT_BROWSER_ORIGIN;process.env.HUB_AGENT_BROWSER_ORIGIN=origin;
 let browser;
 try{
  browser=await chromium.launch({channel:'chrome',headless:false});const context=await browser.newContext({serviceWorkers:'block'});const page=await context.newPage();await guard({page});
  await page.goto(origin);assert.equal(await page.title(),'Agent boundary fixture');
  await assert.rejects(page.goto(external),/ERR_BLOCKED_BY_CLIENT/);
  const redirectPage=await context.newPage();
  await assert.rejects(redirectPage.goto(origin+'/redirect'),/ERR_BLOCKED_BY_CLIENT/);
  assert.equal(leaked,0);
 }finally{await browser?.close();await Promise.all([new Promise(r=>server.close(r)),new Promise(r=>other.close(r))]);if(previous===undefined)delete process.env.HUB_AGENT_BROWSER_ORIGIN;else process.env.HUB_AGENT_BROWSER_ORIGIN=previous;}
});
