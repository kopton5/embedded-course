/* 平台助手:每页右侧的问答面板。页面中不含任何 API Key。 */
(function(){
var EP_KEY='qa_endpoint', MAX_HIST=16, hist=[], els={};
var CSS=[
'#qa-btn{position:fixed;right:18px;bottom:18px;z-index:1000;background:linear-gradient(90deg,#1F4E79,#2d6aa3);color:#fff;border:none;border-radius:24px;padding:11px 18px;font:14px "Microsoft YaHei",sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(20,40,70,.35)}',
'#qa-btn:hover{filter:brightness(1.08)}',
'@media (max-width:600px){#qa-btn{right:12px;bottom:12px;padding:10px 14px;font-size:13px}#qa-panel{width:100vw;height:100vh;height:100dvh}#qa-form textarea{font-size:16px;height:52px}#qa-head .t{font-size:14px}#qa-btn-hidden{display:none}}',
'#qa-panel{position:fixed;top:0;right:0;bottom:0;width:min(390px,100vw);z-index:1001;background:#fff;box-shadow:-6px 0 24px rgba(20,40,70,.18);transform:translateX(105%);transition:transform .25s ease;display:flex;flex-direction:column;font:14px/1.6 "Microsoft YaHei",sans-serif;color:#222}',
'#qa-panel.open{transform:none}',
'#qa-head{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #e3e9ef;background:#f6f9fc}',
'#qa-head .t{font-weight:bold;color:#1F4E79;font-size:15px}',
'#qa-head .m{font-size:12px;color:#667;background:#e9eef4;border-radius:10px;padding:1px 8px}',
'#qa-head .sp{flex:1}',
'#qa-head button{background:none;border:none;font-size:18px;cursor:pointer;color:#556;padding:2px 6px;border-radius:4px}',
'#qa-head button:hover{background:#e3e9ef}',
'#qa-set{display:none;padding:10px 14px;border-bottom:1px solid #e3e9ef;background:#fbfcfd;font-size:12px;color:#445}',
'#qa-set.open{display:block}',
'#qa-set input{width:100%;box-sizing:border-box;padding:5px 7px;border:1px solid #b9c4d0;border-radius:4px;margin:4px 0;font-size:12px}',
'#qa-set button{font-size:12px;padding:3px 12px;border:1px solid #2d6aa3;background:#2d6aa3;color:#fff;border-radius:4px;cursor:pointer}',
'#qa-log{flex:1;overflow:auto;padding:12px 14px;background:#fff}',
'.qa-msg{margin:8px 0;padding:8px 11px;border-radius:8px;max-width:92%;white-space:pre-wrap;word-break:break-word}',
'.qa-me{background:#2d6aa3;color:#fff;margin-left:auto}',
'.qa-bot{background:#f1f4f8;color:#222}',
'.qa-err{background:#fde8e8;color:#8e2a1f}',
'.qa-bot a{display:block;color:#0b4a8a;text-decoration:none;margin:4px 0;font-weight:bold}',
'.qa-bot a span{display:block;font-weight:normal;color:#556;font-size:12px}',
'#qa-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #e3e9ef;background:#fbfcfd}',
'#qa-form textarea{flex:1;resize:none;height:44px;padding:6px 8px;border:1px solid #b9c4d0;border-radius:6px;font:14px "Microsoft YaHei",sans-serif}',
'#qa-form button{padding:0 16px;border:none;background:#1F4E79;color:#fff;border-radius:6px;cursor:pointer;font-size:14px}',
'#qa-note{font-size:11px;color:#889;padding:0 14px 8px;background:#fbfcfd}',
'#qa-log .qa-msg{font-size:15px}'
].join('\n');

function tokens(q){
 q=(q||'').toLowerCase().replace(/\s+/g,' ').trim(); if(!q) return [];
 var out=[]; q.split(' ').forEach(function(w){
  if(!w) return;
  if(/^[\x00-\x7f]+$/.test(w)) out.push(w);
  else { for(var i=0;i<w.length-1;i++) out.push(w.substr(i,2)); if(w.length===1) out.push(w); }
 });
 return out;
}
function search(index,q){
 var ts=tokens(q); if(!ts.length) return [];
 var res=[];
 (index||[]).forEach(function(p){
  if(p.url==='search.html') return;
  var txt=p.text||'', t=txt.toLowerCase(), title=(p.title||'').toLowerCase(), score=0, first=-1;
  ts.forEach(function(k){
   var i=t.indexOf(k);
   if(i>=0){ score+=1; if(first<0||i<first) first=i; }
   if(title.indexOf(k)>=0) score+=3;
  });
  if(score>0) res.push({url:p.url,title:p.title,score:score,snip:first>=0?txt.substr(Math.max(0,first-30),110):''});
 });
 res.sort(function(a,b){return b.score-a.score});
 return res.slice(0,3);
}
window.__qAssistTest={search:search,tokens:tokens};

function ensureIndex(cb){
 if(window.SEARCH_INDEX) return cb();
 var s=document.createElement('script'); s.src='search_index.js';
 s.onload=function(){cb()}; s.onerror=function(){cb()};
 document.head.appendChild(s);
}
function addMsg(kind,text){
 var d=document.createElement('div'); d.className='qa-msg '+(kind==='me'?'qa-me':kind==='err'?'qa-err':'qa-bot');
 d.textContent=text; els.log.appendChild(d); els.log.scrollTop=els.log.scrollHeight; return d;
}
function addLinks(list){
 var d=document.createElement('div'); d.className='qa-msg qa-bot';
 list.forEach(function(r){
  var a=document.createElement('a'); a.href=r.url; a.textContent=r.title;
  var s=document.createElement('span'); s.textContent=r.snip?('…'+r.snip.replace(/\s+/g,' ')+'…'):'';
  a.appendChild(s); d.appendChild(a);
 });
 els.log.appendChild(d); els.log.scrollTop=els.log.scrollHeight;
}
function pageExcerpt(){
 var m=document.querySelector('main'); var t=(m||document.body).textContent||'';
 return t.replace(/\s+/g,' ').substr(0,1200);
}
function demoAnswer(q){
 ensureIndex(function(){
  var r=search(window.SEARCH_INDEX||[],q);
  if(!r.length){ addMsg('bot','站内没有找到与"'+q+'"相关的内容。可以换个关键词,或到"搜索"页面查看。'); return; }
  addMsg('bot','在站内找到以下相关页面(当前为站内检索模式,未调用 AI):');
  addLinks(r);
 });
}
function aiAnswer(ep,q){
 var pending=addMsg('bot','正在思考……');
 fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({question:q,page:location.pathname,title:document.title,pageText:pageExcerpt(),history:hist.slice(-8)})})
 .then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
 .then(function(d){ var a=d.answer||d.reply||'(助手没有返回内容)'; pending.textContent=a; hist.push({role:'assistant',content:a}); })
 .catch(function(e){ pending.className='qa-msg qa-err'; pending.textContent='连接助手失败:'+e.message+'。请检查接口地址;若是在本机直接打开页面,浏览器可能阻止跨域请求。'; });
}
function send(){
 var q=els.input.value.trim(); if(!q) return;
 els.input.value=''; addMsg('me',q); hist.push({role:'user',content:q});
 if(hist.length>MAX_HIST) hist=hist.slice(-MAX_HIST);
 var ep=localStorage.getItem(EP_KEY);
 if(ep) aiAnswer(ep,q); else demoAnswer(q);
}
function refreshMode(){
 var ep=localStorage.getItem(EP_KEY);
 els.mode.textContent=ep?'AI 模式':'站内检索';
 els.ep.value=ep||'';
}
function init(){
 if(!document.body) return;
 var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
 var btn=document.createElement('button'); btn.id='qa-btn'; btn.textContent='✦ 问助手';
 var panel=document.createElement('div'); panel.id='qa-panel';
 panel.innerHTML='';
 var head=document.createElement('div'); head.id='qa-head';
 var t=document.createElement('span'); t.className='t'; t.textContent='平台助手';
 var m=document.createElement('span'); m.className='m';
 var sp=document.createElement('span'); sp.className='sp';
 var gear=document.createElement('button'); gear.title='设置'; gear.textContent='⚙';
 var x=document.createElement('button'); x.title='关闭'; x.textContent='×';
 head.appendChild(t); head.appendChild(m); head.appendChild(sp); head.appendChild(gear); head.appendChild(x);
 var set=document.createElement('div'); set.id='qa-set';
 set.innerHTML='<div>AI 代理地址(可留空,留空即为站内检索模式)</div>';
 var ep=document.createElement('input'); ep.placeholder='例如 https://你的代理地址/chat'; 
 var save=document.createElement('button'); save.textContent='保存'; save.style.marginTop='4px';
 var warn=document.createElement('div'); warn.style.color='#8e2a1f'; warn.style.marginTop='4px';
 warn.textContent='只填代理地址。不要填写 API Key,页面内容公开可见。';
 set.appendChild(ep); set.appendChild(save); set.appendChild(warn);
 var log=document.createElement('div'); log.id='qa-log';
 var greet=document.createElement('div'); greet.className='qa-msg qa-bot';
 greet.textContent='我可以帮您查找平台内容,也可以回答与当前页面相关的问题。当前页面:'+document.title;
 log.appendChild(greet);
 var form=document.createElement('div'); form.id='qa-form';
 var input=document.createElement('textarea'); input.placeholder='输入问题,回车发送';
 var send_b=document.createElement('button'); send_b.textContent='发送';
 form.appendChild(input); form.appendChild(send_b);
 var note=document.createElement('div'); note.id='qa-note';
 note.textContent='对话内容仅在您的浏览器与代理之间传输;本站不保存记录。';
 panel.appendChild(head); panel.appendChild(set); panel.appendChild(log); panel.appendChild(form); panel.appendChild(note);
 document.body.appendChild(btn); document.body.appendChild(panel);
 els={btn:btn,panel:panel,log:log,input:input,mode:m,ep:ep,set:set};
 btn.addEventListener('click',function(){panel.classList.toggle('open');if(panel.classList.contains('open'))input.focus()});
 x.addEventListener('click',function(){panel.classList.remove('open')});
 gear.addEventListener('click',function(){set.classList.toggle('open')});
 save.addEventListener('click',function(){
  var v=ep.value.trim();
  if(/sk-|api[_-]?key|bearer\s/i.test(v)){ warn.textContent='这看起来像 API Key。请不要填写,应把 Key 放在代理服务端。'; warn.style.color='#8e2a1f'; return; }
  if(v) localStorage.setItem(EP_KEY,v); else localStorage.removeItem(EP_KEY);
  refreshMode(); set.classList.remove('open'); addMsg('bot','已切换为'+(v?'AI 模式':'站内检索模式')+'。');
 });
 send_b.addEventListener('click',send);
 input.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); send(); } });
 refreshMode();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
