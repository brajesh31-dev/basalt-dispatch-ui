const check=s=>{
 const payload=s.slice(0,7);
 const expected=(10-[...payload].reduce((a,d,i)=>a+Number(d)*(i%2?1:3),0)%10)%10;
 return {code:s,expected,valid:s.length===8?Number(s[7])===expected:null}
};
class BasaltCode extends HTMLElement{
 #code="1234567";#field;#result;#bars;#art;
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>:host{display:block;color:#f0f6e9;font:500 .95rem/1.5 system-ui,sans-serif}.board{overflow:hidden;background:#37443b;border:1px solid #829787;border-radius:15px}svg{display:block;width:100%;max-height:273px}.panel{padding:1rem 1.15rem}h2{font:600 1.43rem/1.17 Georgia,serif;margin:0}p{color:#e3ebde;margin:.4rem 0 .7rem}form{display:flex;align-items:end;gap:.45rem .7rem;flex-wrap:wrap}label{display:block}input,button{min-height:44px;font:inherit;background:#2c3b32;color:#f1f7e9;border:1px solid #9cb08f;border-radius:6px;padding:.36rem .6rem;box-sizing:border-box}input{display:block;max-width:100%;width:min(210px,100%)}:is(input,button):focus-visible{outline:3px solid #f2dca5;outline-offset:3px}.result{font:.86rem/1.5 system-ui;color:#e7dfb5;min-height:1.4em;margin:.6rem 0 0}</style>
  <article class="board"><svg viewBox="0 0 720 273" aria-hidden="true"><defs><linearGradient id="bed" x2="0" y2="1"><stop stop-color="#596960"/><stop offset="1" stop-color="#2d3c35"/></linearGradient><linearGradient id="steel"><stop stop-color="#596e60"/><stop offset=".41" stop-color="#aabcaa"/><stop offset="1" stop-color="#657a6b"/></linearGradient><pattern id="grain" width="17" height="12" patternUnits="userSpaceOnUse"><path d="M0 2h11m-8 6h12" stroke="#d4e0cb" opacity=".22"/><circle cx="13" cy="2.6" r="1" fill="#22352d" opacity=".63"/></pattern></defs>
  <rect x="9" y="9" width="702" height="255" rx="14" fill="url(#bed)" stroke="#95a999"/><rect x="24" y="24" width="672" height="225" rx="8" fill="url(#grain)" stroke="#8a9c8f"/>
  <text x="48" y="54" font-family="monospace" font-size="12" letter-spacing="2.4" fill="#e4ecc4">CODE CHECK / WEIGHTED FIELD</text>
  <rect x="167" y="89" width="387" height="126" rx="11" fill="#25372e" stroke="url(#steel)" stroke-width="6"/><rect x="183" y="105" width="354" height="84" rx="6" fill="#3b5141"/>
  <g class="bars"></g><path d="M200 122h322m-322 56h322" stroke="#b5c6a2" opacity=".48"/>
  <text class="code" x="205" y="205" font-family="monospace" font-size="11" letter-spacing="3" fill="#dde6cb"></text></svg><div class="panel"><h2>Code check</h2><p>Calculate the weighted check digit for seven digits, or compare an existing eight-digit code.</p><form novalidate><label>Numeric code <input type="text" inputmode="numeric" maxlength="8" value="1234567" autocomplete="off"></label><button type="submit">Check code</button></form><p class="result" role="status"></p></div></article>`;
  const q=s=>this.shadowRoot.querySelector(s);this.#field=q("input");this.#result=q(".result");this.#bars=q(".bars");this.#art=q("svg");
  q("form").addEventListener("submit",e=>{e.preventDefault();const raw=this.#field.value.trim();if(!/^[0-9]{7,8}$/.test(raw)){this.#result.textContent="Enter exactly seven or eight digits.";this.#field.focus();return}this.#set(raw,true)})
 }
 connectedCallback(){this.#draw()}
 get value(){return this.#code}
 set value(raw){if(typeof raw==="string"&&/^[0-9]{7,8}$/.test(raw))this.#set(raw,false)}
 #set(raw,emit){this.#code=raw;this.#draw();if(emit)this.dispatchEvent(new CustomEvent("basalt-code-check",{bubbles:true,composed:true,detail:check(raw)}))}
 #draw(){
  const r=check(this.#code);this.#field.value=this.#code;this.#result.textContent=r.valid===null?"Expected check digit: "+r.expected+".":r.valid?"Check digit "+r.expected+" matches.":"Mismatch. Expected "+r.expected+".";
  const ns="http://www.w3.org/2000/svg";this.#bars.replaceChildren(...[...this.#code].flatMap((n,i)=>Array.from({length:5},(_,j)=>{const el=document.createElementNS(ns,"rect"),x=202+i*38+j*6,w=1.3+((+n+j*3)%4);for(const [k,v] of Object.entries({x,y:127,width:w,height:49,fill:j%2?"#b7ca94":"#d3e99f"}))el.setAttribute(k,v);return el})));
  this.#art.querySelector(".code").textContent=this.#code
 }
}
if(!customElements.get("basalt-code"))customElements.define("basalt-code",BasaltCode);
export {BasaltCode};
