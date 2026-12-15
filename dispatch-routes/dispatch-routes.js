const tags=[["DX-091","Sample envelope"],["DX-104","Ledger sleeve"],["DX-118","Meter card"],["DX-126","Audit token"]];
const lanes={a:"Rack A",b:"Rack B"};
const bound=(x,a,b)=>Math.max(a,Math.min(b,x));
const stage=(t,a,b)=>bound((t-a)/(b-a),0,1);
const rest=t=>t*t*(3-2*t);
class BasaltRoutes extends HTMLElement{
 #routes=new Map([["DX-091","a"],["DX-104","a"],["DX-118","b"],["DX-126","b"]]);
 #draft=null;#history=null;#focus="DX-091";#offset=-1;#frame=0;
 #media=matchMedia("(prefers-reduced-motion: reduce)");
 #rows;#editor;#title;#lane;#undo;#status;#graphic;
 #motion=()=>{cancelAnimationFrame(this.#frame);this.#paint(this.#routes.get(this.#focus)==="a"?-1:1)};
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#eef4ed;font:500 .96rem/1.48 system-ui,sans-serif}.desk{overflow:hidden;border:1px solid #697b75;border-radius:16px;background:linear-gradient(148deg,#3d4944,#292f2c 69%)}svg{display:block;width:100%;height:auto;background:#303932}.panel{padding:1rem 1.15rem 1.2rem}h2{font:600 1.43rem/1.16 Georgia,serif;margin:0}p{color:#e0ebde;margin:.36rem 0 .75rem}ul{padding:0;list-style:none;display:grid;gap:.4rem}li{border:1px solid #708477;border-radius:6px;background:#3a4640;padding:.32rem .46rem;display:flex;align-items:center;gap:.45rem .65rem;flex-wrap:wrap}.item{flex:1;min-inline-size:11ch}.code{font:600 .79rem/1.5 monospace;color:#e2dcad}.destination{color:#d5e9cb}button,select{font:inherit;color:#f1f6e8;background:#344239;border:1px solid #91a888;border-radius:6px;padding:.37rem .64rem;min-height:44px}button:disabled{opacity:.5}button:focus-visible,select:focus-visible{outline:3px solid #efdfa0;outline-offset:3px}form{border:1px solid #9fa775;padding:.52rem .68rem;border-radius:7px;background:#283d33}form[hidden]{display:none}.title{font-weight:700;color:#f5e4b7}.editor-line{display:flex;align-items:center;gap:.5rem .7rem;flex-wrap:wrap}label{display:flex;gap:.4rem;align-items:center;flex-wrap:wrap}.status{font-size:.86rem;min-height:1.4em;color:#e9d9a9;margin:.46rem 0}.toolbar{display:flex;gap:.6rem;flex-wrap:wrap}
  </style><article class="desk"><svg viewBox="0 0 720 326" aria-hidden="true"><defs>
  <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#64716a"/><stop offset=".38" stop-color="#9da99a"/><stop offset=".52" stop-color="#63756d"/><stop offset="1" stop-color="#455049"/></linearGradient><linearGradient id="bed" x2="0" y2="1"><stop stop-color="#475451"/><stop offset="1" stop-color="#2f3834"/></linearGradient><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M0 .5h25m-24.5 0v25" stroke="#b1bdac" stroke-opacity=".18"/><circle cx="1" cy="1" r="1" fill="#d1dcc4" opacity=".42"/></pattern><pattern id="stripe" width="22" height="28" patternUnits="userSpaceOnUse"><path d="M2 0v28m5-28v28m4-28v28m6-28v28m3-28v28" stroke="#dcf7b4" stroke-width="1.5"/><path d="M10 0v28m5-28v28" stroke="#8fa987" stroke-width=".7"/></pattern><radialGradient id="light"><stop stop-color="#d8eaa0" stop-opacity=".66"/><stop offset="1" stop-color="#d8eaa0" stop-opacity="0"/></radialGradient></defs>
  <rect x="4" y="4" width="712" height="318" rx="17" fill="url(#bed)" stroke="#8a9b90" stroke-width="2"/><rect x="17" y="17" width="686" height="292" rx="11" fill="url(#grid)" stroke="#74867c"/>
  <path d="M31 75V31h51m558 0h50v44m0 175v45h-50m-558 0H31v-45" fill="none" stroke="#aeba9b" stroke-width="2"/>
  <text x="50" y="54" fill="#e1eab6" font-family="monospace" font-size="12" letter-spacing="2.5">BASALT DISPATCH / DOCK 06</text>
  <rect x="101" y="86" width="517" height="177" rx="15" fill="#222b27" stroke="url(#steel)" stroke-width="7"/>
  <path d="M123 132h473m-473 80h473" stroke="#8d9d8d" stroke-width="5"/><path d="M128 132h465m-465 80h465" stroke="#303c34" stroke-width="2"/>
  <rect x="147" y="114" width="140" height="111" rx="10" fill="#354940" stroke="#6d8976"/>
  <rect x="433" y="114" width="140" height="111" rx="10" fill="#354940" stroke="#6d8976"/>
  <path d="M158 132h117m-117 82h117m172-82h117m-117 82h117" stroke="#a3b39e" stroke-width="1.5" opacity=".7"/>
  <text x="167" y="249" font-family="monospace" font-size="12" fill="#e2eac6" letter-spacing="2">RACK A</text><text x="456" y="249" font-family="monospace" font-size="12" fill="#e2eac6" letter-spacing="2">RACK B</text>
  <g class="carrier"><ellipse class="flash" cx="360" cy="174" rx="101" ry="68" fill="url(#light)"/><rect x="309" y="137" width="102" height="66" rx="7" fill="url(#steel)" stroke="#d2e1c9" stroke-width="2"/>
  <rect x="318" y="145" width="84" height="36" rx="4" fill="#39483b"/><rect x="323" y="149" width="74" height="28" fill="url(#stripe)"/><text x="328" y="194" class="stamp-id" fill="#25352b" font-family="monospace" font-size="12"></text>
  <rect class="stop" x="344" y="127" width="32" height="14" rx="3" fill="#b1b496" stroke="#dae4ba"/></g>
  </svg><div class="panel"><h2>Dispatch routes</h2><p>Assign every tagged item to exactly one rack. Review a move before committing it.</p><ul aria-label="Tag routes"></ul><form hidden><p class="title"></p><div class="editor-line"><label>Destination <select><option value="a">Rack A</option><option value="b">Rack B</option></select></label><button type="submit">Commit move</button><button type="button" class="cancel">Cancel move</button></div></form><p class="status" role="status"></p><div class="toolbar"><button type="button" class="undo">Undo last move</button></div></div></article>`;
  const q=s=>this.shadowRoot.querySelector(s);
  this.#rows=q("ul");this.#editor=q("form");this.#title=q(".title");this.#lane=q("select");this.#undo=q(".undo");this.#status=q(".status");this.#graphic=q("svg");
  this.#editor.addEventListener("submit",e=>{e.preventDefault();this.#save()});
  this.#editor.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();this.#cancel()}});
  this.#lane.addEventListener("change",()=>{if(this.#draft)this.#draft.to=this.#lane.value});
  q(".cancel").addEventListener("click",()=>this.#cancel());this.#undo.addEventListener("click",()=>this.#revert());
 }
 connectedCallback(){this.#media.addEventListener("change",this.#motion);this.#drawRows();this.#motion()}
 disconnectedCallback(){this.#media.removeEventListener("change",this.#motion);cancelAnimationFrame(this.#frame)}
 get value(){return Object.fromEntries(this.#routes)}
 set value(map){
  if(!map||typeof map!=="object"||Array.isArray(map))return;
  for(const [id] of tags)if(Object.hasOwn(map,id)&&Object.hasOwn(lanes,map[id]))this.#routes.set(id,map[id]);
  this.#history=null;this.#close();this.#drawRows();this.#motion();
 }
 #drawRows(){
  this.#undo.disabled=!this.#history;
  this.#rows.replaceChildren(...tags.map(([id,title])=>{
   const el=this.ownerDocument.createElement("li"),identity=this.ownerDocument.createElement("span"),route=this.ownerDocument.createElement("span"),edit=this.ownerDocument.createElement("button"),code=this.ownerDocument.createElement("span");
   identity.className="item";code.className="code";code.textContent=id;
   identity.append(code,this.ownerDocument.createTextNode(" · "+title));route.className="destination";route.textContent=lanes[this.#routes.get(id)];
   edit.type="button";edit.className="edit";edit.dataset.id=id;edit.textContent="Reassign";edit.setAttribute("aria-label","Reassign "+id);edit.addEventListener("click",()=>this.#open(id));el.append(identity,route,edit);return el
  }))
 }
 #open(id){
  const from=this.#routes.get(id);this.#draft={id,from,to:from==="a"?"b":"a"};this.#editor.hidden=false;this.#title.textContent="Review move for "+id;this.#lane.value=this.#draft.to;
  this.#focus=id;this.#motion();this.#status.textContent="Pending move; the saved route is unchanged.";this.#lane.focus()
 }
 #close(){this.#editor.hidden=true;this.#draft=null}
 #return(id){this.#rows.querySelector('[data-id="'+id+'"]')?.focus()}
 #cancel(){const d=this.#draft;if(!d)return;this.#close();this.#status.textContent="Move cancelled. No route changed.";this.#return(d.id)}
 #save(){
  const d=this.#draft;if(!d)return;
  this.#close();
  if(d.from===d.to){this.#status.textContent="No route changed.";this.#return(d.id);return}
  this.#routes.set(d.id,d.to);this.#history=d;this.#focus=d.id;this.#drawRows();this.#move(d.to);
  this.#status.textContent=d.id+" assigned to "+lanes[d.to]+".";this.#return(d.id);this.#emit("move",d.id)
 }
 #revert(){
  const d=this.#history;if(!d)return;
  this.#close();this.#history=null;this.#routes.set(d.id,d.from);this.#focus=d.id;this.#drawRows();this.#move(d.from);
  this.#status.textContent=d.id+" returned to "+lanes[d.from]+".";this.#return(d.id);this.#emit("undo",d.id)
 }
 #emit(operation,id){this.dispatchEvent(new CustomEvent("basalt-route-change",{bubbles:true,composed:true,detail:{id,operation,routes:this.value}}))}
 #paint(x,lift=0,flash=0){
  this.#offset=x;this.#graphic.querySelector(".carrier").setAttribute("transform","translate("+(x*141)+" "+(-lift*13)+")");
  this.#graphic.querySelector(".flash").setAttribute("opacity",String(.12+.78*flash));
  this.#graphic.querySelector(".stop").setAttribute("transform","translate(0 "+(-lift*7)+")");
  this.#graphic.querySelector(".stamp-id").textContent=this.#focus
 }
 #move(lane){
  cancelAnimationFrame(this.#frame);const target=lane==="a"?-1:1;
  if(this.#media.matches||!this.isConnected){this.#paint(target);return}
  const from=this.#offset,at=performance.now();
  const cycle=now=>{
   const t=Math.max(0,now-at);if(t>=885){this.#paint(target);return}
   const preload=rest(stage(t,0,198)),travel=rest(stage(t,183,575)),lock=rest(stage(t,594,803)),shine=Math.sin(Math.PI*stage(t,555,836))**2;
   this.#paint(from+(target-from)*travel,preload*(1-lock),shine);this.#frame=requestAnimationFrame(cycle)
  };
  this.#frame=requestAnimationFrame(cycle)
 }
}
if(!customElements.get("basalt-routes"))customElements.define("basalt-routes",BasaltRoutes);
export {BasaltRoutes};
