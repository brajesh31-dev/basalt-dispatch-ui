import {test} from 'node:test';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
for(const [dir,tags] of [['dispatch-routes',['basalt-routes']],['code-check',['basalt-code']],['batch-divider',['basalt-divider']],['.',['basalt-routes','basalt-code','basalt-divider']]]){
 test(dir+' installs offline and registers only its intended elements',()=>{
  const t=mkdtempSync(join(tmpdir(),'basalt-consumer-'));
  try{
   const [archive]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--json','--pack-destination',t],{cwd:resolve(dir),encoding:'utf8'}));
   assert.ok(archive.files.some(f=>f.path==='LICENSE'));
   assert.ok(!archive.files.some(f=>f.path.startsWith('tests/')||f.path.endsWith('.html')));
   const consumer=join(t,'consumer');mkdirSync(consumer);
   const env={...process.env,PKG:archive.name};
   execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-save',join(t,archive.filename)],{cwd:consumer,env});
   const result=execFileSync(process.execPath,['--input-type=module','-e',`const tags=[];globalThis.HTMLElement=class{};globalThis.customElements={get:k=>tags.includes(k),define:k=>tags.push(k)};await import(process.env.PKG);console.log(JSON.stringify(tags))`],{cwd:consumer,env,encoding:'utf8'});
   assert.deepEqual(JSON.parse(result),tags);
  }finally{rmSync(t,{recursive:true,force:true})}
 })
}
test('gallery and standalone demos have source targets',()=>{
 for(const [file,tag] of [['index.html','<basalt-routes>'],['dispatch-routes/index.html','./dispatch-routes.js'],['code-check/index.html','./code-check.js'],['batch-divider/index.html','./batch-divider.js'],['llms.txt','docs/API.md']])assert.ok(readFileSync(file,'utf8').includes(tag));
});

test('public metadata points to the right standalone definitions',()=>{
 const manifest=JSON.parse(readFileSync('custom-elements.json','utf8'));
 assert.equal(manifest.modules.length,3);
 for(const m of manifest.modules){
  const source=readFileSync(m.path,'utf8');
  const d=m.declarations[0];
  assert(source.includes(d.tagName));
  assert(source.includes(d.events[0].name));
  assert.equal(m.exports[0].declaration.module,m.path);
 }
});
