import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {mkdir,readFile} from 'node:fs/promises';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('dist');
const server=createServer(async(req,res)=>{
 try{
  const route=new URL(req.url,'http://127.0.0.1').pathname;
  const file=resolve(root,'.'+route+(route.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+sep))return res.writeHead(404).end();
  const ext=file.split('.').at(-1);
  res.setHeader('Content-Type',({html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml'})[ext]||'text/plain');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const proof=process.env.BASALT_EVIDENCE;
if(proof)await mkdir(proof,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_BIN,args:['--no-sandbox']});
const errors=[];




try{
 const p=await browser.newPage({viewport:{width:1240,height:990}});
 p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(base+'/');
 const routes=p.locator('basalt-routes'),edit=routes.getByRole('button',{name:'Reassign DX-091'}),dest=routes.getByRole('combobox',{name:'Destination'});
 await edit.waitFor();
 const original={'DX-091':'a','DX-104':'a','DX-118':'b','DX-126':'b'};
 assert.deepEqual(await routes.evaluate(e=>e.value),original);
 await routes.evaluate(e=>{window.changes=[];e.addEventListener("basalt-route-change",v=>changes.push(v.detail))});
 await edit.focus();await p.keyboard.press('Enter');
 assert.equal(await dest.evaluate(e=>e.getRootNode().activeElement===e),true);
 assert.equal(await dest.inputValue(),'b');assert.deepEqual(await routes.evaluate(e=>e.value),original);
 await p.keyboard.press('Escape');
 assert.equal(await edit.evaluate(e=>e.getRootNode().activeElement===e),true);
 assert.deepEqual(await routes.evaluate(e=>e.value),original);
 assert.equal(await routes.getByRole('status').textContent(),'Move cancelled. No route changed.');
 assert.equal(await p.evaluate(()=>changes.length),0);
 await edit.click();
 await dest.selectOption('a');await routes.getByRole('button',{name:'Commit move'}).click();
 assert.equal(await p.evaluate(()=>changes.length),0);
 await edit.click();await routes.getByRole('button',{name:'Commit move'}).focus();await p.keyboard.press('Enter');
 assert.deepEqual(await routes.evaluate(e=>e.value),{...original,'DX-091':'b'});
 assert.equal(await p.evaluate(()=>changes.at(-1).operation),'move');
 if(proof){
  await p.waitForFunction(()=>Number(document.querySelector('basalt-routes').shadowRoot.querySelector('.flash').getAttribute('opacity'))>.45);
  await routes.screenshot({path:join(proof,'routes-desktop-dock.png')});
 }
 await routes.getByRole('button',{name:'Undo last move'}).click();
 assert.deepEqual(await routes.evaluate(e=>e.value),original);
 assert.equal(await edit.evaluate(e=>e.getRootNode().activeElement===e),true);
 assert.equal(await routes.getByRole('button',{name:'Undo last move'}).isDisabled(),true);
 assert.deepEqual(await p.evaluate(()=>changes.map(x=>x.operation)),['move','undo']);
 await edit.click();
 // Step only this operation's browser clock, sampling the actual rendered SVG
 // layers across all three stages; don't rely on screenshot scheduling.
 const poses=await routes.evaluate(e=>{
  const oldRA=window.requestAnimationFrame,oldCA=window.cancelAnimationFrame,d=Object.getOwnPropertyDescriptor(performance,'now');
  const jobs=new Map();let count=0,now=0;
  const q=s=>e.shadowRoot.querySelector(s);
  const peek=()=>[q('.carrier').getAttribute('transform'),q('.stop').getAttribute('transform'),+q('.flash').getAttribute('opacity')];
  try{
   window.requestAnimationFrame=fn=>{jobs.set(++count,fn);return count};
   window.cancelAnimationFrame=id=>jobs.delete(id);
   Object.defineProperty(performance,'now',{value:()=>now,configurable:true});
   q('form').requestSubmit();
   const out=[];
   for(const t of [100,390,695,900]){now=t;const ready=[...jobs.values()];jobs.clear();ready.forEach(fn=>fn(t));out.push(peek())}
   return out;
  }finally{window.requestAnimationFrame=oldRA;window.cancelAnimationFrame=oldCA;if(d)Object.defineProperty(performance,'now',d);else delete performance.now}
 });
 assert.match(poses[0][0],/^translate\(-141 -/);
 assert.notEqual(poses[0][1],'translate(0 0)');
 assert.notEqual(poses[1][0],poses[0][0]);
 assert.ok(poses[2][2]>.64);
 assert.deepEqual(poses[3],['translate(141 0)','translate(0 0)',.12]);
 if(proof)await routes.screenshot({path:join(proof,'routes-desktop-rest.png')});
 await routes.evaluate(e=>{e.value={'DX-091':'a','DX-104':'invalid','UNKNOWN':'b'};const copy=e.value;copy['DX-091']='b'});
 assert.deepEqual(await routes.evaluate(e=>e.value),original);
 assert.equal(await p.evaluate(()=>changes.length),3);
 await p.goto(base+'/code-check/');
 const code=p.locator('basalt-code'),field=code.getByRole('textbox',{name:'Numeric code'});
 assert.deepEqual(await p.evaluate(()=>['routes','code','divider'].filter(k=>customElements.get('basalt-'+k))),['code']);
 assert.match(await code.getByRole('status').textContent(),/Expected check digit: 0/);
 await field.fill('12345679');await field.press('Enter');
 assert.match(await code.getByRole('status').textContent(),/Mismatch. Expected 0/);
 await field.fill('12345670');await field.press('Enter');
 assert.match(await code.getByRole('status').textContent(),/Check digit 0 matches/);
 await field.fill('abc');await field.press('Enter');assert.equal(await code.evaluate(e=>e.value),'12345670');
 await field.fill('0123456');await field.press('Enter');
 assert.match(await code.getByRole('status').textContent(),/Expected check digit: 5/);
 await field.fill('01234565');await field.press('Enter');
 assert.match(await code.getByRole('status').textContent(),/Check digit 5 matches/);
 if(proof)await code.screenshot({path:join(proof,'code-desktop.png')});
 await p.goto(base+'/batch-divider/');
 const divider=p.locator('basalt-divider');await divider.getByRole('slider').focus();await p.keyboard.press('End');
 assert.deepEqual(await p.evaluate(()=>['routes','code','divider'].filter(k=>customElements.get('basalt-'+k))),['divider']);
 assert.equal(await divider.evaluate(e=>e.value),7);
 assert.equal(await divider.locator('[data-batch="0"]').count(),7);
 assert.equal(await divider.locator('[data-batch="1"]').count(),5);
 if(proof)await divider.screenshot({path:join(proof,'divider-desktop.png')});
 const m=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 m.on('pageerror',e=>errors.push(String(e)));
 await m.goto(base+'/dispatch-routes/');
 const phone=m.locator('basalt-routes'),medit=phone.getByRole('button',{name:'Reassign DX-091'});
 assert.deepEqual(await m.evaluate(()=>['routes','code','divider'].filter(k=>customElements.get('basalt-'+k))),['routes']);
 assert.equal(await m.evaluate(()=>innerWidth===390&&document.documentElement.scrollWidth<=innerWidth),true);
 await medit.tap();await phone.getByRole('button',{name:'Cancel move'}).tap();
 assert.deepEqual(await phone.evaluate(e=>e.value),original);
 await medit.tap();await phone.getByRole('button',{name:'Commit move'}).tap();
 assert.equal(await phone.evaluate(e=>e.value['DX-091']),'b');
 assert.equal(await phone.locator('.carrier').getAttribute('transform'),'translate(141 0)');
 assert.equal(await phone.locator('.flash').getAttribute('opacity'),'0.12');
 if(proof)await phone.screenshot({path:join(proof,'routes-mobile-reduced.png')});
 for(const page of [p,m]){
  assert.equal((await page.goto(base+'/examples/vanilla-js/')).status(),200);
  const sample=page.locator('basalt-routes');
  const btn=sample.getByRole('button',{name:'Reassign DX-091'});
  const recap=page.locator('#host-route');
  const mirrored=()=>page.locator('#sample-route').evaluate(form=>new FormData(form).get('rack'));
  assert.equal(await mirrored(),'a');
  await btn.click();
  await sample.getByRole('button',{name:'Cancel move'}).click();
  assert.equal(await mirrored(),'a');
  assert.match(await recap.textContent(),/initial/);
  await btn.click();
  await sample.getByRole('button',{name:'Commit move'}).click();
  assert.equal(await mirrored(),'b');
  await sample.getByRole('button',{name:'Undo last move'}).click();
  assert.equal(await mirrored(),'a');
  assert.match(await recap.textContent(),/undo/);
  assert.deepEqual(await page.evaluate(()=>['routes','code','divider'].filter(k=>customElements.get('basalt-'+k))),['routes']);
 }
 for(const route of ['/','/dispatch-routes/','/code-check/','/batch-divider/'])assert.equal((await fetch(base+route)).status,200);
 assert.deepEqual(errors,[]);
 console.log('Chromium passed: four routes, native keyboard and 390px taps, unique IDs, review/cancel/no-op/commit/undo, all docking layers, arithmetic and reduced motion.');
}finally{await browser.close();server.close();}
