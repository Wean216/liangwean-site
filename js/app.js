(function(){
var K='lw_data';
var def={notes:[
{type:'声音',time:'2026-12-29 23:30',title:'旁人再优秀都和我无关',en:'Nothing else matters',text:'你永远是我眼里最闪的那束光。你不用和任何人比，在我这里你永远是独一无二。'},
{type:'图文',time:'2026-12-29 09:12',title:'今天也要亮亮的',en:'Shine today too',text:'你✿我·今天也要亮亮的。把喜欢的事做久一点，把不值得的事放轻一点。'},
{type:'文字',time:'2026-12-28 21:00',title:'就这样吧',en:'Just let it be',text:'故事写到这刚刚好，再往下就是打扰。灯留一盏就好，不必照亮整夜。'}
],
moods:[{time:'2026-12-30 02:10',name:'梁未安的作品原声',like:1},{time:'2026-12-30 01:24',name:'梁未安的作品原声',like:1},{time:'2026-12-28 20:00',name:'梁未安的作品原声',like:0}],
msgs:[{name:'梁未安',text:'写一句就好，这里留给你。',time:'2026-12-28 20:10'}],
grid:[
{i:'☀',t:'晴',c:'pink'},{i:'☕',t:'慢',c:'orange'},{i:'✎',t:'写',c:'pink'},
{i:'☂',t:'雨',c:'purple'},{i:'✿',t:'书',c:'purple'},{i:'☾',t:'夜',c:'blue'},
{i:'♪',t:'歌',c:'green'},{i:'✉',t:'信',c:'green'},{i:'☆',t:'星',c:'yellow'}
],
set:{theme:'light',font:16,mode:'梁未安',pw:'liangwean.216',title:'梁未安',sub:'你✿我 · 今天也要亮亮的',
tab1:'emo版',tab2:'治愈版',tab3:'梁未安',
s1:'作者随手写',s2:'作品',s3:'作品原声',s4:'我的',s5:'作者更新',s6:'留言墙',
stat1:'总浏览',stat2:'今日到访',stat3:'赞藏',stat4:'留言',
g9:'九宫格标题',pub:'发布内容',msgt:'留言墙',msgph:'写一句就好，这里留给你。'},
stat:{view:0,today:0,like:2,msg:0}};
var d=JSON.parse(localStorage.getItem(K)||'null')||JSON.parse(JSON.stringify(def));
function save(){localStorage.setItem(K,JSON.stringify(d));}
function boot(){
document.body.style.fontSize=(d.set.font||16)+'px';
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
if(t==='home')home();
if(t==='grid')grid();
if(t==='song')song();
if(t==='author')author();
if(t==='msg')msgs();
};}
document.querySelector('.dock b').click();
}
function home(){
var h='<div class="card profile"><h1>'+d.set.title+' ✡</h1><p class="sub">'+d.set.sub+'</p></div>';
h+='<div class="tabs"><span>'+d.set.tab1+'</span><span>'+d.set.tab2+'</span><span class="on">'+d.set.tab3+'</span></div>';
for(var i=0;i<d.notes.length;i++){
h+='<div class="card note"><div class="nt">'+d.notes[i].type+' · '+d.notes[i].time+'</div><h3>'+d.notes[i].title+'</h3><p class="en">'+d.notes[i].en+'</p><p>'+d.notes[i].text+'</p><div class="acts"><span>阅读</span><span>♡ '+d.stat.like+'</span><span>☆ 0</span><span>↗</span></div></div>';
}
h+='<h4>'+d.set.s1+'</h4>';
for(var i=0;i<d.notes.length;i++){h+='<div class="mini">'+d.notes[i].title+'</div>';}
h+='<div class="stat"><div><b>'+d.stat.view+'</b><span>'+d.set.stat1+'</span></div><div><b>'+d.stat.today+'</b><span>'+d.set.stat2+'</span></div><div><b>'+d.stat.like+'</b><span>'+d.set.stat3+'</span></div><div><b>'+d.stat.msg+'</b><span>'+d.set.stat4+'</span></div></div>';
var b=document.getElementById('page-home');if(b)b.innerHTML=h;
}
function grid(){
var h='<h2>'+d.set.title+'</h2><div class="g9">';
for(var i=0;i<d.grid.length;i++){h+='<div class="g c'+i+'"><span>'+d.grid[i].i+'</span><b>'+d.grid[i].t+'</b></div>';}
h+='</div>';
var b=document.getElementById('page-grid');if(b)b.innerHTML=h;
}
function song(){
var h='<h2>'+d.set.s3+'</h2><p class="sub2">'+d.set.s3+' '+d.moods.length+'</p>';
h+='<div class="card player"><div class="disc">♪</div><p><b>'+d.set.title+' ✡</b> '+d.set.s3+'</p><div class="ctrl">▶ ▮▮</div></div>';
h+='<h4>'+d.set.s3+'</h4>';
for(var i=0;i<d.moods.length;i++){h+='<div class="card row"><span class="ic">✿</span><div><b>'+d.set.title+' ✡ '+d.moods[i].name+'</b><br><small>'+d.moods[i].time+'</small></div><span class="like">♡ '+d.moods[i].like+'</span></div>';}
h+='<p class="tip">只有作者可以发布/上传歌曲 游客可浏览、点赞、收藏、留言</p>';
var b=document.getElementById('page-song');if(b)b.innerHTML=h;
}
function author(){
var h='<div class="card lock"><p>'+d.set.s5+'</p><p>请输入作者密码解锁</p><input id="pw" type="password" placeholder="作者密码"><button onclick="unlock()">解锁</button></div>';
h+='<div id="admin" style="display:none"><h4>'+d.set.s5+'</h4>';
h+='<h4>'+d.set.g9+'</h4><p class="tip">游客不能修改，这里和「页面」里的九宫格共用同一份数据。</p>';
h+='<h4>'+d.set.pub+'</h4><input placeholder="标题"><input placeholder="英文小标"><textarea placeholder="正文"></textarea><button>发布更新</button>';
h+='<h4>已发布 '+d.notes.length+'</h4>';
for(var i=0;i<d.notes.length;i++){h+='<div class="row"><b>'+d.notes[i].title+'</b><small>'+d.notes[i].time+'</small></div>';}
h+='<button onclick="logout()">退出作者模式</button></div>';
var b=document.getElementById('page-author');if(b)b.innerHTML=h;
}
window.unlock=function(){
var p=document.getElementById('pw').value;
if(p===(d.set.pw||'')||p==='107251143@qq.com'){
document.getElementById('admin').style.display='block';
document.querySelector('.lock').style.display='none';
}else{alert('密码不对');}
};
window.logout=function(){document.getElementById('admin').style.display='none';document.querySelector('.lock').style.display='block';};
function msgs(){
var h='<h2>'+d.set.msgt+'</h2><div class="row"><input id="mn" placeholder="梁未安" value="梁未安"><input id="mt" placeholder="宝宝"><button onclick="sendMsg()">发送</button></div>';
h+='<h4>'+d.set.msgt+' '+d.msgs.length+'</h4>';
for(var i=0;i<d.msgs.length;i++){h+='<div class="card"><b>'+d.msgs[i].name+'</b><p>'+d.msgs[i].text+'</p><small>'+d.msgs[i].time+'</small></div>';}
var b=document.getElementById('page-msg');if(b)b.innerHTML=h;
}
window.sendMsg=function(){var n=document.getElementById('mn').value,t=document.getElementById('mt').value;if(t){d.msgs.unshift({name:n||'匿名',text:t,time:new Date().toLocaleString()});d.stat.msg++;save();msgs();}};
boot();
})();
