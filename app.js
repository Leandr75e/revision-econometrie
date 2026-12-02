(function(){
'use strict';
const E = window.ECO || {};
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
const S = {
  get(k,d){ try{ const v=localStorage.getItem('eco.'+k); return v==null?d:JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem('eco.'+k, JSON.stringify(v)); }catch(e){} }
};
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------------- maths & formatage ---------------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const wpick=pairs=>{const t=pairs.reduce((s,p)=>s+p[1],0);let u=Math.random()*t;for(const p of pairs){u-=p[1];if(u<0)return p[0];}return pairs[0][0];};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const rd=(x,d)=>{const p=Math.pow(10,d);return Math.round(x*p)/p;};
const sig=(x,n)=>Number(Number(x).toPrecision(n));
function fx(x,d=4){ if(x==null||!isFinite(x)) return '—'; let s=rd(x,d).toFixed(d); if(/^-0(\.0*)?$/.test(s)) s=s.slice(1); return s.replace('-','−'); }
function ft(x,d=4){ let s=fx(x,d); if(s.indexOf('.')>=0) s=s.replace(/0+$/,'').replace(/\.$/,''); return s; }
function parseNum(v){ if(v==null) return NaN; v=String(v).trim().replace(/\s/g,'').replace(/[−–—]/g,'-').replace(',','.'); if(v===''||v==='-'||v==='.') return NaN; return Number(v); }
function term(c, sym){ if(c===0) return ''; const a=ft(Math.abs(c),4); return (c<0?' − ':' + ')+(a==='1'&&sym?'':a)+sym; }
function erfc(x){ const z=Math.abs(x), t=1/(1+0.5*z); const r=t*Math.exp(-z*z-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277))))))))); return x>=0?r:2-r; }
const pNorm2=t=>erfc(Math.abs(t)/Math.SQRT2); // p-value bilatérale
function fP(p){ if(p<2.2e-16) return '< 2.2e-16'; if(p<0.001) return p.toExponential(2).replace(/e([+-])(\d)$/,'e$10$2'); return p.toFixed(p<0.01?5:4); }
const stars=p=>p<0.001?'***':p<0.01?'**':p<0.05?'*':p<0.1?'.':'';
function fR(x){ const a=Math.abs(x); if(a!==0&&a<1e-3) return x.toExponential(3).replace(/e([+-])(\d)$/,'e$10$2'); return x.toFixed(6); }
function roots2(a,b,c){ /* a z² + b z + c */ const D=b*b-4*a*c; if(D>=0){const s=Math.sqrt(D);const z=[(-b+s)/(2*a),(-b-s)/(2*a)];return {real:true,z,mod:z.map(Math.abs),D};} const m=Math.sqrt(c/a); return {real:false,re:-b/(2*a),im:Math.sqrt(-D)/(2*a),mod:[m,m],D}; }

/* Tables */
const CHI10=[0,2.706,4.605,6.251,7.779,9.236,10.645,12.017,13.362,14.684,15.987,17.275,18.549,19.812,21.064,22.307,23.542,24.769,25.989,27.204,28.412,29.615,30.813,32.007,33.196,34.382,35.563,36.741,37.916,39.087,40.256];
const CHI5=[0,3.841,5.991,7.815,9.488,11.070,12.592,14.067,15.507,16.919,18.307,19.675,21.026,22.362,23.685,24.996,26.296,27.587,28.869,30.144,31.410,32.671,33.924,35.172,36.415,37.652,38.885,40.113,41.337,42.557,43.773];
const CHI1=[0,6.635,9.210,11.345,13.277,15.086,16.812,18.475,20.090,21.666,23.209,24.725,26.217,27.688,29.141,30.578,32.000,33.409,34.805,36.191,37.566,38.932,40.289,41.638,42.980,44.314,45.642,46.963,48.278,49.588,50.892];
const F5rows=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,40,60,120,Infinity];
const F5={1:[161.4,18.51,10.13,7.71,6.61,5.99,5.59,5.32,5.12,4.96,4.84,4.75,4.67,4.60,4.54,4.49,4.45,4.41,4.38,4.35,4.32,4.30,4.28,4.26,4.24,4.22,4.21,4.20,4.18,4.17,4.08,4.00,3.92,3.84],
2:[199.5,19.00,9.55,6.94,5.79,5.14,4.74,4.46,4.26,4.10,3.98,3.88,3.80,3.74,3.68,3.63,3.59,3.55,3.52,3.49,3.47,3.44,3.42,3.40,3.38,3.37,3.35,3.34,3.33,3.32,3.23,3.15,3.07,2.99],
3:[215.7,19.16,9.28,6.59,5.41,4.76,4.35,4.07,3.86,3.71,3.59,3.49,3.41,3.34,3.29,3.24,3.20,3.16,3.13,3.10,3.07,3.05,3.03,3.01,2.99,2.98,2.96,2.95,2.93,2.92,2.84,2.76,2.68,2.60],
4:[224.6,19.25,9.12,6.39,5.19,4.53,4.12,3.84,3.63,3.48,3.36,3.26,3.18,3.11,3.06,3.01,2.96,2.93,2.90,2.87,2.84,2.82,2.80,2.78,2.76,2.74,2.73,2.71,2.70,2.69,2.61,2.52,2.45,2.37],
5:[230.2,19.30,9.01,6.26,5.05,4.39,3.97,3.69,3.48,3.33,3.20,3.11,3.02,2.96,2.90,2.85,2.81,2.77,2.74,2.71,2.68,2.66,2.64,2.62,2.60,2.59,2.57,2.56,2.54,2.53,2.45,2.37,2.29,2.21]};
const DFn=[25,50,100,250,500,Infinity];
const DF={1:[[-2.66,-2.26,-1.95,-1.60],[-2.62,-2.25,-1.95,-1.61],[-2.60,-2.24,-1.95,-1.61],[-2.58,-2.23,-1.95,-1.62],[-2.58,-2.23,-1.95,-1.62],[-2.58,-2.23,-1.95,-1.62]],
2:[[-3.75,-3.33,-3.00,-2.63],[-3.58,-3.22,-2.93,-2.60],[-3.51,-3.17,-2.89,-2.58],[-3.46,-3.14,-2.88,-2.57],[-3.44,-3.13,-2.87,-2.57],[-3.43,-3.12,-2.86,-2.57]],
3:[[-4.38,-3.95,-3.60,-3.24],[-4.15,-3.80,-3.50,-3.18],[-4.04,-3.73,-3.45,-3.15],[-3.99,-3.69,-3.43,-3.13],[-3.98,-3.68,-3.42,-3.13],[-3.96,-3.66,-3.41,-3.12]]};
const TCB={c2:[[3.41,2.97,2.61],[3.28,2.89,2.56],[3.22,2.86,2.54],[3.19,2.84,2.53],[3.18,2.83,2.52],[3.18,2.83,2.52]],c3:[[4.05,3.59,3.20],[3.87,3.47,3.14],[3.78,3.42,3.11],[3.74,3.39,3.09],[3.72,3.38,3.08],[3.71,3.38,3.08]],b3:[[3.74,3.25,2.85],[3.60,3.18,2.81],[3.53,3.14,2.79],[3.49,3.12,2.79],[3.48,3.11,2.78],[3.46,3.11,2.78]]};
const STU=[[1,6.314,12.706,63.657],[2,2.920,4.303,9.925],[3,2.353,3.182,5.841],[4,2.132,2.776,4.604],[5,2.015,2.571,4.032],[10,1.812,2.228,3.169],[15,1.753,2.131,2.947],[20,1.725,2.086,2.845],[30,1.697,2.042,2.750],[Infinity,1.645,1.960,2.576]];
function fCrit(n1,n2){ const k=Math.min(Math.max(1,n1),5); let i=F5rows.findIndex(r=>r>=n2); if(i<0) i=F5rows.length-1; return F5[k][i]; }

/* ---------------- champs de réponse ---------------- */
let UID=0;
function tolOf(v,o){ if(o.tol!=null) return o.tol; const rel=o.rel!=null?o.rel:0.015, abs=o.abs!=null?o.abs:0.0015; return Math.max(abs, rel*Math.abs(v)); }
function numF(exp,o={}){
  const id='n'+(++UID);
  return { id, kind:'num', graded:o.graded!==false,
    html(){ return `<span class="fld"><input class="num" id="${id}" type="text" inputmode="decimal" autocomplete="off" aria-label="${esc(o.aria||'réponse')}" placeholder="${esc(o.ph||'')}"><span class="fb" id="${id}_fb"></span></span>`; },
    check(){ const el=document.getElementById(id), fb=document.getElementById(id+'_fb'); if(!el) return null;
      if(!this.graded){ el.classList.remove('ok','ko'); fb.textContent=''; return null; }
      const x=parseNum(el.value); const cands=o.accept||[exp];
      const ok=cands.some(v=>isFinite(x)&&Math.abs(x-v)<=tolOf(v,o));
      el.classList.toggle('ok',ok); el.classList.toggle('ko',!ok);
      fb.className='fb '+(ok?'ok':'ko'); fb.textContent=ok?'✓':'→ '+(o.show||ft(cands[0],o.d||4)); return ok; } };
}
function selF(opts,correct,o={}){
  const id='s'+(++UID);
  return { id, kind:'sel', graded:true,
    html(){ return `<span class="fld"><select id="${id}" aria-label="${esc(o.aria||'choix')}"><option value="">—</option>${opts.map((t,i)=>`<option value="${i}">${esc(t)}</option>`).join('')}</select><span class="fb" id="${id}_fb"></span></span>`; },
    check(){ const el=document.getElementById(id), fb=document.getElementById(id+'_fb'); if(!el) return null;
      const ok=el.value!==''&&Number(el.value)===correct;
      el.classList.toggle('ok',ok); el.classList.toggle('ko',!ok);
      fb.className='fb '+(ok?'ok':'ko'); fb.textContent=ok?'✓':'→ '+opts[correct]; return ok; } };
}
const YN=['Oui','Non'];
const DEC=['Rejet de H0','Non-rejet de H0','Étape non nécessaire'];

/* ---------------- monteur d'exercice ---------------- */
function mountEx(box, make, opt={}){
  const wrap=document.createElement('div'); wrap.className='card'; box.appendChild(wrap);
  const api={spec:null,result:null};
  function render(){
    const spec=make(); api.spec=spec; api.result=null;
    const pts=opt.pts!=null?opt.pts:spec.pts;
    const rows=spec.rows.map(r=>`<div class="step"><div class="lbl">${r.label}</div>${r.cells.map(c=>`<div><div class="h">${c.h||''}</div>${c.f.html()}</div>`).join('')}</div>`).join('');
    wrap.innerHTML=`<div class="row" style="justify-content:space-between"><h3>${spec.title}</h3>${pts!=null?`<span class="pill acc">${pts} pts</span>`:''}</div>
      ${spec.intro?`<div class="prose">${spec.intro}</div>`:''}
      ${spec.out?`<pre class="out">${esc(spec.out)}</pre>`:''}
      ${spec.after?`<div class="prose">${spec.after}</div>`:''}
      <div class="steps">${rows}</div>
      ${opt.exam?'':`<div class="row"><button class="btn" type="button" data-a="check">Vérifier</button><button class="btn ghost" type="button" data-a="sol">Voir le corrigé</button><button class="btn ghost" type="button" data-a="new">Nouvel énoncé</button><span class="scorebox" data-r="score"></span></div>`}
      <div class="sol" data-r="sol" hidden><h4>Corrigé</h4>${spec.sol}</div>`;
    if(!opt.exam){
      wrap.querySelector('[data-a=check]').onclick=()=>{ api.check(); };
      wrap.querySelector('[data-a=sol]').onclick=()=>{ api.reveal(); };
      wrap.querySelector('[data-a=new]').onclick=()=>{ render(); };
    }
  }
  api.check=function(){
    const fs=api.spec.rows.flatMap(r=>r.cells.map(c=>c.f));
    let got=0,max=0; fs.forEach(f=>{const r=f.check(); if(r!==null){max++; if(r) got++;}});
    const pts=opt.pts!=null?opt.pts:api.spec.pts;
    const sc=max?got/max*(pts||0):0;
    api.result={got,max,score:sc,pts:pts||0};
    const sb=wrap.querySelector('[data-r=score]'); if(sb) sb.textContent=`${got}/${max} réponses justes${pts?` · ${sc.toFixed(1)}/${pts} pts`:''}`;
    if(api.spec.key&&!opt.exam){ const d=S.get('drills',{}); const k=api.spec.key; d[k]=d[k]||{n:0,ok:0}; d[k].n++; if(got===max) d[k].ok++; S.set('drills',d); }
    return api.result;
  };
  api.reveal=function(){ wrap.querySelector('[data-r=sol]').hidden=false; };
  api.regen=render;
  render();
  return api;
}

/* ================= GÉNÉRATEURS ================= */
const steps=(a,b,s)=>{const r=[];for(let x=a;x<=b+1e-9;x+=s)r.push(rd(x,2));return r;};
const SIG2=[1,1,1,1,2,0.5,4];

/* ---- Exercice I ---- */
function genExo1(type){
  if(!type||type==='any') type=wpick([['arma11',40],['ma2',25],['ar2',15],['ar1',10],['ma1',10]]);
  const s2=pick(SIG2), cs=[0,0.1,0.16,0.2,0.3,0.4,0.5,1,1.2,2];
  const c=pick(cs);
  const nm=`ε<sub>t</sub> ~ NID(0, σ² = ${ft(s2)})`;
  const L=[], sol=[]; let eq='', rows=[];
  const corrRows=(g)=>{ // g = [γ0..γ3]
    const r=g.map(x=>x/g[0]);
    return r; };
  if(type==='arma11'){
    let phi,th; do{ phi=pick(steps(0.2,0.9,0.1))*(Math.random()<0.8?1:-1); th=pick(steps(0.1,0.9,0.1))*(Math.random()<0.5?1:-1);}while(Math.abs(phi+th)<0.1);
    eq=`x<sub>t</sub> = ${c?ft(c):''}${c?term(phi,'x<sub>t−1</sub>'):ft(phi)+'x<sub>t−1</sub>'} + ε<sub>t</sub>${term(th,'ε<sub>t−1</sub>')}`;
    const m=c/(1-phi), K=s2*(1+th*(phi+th));
    const g0=s2*(1+2*phi*th+th*th)/(1-phi*phi), g1=phi*g0+th*s2, g2=phi*g1, g3=phi*g2;
    const rho=[1,g1/g0,g2/g0,g3/g0];
    rows=[
      {label:`Racine du polynôme AR`,cells:[{f:numF(1/phi,{rel:0.005,abs:0.002})}]},
      {label:`Module de la racine du polynôme MA`,cells:[{f:numF(1/Math.abs(th),{rel:0.005,abs:0.002})}]},
      {label:`Stationnaire ?`,cells:[{f:selF(YN,0)}]},
      {label:`Inversible ?`,cells:[{f:selF(YN,0)}]},
      {label:`E(x<sub>t</sub>)`,cells:[{f:numF(m)}]},
      {label:`γ(0) = V(x<sub>t</sub>)`,cells:[{f:numF(g0)}]},
      {label:`γ(1), γ(2)`,cells:[{f:numF(g1)},{f:numF(g2)}]},
      {label:`ρ(1), ρ(2), ρ(3)`,cells:[{f:numF(rho[1])},{f:numF(rho[2])},{f:numF(rho[3])}]}];
    sol.push(`<p>(1 ${phi<0?'+':'−'} ${ft(Math.abs(phi))}L)x<sub>t</sub> = ${ft(c)} + (1 ${th<0?'−':'+'} ${ft(Math.abs(th))}L)ε<sub>t</sub>.</p>`,
      `<p><b>Stationnarité</b> : racine de A(z) = 1/${ft(phi)} = ${fx(1/phi)}, module &gt; 1 ⇒ stationnaire. <b>Inversibilité</b> : racine de B(z) : z = −1/${ft(th)} = ${fx(-1/th)}, module ${fx(1/Math.abs(th))} &gt; 1 ⇒ inversible.</p>`,
      `<p><b>Espérance</b> : m = ${ft(c)} + ${ft(phi)}m ⇒ m = ${ft(c)}/(1 − ${ft(phi)}) = <b>${fx(m)}</b>.</p>`,
      `<p>Processus centré : x<sub>t</sub> = ${ft(phi)}x<sub>t−1</sub> + ε<sub>t</sub>${term(th,'ε<sub>t−1</sub>')}. Remarque : E(x<sub>t</sub>ε<sub>t−1</sub>) = (φ + θ)σ² = ${fx((phi+th)*s2)}.</p>`,
      `<p>γ(0) = φγ(1) + σ² + θ(φ + θ)σ² = ${ft(phi)}γ(1) + ${fx(K)}</p><p>γ(1) = φγ(0) + θσ² = ${ft(phi)}γ(0)${term(rd(th*s2,4),'')}</p>`,
      `<p>En substituant : γ(0)(1 − ${fx(phi*phi)}) = ${fx(phi*th*s2)} + ${fx(K)} ⇒ <b>γ(0) = ${fx(g0)}</b> ; <b>γ(1) = ${fx(g1)}</b> ; γ(2) = φγ(1) = ${fx(g2)} ; γ(3) = φγ(2) = ${fx(g3)}.</p>`,
      `<p><b>ρ(1) = ${fx(rho[1])}, ρ(2) = ${fx(rho[2])}, ρ(3) = ${fx(rho[3])}</b>.</p>`,
      `<p class="small muted">Contrôle : γ(0) = σ²(1 + 2φθ + θ²)/(1 − φ²) ; ρ(h) = φρ(h−1) pour h ≥ 2.</p>`);
  } else if(type==='ma2'){
    let t1,t2,R; do{ t1=pick(steps(0.1,0.9,0.1))*(Math.random()<0.6?-1:1); t2=pick(steps(0.05,0.5,0.05))*(Math.random()<0.6?1:-1); R=roots2(t2,t1,1);}while(Math.min(...R.mod)<1.15);
    eq=`x<sub>t</sub> = ${c?ft(c)+' + ':''}ε<sub>t</sub>${term(t1,'ε<sub>t−1</sub>')}${term(t2,'ε<sub>t−2</sub>')}`;
    const g0=s2*(1+t1*t1+t2*t2), g1=s2*(t1+t1*t2), g2=s2*t2;
    const mmin=Math.min(...R.mod);
    rows=[
      {label:`Plus petit module des racines du polynôme MA`,cells:[{f:numF(mmin,{rel:0.01,abs:0.003})}]},
      {label:`Stationnaire ?`,cells:[{f:selF(YN,0)}]},
      {label:`Inversible ?`,cells:[{f:selF(YN,0)}]},
      {label:`E(x<sub>t</sub>)`,cells:[{f:numF(c)}]},
      {label:`γ(0), γ(1), γ(2), γ(3)`,cells:[{f:numF(g0)},{f:numF(g1)},{f:numF(g2)},{f:numF(0)}]},
      {label:`ρ(1), ρ(2), ρ(3)`,cells:[{f:numF(g1/g0)},{f:numF(g2/g0)},{f:numF(0)}]}];
    const rt=R.real?`Δ = ${fx(t1*t1)} − 4×${ft(t2)} = ${fx(R.D)} &gt; 0 ; z = (${fx(-t1)} ± ${fx(Math.sqrt(R.D))})/${fx(2*t2)} → ${fx(R.z[0])} et ${fx(R.z[1])}`:`Δ = ${fx(R.D)} &lt; 0 : racines complexes de module √(1/θ₂) = ${fx(R.mod[0])}`;
    sol.push(`<p>x<sub>t</sub> = ${ft(c)} + (1${term(t1,'L')}${term(t2,'L²')})ε<sub>t</sub>. Un MA(2) est <b>stationnaire par construction</b>.</p>`,
      `<p>Racines de ${ft(t2)}z² ${t1<0?'−':'+'} ${ft(Math.abs(t1))}z + 1 = 0 : ${rt}. Modules &gt; 1 ⇒ <b>inversible</b>.</p>`,
      `<p><b>E(x<sub>t</sub>) = ${ft(c)}</b> (les ε sont centrés).</p>`,
      `<p>γ(0) = σ²(1 + θ₁² + θ₂²) = ${ft(s2)}×(1 + ${fx(t1*t1)} + ${fx(t2*t2)}) = <b>${fx(g0)}</b></p>`,
      `<p>γ(1) = σ²(θ₁ + θ₁θ₂) = ${ft(s2)}×(${ft(t1)} + ${fx(t1*t2)}) = <b>${fx(g1)}</b> ; γ(2) = σ²θ₂ = <b>${fx(g2)}</b> ; γ(3) = <b>0</b>.</p>`,
      `<p><b>ρ(1) = ${fx(g1/g0)}, ρ(2) = ${fx(g2/g0)}, ρ(3) = 0</b>.</p>`);
  } else if(type==='ar1'){
    const phi=pick(steps(0.2,0.9,0.1))*(Math.random()<0.75?1:-1);
    eq=`x<sub>t</sub> = ${c?ft(c):''}${c?term(phi,'x<sub>t−1</sub>'):ft(phi)+'x<sub>t−1</sub>'} + ε<sub>t</sub>`;
    const m=c/(1-phi), g0=s2/(1-phi*phi);
    rows=[
      {label:`Racine du polynôme AR`,cells:[{f:numF(1/phi,{rel:0.005,abs:0.002})}]},
      {label:`Stationnaire ?`,cells:[{f:selF(YN,0)}]},
      {label:`E(x<sub>t</sub>)`,cells:[{f:numF(m)}]},
      {label:`γ(0), γ(1)`,cells:[{f:numF(g0)},{f:numF(phi*g0)}]},
      {label:`ρ(1), ρ(2), ρ(3)`,cells:[{f:numF(phi)},{f:numF(phi*phi)},{f:numF(phi**3)}]}];
    sol.push(`<p>(1 ${phi<0?'+':'−'} ${ft(Math.abs(phi))}L)x<sub>t</sub> = ${ft(c)} + ε<sub>t</sub>. Racine 1/${ft(phi)} = ${fx(1/phi)}, module &gt; 1 ⇒ stationnaire. Un AR est toujours inversible.</p>`,
      `<p>m = ${ft(c)}/(1 − ${ft(phi)}) = <b>${fx(m)}</b>.</p>`,
      `<p>γ(0) = φ²γ(0) + σ² ⇒ γ(0) = ${ft(s2)}/(1 − ${fx(phi*phi)}) = <b>${fx(g0)}</b> ; γ(1) = φγ(0) = ${fx(phi*g0)}.</p>`,
      `<p>ρ(h) = φ<sup>h</sup> : <b>${fx(phi)}, ${fx(phi*phi)}, ${fx(phi**3)}</b>.</p>`);
  } else if(type==='ar2'){
    let p1,p2,R; do{ p1=pick(steps(-0.9,1.3,0.1)); p2=pick(steps(-0.8,0.4,0.05)); R=(p2!==0&&p1!==0)?roots2(-p2,-p1,1):null;}while(!R||Math.min(...R.mod)<1.15);
    eq=`x<sub>t</sub> = ${c?ft(c):''}${c?term(p1,'x<sub>t−1</sub>'):ft(p1)+'x<sub>t−1</sub>'}${term(p2,'x<sub>t−2</sub>')} + ε<sub>t</sub>`;
    const m=c/(1-p1-p2), r1=p1/(1-p2), r2=p1*r1+p2, r3=p1*r2+p2*r1, g0=s2/(1-p1*r1-p2*r2);
    rows=[
      {label:`Plus petit module des racines du polynôme AR`,cells:[{f:numF(Math.min(...R.mod),{rel:0.01,abs:0.003})}]},
      {label:`Stationnaire ?`,cells:[{f:selF(YN,0)}]},
      {label:`E(x<sub>t</sub>)`,cells:[{f:numF(m)}]},
      {label:`ρ(1), ρ(2), ρ(3)`,cells:[{f:numF(r1)},{f:numF(r2)},{f:numF(r3)}]},
      {label:`γ(0) = V(x<sub>t</sub>)`,cells:[{f:numF(g0)}]}];
    const rt=R.real?`Δ = ${fx(R.D)} &gt; 0, racines ${fx(R.z[0])} et ${fx(R.z[1])}`:`Δ = ${fx(R.D)} &lt; 0, racines complexes de module √(1/|φ₂|) = ${fx(R.mod[0])}`;
    sol.push(`<p>(1${term(-p1,'L')}${term(-p2,'L²')})x<sub>t</sub> = ${ft(c)} + ε<sub>t</sub>. Racines de ${ft(-p2)}z² ${-p1<0?'−':'+'} ${ft(Math.abs(p1))}z + 1 : ${rt}. Modules &gt; 1 ⇒ <b>stationnaire</b>.</p>`,
      `<p>m = ${ft(c)}/(1 − ${ft(p1)} − ${ft(p2)}) = <b>${fx(m)}</b>.</p>`,
      `<p>Yule-Walker : ρ(1) = φ₁ + φ₂ρ(1) ⇒ ρ(1) = φ₁/(1 − φ₂) = <b>${fx(r1)}</b> ; ρ(2) = φ₁ρ(1) + φ₂ = <b>${fx(r2)}</b> ; ρ(3) = φ₁ρ(2) + φ₂ρ(1) = <b>${fx(r3)}</b>.</p>`,
      `<p>γ(0) = φ₁γ(1) + φ₂γ(2) + σ² ⇒ γ(0) = σ²/(1 − φ₁ρ(1) − φ₂ρ(2)) = <b>${fx(g0)}</b>.</p>`);
  } else { // ma1
    const th=pick(steps(0.1,0.9,0.1))*(Math.random()<0.5?1:-1);
    eq=`x<sub>t</sub> = ${c?ft(c)+' + ':''}ε<sub>t</sub>${term(th,'ε<sub>t−1</sub>')}`;
    const g0=s2*(1+th*th), g1=th*s2;
    rows=[
      {label:`Module de la racine du polynôme MA`,cells:[{f:numF(1/Math.abs(th),{rel:0.005,abs:0.002})}]},
      {label:`Inversible ?`,cells:[{f:selF(YN,0)}]},
      {label:`E(x<sub>t</sub>)`,cells:[{f:numF(c)}]},
      {label:`γ(0), γ(1)`,cells:[{f:numF(g0)},{f:numF(g1)}]},
      {label:`ρ(1), ρ(2)`,cells:[{f:numF(g1/g0)},{f:numF(0)}]}];
    sol.push(`<p>MA(1) : stationnaire par construction. Racine de 1${term(th,'z')} : z = ${fx(-1/th)}, module &gt; 1 ⇒ inversible.</p>`,
      `<p>E(x<sub>t</sub>) = <b>${ft(c)}</b>. γ(0) = σ²(1 + θ²) = <b>${fx(g0)}</b> ; γ(1) = θσ² = <b>${fx(g1)}</b> ; γ(h) = 0 pour h ≥ 2.</p>`,
      `<p><b>ρ(1) = θ/(1 + θ²) = ${fx(g1/g0)}</b>, ρ(2) = 0.</p>`);
  }
  const names={arma11:'ARMA(1,1)',ma2:'MA(2)',ar1:'AR(1)',ar2:'AR(2)',ma1:'MA(1)'};
  return {key:'exo1', pts:5, title:`Exercice : processus ${names[type]}`,
    intro:`<p>Soit le processus <span class="m">${eq}</span>, avec ${nm}.</p><p class="small muted">1. Stationnarité et inversibilité · 2. E(x<sub>t</sub>) · 3. Variance et autocorrélations. Réponses à 4 décimales.</p>`,
    rows, sol:sol.join('')};
}

/* ---- ADF séquentiel ---- */
const NATURES=[`TS : stationnaire autour d'une tendance déterministe`,`I(1) + constante + tendance (stop au modèle [3])`,`DS avec dérive (I(1) + constante)`,`Stationnaire autour d'une constante (I(0) + c)`,`DS sans dérive (I(1), marche aléatoire)`,`Stationnaire de moyenne nulle (I(0))`];
const SERIES=[['lrigs','log du nombre de forages'],['l_oil','log du prix du pétrole'],['l_wre','log de l\'indice des énergies renouvelables'],['l_cpi','log de l\'indice des prix'],['l_gdp','log du PIB'],['u','taux de chômage'],['l_cac','log du CAC 40'],['l_gas','log du prix du gaz'],['l_ipi','log de la production industrielle'],['r10','taux d\'intérêt à 10 ans']];
function genADF(){
  const sc=wpick([['dsnd',45],['dsd',18],['ts',14],['i0c',10],['i1ct',7],['i0',6]]);
  const [nm,desc]=pick(SERIES), T=ri(110,330), k=ri(1,4);
  const sg=()=>Math.random()<0.5?-1:1;
  let t3,tb,t2,tc,t1;
  const NR3=()=>rnd(-2.95,-0.4), R3=()=>rnd(-6.2,-3.75);
  t3=(sc==='ts'||sc==='i0c')?R3():NR3();
  if(sc==='ts') tb=sg()*rnd(2.3,5); else if(sc==='i0c') tb=sg()*rnd(0.05,1.6); else if(sc==='i1ct') tb=sg()*rnd(3.45,5); else tb=sg()*rnd(0.05,2.75);
  t2=sc==='i0c'?rnd(-5.5,-3.25):rnd(-2.55,-0.2);
  if(sc==='dsd') tc=rnd(3.15,4.8); else if(sc==='i0c') tc=sg()*rnd(2.3,4.5); else tc=sg()*rnd(0.05,2.55);
  t1=sc==='i0'?rnd(-4.2,-2.3):rnd(-1.6,1.4);
  const R=x=>rd(x,3);
  t3=R(t3);tb=R(tb);t2=R(t2);tc=R(tc);t1=R(t1);
  const lagRows=(n)=>{const a=[];for(let j=1;j<=n;j++){const se=rnd(0.05,0.12),t=sg()*rnd(0.4,9);a.push([n===1?'z.diff.lag':'z.diff.lag'+j,t*se,se,t]);}return a;};
  const lr=lagRows(k);
  const line=r=>r[0].padEnd(13)+[fR(r[1]),fR(r[2]),r[3].toFixed(3)].map(v=>v.padStart(13)).join('')+'\n';
  const head=' '.repeat(13)+['Estimate','Std. Error','t value'].map(h=>h.padStart(13)).join('')+'\n';
  const b=(t,lo,hi)=>{const se=rnd(lo,hi);return [t*se,se,t];};
  const lag3=[...lr.map(r=>[r[0],r[1]*rnd(0.95,1.05),r[2],r[3]])], lag2=lr, lag1=lr.map(r=>[r[0],r[1]*rnd(0.97,1.03),r[2],r[3]]);
  const out=`Test regression trend : modèle avec tendance déterministe\nlm(formula = z.diff ~ z.lag.1 + 1 + tt + z.diff.lag)\n`+head+line(['(Intercept)',...b(rd(rnd(-2,3),3),0.01,0.12)])+line(['z.lag.1',...b(t3,0.002,0.03)])+line(['tt',...b(tb,2e-5,2e-4)])+lag3.map(r=>line([r[0],r[1],r[2],rd(r[1]/r[2],3)])).join('')+
   `\nTest regression drift : modèle avec constante\nlm(formula = z.diff ~ z.lag.1 + 1 + z.diff.lag)\n`+head+line(['(Intercept)',...b(tc,0.01,0.12)])+line(['z.lag.1',...b(t2,0.002,0.03)])+lag2.map(line).join('')+
   `\nTest regression none : modèle sans constante\nlm(formula = z.diff ~ z.lag.1 - 1 + z.diff.lag)\n`+head+line(['z.lag.1',...b(t1,0.0002,0.004)])+lag1.map(r=>line([r[0],r[1],r[2],rd(r[1]/r[2],3)])).join('');
  // chemin correct
  const rej3=t3<-3.44, bSig=rej3?Math.abs(tb)>1.96:Math.abs(tb)>3.13;
  const need={m3:true,b:true,m2:false,c:false,m1:false}; let nat;
  if(bSig){ nat=rej3?0:1; }
  else { need.m2=true; need.c=true; const rej2=t2<-2.885; const cSig=rej2?Math.abs(tc)>1.96:Math.abs(tc)>2.85;
    if(cSig){ nat=rej2?3:2; } else { need.m1=true; nat=t1<-1.95?5:4; } }
  const rej2=t2<-2.885;
  const ND=2;
  const rowDec=(needed,cond)=>needed?(cond?0:1):ND;
  const thr3=[-3.45,-3.43,-3.44], thrb=rej3?[1.96]:[3.14,3.12,3.13], thr2=[-2.89,-2.88], thrc=rej2?[1.96]:[2.86,2.84,2.85], thr1=[-1.95];
  const DECb=['Coefficient significatif','Non significatif','Étape non nécessaire'];
  const nf=(v,needed,acc,show)=>numF(v,{graded:needed,accept:acc,tol:0.006,show});
  const rows=[
    {label:`Modèle [3] · racine unitaire`,cells:[{h:'t_ADF',f:nf(t3,true)},{h:'Seuil 5 %',f:nf(thr3[0],true,thr3,thr3.slice(0,2).map(v=>ft(v,2)).join(' ou '))},{h:'Décision',f:selF(DEC,rowDec(true,rej3))}]},
    {label:`Modèle [3] · tendance b`,cells:[{h:'t_b',f:nf(tb,true,[tb,Math.abs(tb)])},{h:'Seuil 5 %',f:nf(thrb[0],true,thrb,thrb.slice(0,2).map(v=>ft(v,2)).join(' ou '))},{h:'Décision',f:selF(DECb,bSig?0:1)}]},
    {label:`Modèle [2] · racine unitaire`,cells:[{h:'t_ADF',f:nf(t2,need.m2)},{h:'Seuil 5 %',f:nf(thr2[0],need.m2,thr2,'−2.89 ou −2.88')},{h:'Décision',f:selF(DEC,rowDec(need.m2,rej2))}]},
    {label:`Modèle [2] · constante c`,cells:[{h:'t_c',f:nf(tc,need.c,[tc,Math.abs(tc)])},{h:'Seuil 5 %',f:nf(thrc[0],need.c,thrc,thrc.slice(0,2).map(v=>ft(v,2)).join(' ou '))},{h:'Décision',f:selF(DECb,need.c?(Math.abs(tc)>(rej2?1.96:2.85)?0:1):2)}]},
    {label:`Modèle [1] · racine unitaire`,cells:[{h:'t_ADF',f:nf(t1,need.m1)},{h:'Seuil 5 %',f:nf(-1.95,need.m1,thr1,'−1.95')},{h:'Décision',f:selF(DEC,rowDec(need.m1,t1<-1.95))}]},
    {label:`<b>Nature de la série</b>`,cells:[{f:selF(NATURES,nat)}]}];
  const s=[];
  s.push(`<p>T = ${T} : on lit les seuils aux lignes T = 100 et T = 250 de la table de Dickey-Fuller.</p>`);
  s.push(`<p><b>Modèle [3]</b>. H<sub>0</sub> : ρ = 0 contre H<sub>1</sub> : ρ &lt; 0. t<sub>ADF</sub> = ${fx(t3,3)} ${rej3?'&lt;':'&gt;'} −3.45 (−3.43) : ${rej3?'<b>rejet</b> de la racine unitaire':'non-rejet de la racine unitaire'}.</p>`);
  s.push(`<p>Tendance : H<sub>0</sub> : b = 0 contre b ≠ 0. t<sub>b</sub> = ${fx(tb,3)} ; ${rej3?'RU rejetée ⇒ seuil de Student 1.96':'RU non rejetée ⇒ table de DF des t<sub>b</sub> : 3.14 (3.12)'}. ${bSig?'|t<sub>b</sub>| dépasse le seuil : b significative, <b>on s\'arrête</b>.':'|t<sub>b</sub>| sous le seuil : b non significative, on passe au modèle [2].'}</p>`);
  if(need.m2){
    s.push(`<p><b>Modèle [2]</b>. t<sub>ADF</sub> = ${fx(t2,3)} ${rej2?'&lt;':'&gt;'} −2.89 (−2.88) : ${rej2?'<b>rejet</b> de la RU':'non-rejet de la RU'}.</p>`);
    const cS=Math.abs(tc)>(rej2?1.96:2.85);
    s.push(`<p>Constante : t<sub>c</sub> = ${fx(tc,3)} ; ${rej2?'seuil de Student 1.96':'seuil DF des t<sub>c</sub> 2.86 (2.84)'}. ${cS?'c significative : <b>on s\'arrête</b>.':'c non significative : modèle [1].'}</p>`);
  }
  if(need.m1) s.push(`<p><b>Modèle [1]</b>. t<sub>ADF</sub> = ${fx(t1,3)} ${t1<-1.95?'&lt;':'&gt;'} −1.95 : ${t1<-1.95?'<b>rejet</b> de la RU':'non-rejet de la RU'}.</p>`);
  s.push(`<p class="note good">Conclusion : <b>${NATURES[nat]}</b>.</p>`);
  return {key:'adf',pts:3,title:`ADF séquentiel sur ${nm}`,intro:`<p>Série ${nm} (${desc}), T = ${T} observations, ${k} retard${k>1?'s':''} retenu${k>1?'s':''} par AIC. z représente ${nm}, z.lag.1 = ${nm}<sub>t−1</sub>, tt la tendance. Applique la stratégie séquentielle à 5 % ; marque « Étape non nécessaire » pour les tests qu'on ne fait pas.</p>`,out,rows,sol:s.join('')};
}

/* ---- KPSS ---- */
function genKPSS(){
  const type=Math.random()<0.75?'mu':'tau'; const cv=type==='mu'?[0.347,0.463,0.574,0.739]:[0.119,0.146,0.176,0.216];
  const onDiff=Math.random()<0.65, stat_ok=Math.random()<0.75;
  const stat=rd(stat_ok?rnd(0.02,cv[1]*0.8):rnd(cv[1]*1.25,cv[3]*2.2),4);
  const [nm]=pick(SERIES); const ser=onDiff?'d_'+nm:nm; const lags=ri(3,6);
  const out=`#######################\n# KPSS Unit Root Test #\n#######################\n\nTest is of type: ${type} with ${lags} lags.\n\nValue of test-statistic is: ${stat}\n\nCritical value for a significance level of:\n                10pct  5pct 2.5pct  1pct\ncritical values ${cv.map(v=>v.toFixed(3)).join(' ')}`;
  const rej=stat>cv[1];
  const CONC=[`${nm} est I(1) : une différenciation suffit`,`${nm} est au moins I(2) : la différence première n'est pas stationnaire`,`${nm} est stationnaire${type==='tau'?' autour d\'une tendance':''} (I(0))`,`${nm} n'est pas stationnaire (au moins I(1))`];
  const conc=onDiff?(rej?1:0):(rej?3:2);
  const rows=[
    {label:`Hypothèse nulle H<sub>0</sub>`,cells:[{f:selF([`${ser} est stationnaire`,`${ser} a une racine unitaire`,`les résidus sont normaux`],0)}]},
    {label:`Statistique de test`,cells:[{f:numF(stat,{tol:0.0006})}]},
    {label:`Seuil à 5 %`,cells:[{f:numF(cv[1],{tol:0.0006})}]},
    {label:`Décision`,cells:[{f:selF(['Rejet de H0','Non-rejet de H0'],rej?0:1)}]},
    {label:`Conclusion`,cells:[{f:selF(CONC,conc)}]}];
  const sol=`<p>KPSS : H<sub>0</sub> : ${ser} stationnaire${type==='tau'?' autour d\'une tendance':' (autour d\'une constante)'} ; H<sub>1</sub> : non stationnaire. Type ${type} ⇒ seuil 5 % = ${cv[1]}.</p><p>LM = ${stat} ${rej?'&gt;':'&lt;'} ${cv[1]} : ${rej?'<b>rejet</b> de la stationnarité':'<b>non-rejet</b> de la stationnarité'}.</p><p class="note good">${CONC[conc]}.</p>`;
  return {key:'kpss',pts:1,title:`Test KPSS sur ${ser}`,intro:`<p>On applique le test KPSS ${type==='mu'?'avec une constante':'avec constante et tendance'} à ${onDiff?`la différence première ${ser} = ${nm}<sub>t</sub> − ${nm}<sub>t−1</sub>`:`la série en niveau ${nm}`}.</p>`,out,rows,sol};
}

/* ---- Validation ARMA ---- */
function genValid(){
  const mt=wpick([['ar1',30],['arma11',30],['ma1',15],['ar2',25]]);
  const T=ri(150,420), nm=pick(['d_lrigs','r_wre','d_l_oil','d_lgdp','r_cac','d_u','d_lipi']);
  const coefs=[]; // [name, est, se]
  const nonsig=Math.random()<0.22;
  const mk=(name,lo,hi)=>{ let est=pick([-1,1])*rnd(lo,hi); const se=rnd(0.03,0.09); coefs.push([name,rd(est,4),rd(se,4)]); };
  let p=0,q=0;
  if(mt==='ar1'){p=1; mk('ar1',0.12,0.85); coefs[0][1]=Math.abs(coefs[0][1])*(Math.random()<0.85?1:-1);}
  if(mt==='ma1'){q=1; mk('ma1',0.15,0.85);}
  if(mt==='arma11'){p=1;q=1; mk('ar1',0.3,0.9); coefs[0][1]=Math.abs(coefs[0][1]); mk('ma1',0.15,0.8);}
  if(mt==='ar2'){p=2; let a,b,R; do{a=rd(rnd(-0.6,1.1),3);b=rd(rnd(-0.5,0.3),3);R=roots2(-b,-a,1);}while(Math.abs(b)<0.06||Math.min(...R.mod)<1.2); coefs.push(['ar1',a,rd(rnd(0.05,0.09),4)],['ar2',b,rd(rnd(0.05,0.09),4)]);}
  if(nonsig){ const i=coefs.length-1; coefs[i][1]=rd(coefs[i][2]*rnd(0.2,1.5)*pick([-1,1]),4); }
  // pas de racine trop proche de 1 / MA non inversible
  coefs.forEach(cf=>{ if(Math.abs(cf[1])>0.95) cf[1]=rd(0.9*Math.sign(cf[1]),4); if(Math.abs(cf[1])<0.005) cf[1]=0.0123; });
  const sig2=sig(rnd(0.0005,0.05),4), ll=rd(rnd(100,700),2), aic=rd(-2*ll+2*(p+q+1),2);
  let out=`Series: ${nm}\nARIMA(${p},0,${q}) with zero mean\n\nCoefficients:\n      ${coefs.map(c=>c[0].padStart(8)).join('')}\n      ${coefs.map(c=>c[1].toFixed(4).padStart(8)).join('')}\ns.e.  ${coefs.map(c=>c[2].toFixed(4).padStart(8)).join('')}\n\nsigma^2 = ${sig2}:  log likelihood = ${ll}\nAIC=${aic}   AICc=${rd(aic+0.1,2)}   BIC=${rd(aic+(p+q)*Math.log(T)-2*(p+q)+3,2)}`;
  let rootsTxt='';
  if(mt==='ar2'){ const a=coefs[0][1],b=coefs[1][1],R=roots2(-b,-a,1); rootsTxt=R.real?`Racines AR (gretl) : ${fx(R.z[0])} et ${fx(R.z[1])} ; modules ${fx(R.mod[0])} et ${fx(R.mod[1])}`:`Racines AR (gretl) : ${fx(R.re)} ± ${fx(Math.abs(R.im))}i ; module ${fx(R.mod[0])}`; }
  const k=pick([10,10,12,15,20]), df=k-p-q, lbRej=Math.random()<0.25;
  const Q=rd(lbRej?rnd(CHI5[df]*1.15,CHI5[df]*1.9):rnd(CHI5[df]*0.2,CHI5[df]*0.85),4);
  const doArch=Math.random()<0.55, qa=pick([1,2,2,4,5]), archRej=Math.random()<0.55;
  const archS=rd(archRej?rnd(CHI5[qa]*1.3,CHI5[qa]*6):rnd(CHI5[qa]*0.1,CHI5[qa]*0.8),3);
  const jbRej=Math.random()<0.7, jb=rd(jbRej?rnd(8,600):rnd(0.3,5.2),3);
  let after=`<p>Test de Ljung-Box sur les résidus jusqu'à l'ordre ${k} : <b>Q*(${k}) = ${Q}</b>.</p>`;
  if(rootsTxt) after+=`<p>${rootsTxt}.</p>`;
  if(doArch) after+=`<pre class="out">ARCH LM-test; Null hypothesis: no ARCH effects\ndata:  fit$residuals\nChi-squared = ${archS}, df = ${qa}</pre>`;
  else after+=`<p>Test de Jarque-Bera sur les résidus : <b>JB = ${jb}</b>.</p>`;
  const rows=[];
  coefs.forEach(cf=>{ const t=cf[1]/cf[2]; rows.push({label:`${cf[0]} : t-stat et significativité à 5 %`,cells:[{h:'t',f:numF(t,{rel:0.01,abs:0.02})},{h:'Significatif ?',f:selF(YN,Math.abs(t)>1.96?0:1)}]}); });
  const sl=[]; coefs.forEach(cf=>{const t=cf[1]/cf[2]; sl.push(`${cf[0]} : t = ${fx(cf[1])}/${fx(cf[2])} = ${fx(t,3)} ${Math.abs(t)>1.96?'&gt; 1.96 : significatif':'&lt; 1.96 : <b>non significatif</b>'}`);});
  let rootSol='';
  if(mt==='ar1'||mt==='arma11'){ const ph=coefs[0][1]; rows.push({label:`Racine du polynôme AR (1/φ)`,cells:[{f:numF(1/ph,{rel:0.01,abs:0.01})}]}); rootSol+=`Racine AR : 1/${ft(ph)} = ${fx(1/ph)}, module &gt; 1 : stationnaire. `; }
  if(mt==='ma1'||mt==='arma11'){ const th=coefs[coefs.length-1][1]; rows.push({label:`Module de la racine MA (1/|θ|)`,cells:[{f:numF(1/Math.abs(th),{rel:0.01,abs:0.01})}]}); rootSol+=`Racine MA : −1/${ft(th)} = ${fx(-1/th)}, module &gt; 1 : inversible. `; }
  if(mt==='ar2'){ const Rr=roots2(-coefs[1][1],-coefs[0][1],1), st=Math.min(...Rr.mod)>1; rows.push({label:`Condition de stationnarité satisfaite ?`,cells:[{f:selF(YN,st?0:1)}]}); rootSol+=st?`Modules des racines &gt; 1 : stationnaire. `:`Une racine est de module &lt; 1 : la condition de stationnarité n'est pas satisfaite. `; }
  rows.push({label:`Ljung-Box : degrés de liberté`,cells:[{f:numF(df,{tol:0.01})}]});
  rows.push({label:`Ljung-Box : seuil 5 % et décision`,cells:[{h:'Seuil',f:numF(CHI5[df],{tol:0.006})},{h:'Décision',f:selF(['Rejet : résidus autocorrélés','Non-rejet : pas d\'autocorrélation'],lbRej?0:1)}]});
  let extraSol='';
  if(doArch){
    rows.push({label:`ARCH : loi et seuil 5 %`,cells:[{h:'ddl du χ²',f:numF(qa,{tol:0.01})},{h:'Seuil',f:numF(CHI5[qa],{tol:0.006})}]});
    rows.push({label:`ARCH : décision et conséquence`,cells:[{h:'Décision',f:selF(['Effet ARCH','Pas d\'effet ARCH'],archRej?0:1)},{h:'Conséquence',f:selF(['Estimer un GARCH(1,1)','Ajouter un ordre p ou q','Rien à faire'],archRej?0:2)}]});
    extraSol=`<p><b>ARCH</b> : régression ε̂²<sub>t</sub> sur ε̂²<sub>t−1</sub>, …, ε̂²<sub>t−${qa}</sub> ; H<sub>0</sub> : α<sub>1</sub> = … = α<sub>${qa}</sub> = 0. LM = T·R² → χ²(${qa}), seuil ${CHI5[qa]}. ${archS} ${archRej?'&gt;':'&lt;'} ${CHI5[qa]} : ${archRej?'effet ARCH, on peut modéliser la variance par un GARCH(1,1)':'pas d\'effet ARCH'}.</p>`;
  } else {
    rows.push({label:`Jarque-Bera : seuil 5 % et décision`,cells:[{h:'Seuil',f:numF(5.991,{tol:0.012})},{h:'Décision',f:selF(['Rejet de la normalité','Non-rejet de la normalité'],jbRej?0:1)}]});
    rows.push({label:`Jarque-Bera : conséquence`,cells:[{f:selF(['IC de prévision ±1.96σ non fiables, modèle conservé','Changer de modèle ARMA','Rien à signaler'],jbRej?0:2)}]});
    extraSol=`<p><b>Jarque-Bera</b> : H<sub>0</sub> : S = 0 et K = 3 ; JB → χ²(2), seuil 5.99. ${jb} ${jbRej?'&gt;':'&lt;'} 5.99 : ${jbRej?'rejet de la normalité. On garde le modèle mais les intervalles de prévision gaussiens sont trop étroits.':'normalité non rejetée.'}</p>`;
  }
  const anyNS=coefs.some(cf=>Math.abs(cf[1]/cf[2])<=1.96);
  const verdict=lbRej?2:(anyNS?1:0);
  rows.push({label:`<b>Le modèle est-il validé ?</b>`,cells:[{f:selF(['Oui, modèle validé','Non : coefficient non significatif, réestimer un modèle plus petit','Non : résidus autocorrélés, ajouter un ordre p ou q'],verdict)}]});
  const sol=`<p>${sl.join('<br>')}</p><p>${rootSol}</p><p><b>Ljung-Box</b> : H<sub>0</sub> : ρ(1) = … = ρ(${k}) = 0 ; Q* → χ²(${k} − ${p} − ${q}) = χ²(${df}), seuil 5 % = ${CHI5[df]}. ${Q} ${lbRej?'&gt;':'&lt;'} ${CHI5[df]} : ${lbRej?'<b>rejet</b>, résidus autocorrélés':'non-rejet, résidus non autocorrélés'}.</p>${extraSol}<p class="note good">Verdict : ${['modèle validé.','un coefficient n\'est pas significatif : réestimer sans lui.','les résidus sont autocorrélés : chercher un autre ARMA (ordre supplémentaire significatif).'][verdict]}</p>`;
  return {key:'valid',pts:3,title:`Validation d'un ARMA(${p},${q}) estimé sur ${nm}`,intro:`<p>Les critères d'information retiennent un ARMA(${p},${q}) sans constante pour ${nm} (T = ${T}).</p>`,out,after,rows,sol};
}

/* ---- Prévisions ---- */
function genPrev(){
  const ty=wpick([['arma11',35],['ar2log',25],['ma2',20],['ar1c',20]]);
  const rows=[]; let intro='', sol='', title='';
  const r4=x=>rd(x,4);
  if(ty==='arma11'){
    const phi=rd(rnd(0.3,0.9),4), th=rd(pick([-1,1])*rnd(0.2,0.8),4);
    const x0=r4(rnd(-0.03,0.03)), e0=r4(rnd(-0.04,0.04)), xm=r4(rnd(-0.03,0.03)), em=r4(rnd(-0.04,0.04));
    const T=ri(120,300);
    const f=[]; f[1]=phi*x0+th*e0; for(let h=2;h<=4;h++) f[h]=phi*f[h-1];
    const obs=[0,1,2,3,4].map(()=>r4(rnd(-0.035,0.035)));
    const ea=[1,2,3,4].map(h=>obs[h]-f[h]), naivePrev=[x0,obs[1],obs[2],obs[3]], en=[1,2,3,4].map(h=>obs[h]-naivePrev[h-1]);
    const mae=ea.reduce((s,v)=>s+Math.abs(v),0)/4, maen=en.reduce((s,v)=>s+Math.abs(v),0)/4;
    title=`Prévisions d'un ARMA(1,1) et comparaison avec la prévision naïve`;
    intro=`<p>Modèle estimé (R) : <span class="m">x<sub>t</sub> = ${ft(phi)}x<sub>t−1</sub> + e<sub>t</sub>${term(th,'e<sub>t−1</sub>')}</span>, estimé sur t = 1, …, ${T}.</p>
    <div class="tbl-wrap"><table><tr><th>t</th><th>x<sub>t</sub></th><th>ê<sub>t</sub></th></tr><tr><td>${T-1}</td><td class="num">${fx(xm)}</td><td class="num">${fx(em)}</td></tr><tr><td>${T}</td><td class="num">${fx(x0)}</td><td class="num">${fx(e0)}</td></tr></table></div>
    <p>Valeurs observées ensuite : ${[1,2,3,4].map(h=>`x<sub>${T+h}</sub> = ${fx(obs[h])}`).join(' ; ')}.</p><p class="small muted">Prévision naïve : la valeur observée en t sert de prévision pour t + 1.</p>`;
    rows.push({label:`x̂<sub>${T}</sub>(1), x̂<sub>${T}</sub>(2)`,cells:[{f:numF(f[1],{abs:0.0003,rel:0.02})},{f:numF(f[2],{abs:0.0003,rel:0.03})}]});
    rows.push({label:`x̂<sub>${T}</sub>(3), x̂<sub>${T}</sub>(4)`,cells:[{f:numF(f[3],{abs:0.0003,rel:0.04})},{f:numF(f[4],{abs:0.0003,rel:0.05})}]});
    rows.push({label:`MAE de l'ARMA, MAE de la prévision naïve`,cells:[{h:'ARMA',f:numF(mae,{abs:0.0004,rel:0.03})},{h:'Naïve',f:numF(maen,{abs:0.0004,rel:0.03})}]});
    rows.push({label:`Quelle méthode prévoit le mieux ?`,cells:[{f:selF(['L\'ARMA(1,1)','La prévision naïve'],mae<=maen?0:1)}]});
    sol=`<p>x̂(1) = ${ft(phi)}×${fx(x0)}${term(th,'')}×${fx(e0)} = <b>${fx(f[1])}</b> ; puis x̂(h) = ${ft(phi)}·x̂(h−1) : <b>${fx(f[2])}</b>, <b>${fx(f[3])}</b>, <b>${fx(f[4])}</b>.</p>
    <p>Erreurs ARMA : ${ea.map(fx).join(' ; ')} ⇒ MAE = <b>${fx(mae)}</b>.</p><p>Erreurs naïves : ${en.map(fx).join(' ; ')} ⇒ MAE = <b>${fx(maen)}</b>.</p><p class="note good">${mae<=maen?'L\'ARMA a la plus petite MAE : il prévoit mieux.':'La prévision naïve a la plus petite MAE : sur ces observations, elle fait mieux que l\'ARMA.'}</p>`;
  } else if(ty==='ar2log'){
    let a,b,R; do{a=rd(rnd(-0.4,0.9),3);b=rd(rnd(-0.4,0.3),3);R=roots2(-b,-a,1);}while(Math.abs(b)<0.05||Math.min(...R.mod)<1.2);
    const lT=rd(rnd(3,6),3), dT=rd(rnd(-0.1,0.1),3), dm=rd(rnd(-0.1,0.1),3);
    const d1=a*dT+b*dm, l1=lT+d1, P1=Math.exp(l1);
    const nm=pick([['oil_price','prix du pétrole'],['gas','prix du gaz'],['ipi','production industrielle'],['cac','CAC 40']]);
    title=`Prévision d'un AR(2) sur une différence de log, retour au niveau`;
    intro=`<p>AR(2) sans constante estimé pour d_l_${nm[0]} (différence première du log du ${nm[1]}) : φ̂<sub>1</sub> = ${ft(a,3)}, φ̂<sub>2</sub> = ${ft(b,3)}.</p><div class="tbl-wrap"><table><tr><th>date</th><th>l_${nm[0]}</th><th>d_l_${nm[0]}</th></tr><tr><td>T − 1</td><td class="num">${fx(rd(lT-dT,3),3)}</td><td class="num">${fx(dm,3)}</td></tr><tr><td>T</td><td class="num">${fx(lT,3)}</td><td class="num">${fx(dT,3)}</td></tr></table></div><p>Prévois d_l, l et le niveau ${nm[0]} en T + 1.</p>`;
    rows.push({label:`d̂_l<sub>T+1</sub>`,cells:[{f:numF(d1,{abs:0.0008,rel:0.02})}]});
    rows.push({label:`l̂<sub>T+1</sub>`,cells:[{f:numF(l1,{abs:0.0015,rel:0.001})}]});
    rows.push({label:`Niveau prévu exp(l̂<sub>T+1</sub>)`,cells:[{f:numF(P1,{rel:0.004,abs:0.01})}]});
    sol=`<p>d̂ = φ<sub>1</sub>d<sub>T</sub> + φ<sub>2</sub>d<sub>T−1</sub> = ${ft(a,3)}×${fx(dT,3)} + (${ft(b,3)})×(${fx(dm,3)}) = <b>${fx(d1)}</b>.</p><p>l̂ = ${fx(lT,3)} + ${fx(d1)} = <b>${fx(l1)}</b> ; niveau = exp(${fx(l1)}) = <b>${fx(P1,2)}</b>.</p>`;
  } else if(ty==='ma2'){
    let t1,t2,R; do{t1=pick(steps(0.1,0.9,0.1))*pick([-1,1]);t2=pick(steps(0.05,0.5,0.05))*pick([-1,1]);R=roots2(t2,t1,1);}while(Math.min(...R.mod)<1.15);
    const c=pick([0,0.5,1,1,2,0.2]), e=[0,1,2,3].map(()=>rd(rnd(-2.5,2.5),3)), T=4;
    const f1=c+t1*e[3]+t2*e[2], f2=c+t2*e[3], f3=c;
    title=`Prévisions ponctuelles d'un MA(2)`;
    intro=`<p><span class="m">x<sub>t</sub> = ${c?ft(c)+' + ':''}ε<sub>t</sub>${term(t1,'ε<sub>t−1</sub>')}${term(t2,'ε<sub>t−2</sub>')}</span>.</p><div class="tbl-wrap"><table><tr><th>t</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>ε<sub>t</sub></td>${e.map(v=>`<td class="num">${fx(v,3)}</td>`).join('')}</tr></table></div><p>Calcule les prévisions pour t = 5, 6, 7.</p>`;
    rows.push({label:`x̂<sub>5</sub>, x̂<sub>6</sub>, x̂<sub>7</sub>`,cells:[{f:numF(f1,{abs:0.002,rel:0.005})},{f:numF(f2,{abs:0.002,rel:0.005})},{f:numF(f3,{abs:0.002})}]});
    sol=`<p>x̂<sub>5</sub> = ${ft(c)}${term(t1,'')}×${fx(e[3],3)}${term(t2,'')}×${fx(e[2],3)} = <b>${fx(f1,3)}</b></p><p>x̂<sub>6</sub> = ${ft(c)}${term(t2,'')}×${fx(e[3],3)} = <b>${fx(f2,3)}</b></p><p>x̂<sub>7</sub> = <b>${ft(c)}</b> : au-delà de q = 2, la prévision est l'espérance.</p>`;
  } else {
    const phi=rd(pick([-1,1,1,1])*rnd(0.3,0.9),2), c=rd(rnd(0.2,3),2), m=c/(1-phi), xT=rd(m+rnd(-3,3),3);
    const f1=c+phi*xT, f2=c+phi*f1, f3=c+phi*f2;
    title=`Prévisions d'un AR(1) avec constante`;
    intro=`<p><span class="m">x<sub>t</sub> = ${ft(c)}${term(phi,'x<sub>t−1</sub>')} + ε<sub>t</sub></span>, dernière observation x<sub>T</sub> = ${fx(xT,3)}.</p>`;
    rows.push({label:`x̂<sub>T</sub>(1), x̂<sub>T</sub>(2), x̂<sub>T</sub>(3)`,cells:[{f:numF(f1)},{f:numF(f2)},{f:numF(f3)}]});
    rows.push({label:`Limite de x̂<sub>T</sub>(h) quand h → ∞`,cells:[{f:numF(m)}]});
    sol=`<p>x̂(1) = ${ft(c)}${term(phi,'')}×${fx(xT,3)} = <b>${fx(f1)}</b> ; x̂(2) = ${ft(c)}${term(phi,'')}×${fx(f1)} = <b>${fx(f2)}</b> ; x̂(3) = <b>${fx(f3)}</b>.</p><p>La prévision converge vers E(x<sub>t</sub>) = c/(1 − φ) = <b>${fx(m)}</b>.</p>`;
  }
  return {key:'prev',pts:2,title,intro,rows,sol};
}

/* ---- VAR, Granger, Cholesky ---- */
const PAIRS=[['d_lP','d_lrigs','variation du prix du pétrole','variation du nombre de forages'],['news','r_wre','news climatiques','rendement des énergies renouvelables'],['d_l_oil','d_l_cpi','variation du prix du pétrole','inflation'],['d_lgdp','d_u','croissance du PIB','variation du chômage'],['r_brent','r_gas','rendement du Brent','rendement du gaz'],['d_linc','d_lcons','croissance du revenu','croissance de la consommation'],['epu','r_sp','incertitude politique','rendement du S&P 500']];
function genVAR(){
  const [x1,x2,d1,d2]=pick(PAIRS), p=Math.random()<0.75?1:2, T=ri(150,400), Te=T-p;
  let A1,ok; do{ A1=[[rd(rnd(-0.5,0.7),5),rd(rnd(-1.2,1.2),5)],[rd(rnd(-0.5,0.5),5),rd(rnd(-0.3,0.8),5)]]; const tr=A1[0][0]+A1[1][1],de=A1[0][0]*A1[1][1]-A1[0][1]*A1[1][0],D=tr*tr-4*de; const mod=D>=0?Math.max(Math.abs((tr+Math.sqrt(D))/2),Math.abs((tr-Math.sqrt(D))/2)):Math.sqrt(de); ok=mod<0.85;}while(!ok);
  const A2=p===2?[[rd(rnd(-0.2,0.2),5),rd(rnd(-0.4,0.4),5)],[rd(rnd(-0.15,0.15),5),rd(rnd(-0.2,0.2),5)]]:null;
  const s1=rnd(0.02,0.3), s2=rnd(0.01,0.12), rho=pick([-1,1,1,1,1])*rnd(0.1,0.6);
  const S11=sig(s1*s1,4), S22=sig(s2*s2,4), S12=sig(rho*s1*s2,4);
  // écarts-types des coefficients ; forcer des cas variés de causalité
  const cause12=Math.random()<0.5, cause21=Math.random()<0.7; // x2→x1 ; x1→x2
  const mkSe=(est,want)=>{ if(want==null) return Math.abs(est)/rnd(0.3,8); return want?Math.abs(est)/rnd(2.5,9):Math.abs(est)/rnd(0.1,1.5); };
  const se1=[[mkSe(A1[0][0]),mkSe(A1[0][1],cause12)],[mkSe(A1[1][0],cause21),mkSe(A1[1][1])]];
  const se2=A2?[[mkSe(A2[0][0]),mkSe(A2[0][1],cause12)],[mkSe(A2[1][0],cause21),mkSe(A2[1][1])]]:null;
  const nm=[x1,x2];
  let out=`VAR Estimation Results:\nEndogenous variables: ${x1}, ${x2}\nDeterministic variables: none\nSample size: ${Te}\n`;
  const eqTxt=(i)=>{ let s=`\nEstimation results for equation ${nm[i]}:\n${'='.repeat(32)}\n${nm[i]} = ${x1}.l1 + ${x2}.l1${p===2?` + ${x1}.l2 + ${x2}.l2`:''}\n\n${''.padEnd(12)}${'Estimate'.padStart(10)}${'Std. Error'.padStart(12)}${'t value'.padStart(9)}${'Pr(>|t|)'.padStart(11)}\n`;
    const lines=[[nm[0]+'.l1',A1[i][0],se1[i][0]],[nm[1]+'.l1',A1[i][1],se1[i][1]]]; if(p===2) lines.push([nm[0]+'.l2',A2[i][0],se2[i][0]],[nm[1]+'.l2',A2[i][1],se2[i][1]]);
    lines.forEach(l=>{const t=l[1]/l[2],pv=pNorm2(t); s+=`${l[0].padEnd(12)}${l[1].toFixed(5).padStart(10)}${l[2].toFixed(5).padStart(12)}${t.toFixed(3).padStart(9)}${fP(pv).padStart(11)} ${stars(pv)}\n`;});
    s+=`\nResidual standard error: ${Math.sqrt(i?S22:S11).toFixed(5)} on ${Te-2*p} degrees of freedom\n`; return s; };
  out+=eqTxt(0)+eqTxt(1)+`\nCovariance matrix of residuals:\n${''.padEnd(9)}${x1.padStart(11)}${x2.padStart(11)}\n${x1.padEnd(9)}${String(S11).padStart(11)}${String(S12).padStart(11)}\n${x2.padEnd(9)}${String(S12).padStart(11)}${String(S22).padStart(11)}\n\nCorrelation matrix of residuals:\n${''.padEnd(9)}${x1.padStart(9)}${x2.padStart(9)}\n${x1.padEnd(9)}${'1.0000'.padStart(9)}${(S12/Math.sqrt(S11*S22)).toFixed(4).padStart(9)}\n${x2.padEnd(9)}${(S12/Math.sqrt(S11*S22)).toFixed(4).padStart(9)}${'1.0000'.padStart(9)}`;
  // Granger
  const df2=2*(Te-2*p);
  const Fof=(i,j)=>{ const t1=A1[i][j]/se1[i][j]; if(p===1) return t1*t1; const t2=A2[i][j]/se2[i][j]; return (t1*t1+t2*t2)/2*rnd(0.9,1.1); };
  const F21=rd(Fof(1,0),4), F12=rd(Fof(0,1),4); // F21 : x1 → x2 ; F12 : x2 → x1
  const pv=F=>p===1?pNorm2(Math.sqrt(F)):Math.exp(-F);
  const grTxt=`Granger causality H0: ${x1} do not Granger-cause ${x2}\ndata:  VAR object var.${p}\nF-Test = ${F21}, df1 = ${p}, df2 = ${df2}, p-value = ${fP(pv(F21))}\n\nGranger causality H0: ${x2} do not Granger-cause ${x1}\ndata:  VAR object var.${p}\nF-Test = ${F12}, df1 = ${p}, df2 = ${df2}, p-value = ${fP(pv(F12))}`;
  const thr=p===1?[3.84,3.85,3.86,3.89,3.92]:[2.99,3.0,3.07,3.03];
  const c21=pv(F21)<0.05, c12=pv(F12)<0.05;
  const rel=c21&&c12?2:c21?0:c12?1:3;
  // Cholesky (x1 en premier)
  const k=S12/S11, sd1=Math.sqrt(S11), vw2=S22-S12*S12/S11, sd2=Math.sqrt(vw2);
  const h0a=[sd1,S12/sd1], h0b=[0,sd2];
  const mv=(A,v)=>[A[0][0]*v[0]+A[0][1]*v[1],A[1][0]*v[0]+A[1][1]*v[1]];
  const h1a=mv(A1,h0a), h1b=mv(A1,h0b);
  const o=(v)=>({abs:Math.max(2e-5,Math.abs(v)*0.0),rel:0.025});
  const nf=v=>numF(v,{rel:0.025,abs:6e-5});
  const rows=[
    {label:`Granger : ${x1} cause-t-il ${x2} ? (décision à 5 %)`,cells:[{f:selF(['Rejet de H0 : oui','Non-rejet de H0 : non'],c21?0:1)}]},
    {label:`Granger : ${x2} cause-t-il ${x1} ?`,cells:[{f:selF(['Rejet de H0 : oui','Non-rejet de H0 : non'],c12?0:1)}]},
    {label:`Seuil à 5 % de la loi F(${p}, ${df2})`,cells:[{f:numF(thr[0],{accept:thr,tol:0.015,show:thr.slice(0,2).map(v=>ft(v,2)).join(' ou ')})}]},
    {label:`Relation de causalité`,cells:[{f:selF([`${x1} → ${x2} seulement`,`${x2} → ${x1} seulement`,`Effet feedback`,`Aucune causalité`],rel)}]},
    {label:`Sur les IRF, la réponse de ${x1} à un choc sur ${x2} est nulle à h = 0. Variable placée en premier ?`,cells:[{f:selF([x1,x2,'Impossible à dire'],0)}]},
    {label:`Coefficient σ<sub>12</sub>/σ<sub>1</sub>² dans w<sub>2t</sub> = e<sub>2t</sub> − (σ<sub>12</sub>/σ<sub>1</sub>²)e<sub>1t</sub>`,cells:[{f:nf(k)}]},
    {label:`Écarts-types de w<sub>1t</sub> et de w<sub>2t</sub>`,cells:[{h:'sd(w1)',f:nf(sd1)},{h:'sd(w2)',f:nf(sd2)}]},
    {label:`IRF h = 0, choc sur ${x1} : réponses de (${x1}, ${x2})`,cells:[{h:x1,f:nf(h0a[0])},{h:x2,f:nf(h0a[1])}]},
    {label:`IRF h = 0, choc sur ${x2}`,cells:[{h:x1,f:numF(0,{tol:1e-6,show:'0'})},{h:x2,f:nf(h0b[1])}]},
    {label:`IRF h = 1, choc sur ${x1}`,cells:[{h:x1,f:nf(h1a[0])},{h:x2,f:nf(h1a[1])}]},
    {label:`IRF h = 1, choc sur ${x2}`,cells:[{h:x1,f:nf(h1b[0])},{h:x2,f:nf(h1b[1])}]}];
  const d=v=>ft(v,5);
  const sol=`<p><b>Granger</b>. « ${x1} ne cause pas ${x2} » : H<sub>0</sub> : a<sub>21</sub><sup>i</sup> = 0 ${p===2?'pour i = 1, 2':''}. F = ${F21} ${c21?'&gt;':'&lt;'} ${ft(thr[0],2)} : ${c21?'rejet, '+x1+' cause '+x2:'non-rejet'}. « ${x2} ne cause pas ${x1} » : H<sub>0</sub> : a<sub>12</sub><sup>i</sup> = 0. F = ${F12} ${c12?'&gt;':'&lt;'} ${ft(thr[0],2)} : ${c12?'rejet, '+x2+' cause '+x1:'non-rejet'}. ⇒ ${[`${x1} → ${x2} seulement`,`${x2} → ${x1} seulement`,`effet feedback`,`aucune causalité`][rel]}.</p>
  <p><b>Ordre</b> : ${x1} ne réagit pas à h = 0 au choc sur ${x2} : ${x1} est en premier.</p>
  <p><b>Chocs structurels</b> : w<sub>1t</sub> = e<sub>1t</sub> ; w<sub>2t</sub> = e<sub>2t</sub> − (${S12}/${S11})e<sub>1t</sub> = e<sub>2t</sub> ${k<0?'+':'−'} ${d(Math.abs(k))}e<sub>1t</sub>.</p>
  <p>V(w<sub>1</sub>) = ${S11} = (${d(sd1)})² ; V(w<sub>2</sub>) = ${S22} − ${S12}²/${S11} = ${sig(vw2,4)} = (${d(sd2)})².</p>
  <p><b>h = 0</b> : choc ${x1} → (${d(h0a[0])}, ${d(h0a[1])}) ; choc ${x2} → (0, ${d(sd2)}).</p>
  <p><b>h = 1</b> : A<sub>1</sub> = [[${d(A1[0][0])}, ${d(A1[0][1])}], [${d(A1[1][0])}, ${d(A1[1][1])}]] ; choc ${x1} → A<sub>1</sub>·h0 = (${d(h1a[0])}, ${d(h1a[1])}) ; choc ${x2} → (${d(h1b[0])}, ${d(h1b[1])}).${p===2?' Dans un VAR(2), seul A<sub>1</sub> intervient à h = 1.':''}</p>`;
  return {key:'var',pts:6,title:`VAR(${p}) : ${x1} et ${x2}`,intro:`<p>X<sub>t</sub> = (${x1}<sub>t</sub>, ${x2}<sub>t</sub>)' : ${d1} et ${d2}. VAR(${p}) sans constante. Chocs d'un écart-type ; décomposition de Cholesky.</p>`,out:out+'\n\n'+grTxt,rows,sol};
}

/* ---- Johansen ---- */
function genJoh(){
  const n=Math.random()<0.8?2:3, r=n===2?wpick([[0,40],[1,50],[2,10]]):wpick([[0,30],[1,40],[2,25],[3,5]]);
  const CV={1:[7.52,9.24,12.97],2:[17.85,19.96,24.60],3:[32.00,34.91,41.07]};
  const T=ri(150,600);
  // stat[j] pour H0 : r <= j  (n-j relations testées)
  const st=[]; for(let j=n-1;j>=0;j--){ const cv=CV[n-j][1]; const prev=j<n-1?st[j+1]:0; const rej=j<r; let v=rej?rnd(cv+2,cv+40):rnd(Math.max(prev+0.5,cv*0.25),cv-0.8); if(v<=prev) v=prev+rnd(0.5,2); if(!rej&&v>=cv) v=cv-0.3; st[j]=rd(v,2); }
  const lam=[]; for(let j=0;j<n;j++){ const inc=st[j]-(j<n-1?st[j+1]:0); lam.push(1-Math.exp(-inc/T)); }
  const vars=n===2?pick([['l_P','l_rigs'],['l_oil','l_cpi'],['l_wti','l_gas'],['l_inc','l_cons']]):pick([['p','e','p_star'],['l_gdp','l_cons','l_inv']]);
  let out=`######################\n# Johansen-Procedure #\n######################\n\nTest type: trace statistic , without linear trend and constant in cointegration\n\nEigenvalues (lambda):\n[1] ${lam.map(v=>v.toExponential(6).replace(/e([+-])(\d)$/,'e$10$2')).join(' ')} -1.387779e-17\n\nValues of teststatistic and critical values of test:\n\n          test 10pct  5pct  1pct\n`;
  for(let j=n-1;j>=0;j--){ const lab=j===0?'r = 0  |':`r <= ${j} |`; out+=`${lab} ${st[j].toFixed(2).padStart(6)} ${CV[n-j].map(v=>v.toFixed(2).padStart(5)).join(' ')}\n`; }
  const rows=[];
  for(let j=0;j<n;j++){ const needed=j<=r&&j<n; const dec=!needed?2:(j<r?0:1); rows.push({label:`H<sub>0</sub> : r ≤ ${j} contre H<sub>1</sub> : r &gt; ${j} (stat ${st[j]}, seuil ${CV[n-j][1]})`,cells:[{f:selF(DEC,dec)}]}); }
  const model=r===0?0:(r<n?1:2);
  rows.push({label:`Nombre de relations de cointégration r`,cells:[{f:selF(Array.from({length:n+1},(_,i)=>String(i)),r)}]});
  rows.push({label:`Modèle à estimer`,cells:[{f:selF(['VAR en différences premières (pas de cointégration)','VECM','VAR en niveau (séries stationnaires)'],model)}]});
  let sol='';
  for(let j=0;j<=Math.min(r,n-1);j++){ sol+=`<p>H<sub>0</sub> : r ≤ ${j} contre r &gt; ${j} : trace = ${st[j]} ${j<r?'&gt;':'&lt;'} ${CV[n-j][1]} : ${j<r?'rejet, on passe à l\'étape suivante.':'<b>non-rejet, on s\'arrête</b>.'}</p>`; }
  sol+=`<p class="note good">r = ${r} : ${['aucune relation de long terme, pas de VECM ; VAR sur les séries différenciées.','r relation(s) de cointégration : on estime un VECM (Π = AB\', rang r).','rang plein : les séries sont en fait stationnaires, VAR en niveau. Ce cas contredit l\'hypothèse I(1) : revoir les tests de racine unitaire.'][model].replace('r relation(s)',r+' relation'+(r>1?'s':''))}</p>`;
  return {key:'joh',pts:1,title:`Test de Johansen (trace) entre ${vars.join(', ')}`,intro:`<p>Les séries ${vars.join(', ')} sont I(1). On applique le test de la trace (T = ${T}). Procède de façon ascendante ; marque « Étape non nécessaire » après le premier non-rejet.</p>`,out,rows,sol};
}

const DRILLS=[
  {id:'adf',name:'ADF séquentiel',gen:genADF},
  {id:'kpss',name:'KPSS',gen:genKPSS},
  {id:'valid',name:'Validation ARMA',gen:genValid},
  {id:'prev',name:'Prévisions',gen:genPrev},
  {id:'var',name:'VAR & IRF',gen:genVAR},
  {id:'joh',name:'Johansen',gen:genJoh}];

/* ================= VUES ================= */
const VIEWS=[
  {id:'accueil',lab:'Tableau de bord',g:'Préparer'},
  {id:'methode',lab:'Copies modèles',g:'Préparer'},
  {id:'sprint',lab:'Sprint 5 min',g:'S\'entraîner',tag:'⚡'},
  {id:'exo1',lab:'Exercice ARMA',g:'S\'entraîner',tag:'5 pts'},
  {id:'drills',lab:'Entraînement II',g:'S\'entraîner',tag:'15 pts'},
  {id:'qcm',lab:'QCM',g:'S\'entraîner'},
  {id:'flash',lab:'Flashcards',g:'S\'entraîner'},
  {id:'annales',lab:'Annales corrigées',g:'Simuler'},
  {id:'blanc',lab:'Partiel blanc',g:'Simuler',tag:'2 h'},
  {id:'formulaire',lab:'Formulaire',g:'Mémo'},
  {id:'tables',lab:'Tables',g:'Mémo'}];
function buildNav(){
  let g='', h='';
  VIEWS.forEach(v=>{ if(v.g!==g){ g=v.g; h+=`<div class="grp">${g}</div>`; } h+=`<a href="#${v.id}" data-v="${v.id}"><span>${v.lab}</span>${v.tag?`<span class="tag">${v.tag}</span>`:''}</a>`; });
  $('#nav').innerHTML=h;
  $('#mnav').innerHTML=VIEWS.map(v=>`<a href="#${v.id}" data-v="${v.id}">${v.lab}</a>`).join('');
}
const inited={};
function show(){
  let id=(location.hash||'#accueil').slice(1); if(!VIEWS.some(v=>v.id===id)) id='accueil';
  VIEWS.forEach(v=>{ const el=$('#v-'+v.id); if(el) el.hidden=v.id!==id; });
  $$('[data-v]').forEach(a=>{ if(a.dataset.v===id) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  const m=$(`#mnav [data-v="${id}"]`); if(m&&m.scrollIntoView) m.scrollIntoView({block:'nearest',inline:'center'});
  if(!inited[id]){ inited[id]=true; const f=INIT[id]; if(f) f(); }
  if(id==='accueil') renderHome();
  window.scrollTo(0,0);
}

/* ---- accueil ---- */
function renderHome(){
  // anatomie
  const head=`<tr><th>Question</th><th class="c">2022</th><th class="c">2023</th><th class="c">2025</th></tr>`;
  $('#anatomy').innerHTML=head+E.anatomy.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td class="c"><span class="hm ${v?'on':'off'}">${v||'·'}</span></td>`).join('')}</tr>`).join('');
  // date
  const di=$('#examDate'); const saved=S.get('examDate','2026-12-09'); di.value=saved;
  const upd=()=>{ const d=new Date(di.value+'T08:00:00'); const now=new Date(); const days=Math.ceil((d-now)/86400000); $('#kDays').textContent=isFinite(days)?(days>0?`J−${days}`:days===0?'Jour J':'Passé'):'–'; };
  di.onchange=()=>{ S.set('examDate',di.value); upd(); }; upd();
  // qcm
  const qs=S.get('qstats',{}); let ok=0,tot=0; Object.values(qs).forEach(v=>{ok+=v.ok;tot+=v.ok+v.ko;});
  $('#kQcm').textContent=tot?Math.round(ok/tot*100)+' %':'–'; $('#kQcmSub').textContent=tot?`${tot} réponses données`:'aucune question faite';
  const hist=S.get('blanc',[]); if(hist.length){ const b=Math.max(...hist.map(h=>h.s)); $('#kBlanc').textContent=b.toFixed(1)+'/20'; $('#kBlancSub').textContent=`${hist.length} tentative${hist.length>1?'s':''}`; }
  // plan
  const done=S.get('plan',{});
  $('#plan').innerHTML=E.plan.map((d,i)=>`<div class="day"><div class="d">${d.d}</div><div class="steps"><b>${d.t}</b>${d.items.map((t,j)=>{const k=i+'.'+j;return `<label class="task ${done[k]?'done':''}"><input type="checkbox" data-k="${k}" ${done[k]?'checked':''}><span>${t}</span></label>`;}).join('')}</div></div>`).join('');
  $$('#plan input').forEach(cb=>cb.onchange=()=>{ const d=S.get('plan',{}); d[cb.dataset.k]=cb.checked; S.set('plan',d); cb.parentElement.classList.toggle('done',cb.checked); });
  // stats chapitres
  const byCh={}; E.qcm.forEach(q=>{ const s=qs[qid(q)]; if(!byCh[q.c]) byCh[q.c]={ok:0,tot:0,n:0}; byCh[q.c].n++; if(s){byCh[q.c].ok+=s.ok;byCh[q.c].tot+=s.ok+s.ko;} });
  const dr=S.get('drills',{});
  let h=Object.keys(E.chapters).map(c=>{ const b=byCh[c]||{ok:0,tot:0,n:0}; const p=b.tot?Math.round(b.ok/b.tot*100):0; return `<div><div class="row" style="justify-content:space-between"><span class="small">${E.chapters[c]}</span><span class="small muted">${b.tot?p+' % · '+b.tot+' rép.':'à faire'}</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`; }).join('');
  const dn=[['exo1','Exercice ARMA'],...DRILLS.map(d=>[d.id,d.name])].map(([k,n])=>{const v=dr[k]; return `<span class="pill ${v&&v.ok?'good':''}">${n} : ${v?v.ok+'/'+v.n+' parfaits':'0'}</span>`;}).join(' ');
  h+=`<div class="row" style="margin-top:6px">${dn}</div>`;
  $('#chapStats').innerHTML=h;
}

/* ---- fiches ---- */
function initMethode(){
  const names={armath:'Exercice ARMA',prev:'Prévisions',adf:'ADF séquentiel',kpss:'KPSS',valid:'Validation ARMA',var:'VAR & IRF',coint:'Johansen',pieges:'Pièges & errata'};
  const cards=$$('#v-methode .fiche');
  $('#ficheTabs').innerHTML=cards.map((c,i)=>`<button class="tab" role="tab" type="button" data-f="${c.dataset.f}" aria-selected="${i===0}">${names[c.dataset.f]}</button>`).join('');
  $$('#ficheTabs .tab').forEach(b=>b.onclick=()=>{ $$('#ficheTabs .tab').forEach(x=>x.setAttribute('aria-selected',x===b)); cards.forEach(c=>c.hidden=c.dataset.f!==b.dataset.f); });
}
/* ---- exo1 ---- */
function initExo1(){
  const box=$('#exo1Box'); let w=null;
  const mk=()=>{ box.innerHTML=''; w=mountEx(box,()=>genExo1($('#exo1Type').value)); };
  $('#exo1Type').onchange=mk; mk();
}
/* ---- drills ---- */
function initDrills(){
  const tabs=$('#drillTabs');
  tabs.innerHTML=DRILLS.map((d,i)=>`<button class="tab" role="tab" type="button" data-d="${d.id}" aria-selected="${i===0}">${d.name}</button>`).join('');
  const open=id=>{ $$('#drillTabs .tab').forEach(x=>x.setAttribute('aria-selected',x.dataset.d===id)); const box=$('#drillBox'); box.innerHTML=''; mountEx(box,DRILLS.find(d=>d.id===id).gen); };
  $$('#drillTabs .tab').forEach(b=>b.onclick=()=>open(b.dataset.d));
  open('adf');
}

/* ---- QCM ---- */
function qid(q){ let h=0; const s=q.q; for(let i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))|0;} return 'q'+(h>>>0).toString(36); }
let QS=null;
function initQcm(){ renderQcmSetup(); }
function renderQcmSetup(){
  const wrong=S.get('qwrong',[]);
  const box=$('#qcmSetup'); $('#qcmBox').hidden=true; box.hidden=false;
  const chs=Object.keys(E.chapters);
  box.innerHTML=`<h2>Nouvelle série</h2>
  <div class="row" id="qChs">${chs.map(c=>`<label class="pill acc"><input type="checkbox" value="${c}" checked> ${E.chapters[c]}</label>`).join('')}</div>
  <div class="row"><label class="small"><input type="checkbox" id="qExam"> Seulement les questions « type partiel »</label>
  <label class="small" for="qN">Nombre</label><select id="qN"><option>10</option><option selected>20</option><option value="999">Toutes</option></select></div>
  <div class="row"><button class="btn" type="button" id="qGo">Commencer</button><button class="btn ghost" type="button" id="qWrong" ${wrong.length?'':'disabled'}>Mes erreurs (${wrong.length})</button><span class="small muted">${E.qcm.length} questions dans la banque</span></div>`;
  $('#qGo').onclick=()=>{ const sel=$$('#qChs input:checked').map(i=>i.value); let pool=E.qcm.filter(q=>sel.includes(q.c)&&(!$('#qExam').checked||q.x)); startQcm(shuffle(pool).slice(0,Number($('#qN').value))); };
  $('#qWrong').onclick=()=>{ const w=S.get('qwrong',[]); startQcm(shuffle(E.qcm.filter(q=>w.includes(qid(q))))); };
}
function startQcm(list){ if(!list.length) return; QS={list,i:0,ok:0,ans:[]}; $('#qcmSetup').hidden=true; $('#qcmBox').hidden=false; renderQ(); }
function renderQ(){
  const box=$('#qcmBox'); const {list,i}=QS;
  if(i>=list.length){
    const byc={}; QS.ans.forEach(a=>{byc[a.c]=byc[a.c]||[0,0];byc[a.c][1]++;if(a.ok)byc[a.c][0]++;});
    box.innerHTML=`<h2>Résultat : ${QS.ok}/${list.length}</h2><div class="bar"><i style="width:${QS.ok/list.length*100}%"></i></div>
    <div class="tbl-wrap"><table><tr><th>Chapitre</th><th>Score</th></tr>${Object.keys(byc).map(c=>`<tr><td>${E.chapters[c]}</td><td class="num">${byc[c][0]}/${byc[c][1]}</td></tr>`).join('')}</table></div>
    <div class="row"><button class="btn" type="button" id="qBack">Nouvelle série</button></div>`;
    $('#qBack').onclick=renderQcmSetup; return; }
  const q=list[i]; const order=shuffle(q.o.map((t,k)=>({t,k})));
  box.innerHTML=`<div class="row" style="justify-content:space-between"><span class="pill">${E.chapters[q.c]}</span><span class="small muted">Question ${i+1}/${list.length} · ${QS.ok} juste${QS.ok>1?'s':''}</span></div>
  <div class="bar"><i style="width:${i/list.length*100}%"></i></div>
  <h3>${esc(q.q)}</h3>
  <div class="steps">${order.map((o,j)=>`<button class="opt" type="button" data-k="${o.k}"><span class="k">${'ABCD'[j]}</span><span>${esc(o.t)}</span></button>`).join('')}</div>
  <div id="qExp" hidden></div>`;
  const btns=$$('.opt',box);
  btns.forEach(b=>b.onclick=()=>{
    if(box.dataset.done==='1') return; box.dataset.done='1';
    const ok=Number(b.dataset.k)===0; if(ok) QS.ok++;
    btns.forEach(x=>{ if(Number(x.dataset.k)===0) x.classList.add('right'); else if(x===b) x.classList.add('wrong'); x.disabled=true; });
    QS.ans.push({c:q.c,ok});
    const st=S.get('qstats',{}); const id=qid(q); st[id]=st[id]||{ok:0,ko:0}; ok?st[id].ok++:st[id].ko++; S.set('qstats',st);
    let w=S.get('qwrong',[]); w=w.filter(x=>x!==id); if(!ok) w.push(id); S.set('qwrong',w);
    const ex=$('#qExp'); ex.hidden=false; ex.innerHTML=`<div class="note ${ok?'good':''}"><b>${ok?'Juste.':'Faux.'}</b> ${esc(q.e)}</div><div class="row" style="margin-top:10px"><button class="btn" type="button" id="qNext">${i+1<list.length?'Question suivante':'Voir le résultat'}</button></div>`;
    $('#qNext').onclick=()=>{ QS.i++; box.dataset.done='0'; renderQ(); }; $('#qNext').focus();
  });
  box.dataset.done='0';
}

/* ---- annales ---- */
function initAnnales(){
  const tabs=$('#annTabs');
  tabs.innerHTML=E.annales.map((a,i)=>`<button class="tab" role="tab" type="button" data-a="${a.id}" aria-selected="${i===0}">${a.tab}</button>`).join('');
  const open=id=>{ $$('#annTabs .tab').forEach(x=>x.setAttribute('aria-selected',x.dataset.a===id)); renderAnn(E.annales.find(a=>a.id===id)); };
  $$('#annTabs .tab').forEach(b=>b.onclick=()=>open(b.dataset.a));
  open(E.annales[0].id);
}
function renderAnn(a){
  const done=S.get('ann',{});
  const nQ=a.parts.reduce((s,p)=>s+p.items.length,0), nD=a.parts.reduce((s,p,pi)=>s+p.items.filter(it=>done[`${a.id}.${pi}.${it.n}`]).length,0);
  let h=`<div class="card"><div class="row" style="justify-content:space-between"><h2>${a.title}</h2><span class="pill ${nD===nQ?'good':'acc'}" id="annCount">${nD}/${nQ} réussies</span></div><p class="small muted">${a.meta}</p></div>`;
  a.parts.forEach((p,pi)=>{
    h+=`<div class="card"><h3>${p.h}</h3>${p.intro?`<p>${p.intro}</p>`:''}${p.img?fig(p.img):''}`;
    p.items.forEach(it=>{ const k=`${a.id}.${pi}.${it.n}`;
      h+=`<div class="q"><div class="q-head"><p><b>${it.n}.</b> ${it.q}</p><span class="pill">${it.pts==='–'?'sans barème':it.pts+' pt'+(Number(it.pts)>1?'s':'')}</span></div>
      ${it.img?fig(it.img):''}${it.out?`<pre class="out">${esc(it.out)}</pre>`:''}
      <details><summary>Corrigé</summary><div class="inner">${it.sol}</div></details>
      <label class="small"><input type="checkbox" data-k="${k}" ${done[k]?'checked':''}> J'avais juste</label></div>`; });
    h+=`</div>`; });
  const box=$('#annBox'); box.innerHTML=h;
  $$('input[data-k]',box).forEach(cb=>cb.onchange=()=>{ const d=S.get('ann',{}); d[cb.dataset.k]=cb.checked; S.set('ann',d); const nd=Object.keys(d).filter(k=>k.startsWith(a.id+'.')&&d[k]).length; const c=$('#annCount'); c.textContent=`${nd}/${nQ} réussies`; c.className='pill '+(nd===nQ?'good':'acc'); });
}
function fig(img){ return `<figure class="fig"><img src="${img[0]}" alt="${esc(img[1])}" loading="lazy"><figcaption>${img[1]}</figcaption></figure>`; }

/* ---- partiel blanc ---- */
let BL=null;
function initBlanc(){ renderBlancIntro(); }
function renderBlancIntro(){
  const hist=S.get('blanc',[]);
  $('#blancBox').innerHTML=`<div class="card"><h2>Composition du sujet</h2>
  <div class="tbl-wrap"><table><tr><th>Partie</th><th>Contenu</th><th>Points</th></tr>
  <tr><td>I</td><td>Exercice ARMA (stationnarité, espérance, variance, autocorrélations)</td><td class="num">5</td></tr>
  <tr><td>II.1</td><td>ADF séquentiel + KPSS</td><td class="num">3.5</td></tr>
  <tr><td>II.2</td><td>Validation de l'ARMA + prévisions</td><td class="num">4.5</td></tr>
  <tr><td>II.3</td><td>VAR : Granger, Cholesky, IRF + Johansen</td><td class="num">7</td></tr></table></div>
  <p class="small muted">Tables statistiques autorisées (onglet Tables). Pas de corrigé avant d'avoir rendu la copie.</p>
  <div class="row"><button class="btn" type="button" id="bGo">Commencer le partiel (2 h)</button></div>
  ${hist.length?`<h3>Historique</h3><div class="tbl-wrap"><table><tr><th>Date</th><th>Note</th><th>Durée</th></tr>${hist.slice(-8).reverse().map(x=>`<tr><td>${x.d}</td><td class="num">${x.s.toFixed(1)}/20</td><td class="num">${x.m} min</td></tr>`).join('')}</table></div>`:''}</div>`;
  $('#bGo').onclick=startBlanc;
}
function startBlanc(){
  const box=$('#blancBox'); box.innerHTML='';
  const bar=document.createElement('div'); bar.className='sticky-bar';
  bar.innerHTML=`<span class="timer" id="bTimer">2:00:00</span><span class="small muted" id="bInfo">Partiel en cours</span><button class="btn" type="button" id="bSubmit">Rendre ma copie</button>`;
  box.appendChild(bar);
  const sec=(t)=>{const h=document.createElement('h2');h.textContent=t;h.style.marginTop='8px';box.appendChild(h);};
  const W=[];
  sec('I. Exercice (5 pts)'); W.push(mountEx(box,()=>genExo1('any'),{exam:true,pts:5}));
  sec('II.1 Caractérisation de la série (3.5 pts)'); W.push(mountEx(box,genADF,{exam:true,pts:2.5})); W.push(mountEx(box,genKPSS,{exam:true,pts:1}));
  sec('II.2 Modélisation ARMA (4.5 pts)'); W.push(mountEx(box,genValid,{exam:true,pts:2.5})); W.push(mountEx(box,genPrev,{exam:true,pts:2}));
  sec('II.3 Modèle VAR et cointégration (7 pts)'); W.push(mountEx(box,genVAR,{exam:true,pts:6})); W.push(mountEx(box,genJoh,{exam:true,pts:1}));
  const t0=Date.now(); BL={W,t0,timer:null};
  const tick=()=>{ const left=Math.max(0,7200-Math.floor((Date.now()-t0)/1000)); const h=Math.floor(left/3600),m=Math.floor(left%3600/60),s=left%60; const el=$('#bTimer'); if(el) el.textContent=`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`; if(left===0){ submitBlanc(); } };
  BL.timer=setInterval(tick,1000); tick();
  $('#bSubmit').onclick=submitBlanc;
}
function submitBlanc(){
  if(!BL||BL.done) return; BL.done=true; clearInterval(BL.timer);
  let tot=0; const parts=BL.W.map(w=>{const r=w.check(); w.reveal(); tot+=r.score; return r;});
  const mins=Math.round((Date.now()-BL.t0)/60000);
  const hist=S.get('blanc',[]); hist.push({d:new Date().toLocaleDateString('fr-FR'),s:tot,m:mins}); S.set('blanc',hist);
  $('#bInfo').innerHTML=`Note : <b>${tot.toFixed(1)}/20</b> · ${parts.map(p=>p.score.toFixed(1)+'/'+p.pts).join(' · ')}`;
  const b=$('#bSubmit'); b.textContent='Nouveau sujet'; b.onclick=()=>{ BL=null; renderBlancIntro(); };
}

/* ---- flashcards ---- */
function initFlash(){
  const cats=[...new Set(E.flash.map(c=>c.d))];
  const box=$('#flashBox');
  box.innerHTML=`<div class="row" id="fCats"><button class="tab" type="button" data-c="" aria-selected="true">Toutes</button>${cats.map(c=>`<button class="tab" type="button" data-c="${c}" aria-selected="false">${c}</button>`).join('')}</div>
  <div class="flash" id="fCard" tabindex="0" role="button" aria-label="Retourner la carte"></div>
  <div class="row"><button class="btn ghost" type="button" id="fKo">À revoir</button><button class="btn" type="button" id="fOk">Je savais</button><span class="small muted" id="fBoxes"></span></div>`;
  let cat='', cur=null, flipped=false;
  const key=c=>'f'+qid({q:c.f});
  const pickCard=()=>{ const lb=S.get('leitner',{}); const pool=E.flash.filter(c=>!cat||c.d===cat); const w=pool.map(c=>{const b=lb[key(c)]||1; return [c,b===1?6:b===2?3:1];}); let c; do{ c=wpick(w);}while(pool.length>1&&c===cur); cur=c; flipped=false; draw(); };
  const draw=()=>{ const el=$('#fCard'); el.innerHTML=flipped?`<span class="pill">${cur.d}</span><div class="front" style="font-size:1rem">${esc(cur.f)}</div><div class="back">${esc(cur.b)}</div>`:`<span class="pill">${cur.d}</span><div class="front">${esc(cur.f)}</div><span class="small muted">Clique ou Espace pour retourner</span>`;
    const lb=S.get('leitner',{}); const pool=E.flash.filter(c=>!cat||c.d===cat); const cnt=[0,0,0,0]; pool.forEach(c=>cnt[lb[key(c)]||1]++); $('#fBoxes').textContent=`Boîte 1 : ${cnt[1]} · Boîte 2 : ${cnt[2]} · Acquises : ${cnt[3]}`; };
  const flip=()=>{ flipped=!flipped; draw(); };
  $('#fCard').onclick=flip; $('#fCard').onkeydown=e=>{ if(e.key===' '||e.key==='Enter'){e.preventDefault();flip();} };
  const grade=ok=>{ const lb=S.get('leitner',{}); const k=key(cur); lb[k]=ok?Math.min(3,(lb[k]||1)+1):1; S.set('leitner',lb); pickCard(); };
  $('#fOk').onclick=()=>grade(true); $('#fKo').onclick=()=>grade(false);
  $$('#fCats .tab').forEach(b=>b.onclick=()=>{ cat=b.dataset.c; $$('#fCats .tab').forEach(x=>x.setAttribute('aria-selected',x===b)); pickCard(); });
  pickCard();
}

/* ---- tables ---- */
function initTables(){
  const box=$('#tablesBox');
  const df=(m)=>`<div class="tbl-wrap"><table><tr><th>n</th><th>1 %</th><th>2.5 %</th><th>5 %</th><th>10 %</th></tr>${DF[m].map((r,i)=>`<tr><td>${DFn[i]===Infinity?'∞':DFn[i]}</td>${r.map(v=>`<td class="num">${fx(v,2)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const tcb=`<div class="tbl-wrap"><table><tr><th>n</th><th colspan="3">Modèle [2] : t_c</th><th colspan="3">Modèle [3] : t_c</th><th colspan="3">Modèle [3] : t_b</th></tr><tr><th></th>${'<th>2 %</th><th>5 %</th><th>10 %</th>'.repeat(3)}</tr>${DFn.map((n,i)=>`<tr><td>${n===Infinity?'∞':n}</td>${[...TCB.c2[i],...TCB.c3[i],...TCB.b3[i]].map(v=>`<td class="num">${v.toFixed(2)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const chi=`<div class="tbl-wrap"><table><tr><th>ddl</th><th>10 %</th><th>5 %</th><th>1 %</th></tr>${CHI5.slice(1).map((v,i)=>`<tr><td>${i+1}</td><td class="num">${CHI10[i+1].toFixed(3)}</td><td class="num"><b>${v.toFixed(3)}</b></td><td class="num">${CHI1[i+1].toFixed(3)}</td></tr>`).join('')}</table></div>`;
  const fsel=[1,2,3,4,5,6,8,10,12,15,20,25,30,40,60,120,Infinity];
  const ft5=`<div class="tbl-wrap"><table><tr><th>ν₂ \\ ν₁</th>${[1,2,3,4,5].map(k=>`<th>${k}</th>`).join('')}</tr>${fsel.map(r=>{const i=F5rows.indexOf(r);return `<tr><td>${r===Infinity?'∞':r}</td>${[1,2,3,4,5].map(k=>`<td class="num">${F5[k][i].toFixed(2)}</td>`).join('')}</tr>`;}).join('')}</table></div>`;
  const stu=`<div class="tbl-wrap"><table><tr><th>ddl</th><th>10 %</th><th>5 %</th><th>1 %</th></tr>${STU.map(r=>`<tr><td>${r[0]===Infinity?'∞':r[0]}</td>${r.slice(1).map(v=>`<td class="num">${v.toFixed(3)}</td>`).join('')}</tr>`).join('')}</table></div><p class="small muted">Probabilité d'être dépassé en valeur absolue (bilatéral).</p>`;
  const kp=`<div class="tbl-wrap"><table><tr><th>Type</th><th>10 %</th><th>5 %</th><th>2.5 %</th><th>1 %</th></tr><tr><td>mu (constante)</td><td class="num">0.347</td><td class="num"><b>0.463</b></td><td class="num">0.574</td><td class="num">0.739</td></tr><tr><td>tau (tendance)</td><td class="num">0.119</td><td class="num"><b>0.146</b></td><td class="num">0.176</td><td class="num">0.216</td></tr></table></div><p class="small muted">Valeurs reportées par ur.kpss (urca) ; rejet de la stationnarité si LM &gt; seuil.</p>`;
  box.innerHTML=[['Dickey-Fuller · modèle [3] (constante + tendance)',df(3)],['Dickey-Fuller · modèle [2] (constante)',df(2)],['Dickey-Fuller · modèle [1] (sans constante)',df(1)],['t_c et t_b sous H₀ de racine unitaire (bilatéral)',tcb],['Khi-deux : valeur dépassée avec probabilité P',chi],['Fisher-Snedecor à 5 %',ft5],['Student',stu],['KPSS',kp]].map(([t,b])=>`<div class="card"><h3>${t}</h3>${b}</div>`).join('');
  // recherche
  const lk=$('#lookup');
  lk.innerHTML=`<select id="lkLaw"><option value="chi">χ²(ddl)</option><option value="f">F(ν₁, ν₂)</option><option value="df3">ADF modèle [3]</option><option value="df2">ADF modèle [2]</option><option value="df1">ADF modèle [1]</option></select>
  <label class="small">ddl / ν₁ / T <input class="num" id="lkA" type="text" value="9"></label><label class="small" id="lkBl">ν₂ <input class="num" id="lkB" type="text" value="360"></label>`;
  const run=()=>{ const law=$('#lkLaw').value, a=parseNum($('#lkA').value), b=parseNum($('#lkB').value); $('#lkBl').hidden=law!=='f'; let s='';
    if(law==='chi'){ const k=Math.round(a); s=(k>=1&&k<=30)?`χ²(${k}) : 10 % → ${CHI10[k]} · 5 % → ${CHI5[k]} · 1 % → ${CHI1[k]}`:'ddl entre 1 et 30'; }
    else if(law==='f'){ s=(a>=1&&a<=5&&b>=1)?`F(${Math.round(a)}, ${Math.round(b)}) à 5 % ≈ ${fCrit(Math.round(a),b)} (ligne ν₂ ${F5rows.find(r=>r>=b)===Infinity?'∞':F5rows.find(r=>r>=b)} de la table)`:'ν₁ entre 1 et 5'; }
    else { const m=Number(law.slice(2)); let i=DFn.findIndex(n=>n>=a); if(i<0) i=DFn.length-1; const r=DF[m][i]; s=`Modèle [${m}], ligne n = ${DFn[i]===Infinity?'∞':DFn[i]} : 1 % → ${fx(r[0],2)} · 5 % → ${fx(r[2],2)} · 10 % → ${fx(r[3],2)}${i>0?` (ligne précédente n = ${DFn[i-1]} : 5 % → ${fx(DF[m][i-1][2],2)})`:''}`; }
    $('#lookupOut').textContent=s; };
  ['lkLaw','lkA','lkB'].forEach(id=>$('#'+id).addEventListener('input',run)); run();
}

/* ---- sprint (révision en rafale, 5 min de révision / 5 min de travail) ---- */
const xs=(s)=>`x<sub>${s}</sub>`, es=(s)=>`ε<sub>${s}</sub>`;
const MICRO=[
  ()=>{ const c=pick([0.5,1,1.5,2,3]), f=pick([0.2,0.4,0.5,0.6,0.75,0.8,-0.5,-0.4]); const a=c/(1-f);
    return {t:'AR(1) · espérance',q:`${xs('t')} = ${ft(c)}${term(f,' '+xs('t−1'))} + ${es('t')}. Calcule E(${xs('t')}).`,a,h:`E(x) = c / (1 − φ) = ${ft(c)} / (1 − ${ft(f)}) = <b>${ft(a)}</b>`}; },
  ()=>{ const f=pick([0.5,0.6,0.7,0.8,0.9,-0.5,-0.6]), h=pick([2,3]); const a=Math.pow(f,h);
    return {t:'AR(1) · autocorrélation',q:`${xs('t')} = ${ft(f)} ${xs('t−1')} + ${es('t')}. Calcule ρ(${h}).`,a,h:`Pour un AR(1), ρ(h) = φ<sup>h</sup> = (${ft(f)})<sup>${h}</sup> = <b>${ft(a)}</b>`}; },
  ()=>{ const f=pick([0.5,0.6,0.8,-0.5,0.4]), s2=pick([1,2,4,0.5]); const a=s2/(1-f*f);
    return {t:'AR(1) · variance',q:`${xs('t')} = ${ft(f)} ${xs('t−1')} + ${es('t')}, σ² = ${ft(s2)}. Calcule γ(0) = V(${xs('t')}).`,a,h:`γ(0) = σ² / (1 − φ²) = ${ft(s2)} / (1 − ${ft(f*f)}) = <b>${ft(a)}</b>`}; },
  ()=>{ const th=pick([0.5,0.4,0.8,-0.5,0.6,-0.4,2]); const a=th/(1+th*th);
    return {t:'MA(1) · autocorrélation',q:`${xs('t')} = ${es('t')}${term(th,' '+es('t−1'))}. Calcule ρ(1).`,a,h:`ρ(1) = θ / (1 + θ²) = ${ft(th)} / ${ft(1+th*th)} = <b>${ft(a)}</b>. ρ(h) = 0 pour h ≥ 2.`}; },
  ()=>{ const th=pick([0.5,0.8,-0.4,1.25,2,-0.8]); const a=1/Math.abs(th);
    return {t:'MA(1) · racine',q:`${xs('t')} = ${es('t')}${term(th,' '+es('t−1'))}. Module de la racine de Θ(z) ? (le processus est inversible si > 1)`,a,h:`Θ(z) = 1 ${th<0?'−':'+'} ${ft(Math.abs(th))}z = 0 ⇒ z = ${ft(-1/th)}, |z| = <b>${ft(a)}</b> : ${a>1?'inversible':'<b>non</b> inversible'}.`}; },
  ()=>{ const f1=pick([0.5,0.3,0.6,1.2,0.2]), f2=pick([0.2,0.3,-0.4,-0.5,0.1]); const r=roots2(-f2,-f1,1); const ok=r.mod.every(m=>m>1+1e-9);
    return {t:'AR(2) · stationnarité',q:`${xs('t')} = ${ft(f1)} ${xs('t−1')}${term(f2,' '+xs('t−2'))} + ${es('t')}. Est-il stationnaire ?`,o:['Oui','Non'],c:ok?0:1,h:`Φ(z) = 1 − ${ft(f1)}z ${f2>0?'−':'+'} ${ft(Math.abs(f2))}z². Racines : ${r.real?r.z.map(z=>ft(z,3)).join(' et '):`${ft(r.re,3)} ± ${ft(r.im,3)}i`}, module${r.real?'s':''} ${r.real?r.mod.map(m=>ft(m,3)).join(' et '):ft(r.mod[0],3)}. ${ok?'Toutes > 1 : <b>stationnaire</b>.':'Une racine de module ≤ 1 : <b>non stationnaire</b>.'}`}; },
  ()=>{ const p=ri(0,2), q=ri(0,2)||(p?0:1), k=pick([10,12,15,20]); const a=k-p-q;
    return {t:'Ljung-Box · ddl',q:`Ljung-Box à ${k} retards sur les résidus d'un ARMA(${p},${q}). Nombre de degrés de liberté du χ² ?`,a,tol:0.01,h:`ddl = k − p − q = ${k} − ${p} − ${q} = <b>${a}</b>`}; },
  ()=>{ const d=pick([1,2,3,4,5,6,8,9,10,12]);
    return {t:'Table · χ² à 5 %',q:`Valeur critique à 5 % d'un χ²(${d}) ?`,a:CHI5[d],tol:0.012,h:`χ²(${d}) à 5 % = <b>${CHI5[d]}</b>${d===2?' (seuil de Jarque-Bera)':d===1?' (= 1.96²)':''}`}; },
  ()=>{ const est=rd(pick([-1,1])*rnd(0.05,0.9),4), se=rd(rnd(0.03,0.2),4); const t=est/se;
    return {t:'Significativité',q:`Coefficient estimé ${fx(est)}, écart-type ${fx(se)}. Le coefficient est-il significatif à 5 % ?`,o:['Oui','Non'],c:Math.abs(t)>1.96?0:1,h:`t = ${fx(est)} / ${fx(se)} = ${fx(t,3)} ; |t| ${Math.abs(t)>1.96?'&gt;':'&lt;'} 1.96 ⇒ <b>${Math.abs(t)>1.96?'significatif':'non significatif'}</b>.`}; },
  ()=>{ const m=pick([3,2,1]), cv={3:-3.43,2:-2.88,1:-1.95}[m]; const t=rd(cv+pick([-1,1])*rnd(0.15,1.6),3);
    const lab={3:'[3] constante + tendance',2:'[2] constante',1:'[1] sans constante ni tendance'}[m];
    return {t:'ADF · décision',q:`ADF, modèle ${lab}, T ≈ 250 : t<sub>φ</sub> = ${fx(t,3)}. Décision ?`,o:['Rejet de H₀ : pas de racine unitaire','Non-rejet de H₀ : racine unitaire'],c:t<cv?0:1,h:`Seuil DF à 5 % du modèle [${m}] ≈ ${fx(cv,2)} (test unilatéral à gauche). ${fx(t,3)} ${t<cv?'&lt;':'&gt;'} ${fx(cv,2)} ⇒ <b>${t<cv?'rejet : stationnaire':'non-rejet : racine unitaire'}</b>.`}; },
  ()=>{ const tau=Math.random()<0.4, cv=tau?0.146:0.463; const st=rd(cv*rnd(0.25,2.4),4);
    return {t:'KPSS · décision',q:`KPSS de type ${tau?'tau (tendance)':'mu (constante)'} : LM = ${st}. Décision à 5 % ?`,o:['Rejet : non stationnaire','Non-rejet : stationnaire'],c:st>cv?0:1,h:`H₀ = stationnarité. Seuil 5 % ${tau?'tau':'mu'} = ${cv}. ${st} ${st>cv?'&gt;':'&lt;'} ${cv} ⇒ <b>${st>cv?'rejet de la stationnarité':'stationnaire'}</b>.`}; },
  ()=>{ const s1=sig(rnd(0.005,0.09),3), s12=sig(pick([-1,1,1])*rnd(0.0002,0.004),3); const a=s12/s1;
    return {t:'Cholesky · ratio',q:`Σ̂ : σ₁² = ${s1}, σ₁₂ = ${s12}. Avec w₂ = e₂ − λ e₁, calcule λ = σ₁₂/σ₁².`,a,rel:0.02,h:`λ = σ₁₂ / σ₁² = ${s12} / ${s1} = <b>${sig(a,4)}</b>`}; },
  ()=>{ const s1=sig(rnd(0.005,0.09),3), s2=sig(rnd(0.002,0.05),3), s12=sig(rnd(0.15,0.7)*Math.sqrt(s1*s2)*pick([-1,1]),3); const a=s2-s12*s12/s1;
    return {t:'Cholesky · V(w₂)',q:`σ₁² = ${s1}, σ₂² = ${s2}, σ₁₂ = ${s12}. Calcule V(w₂) = σ₂² − σ₁₂²/σ₁².`,a,rel:0.02,h:`V(w₂) = ${s2} − (${s12})² / ${s1} = <b>${sig(a,4)}</b>`}; },
  ()=>{ const s1=sig(rnd(0.005,0.09),3), s12=sig(pick([-1,1,1])*rnd(0.0002,0.004),3); const a=s12/Math.sqrt(s1);
    return {t:'IRF · h = 0',q:`σ₁² = ${s1}, σ₁₂ = ${s12}. Choc w₁ d'un écart-type : réponse de x₂ à h = 0 ?`,a,rel:0.02,h:`Réponse à h = 0 du choc w₁ : (σ₁, σ₁₂/σ₁). Ici σ₁ = √${s1} = ${sig(Math.sqrt(s1),4)} ⇒ réponse de x₂ = ${s12} / ${sig(Math.sqrt(s1),4)} = <b>${sig(a,4)}</b>`}; },
  ()=>{ const a11=rd(rnd(-0.5,0.8),2), a12=rd(rnd(-0.4,0.4),2), h1=rd(rnd(0.02,0.3),3), h2=rd(rnd(-0.05,0.05),3); const a=a11*h1+a12*h2;
    return {t:'IRF · h = 1',q:`A₁ a pour 1<sup>re</sup> ligne (${ft(a11)}, ${ft(a12)}). Réponse à h = 0 : (${ft(h1)}, ${ft(h2)}). 1<sup>re</sup> composante à h = 1 ?`,a,abs:0.0008,rel:0.02,h:`h=1 = A₁ · h₀ ⇒ ${ft(a11)}×${ft(h1)} + ${ft(a12)}×(${ft(h2)}) = <b>${ft(a,4)}</b>`}; },
  ()=>{ const c=rd(rnd(0,0.02),3), f=pick([0.3,0.5,0.6,-0.3,0.4]), x=rd(rnd(-0.05,0.08),3); const a=c+f*x;
    return {t:'Prévision AR(1)',q:`${xs('t')} = ${ft(c)}${term(f,' '+xs('t−1'))} + ${es('t')}, ${xs('T')} = ${ft(x)}. Prévision x̂<sub>T+1</sub> ?`,a,abs:0.0006,h:`x̂<sub>T+1</sub> = ${ft(c)} + ${ft(f)} × ${ft(x)} = <b>${ft(a,4)}</b>`}; },
  ()=>{ const P=rd(rnd(40,120),2), d=rd(rnd(-0.03,0.05),4); const a=P*Math.exp(d);
    return {t:'Prévision en niveau',q:`d = Δlog P. Dernier niveau P<sub>T</sub> = ${P}, prévision d̂<sub>T+1</sub> = ${d}. Prévision de P<sub>T+1</sub> ?`,a,rel:0.002,h:`log P̂<sub>T+1</sub> = log P<sub>T</sub> + d̂ ⇒ P̂ = ${P} × e<sup>${d}</sup> = <b>${ft(a,2)}</b>`}; },
  ()=>{ const e=[0,0,0].map(()=>rd(pick([-1,1])*rnd(0.1,2),2)); const a=e.reduce((s,v)=>s+Math.abs(v),0)/3;
    return {t:'MAE',q:`Erreurs de prévision : ${e.map(v=>fx(v,2)).join(' ; ')}. Calcule le MAE.`,a,h:`MAE = (${e.map(v=>ft(Math.abs(v),2)).join(' + ')}) / 3 = <b>${ft(a,4)}</b>`}; },
  ()=>{ const r=ri(0,2); const cv=[15.49,3.84]; const tr=[r>=1?rd(rnd(18,60),2):rd(rnd(4,14.5),2), r>=2?rd(rnd(4.5,12),2):rd(rnd(0.1,3.5),2)];
    return {t:'Johansen · trace',q:`Test de la trace (2 variables) : r = 0 → ${tr[0]} (seuil 5 % : ${cv[0]}) ; r ≤ 1 → ${tr[1]} (seuil 5 % : ${cv[1]}). Rang de cointégration ?`,o:['r = 0 : pas de cointégration','r = 1 : une relation, VECM','r = 2 : les séries sont I(0)'],c:r,h:`On teste séquentiellement en partant de r = 0 et on s'arrête au premier non-rejet. ${tr[0]>cv[0]?`${tr[0]} &gt; ${cv[0]} : rejet de r = 0. `:`${tr[0]} &lt; ${cv[0]} : non-rejet ⇒ <b>r = 0</b>.`}${tr[0]>cv[0]?(tr[1]>cv[1]?`${tr[1]} &gt; ${cv[1]} : rejet de r ≤ 1 ⇒ <b>r = 2</b> (rang plein : séries stationnaires).`:`${tr[1]} &lt; ${cv[1]} : non-rejet ⇒ <b>r = 1</b>.`):''}`}; },
  ()=>{ const p=pick([1,2]), T=ri(150,400), F=rd(pick([rnd(0.2,2.6),rnd(3.4,20)]),3); const df2=2*(T-p-2*p); const cv=p===1?3.84:3.00;
    return {t:'Granger · décision',q:`VAR(${p}) bivarié, T = ${T}. Test de Granger « x₁ ne cause pas x₂ » : F = ${F}, loi F(${p}, ${df2}). Décision à 5 % ?`,o:['Rejet : x₁ cause x₂ au sens de Granger','Non-rejet : pas de causalité'],c:F>cv?0:1,h:`Seuil F(${p}, ∞) à 5 % ≈ ${cv}${p===1?' (= χ²(1))':''}. ${F} ${F>cv?'&gt;':'&lt;'} ${cv} ⇒ <b>${F>cv?'x₁ cause x₂':'pas de causalité'}</b>.`}; }
];
function sprintItem(prev){
  const w=S.get('qwrong',[]);
  const kind=wpick([['qcm',45],['calc',38],['flash',17]]);
  if(kind==='qcm'){ let pool=E.qcm; if(w.length&&Math.random()<0.35) pool=E.qcm.filter(q=>w.includes(qid(q))); let q; do{ q=pick(pool); }while(pool.length>1&&prev&&prev.src===q); return {kind,src:q}; }
  if(kind==='flash'){ const lb=S.get('leitner',{}); const key=c=>'f'+qid({q:c.f}); const c=wpick(E.flash.map(c=>{const b=lb[key(c)]||1; return [c,b===1?6:b===2?3:1];})); return {kind,src:c,key:key(c)}; }
  let g; do{ g=pick(MICRO); }while(prev&&prev.gen===g); return {kind,gen:g,src:g()};
}
let SP=null, SPtick=null, PAUSE=null;
function beep(){ try{ const A=window.AudioContext||window.webkitAudioContext; const ctx=new A(); [0,0.22,0.44].forEach(t=>{ const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.value=880; g.gain.setValueAtTime(0.0001,ctx.currentTime+t); g.gain.exponentialRampToValueAtTime(0.2,ctx.currentTime+t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+t+0.18); o.connect(g).connect(ctx.destination); o.start(ctx.currentTime+t); o.stop(ctx.currentTime+t+0.2); }); }catch(e){} }
const mmss=ms=>{ const s=Math.max(0,Math.ceil(ms/1000)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };
const BASE_TITLE=document.title;
function initSprint(){ renderSprintSetup(); document.addEventListener('keydown',sprintKeys); }
function sprintCfg(){ return S.get('sprintCfg',{rev:5,work:5,sound:true}); }
function renderSprintSetup(){
  clearInterval(SPtick); SP=null; document.title=BASE_TITLE;
  const box=$('#sprintBox'), cfg=sprintCfg(), hist=S.get('sprints',[]);
  const today=new Date().toLocaleDateString('fr-FR'), td=hist.filter(h=>h.d===today);
  const tq=td.reduce((s,h)=>s+h.n,0), tok=td.reduce((s,h)=>s+h.ok,0);
  const opt=(v,arr,suf)=>arr.map(x=>`<option value="${x}" ${x===v?'selected':''}>${x?x+suf:'aucune'}</option>`).join('');
  box.innerHTML=`<div class="grid3">
    <div class="card kpi"><span class="lab">Sprints aujourd'hui</span><span class="big">${td.length}</span><span class="small muted">${td.length?Math.round(td.reduce((s,h)=>s+h.m,0))+' min de révision':'pas encore lancé'}</span></div>
    <div class="card kpi"><span class="lab">Questions aujourd'hui</span><span class="big">${tq}</span><span class="small muted">${tq?Math.round(tok/tq*100)+' % de réussite':'—'}</span></div>
    <div class="card kpi"><span class="lab">Record de série</span><span class="big">${S.get('sprintBest',0)}</span><span class="small muted">bonnes réponses d'affilée</span></div>
  </div>
  <div class="card">
    <h2>Lancer un sprint</h2>
    <p class="small muted">Questions en rafale, mélangées : QCM de cours (tes erreurs reviennent plus souvent), petits calculs type partiel (ρ(h), racines, Ljung-Box, Cholesky, IRF, MAE…) et flashcards. Quand le temps est écoulé, le site lance le minuteur de travail et sonne quand c'est l'heure de revenir.</p>
    <div class="row"><label class="small" for="spRev">Révision</label><select id="spRev">${opt(cfg.rev,[3,5,10,15],' min')}</select>
    <label class="small" for="spWork">puis travail</label><select id="spWork">${opt(cfg.work,[0,5,10,15,25],' min')}</select>
    <label class="small"><input type="checkbox" id="spSound" ${cfg.sound?'checked':''}> son</label></div>
    <div class="row"><button class="btn" type="button" id="spGo">Lancer le sprint</button><span class="small muted">Clavier : 1–4 pour répondre, Entrée pour valider / continuer, Espace pour retourner une carte.</span></div>
  </div>
  ${hist.length?`<div class="card"><h3>Derniers sprints</h3><div class="tbl-wrap"><table><tr><th>Date</th><th>Durée</th><th>Questions</th><th>Réussite</th></tr>${hist.slice(-8).reverse().map(h=>`<tr><td>${h.d} ${h.h||''}</td><td class="num">${h.m} min</td><td class="num">${h.n}</td><td class="num">${h.n?Math.round(h.ok/h.n*100):0} %</td></tr>`).join('')}</table></div></div>`:''}`;
  const save=()=>S.set('sprintCfg',{rev:Number($('#spRev').value),work:Number($('#spWork').value),sound:$('#spSound').checked});
  ['spRev','spWork','spSound'].forEach(id=>$('#'+id).onchange=save);
  $('#spGo').onclick=()=>{ save(); startSprint(); };
}
function startSprint(){
  clearInterval(SPtick); PAUSE=null;
  const cfg=sprintCfg();
  SP={start:Date.now(),end:Date.now()+cfg.rev*60000,min:cfg.rev,n:0,ok:0,streak:0,best:0,miss:[],over:false,item:null,answered:false};
  const box=$('#sprintBox');
  box.innerHTML=`<div class="card sp-top"><div class="sp-time" id="spTime">${mmss(cfg.rev*60000)}</div><div class="sp-meta"><div class="bar"><i id="spBar" style="width:0%"></i></div><div class="row" style="justify-content:space-between"><span class="small" id="spScore">0 / 0</span><span class="small muted" id="spStreak"></span><button class="btn ghost sm" type="button" id="spStop">Terminer</button></div></div></div>
  <div class="card" id="spQ"></div>`;
  $('#spStop').onclick=()=>finishSprint();
  SPtick=setInterval(tickSprint,250); tickSprint();
  nextItem();
}
function tickSprint(){
  if(!SP) return; const left=SP.end-Date.now(), tot=SP.min*60000;
  const t=$('#spTime'); if(!t) return;
  t.textContent=mmss(left); $('#spBar').style.width=Math.min(100,(1-left/tot)*100)+'%';
  document.title=`${mmss(left)} · Sprint`;
  if(left<=0&&!SP.over){ SP.over=true; t.textContent='0:00'; t.classList.add('done'); if(SP.answered||!SP.item) finishSprint(); else $('#spStreak').textContent='Temps écoulé : termine cette question'; }
}
function updScore(){ $('#spScore').innerHTML=`<b>${SP.ok}</b> / ${SP.n} juste${SP.ok>1?'s':''}`; if(!SP.over) $('#spStreak').textContent=SP.streak>=2?`Série : ${SP.streak} 🔥`:''; }
function record(ok,label,answer){
  SP.n++; if(ok){ SP.ok++; SP.streak++; SP.best=Math.max(SP.best,SP.streak); } else { SP.streak=0; SP.miss.push({label,answer}); }
  SP.answered=true; updScore();
}
function nextItem(){
  if(!SP) return; if(SP.over) return finishSprint();
  const it=sprintItem(SP.item); SP.item=it; SP.answered=false;
  const box=$('#spQ'); const nextBtn=`<div class="row" style="margin-top:12px"><button class="btn" type="button" id="spNext">Suivant</button></div>`;
  if(it.kind==='qcm'){
    const q=it.src, order=shuffle(q.o.map((t,k)=>({t,k})));
    box.innerHTML=`<div class="row"><span class="pill acc">QCM</span><span class="pill">${E.chapters[q.c]}</span></div><h3>${esc(q.q)}</h3>
    <div class="steps">${order.map((o,j)=>`<button class="opt" type="button" data-k="${o.k}"><span class="k">${j+1}</span><span>${esc(o.t)}</span></button>`).join('')}</div><div id="spExp"></div>`;
    const btns=$$('.opt',box);
    btns.forEach(b=>b.onclick=()=>{ if(SP.answered) return; const ok=Number(b.dataset.k)===0;
      btns.forEach(x=>{ if(Number(x.dataset.k)===0) x.classList.add('right'); else if(x===b) x.classList.add('wrong'); x.disabled=true; });
      const st=S.get('qstats',{}), id=qid(q); st[id]=st[id]||{ok:0,ko:0}; ok?st[id].ok++:st[id].ko++; S.set('qstats',st);
      let w=S.get('qwrong',[]); w=w.filter(x=>x!==id); if(!ok) w.push(id); S.set('qwrong',w);
      record(ok,esc(q.q),esc(q.o[0]));
      $('#spExp').innerHTML=`<div class="note ${ok?'good':''}" style="margin-top:10px"><b>${ok?'Juste.':'Faux.'}</b> ${esc(q.e)}</div>`+nextBtn; afterAnswer(); });
  } else if(it.kind==='flash'){
    const c=it.src;
    box.innerHTML=`<div class="row"><span class="pill warn">Question de cours</span><span class="pill">${esc(c.d)}</span></div><h3>${esc(c.f)}</h3><p class="small muted">Réponds dans ta tête, puis retourne la carte.</p>
    <div class="row"><button class="btn ghost" type="button" id="spFlip">Voir la réponse</button></div><div id="spExp"></div>`;
    $('#spFlip').onclick=()=>{ $('#spFlip').parentElement.remove();
      $('#spExp').innerHTML=`<div class="note info">${esc(c.b)}</div><div class="row" style="margin-top:12px"><button class="btn ghost" type="button" id="spKo">À revoir (1)</button><button class="btn" type="button" id="spOk">Je savais (2)</button></div>`;
      const grade=ok=>{ if(SP.answered) return; const lb=S.get('leitner',{}); lb[it.key]=ok?Math.min(3,(lb[it.key]||1)+1):1; S.set('leitner',lb); record(ok,esc(c.f),esc(c.b)); nextItem(); };
      $('#spOk').onclick=()=>grade(true); $('#spKo').onclick=()=>grade(false); };
  } else {
    const m=it.src;
    box.innerHTML=`<div class="row"><span class="pill good">Calcul express</span><span class="pill">${m.t}</span></div><h3 class="sp-calc">${m.q}</h3>
    ${m.o?`<div class="steps">${m.o.map((t,j)=>`<button class="opt" type="button" data-k="${j}"><span class="k">${j+1}</span><span>${t}</span></button>`).join('')}</div>`
      :`<div class="row"><input class="num" id="spIn" type="text" inputmode="decimal" autocomplete="off" aria-label="réponse" placeholder="ta réponse"><button class="btn" type="button" id="spVal">Valider</button><span class="small muted">4 décimales suffisent</span></div>`}<div id="spExp"></div>`;
    const done=(ok,ans)=>{ record(ok,m.q,ans); $('#spExp').innerHTML=`<div class="note ${ok?'good':''}" style="margin-top:10px"><b>${ok?'Juste.':'Faux.'}</b> ${m.h}</div>`+nextBtn; afterAnswer(); };
    if(m.o){ const btns=$$('.opt',box); btns.forEach(b=>b.onclick=()=>{ if(SP.answered) return; const ok=Number(b.dataset.k)===m.c; btns.forEach(x=>{ if(Number(x.dataset.k)===m.c) x.classList.add('right'); else if(x===b) x.classList.add('wrong'); x.disabled=true; }); done(ok,m.o[m.c]); }); }
    else { const inp=$('#spIn'); inp.focus();
      const val=()=>{ if(SP.answered) return; const x=parseNum(inp.value); if(!isFinite(x)){ inp.classList.add('ko'); return; } const ok=Math.abs(x-m.a)<=(m.tol!=null?m.tol:Math.max(m.abs!=null?m.abs:0.0015,(m.rel!=null?m.rel:0.012)*Math.abs(m.a))); inp.classList.remove('ok','ko'); inp.classList.add(ok?'ok':'ko'); inp.disabled=true; $('#spVal').disabled=true; done(ok,ft(m.a,4)); };
      $('#spVal').onclick=val; inp.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); e.stopPropagation(); val(); } }; }
  }
}
function afterAnswer(){ const n=$('#spNext'); if(!n) return; n.onclick=nextItem; if(SP.over) n.textContent='Voir le bilan'; if(!$('#spIn')||$('#spIn').disabled) n.focus(); }
function finishSprint(){
  if(!SP) return; clearInterval(SPtick);
  const cfg=sprintCfg(), sp=SP; SP=null;
  const mins=Math.max(1,Math.round((Math.min(Date.now(),sp.end)-sp.start)/60000));
  if(sp.n){ const h=S.get('sprints',[]); const now=new Date(); h.push({d:now.toLocaleDateString('fr-FR'),h:now.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),m:mins,n:sp.n,ok:sp.ok}); S.set('sprints',h.slice(-200)); }
  if(sp.best>S.get('sprintBest',0)) S.set('sprintBest',sp.best);
  if(cfg.sound) beep();
  const box=$('#sprintBox');
  box.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><h2>Bilan du sprint : ${sp.ok} / ${sp.n}</h2><span class="pill ${sp.n&&sp.ok/sp.n>=0.75?'good':'warn'}">${sp.n?Math.round(sp.ok/sp.n*100):0} %</span></div>
    <div class="bar"><i style="width:${sp.n?sp.ok/sp.n*100:0}%"></i></div><p class="small muted">Meilleure série : ${sp.best} · ${mins} min</p>
    ${sp.miss.length?`<h3>À retenir</h3><div class="steps">${sp.miss.map(m=>`<div class="note"><div>${m.label}</div><div class="small" style="margin-top:4px">→ <b>${m.answer}</b></div></div>`).join('')}</div>`:(sp.n?'<p class="note good">Sans faute.</p>':'')}</div>
  <div class="card sp-top" id="spPause"></div>`;
  if(cfg.work>0) startPause(cfg.work); else renderPauseDone(false);
}
function startPause(min){
  PAUSE={end:Date.now()+min*60000,min};
  $('#spPause').innerHTML=`<div class="sp-time work" id="pTime">${mmss(min*60000)}</div><div class="sp-meta"><b>Pause : retourne travailler</b><div class="bar"><i id="pBar" style="width:0%"></i></div><div class="row"><button class="btn" type="button" id="pNow">Relancer un sprint maintenant</button><button class="btn ghost" type="button" id="pStop">Arrêter</button></div></div>`;
  $('#pNow').onclick=startSprint; $('#pStop').onclick=renderSprintSetup;
  const tick=()=>{ if(!PAUSE||!$('#pTime')){ clearInterval(SPtick); return; } const left=PAUSE.end-Date.now(); $('#pTime').textContent=mmss(left); $('#pBar').style.width=Math.min(100,(1-left/(PAUSE.min*60000))*100)+'%'; document.title=`${mmss(left)} · Travail`;
    if(left<=0){ clearInterval(SPtick); PAUSE=null; if(sprintCfg().sound) beep(); renderPauseDone(true); } };
  SPtick=setInterval(tick,500); tick();
}
function renderPauseDone(fromPause){
  document.title=fromPause?'⏰ À toi de réviser !':BASE_TITLE;
  const el=$('#spPause'); if(!el) return;
  el.innerHTML=`<div class="sp-meta"><b>${fromPause?'C\'est l\'heure du prochain sprint.':'Sprint terminé.'}</b><div class="row"><button class="btn" type="button" id="pNow">Lancer le sprint suivant</button><button class="btn ghost" type="button" id="pStop">Retour</button></div></div>`;
  $('#pNow').onclick=startSprint; $('#pStop').onclick=renderSprintSetup;
  const back=()=>{ if(document.title.startsWith('⏰')) document.title=BASE_TITLE; window.removeEventListener('focus',back); }; if(fromPause) window.addEventListener('focus',back);
}
function sprintKeys(e){
  const v=$('#v-sprint'); if(!v||v.hidden) return; const tag=(e.target.tagName||'').toLowerCase();
  if(tag==='input'||tag==='select'||tag==='textarea') return;
  if(e.key==='Enter'){ const b=$('#spNext')||$('#pNow')||(!SP&&$('#spGo')); if(b&&document.activeElement!==b){ e.preventDefault(); b.click(); } return; }
  if(e.key===' '&&$('#spFlip')){ e.preventDefault(); $('#spFlip').click(); return; }
  if(/^[1-4]$/.test(e.key)){ if($('#spKo')){ e.preventDefault(); (e.key==='1'?$('#spKo'):e.key==='2'?$('#spOk'):null)?.click(); return; }
    const b=$$('#spQ .opt')[Number(e.key)-1]; if(b&&!b.disabled){ e.preventDefault(); b.click(); } }
}

const INIT={sprint:initSprint,methode:initMethode,exo1:initExo1,drills:initDrills,qcm:initQcm,annales:initAnnales,blanc:initBlanc,flash:initFlash,tables:initTables};

/* ---- thème & autocorrélogramme ---- */
function applyTheme(t){ const r=document.documentElement; if(t==='auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme',t); $('#themeBtn').textContent='Thème : '+({auto:'auto',light:'clair',dark:'sombre'}[t]); drawACF(); }
function drawACF(){
  const cv=$('#acf'); if(!cv) return; const w=cv.clientWidth||200, h=58, dpr=window.devicePixelRatio||1; cv.width=w*dpr; cv.height=h*dpr; const g=cv.getContext('2d'); g.scale(dpr,dpr);
  const cs=getComputedStyle(document.documentElement); const acc=cs.getPropertyValue('--accent').trim()||'#2349B8', mut=cs.getPropertyValue('--muted').trim()||'#888';
  const n=20, base=h-10, band=(1.96/Math.sqrt(120))*(h-16);
  g.clearRect(0,0,w,h); g.strokeStyle=mut; g.lineWidth=1; g.beginPath(); g.moveTo(0,base); g.lineTo(w,base); g.stroke();
  g.setLineDash([3,3]); g.beginPath(); g.moveTo(0,base-band); g.lineTo(w,base-band); g.stroke(); g.setLineDash([]);
  const step=w/(n+1); g.fillStyle=acc;
  for(let k=0;k<=n;k++){ const r=Math.pow(0.82,k)*(k%2&&k>6?0.9:1); const x=step*(k+0.5); g.fillRect(x-1.5,base-r*(h-16),3,r*(h-16)); }
  g.fillStyle=mut; g.font='9px "IBM Plex Mono", monospace'; g.fillText('ACF  ±1.96/√T',2,9);
}

function init(){
  buildNav();
  let th=S.get('theme','auto'); applyTheme(th);
  $('#themeBtn').onclick=()=>{ th={auto:'light',light:'dark',dark:'auto'}[th]; S.set('theme',th); applyTheme(th); };
  if(window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',drawACF);
  window.addEventListener('resize',drawACF);
  window.addEventListener('hashchange',show);
  show();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
