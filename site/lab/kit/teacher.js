/* ParK_iLab teacher entry: a 4-digit pad in front of teacher mode. Fourth digit checks by itself.
   To change the code run tools/lab-upgrade/setpin.py and replace KEY below. */
(function(){
  if(window.teachGate) return;
  const KEY = '31bc8abea49a3802', REM = 'ilab-teacher-key';
  const hash = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for(let r=0;r<4000;r++){ const t = s + (r%10); for(let i=0;i<t.length;i++){ const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761) >>> 0; b = Math.imul(b ^ c, 1597334677) >>> 0; } a = (a ^ (b >>> 13)) >>> 0; b = (b ^ (a >>> 16)) >>> 0; } return a.toString(16).padStart(8,'0') + b.toString(16).padStart(8,'0'); };
  const kept = () => { try{ return localStorage.getItem(REM)===KEY; }catch(e){ return false; } };
  window.teachKept = kept;
  window.teachForget = () => { try{ localStorage.removeItem(REM); }catch(e){} };
  let bad = 0, until = 0;
  window.teachGate = ok => {
    if(kept()) return ok();
    if(document.getElementById('tgate')) return;
    const w = document.createElement('div'); w.id = 'tgate'; w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-label','ใส่รหัสครู');
    w.innerHTML = `<style>
#tgate{position:fixed;inset:0;z-index:2147483000;background:rgba(18,24,44,.62);display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit}
#tgate .bx{background:#fff;color:#1C2340;border-radius:24px;padding:20px 22px 16px;width:300px;max-width:100%;box-shadow:0 20px 60px rgba(10,16,40,.35);text-align:center}
#tgate h3{margin:0;font-size:21px;line-height:1.4;font-weight:700}
#tgate .ms{min-height:24px;font-size:15px;line-height:24px;color:#5B6478;margin:2px 0 8px}
#tgate .ms.er{color:#C0291C}
#tgate .dt{display:flex;gap:16px;justify-content:center;margin:0 0 14px}
#tgate .dt i{width:16px;height:16px;border-radius:50%;border:2px solid #8A94AB;box-sizing:border-box}
#tgate .dt i.on{background:#3B6FE0;border-color:#3B6FE0}
#tgate .bx.no{animation:tgs .3s}
@keyframes tgs{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
#tgate .kp{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
#tgate button{font:inherit;font-size:25px;font-weight:600;height:56px;border:0;border-radius:16px;background:#EDF1FA;color:#1C2340;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#tgate button:active{background:#D3DEF7}
#tgate button.tx{font-size:16px;background:none;color:#3A4560}
#tgate button:focus-visible{outline:3px solid #3B6FE0;outline-offset:1px}
#tgate label{display:flex;align-items:center;justify-content:center;gap:9px;font-size:16px;min-height:44px;margin-top:8px;cursor:pointer}
#tgate input{width:21px;height:21px;accent-color:#3B6FE0;margin:0}
@media (prefers-reduced-motion:reduce){#tgate .bx.no{animation:none}}
</style><div class="bx"><h3>รหัสครู</h3><div class="ms" aria-live="polite">กดครบ 4 ตัวแล้วเข้าเลย</div><div class="dt"><i></i><i></i><i></i><i></i></div><div class="kp">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-k="${n}">${n}</button>`).join('')}<button type="button" class="tx" data-k="x">ยกเลิก</button><button type="button" data-k="0">0</button><button type="button" class="tx" data-k="b" aria-label="ลบ">ลบ</button></div><label><input type="checkbox">จำเครื่องนี้ ครั้งหน้าไม่ต้องใส่</label></div>`;
    document.body.appendChild(w);
    const q = s => w.querySelector(s), bx = q('.bx'), ms = q('.ms'); let v = '';
    const dots = () => w.querySelectorAll('.dt i').forEach((d,i)=>d.classList.toggle('on', i < v.length));
    const close = () => { document.removeEventListener('keydown', kd, true); w.remove(); };
    const msg = (t, er) => { ms.textContent = t; ms.classList.toggle('er', !!er); };
    const press = k => { if(k==='x') return close(); if(k==='b'){ v = v.slice(0,-1); return dots(); }
      const left = Math.ceil((until - Date.now())/1000); if(left > 0) return msg(`ใส่ผิดหลายครั้ง รออีก ${left} วินาที`, 1);
      if(v.length > 3) return; v += k; dots(); if(v.length < 4) return;
      if(hash(v)===KEY){ if(q('input').checked) try{ localStorage.setItem(REM, KEY); }catch(e){} bad = 0; close(); return ok(); }
      bad++; v = ''; if(bad%5===0){ until = Date.now() + 30000; msg('ใส่ผิดหลายครั้ง รออีก 30 วินาที', 1); } else msg('รหัสไม่ถูก ลองใหม่', 1); bx.classList.remove('no'); void bx.offsetWidth; bx.classList.add('no'); setTimeout(dots, 160); };
    const kd = e => { if(/^[0-9]$/.test(e.key)) press(e.key); else if(e.key==='Backspace') press('b'); else if(e.key==='Escape') press('x'); else return; e.preventDefault(); e.stopPropagation(); };
    document.addEventListener('keydown', kd, true);
    w.addEventListener('click', e=>{ const b = e.target.closest('[data-k]'); if(b) press(b.dataset.k); else if(e.target===w) close(); });
    if(document.activeElement && document.activeElement.blur) document.activeElement.blur();
  };
})();
