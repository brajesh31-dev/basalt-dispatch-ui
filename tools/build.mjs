import {copyFile,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
const controls=['dispatch-routes','code-check','batch-divider'];
const sha=process.env.GITHUB_SHA??null;
if(sha!==null&&!/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid source revision');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/docs',{recursive:true});
for(const f of ['index.html','gallery.css','basalt-dispatch-ui.js','LICENSE','NOTICE','README.md','ACCESSIBILITY.md','CHANGELOG.md','CONTRIBUTING.md','SECURITY.md','RELEASE.md','llm.txt','llms.txt','docs/API.md','docs/ARCHITECTURE.md','docs/VERIFICATION.md','docs/hero.svg'])await copyFile(f,'dist/'+f);
for(const file of ['SUPPORT.md', 'CODE_OF_CONDUCT.md', 'AUTHORS.md', 'CONTRIBUTORS.md', 'MAINTAINERS.md', 'GOVERNANCE.md', 'ROADMAP.md', 'CITATION.cff', 'INSTALL.md', 'QUICKSTART.md', 'COMPATIBILITY.md', 'PRIVACY.md', 'DISCLAIMER.md', 'custom-elements.json', 'robots.txt', 'sitemap.xml', 'docs/DESIGN_SYSTEM.md', 'docs/PERFORMANCE.md', 'docs/DEPLOYMENT.md', 'docs/SECURITY-BOUNDARIES.md', 'docs/PROJECT-CHECKLIST.md', 'docs/visuals/dispatch-mark.svg', 'examples/README.md', 'examples/vanilla-js/index.html']){
  const dir=file.includes('/')?file.slice(0,file.lastIndexOf('/')):'';
  if(dir)await mkdir('dist/'+dir,{recursive:true});
  await copyFile(file,'dist/'+file);
}
for(const d of controls){
  await mkdir('dist/'+d);
  for(const f of ['index.html',d+'.js','README.md','LICENSE'])await copyFile(d+'/'+f,'dist/'+d+'/'+f);
}
await writeFile('dist/.nojekyll','');
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
