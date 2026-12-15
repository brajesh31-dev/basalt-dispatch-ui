class BasaltDivider extends HTMLElement{
 #size=4;#range;#out;#grid;
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>:host{display:block;color:#f1f6e8;font:500 .96rem/1.5 system-ui,sans-serif}.board{overflow:hidden;background:#38473d;border:1px solid #8a9f8d;border-radius:15px}svg{display:block;width:100%;max-height:254px}.panel{padding:1rem 1.14rem}h2{font:600 1.43rem/1.14 Georgia,serif;margin:0}p{color:#e0e9da;margin:.4rem 0 .75rem}label{display:flex;align-items:center;gap:.45rem;flex-wrap:wrap}input{accent-color:#c0d6a7;height:44px;width:min(53%,220px)}input:focus-visible{outline:3px solid #f2dca5;outline-offset:3px}output{display:block;margin-top:.45rem;color:#e5e3b8;font-size:.88rem}</style>
  <article class="board"><svg viewBox="0 0 720 254" aria-hidden="true"><defs><linearGradient id="bed" x2="0" y2="1"><stop stop-color="#57695e"/><stop offset="1" stop-color="#314038"/></linearGradient><pattern id="grain" width="19" height="13" patternUnits="userSpaceOnUse"><path d="M0 .5h19m-18.5 0v13" stroke="#c9dcca" opacity=".17"/></pattern><linearGradient id="rail"><stop stop-color="#657669"/><stop offset=".42" stop-color="#b4c2ad"/><stop offset="1" stop-color="#697c6c"/></linearGradient></defs>
  <rect x="8" y="8" width="704" height="238" rx="14" fill="url(#bed)" stroke="#a0b0a0"/><rect x="23" y="23" width="674" height="208" rx="8" fill="url(#grain)" stroke="#8b9e8d"/><text x="49" y="54" font-family="monospace" font-size="12" fill="#e7ebbc" letter-spacing="2.2">BATCH DIVIDER / TWELVE ITEMS</text>
  <rect x="98" y="89" width="524" height="104" rx="12" fill="#2a3b32" stroke="url(#rail)" stroke-width="6"/><g class="grid"></g>
  <path d="M129 207h462" stroke="#a1b19b" opacity=".57"/></svg><div class="panel"><h2>Batch divider</h2><p>See how twelve labeled items split into full batches and one remainder.</p><label>Items per batch <input type="range" min="1" max="7" value="4"></label><output aria-hidden="true"></output></div></article>`;
  this.#range=this.shadowRoot.querySelector("input");this.#out=this.shadowRoot.querySelector("output");this.#grid=this.shadowRoot.querySelector(".grid");this.#range.addEventListener("input",()=>this.#set(+this.#range.value,true))
 }
 connectedCallback(){this.#draw()}
 get value(){return this.#size}
 set value(n){if(typeof n==="number"&&Number.isFinite(n))this.#set(n,false)}
 #set(n,emit){const old=this.#size;this.#size=Math.round(Math.max(1,Math.min(7,n)));this.#draw();if(emit&&old!==this.#size)this.dispatchEvent(new CustomEvent("basalt-batch-change",{bubbles:true,composed:true,detail:this.#parts()}))}
 #parts(){return {size:this.#size,full:Math.floor(12/this.#size),remainder:12%this.#size}}
 #draw(){
  const ns="http://www.w3.org/2000/svg",palette=["#b8d79d","#d1c691","#95b9ad","#c5c39c"],p=this.#parts();this.#range.value=this.#size;this.#out.value=p.full+" FULL · "+p.remainder+" REMAINDER";
  this.#grid.replaceChildren(...Array.from({length:12},(_,i)=>{
   const item=document.createElementNS(ns,"rect");
   for(const [k,v] of Object.entries({x:113+i*41,y:122,width:32,height:42,rx:4,fill:palette[Math.floor(i/this.#size)%4],stroke:"#d5debf","data-batch":Math.floor(i/this.#size)}))item.setAttribute(k,v);
   return item
  }))
 }
}
if(!customElements.get("basalt-divider"))customElements.define("basalt-divider",BasaltDivider);
export {BasaltDivider};
