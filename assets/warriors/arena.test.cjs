const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'E:/AgentTools/web-qa-20261222/node_modules/playwright');
const assert = require('node:assert/strict');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    for (const fallback of [false,true]) {
      const page = await browser.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', msg => { if (msg.type()==='error') errors.push(msg.text()); });
      const stage='<div id="stage" style="width:100%;height:400px"></div>';
      if(!fallback){
        await page.route('http://localhost/**',route=>{
          const pathname=new URL(route.request().url()).pathname;
          if(pathname==='/')return route.fulfill({body:stage,contentType:'text/html'});
          if(/^\/assets\/warriors\/\d+\.glb$/.test(pathname))
            return route.fulfill({path:path.resolve('.'+pathname)});
          return route.abort();
        });
        await page.goto('http://localhost/');
      }else await page.setContent(stage);
      if (fallback) await page.evaluate(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function(kind,...args) {
          return kind.startsWith('webgl') ? null : original.call(this,kind,...args);
        };
      });
      await page.addScriptTag({path:path.resolve('arena.js')});
      for (let hero=0;hero<6;hero++) {
        await page.setViewportSize({width:hero===0 ? 440 : hero===1 ? 375 : 1100,height:435});
        await page.evaluate(({hero})=>{
          window.view = createArena(document.querySelector('#stage'),{
            world:hero%5, hero, preview:hero===0, enemy:hero%2 ? 3 : 0,
            quality:['auto','low','medium','high'][hero%4],reduced:hero===4
          });
        },{hero});
        await page.waitForTimeout(220);
        assert.equal(await page.locator('canvas').count(),1);
        assert.equal(await page.evaluate(()=>Boolean(document.querySelector('canvas').getContext('2d'))),fallback);
        await page.screenshot({path:path.join(process.env.TEMP,'arena-'+fallback+'-'+hero+'.png')});
        for(const action of ['hit','hurt','special','block','phase','win','lose']){
          await page.evaluate(action=>view.play(action,2),action);
          await page.waitForTimeout(hero===2 && !fallback ? 690 : 40);
        }
        await page.evaluate(()=>view.dispose());
        assert.equal(await page.locator('canvas').count(),0);
        assert.deepEqual(errors,[]);
      }
      console.log(fallback?'Canvas passed':'WebGL passed');
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
