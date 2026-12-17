(function(){
  const KEY='pd_pin';
  const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};
  window.PDPIN={
    set(pin){localStorage.setItem(KEY,hash(pin))},
    clear(){localStorage.removeItem(KEY)},
    has(){return !!localStorage.getItem(KEY)},
    ok(pin){return localStorage.getItem(KEY)===hash(pin)}
  };
  if(!localStorage.getItem(KEY))return;
  const st=document.createElement('style');
  st.textContent=`.pin-ov{position:fixed;inset:0;background:#0b0f14;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px}
  .pin-dots{display:flex;gap:10px}.pin-dots i{width:14px;height:14px;border-radius:50%;border:2px solid #3b4a5a}.pin-dots i.on{background:#3b82f6;border-color:#3b82f6}
  .pin-pad{display:grid;grid-template-columns:repeat(3,64px);gap:12px}.pin-pad button{width:64px;height:64px;border-radius:50%;background:#141b23;border:1px solid #22303d;color:#e8eef4;font-size:22px;font-weight:600;margin:0;padding:0}
  .pin-msg{color:#8ba0b4;font-size:13px;height:18px}.pin-x{font-size:16px!important;color:#8ba0b4!important}`;
  document.head.appendChild(st);
  const ov=document.createElement('div');
  ov.className='pin-ov';
  ov.innerHTML=`<div style="font-weight:700;font-size:17px">Predictamen</div>
  <div class="pin-msg" id="pinmsg">Ingresa tu PIN</div>
  <div class="pin-dots" id="pindots"><i></i><i></i><i></i><i></i></div>
  <div class="pin-pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}<button class="pin-x" data-x="1">&#8592;</button><button data-n="0">0</button><button class="pin-x" data-x="1">&#10005;</button></div>`;
  document.body.appendChild(ov);
  document.body.style.overflow='hidden';
  let buf='';
  const dots=()=>[...ov.querySelectorAll('#pindots i')].forEach((d,i)=>d.classList.toggle('on',i<buf.length));
  ov.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.x){buf=buf.slice(0,-1);dots();return}
    buf+=b.dataset.n;dots();
    if(buf.length===4){
      if(window.PDPIN.ok(buf)){ov.remove();document.body.style.overflow=''}
      else{buf='';dots();ov.querySelector('#pinmsg').textContent='PIN incorrecto';setTimeout(()=>ov.querySelector('#pinmsg').textContent='Ingresa tu PIN',1200)}
    }
  });
})();
