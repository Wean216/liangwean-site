(function(){
var K='lw_data';
var d=JSON.parse(localStorage.getItem(K)||'null')||{notes:[],moods:[],set:{theme:'light',font:16}};
function save(){localStorage.setItem(K,JSON.stringify(d));}
function boot(){
document.body.style.fontSize=d.set.font+'px';
document.body.className=d.set.theme=='dark'?'dark':'';
var nav=document.querySelectorAll('.nav b');
for(var i=0;i<nav.length;i++){nav[i].onclick=function(){
var t=this.dataset.go;if(!t){var s=(this.innerText||this.textContent||'');if(s.indexOf('页面')>=0)t='list';else if(s.indexOf('原声')>=0)t='music';else if(s.indexOf('作者')>=0)t='post';else if(s.indexOf('留言')>=0)t='msg';else if(s.indexOf('主页')>=0)t='home';}

  var ns=document.querySelectorAll('.nav b');
  for(var j=0;j<ns.length;j++)ns[j].classList.remove('active');
  this.classList.add('active');
  var ps=document.querySelectorAll('.page');
  for(var j=0;j<ps.length;j++)ps[j].style.display='none';
  var pg=document.querySelector('#page-'+t);
  if(pg)pg.style.display='block';
  if(t==='list')list();
  if(t==='msg')form();
}}


function list(){
var b=document.querySelector('#noteList');
if(!b)return;
if(!d.notes.length){b.innerHTML='<p>还没有记录</p>';return;}
var h='';
for(var i=0;i<d.notes.length;i++){
h+='<div class="note-card"><div class="note-time">'+d.notes[i].time+'</div>
