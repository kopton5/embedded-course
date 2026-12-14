
window.SK=(function(){
var TOP=['B12','B13','B14','B15','A8','A9','A10','A11','A12','A15','B3','B4','B5','B6','B7','B8','B9','5V','G','3V3'];
var BOT=['VB','C13','C14','C15','A0','A1','A2','A3','A4','A5','A6','A7','B0','B1','B10','B11','R','3V3','G','G'];
var BX=70,BY=55,BW=600,BH=210;
function $(i){return document.getElementById(i)}
function num(n,d){return String(parseFloat(Number(n).toFixed(d)))}
function fmtF(f){return f>=1e6?num(f/1e6,3)+' MHz':f>=1e3?num(f/1e3,3)+' kHz':num(f,3)+' Hz'}
function fmtT(t){var a=Math.abs(t);return a>=1?num(t,2)+' s':a>=1e-3?num(t*1e3,3)+' ms':a>=1e-6?num(t*1e6,2)+' μs':num(t*1e9,1)+' ns'}
function hex(v,n){var s=(v>>>0).toString(16).toUpperCase();while(s.length<(n||2))s='0'+s;return s}
var TDIV=[];(function(){for(var e=-9;e<=0;e++){[1,2,5].forEach(function(m){TDIV.push(parseFloat(m+'e'+e))})}})();
function pinXY(l){var i=TOP.indexOf(l);if(i>=0)return {x:BX+52+i*26.5,y:BY+18,top:true};i=BOT.indexOf(l);if(i>=0)return {x:BX+52+i*26.5,y:BY+BH-18,top:false};return null}
function mix(rgb,lv){var c=rgb.split(',').map(Number);return 'rgb('+c.map(function(v){return Math.round(v*(0.22+0.78*lv))}).join(',')+')'}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function glow(x,gx,gy,rgb,a){var r=10+30*a,g=x.createRadialGradient(gx,gy,1,gx,gy,r);g.addColorStop(0,'rgba('+rgb+','+(0.85*a)+')');g.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=g;x.beginPath();x.arc(gx,gy,r,0,6.283);x.fill()}

/* ---------- 虚拟开发板 ---------- */
function board(cv,o){
 o=o||{};var x=cv.getContext('2d'),W=cv.width,H=cv.height;x.clearRect(0,0,W,H);
 var bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#e7ebef');bg.addColorStop(1,'#cfd6dd');x.fillStyle=bg;x.fillRect(0,0,W,H);
 x.fillStyle='rgba(0,0,0,.25)';rr(x,BX+6,BY+8,BW,BH,10);x.fill();
 var pg=x.createLinearGradient(0,BY,0,BY+BH);pg.addColorStop(0,'#1d5fa8');pg.addColorStop(1,'#123f74');x.fillStyle=pg;rr(x,BX,BY,BW,BH,10);x.fill();
 x.strokeStyle='#0c2c52';x.lineWidth=2;x.stroke();
 x.strokeStyle='rgba(120,170,230,.35)';x.lineWidth=1.2;
 for(var k=0;k<7;k++){x.beginPath();x.moveTo(BX+170+k*22,BY+40);x.lineTo(BX+170+k*22,BY+70);x.lineTo(BX+250+k*14,BY+95);x.stroke()}
 var hl=o.hl||[];
 function hdr(labels,yy,ly){for(var i=0;i<20;i++){var px=BX+52+i*26.5;x.fillStyle='#111';x.fillRect(px-7,yy-7,14,14);var hg=x.createLinearGradient(px-4,yy-4,px+4,yy+4);hg.addColorStop(0,'#fff3b0');hg.addColorStop(1,'#b8962e');x.fillStyle=hg;x.fillRect(px-3.5,yy-3.5,7,7);
  var h=hl.indexOf(labels[i])>=0;x.fillStyle=h?'#ffd84a':'#e8f0ff';x.font=(h?'bold ':'')+'10px Arial';x.textAlign='center';x.fillText(labels[i],px,ly)}}
 hdr(TOP,BY+18,BY+40);hdr(BOT,BY+BH-18,BY+BH-28);x.textAlign='left';
 x.fillStyle='#9aa3ab';rr(x,BX-22,BY+80,34,48,4);x.fill();x.fillStyle='#5c646b';rr(x,BX-14,BY+92,18,24,2);x.fill();x.fillStyle='#e8f0ff';x.font='10px Arial';x.fillText('USB',BX+16,BY+108);
 var cx=BX+290,cy=BY+105,cs=78;x.fillStyle='#b9bec4';
 for(var s=0;s<12;s++){var q=-cs/2+6+s*(cs-12)/11;x.fillRect(cx+q-1.5,cy-cs/2-7,3,7);x.fillRect(cx+q-1.5,cy+cs/2,3,7);x.fillRect(cx-cs/2-7,cy+q-1.5,7,3);x.fillRect(cx+cs/2,cy+q-1.5,7,3)}
 var cg=x.createLinearGradient(cx-cs/2,cy-cs/2,cx+cs/2,cy+cs/2);cg.addColorStop(0,'#2b2b2b');cg.addColorStop(1,'#151515');x.fillStyle=cg;x.fillRect(cx-cs/2,cy-cs/2,cs,cs);
 x.fillStyle='#3a3a3a';x.beginPath();x.arc(cx-cs/2+9,cy-cs/2+9,3,0,6.283);x.fill();
 x.fillStyle='#cfcfcf';x.font='bold 11px Arial';x.textAlign='center';x.fillText('STM32',cx,cy-12);x.font='10px Arial';x.fillText(o.chip||'F429',cx,cy+3);x.fillStyle='#9a9a9a';x.fillText('ARM',cx,cy+18);x.textAlign='left';
 var xg=x.createLinearGradient(0,BY+130,0,BY+150);xg.addColorStop(0,'#f4f6f8');xg.addColorStop(1,'#9aa2aa');x.fillStyle=xg;rr(x,BX+180,BY+128,46,20,9);x.fill();x.fillStyle='#444';x.font='9px Arial';x.fillText('8.000',BX+190,BY+142);
 x.fillStyle='#ddd';rr(x,BX+90,BY+70,30,30,3);x.fill();x.fillStyle='#222';x.beginPath();x.arc(BX+105,BY+85,9,0,6.283);x.fill();x.fillStyle='#e8f0ff';x.font='10px Arial';x.fillText('RESET',BX+87,BY+114);
 var on=o.power!==false;
 x.fillStyle='#ddd';x.fillRect(BX+398,BY+120,4,10);x.fillRect(BX+412,BY+120,4,10);x.fillStyle=on?'#3df06a':'#2b5a36';x.fillRect(BX+402,BY+120,10,10);if(on)glow(x,BX+407,BY+125,'61,240,106',.6);
 x.fillStyle='#e8f0ff';x.font='10px Arial';x.fillText('PWR',BX+420,BY+129);
 if(o.pc13!==null&&o.pc13!==undefined){x.fillStyle='#ddd';x.fillRect(BX+518,BY+120,4,10);x.fillRect(BX+532,BY+120,4,10);x.fillStyle=mix('90,200,255',o.pc13);x.fillRect(BX+522,BY+120,10,10);if(o.pc13>.05)glow(x,BX+527,BY+125,'90,200,255',o.pc13);x.fillStyle='#e8f0ff';x.fillText('LED0',BX+540,BY+129)}
 x.fillStyle='#e8f0ff';x.font='bold 11px Arial';x.fillText('STM32F429 开发板(示意)',BX+380,BY+80)}

/* ---------- 外部元件 ---------- */
function led(x,px,py,lv,rgb,label){rgb=rgb||'255,60,40';x.fillStyle='#bbb';x.fillRect(px-9,py+6,18,5);x.fillStyle=mix(rgb,lv);x.beginPath();x.arc(px,py,9,0,6.283);x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;x.stroke();
 x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(px-3,py-3,3,0,6.283);x.fill();if(lv>.03)glow(x,px,py,rgb,lv);if(label){x.fillStyle='#223';x.font='10px Arial';x.textAlign='center';x.fillText(label,px,py+24);x.textAlign='left'}}
function resistor(x,px,py,label){x.fillStyle='#d9c79a';rr(x,px-14,py-4,28,9,3);x.fill();x.fillStyle='#8a4b00';x.fillRect(px-8,py-4,3,9);x.fillStyle='#222';x.fillRect(px-2,py-4,3,9);x.fillStyle='#c0392b';x.fillRect(px+5,py-4,3,9);if(label){x.fillStyle='#223';x.font='9px Arial';x.textAlign='center';x.fillText(label,px,py-8);x.textAlign='left'}}
function button(x,px,py,pressed,label){x.fillStyle='#555';rr(x,px-16,py-16,32,32,4);x.fill();x.fillStyle=pressed?'#222':'#333';x.beginPath();x.arc(px,py,pressed?9:11,0,6.283);x.fill();x.fillStyle=pressed?'#666':'#999';x.beginPath();x.arc(px,py,pressed?6:8,0,6.283);x.fill();if(label){x.fillStyle='#223';x.font='10px Arial';x.textAlign='center';x.fillText(label,px,py+30);x.textAlign='left'}}
function pot(x,px,py,frac,label){x.fillStyle='#2a6fb0';rr(x,px-20,py-20,40,40,5);x.fill();x.fillStyle='#ddd';x.beginPath();x.arc(px,py,13,0,6.283);x.fill();var a=(-135+270*frac)*Math.PI/180;x.strokeStyle='#222';x.lineWidth=3;x.beginPath();x.moveTo(px,py);x.lineTo(px+11*Math.sin(a),py-11*Math.cos(a));x.stroke();if(label){x.fillStyle='#223';x.font='10px Arial';x.textAlign='center';x.fillText(label,px,py+34);x.textAlign='left'}}
function wire(x,pts,color,w){x.strokeStyle=color||'#d6a64a';x.lineWidth=w||2;x.beginPath();pts.forEach(function(p,i){if(i)x.lineTo(p[0],p[1]);else x.moveTo(p[0],p[1])});x.stroke()}
function probe(x,px,py,color,label,tx,ty){x.fillStyle='#555';x.beginPath();x.arc(px,py,6,0,6.283);x.fill();x.fillStyle=color||'#e0b800';x.fillRect(px-4,py-2,8,4);if(label){x.fillStyle='#222';x.font='bold 11px Arial';x.fillText(label,tx,ty)}}

/* ---------- 示波器 / 逻辑分析仪风格 ---------- */
function Scope(cv,o){o=o||{};this.cv=cv;this.x=cv.getContext('2d');this.lanes=[];this.t0=0;this.tdiv=o.tdiv||1e-3;this.total=o.total||1e-2;this.cur=[];this.lw=78;this.onCursor=null;this.title=o.title||'';
 var s=this;cv.addEventListener('click',function(e){var r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*cv.width/(r.width||cv.width),t=s.px2t(px);if(t===null)return;if(s.cur.length>=2)s.cur=[];s.cur.push(t);s.draw();if(s.onCursor)s.onCursor(s.cur)})}
Scope.prototype.px2t=function(px){var L=this.lw,R=this.cv.width-10;if(px<L||px>R)return null;return this.t0+(px-L)/(R-L)*this.tdiv*10};
Scope.prototype.draw=function(){
 var x=this.x,W=this.cv.width,H=this.cv.height,L=this.lw,R=W-10,top=26,bot=H-8,gw=R-L,span=this.tdiv*10,n=Math.max(1,this.lanes.length),lh=(bot-top)/n,t0=this.t0;
 x.fillStyle='#000';x.fillRect(0,0,W,H);x.strokeStyle='rgba(90,90,90,.5)';x.lineWidth=1;
 var i;for(i=0;i<=10;i++){var gx=L+i*gw/10;x.beginPath();x.moveTo(gx,top);x.lineTo(gx,bot);x.stroke()}
 for(i=0;i<=n;i++){var gy=top+i*lh;x.beginPath();x.moveTo(L,gy);x.lineTo(R,gy);x.stroke()}
 x.font='12px Arial';x.fillStyle='#ccc';x.fillText((this.title?this.title+'   ':'')+'H '+fmtT(this.tdiv)+'/div    窗口 '+fmtT(t0)+' ~ '+fmtT(t0+span),L,17);
 this.lanes.forEach(function(ln,k){
  var y0=top+k*lh,vmax=ln.vmax||3.3,wb=ln.ann?lh*0.58:lh-8,yH=y0+8,yL=y0+wb;if(yL-yH<10)yL=yH+10;
  function Y(v){var c=Math.max(-0.1*vmax,Math.min(1.1*vmax,v));return yL-(c/vmax)*(yL-yH)}
  x.fillStyle=ln.color||'#ffd400';x.font='bold 12px Arial';x.fillText(ln.name,6,y0+18);x.font='10px Arial';x.fillStyle='#889';x.fillText(ln.sub||'',6,y0+31);
  x.strokeStyle='rgba(120,120,120,.35)';x.setLineDash([2,4]);x.beginPath();x.moveTo(L,yL);x.lineTo(R,yL);x.stroke();x.setLineDash([]);
  x.strokeStyle=ln.color||'#ffd400';x.lineWidth=1.6;x.beginPath();
  for(var px=0;px<=gw;px++){var t=t0+px/gw*span,v=ln.get(t);if(px===0)x.moveTo(L+px,Y(v));else x.lineTo(L+px,Y(v))}
  x.stroke();
  x.lineWidth=1.2;for(px=0;px<=gw;px+=1){var ta=t0+px/gw*span,tb=t0+(px+1)/gw*span,va=ln.get(ta),vb=ln.get((ta+tb)/2),vc=ln.get(tb),mn=Math.min(va,vb,vc),mx=Math.max(va,vb,vc);if(mx-mn>0.5*vmax){x.beginPath();x.moveTo(L+px,Y(mn));x.lineTo(L+px,Y(mx));x.stroke()}}
  if(ln.ann){var ay=y0+lh*0.64,ah=lh*0.3;ln.ann.forEach(function(a){if(a.e<t0||a.s>t0+span)return;var x1=L+Math.max(0,(a.s-t0)/span)*gw,x2=L+Math.min(1,(a.e-t0)/span)*gw;if(x2-x1<1.2)return;
   x.fillStyle=a.col||'rgba(70,130,200,.55)';x.fillRect(x1,ay,x2-x1-1,ah);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.strokeRect(x1,ay,x2-x1-1,ah);
   if(a.text&&x2-x1>a.text.length*6.2+4){x.fillStyle='#fff';x.font='11px Arial';x.textAlign='center';x.fillText(a.text,(x1+x2)/2,ay+ah/2+4);x.textAlign='left'}})}
 });
 var c=this.cur;c.forEach(function(t,j){var cx=L+(t-t0)/span*gw;if(cx<L||cx>R)return;x.strokeStyle='#7fdc7f';x.setLineDash([5,3]);x.lineWidth=1;x.beginPath();x.moveTo(cx,top);x.lineTo(cx,bot);x.stroke();x.setLineDash([]);x.fillStyle='#7fdc7f';x.font='11px Arial';x.fillText(j?'B':'A',cx+3,top+11)});
 if(c.length===2){var d=Math.abs(c[1]-c[0]);x.fillStyle='#7fdc7f';x.font='12px Arial';x.fillText('Δt = '+fmtT(d)+(d>0?'   (1/Δt = '+fmtF(1/d)+')':''),R-300,17)}
 else if(c.length===0){x.fillStyle='#667';x.font='11px Arial';x.fillText('点击波形放置光标 A、B 测量时间',R-220,17)}};
function nearIdx(v){var b=0,bd=1e99;for(var i=0;i<TDIV.length;i++){var d=Math.abs(Math.log(TDIV[i]/v));if(d<bd){bd=d;b=i}}return b}
Scope.prototype.clamp=function(){var mx=Math.max(0,this.total-this.tdiv*10);if(this.t0>mx)this.t0=mx;if(this.t0<0)this.t0=0};
Scope.prototype.fit=function(a,b){var d=(b-a)/10*1.06,best=TDIV[TDIV.length-1];for(var i=0;i<TDIV.length;i++){if(TDIV[i]>=d){best=TDIV[i];break}}this.tdiv=best;this.t0=a-(best*10-(b-a))/2;if(this.t0<0)this.t0=0};
Scope.prototype.bind=function(ids,after){var s=this;
 function upd(){if(ids.lbl&&$(ids.lbl))$(ids.lbl).textContent=fmtT(s.tdiv)+'/div';s.draw();if(after)after()}
 function zoom(d){var c=s.t0+s.tdiv*5,i=Math.max(0,Math.min(TDIV.length-1,nearIdx(s.tdiv)+d));s.tdiv=TDIV[i];s.t0=c-s.tdiv*5;s.clamp();syncPos();upd()}
 function syncPos(){if(ids.pos&&$(ids.pos)){var mx=Math.max(1e-30,s.total-s.tdiv*10);$(ids.pos).value=String(Math.round(Math.max(0,Math.min(1,s.t0/mx))*1000))}}
 if(ids.dn)$(ids.dn).addEventListener('click',function(){zoom(-1)});
 if(ids.up)$(ids.up).addEventListener('click',function(){zoom(1)});
 if(ids.pos)$(ids.pos).addEventListener('input',function(){var mx=Math.max(0,s.total-s.tdiv*10);s.t0=(+this.value)/1000*mx;upd()});
 if(ids.fit)$(ids.fit).addEventListener('click',function(){s.fit(0,s.total);syncPos();upd()});
 this.refresh=function(){s.clamp();syncPos();upd()};return this};

/* ---------- 下载流程与状态徽章 ---------- */
function flash(o){var log=$(o.log),btn=$(o.btn);if(btn.disabled)return;btn.disabled=true;var tg=o.target||'Target 1';log.innerHTML="Build target '"+tg+"'";
 function L(t,c){log.innerHTML+='\n'+(c?'<span class="'+c+'">'+t+'</span>':t);log.scrollTop=log.scrollHeight}
 var files=(o.files||['main.c']).concat(['stm32f1xx_hal.c']),i=0;
 (function next(){
  if(i<files.length){L('compiling '+files[i]+'...');i++;return setTimeout(next,150)}
  var errs=o.errs||[];
  if(errs.length){errs.forEach(function(e){L(e,'r')});L('"'+tg+'.axf" - '+errs.length+' Error(s), 0 Warning(s).','r');btn.disabled=false;return}
  (o.notes||[]).forEach(function(n){L(n[0],n[1])});
  L('linking...');L('Program Size: Code='+(o.code||4200)+' RO-data=300 RW-data=12 ZI-data=1636');L('"'+tg+'.axf" - 0 Error(s), 0 Warning(s).','g');
  setTimeout(function(){L('Load "'+tg+'\\'+tg+'.axf"');L('Erase Done.');setTimeout(function(){L('Programming Done.');L('Verify OK.','g');L('Application running ...','g');btn.disabled=false;if(o.done)o.done()},400)},250)
 })()}
function badge(bid,rid,fw,dirty){var b=$(bid);if(!fw){b.textContent='未下载';b.className='badge'}else if(dirty){b.textContent='配置已修改,未下载';b.className='badge'}else{b.textContent='已下载运行';b.className='badge ok'}
 if(rid)$(rid).textContent=fw?'运行中':'未上电(请先下载)'}
function lerp(a,b,t){return a+(b-a)*t}
function bsearch(arr,t,key){var lo=0,hi=arr.length-1,r=-1;while(lo<=hi){var m=(lo+hi)>>1;if((key?arr[m][key]:arr[m])<=t){r=m;lo=m+1}else hi=m-1}return r}
return {TOP:TOP,BOT:BOT,$:$,num:num,fmtF:fmtF,fmtT:fmtT,hex:hex,TDIV:TDIV,pinXY:pinXY,board:board,led:led,resistor:resistor,button:button,pot:pot,wire:wire,probe:probe,Scope:Scope,flash:flash,badge:badge,glow:glow,mix:mix,rr:rr,lerp:lerp,bsearch:bsearch,BX:BX,BY:BY,BW:BW,BH:BH};
})();
