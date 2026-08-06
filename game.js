'use strict';
console.log('LAST STAND: placeholder. Full game.js needed.');
document.addEventListener('DOMContentLoaded',function(){
  var c=document.getElementById('c');
  if(!c)return;
  var ctx=c.getContext('2d');
  ctx.fillStyle='#000';ctx.fillRect(0,0,640,480);
  ctx.fillStyle='#fff';ctx.font='20px monospace';ctx.textAlign='center';
  ctx.fillText('LAST STAND',320,200);
  ctx.font='14px monospace';ctx.fillStyle='#aaa';
  ctx.fillText('Suba o game.js completo + os 6 MP3',320,240);
  ctx.fillText('via Upload files no GitHub',320,265);
  ctx.fillStyle='#ffe066';
  ctx.fillText('github.com/ElB4t0/Last-stand',320,310);
});
