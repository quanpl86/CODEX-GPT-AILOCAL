// Playwright MCP loads this reviewed initializer in its own process.
export default async function({page}){
  const origin=process.env.HUB_AGENT_BROWSER_ORIGIN;
  if(!origin||new URL(origin).hostname!=='127.0.0.1'||new URL(origin).protocol!=='http:'||new URL(origin).origin!==origin)throw new Error('Missing project preview origin');
  await page.context().route('**/*',async route=>{
    const target=new URL(route.request().url());
    if(target.origin!==origin)return route.abort('blockedbyclient');
    // Chromium may follow redirects without invoking route again. Fetch without
    // following any redirect, and reject them before fulfilling the response.
    const response=await route.fetch({maxRedirects:0,timeout:10000});
    if(response.status()>=300&&response.status()<400&&response.headers().location)return route.abort('blockedbyclient');
    return route.fulfill({response});
  });
  await page.context().routeWebSocket('**/*',socket=>socket.close());
  page.on('popup',popup=>{void popup.close();});
}
