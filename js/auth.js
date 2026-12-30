// 作者身份（简易本地判断，仅用于前台显示区分）
var Auth={
  isAuthor:function(){
    return Store.get('author',false);
  },
  login:function(pwd){
    // 演示用：密码存在本地，若未设置则首次输入的即为主密码
    var p=Store.get('pwd','');
    if(p===''){Store.set('pwd',pwd);Store.set('author',true);return true;}
    if(p===pwd){Store.set('author',true);return true;}
    return false;
  },
  logout:function(){Store.set('author',false);}
};
