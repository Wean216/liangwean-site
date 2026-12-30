(function(){
var K='lw_data';
var d=JSON.parse(localStorage.getItem(K)||'null')||{notes:[],moods:[],set:{theme:'light',font:16}};
function save(){localStorage.setItem(K,JSON.stringify(d));}
function boot(){
document.body.style.fontSize=d.set.font+'px';
document.body.className=d.set.theme=='dark'?'dark':'';
var nav=document.querySelectorAll('.dock b');
for(var i=0;i<nav.length;i++){nav[i].onclick=function(){
var t=this.getAttribute('data-go');
var ns=document.querySelectorAll('.dock b');
for(var j=0;j<ns.length;j++)ns[j].classList.remove('on');
this.classList.add('on');
var ps=document.querySelectorAll('.page');
for(var j=0;j<ps.length;j++)ps[j].style.display='none';
var pg=document.getElementById('page-'+t);
if(pg)pg.style.display='block';
if(t==='grid'&&typeof list==='function')list();
if(t==='msg'&&typeof form==='function')form();
};}
document.querySelector('.dock b').click();
}
window.list=function(){
var b=document.getElementById('noteList');
if(!b)return;
if(!d.notes||!d.notes.length){b.innerHTML='<p>还没有记录</p>';return;}
var h='';
for(var i=0;i<d.notes.length;i++){
h+='<div class="note-card"><div class="note-time">'+(d.notes[i].time||'')+'</div><div class="note-ti">'+(d.notes[i].title||'')+'</div><div class="note-tx">'+(d.notes[i].text||'')+'</div></div>';
}
b.innerHTML=h;
};
window.form=function(){};
boot();
})();
