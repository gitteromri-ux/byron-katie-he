
(function(){
  var ex=[].slice.call(document.querySelectorAll('#p-exercise .step'));
  var ch=[].slice.call(document.querySelectorAll('#p-book .chap'));
  var exHost=document.getElementById('ex-host'), bkHost=document.getElementById('bk-host');
  function top(){var t=document.querySelector('.tabs');window.scrollTo(0,t.offsetTop);}
  function go(h){location.hash=h;}
  function renderEx(n){
    n=Math.max(1,Math.min(ex.length,n));
    var s=ex[n-1];
    var pct=(n/ex.length*100).toFixed(0);
    exHost.innerHTML='<div class="prog"><div class="row"><span>שלב '+n+' מתוך '+ex.length+'</span><span>'+s.getAttribute('data-t')+'</span></div><div class="bar"><i style="width:'+pct+'%"></i></div></div><div class="screen">'+s.innerHTML+'</div><div class="nav">'+
      (n>1?'<a class="btn" href="#exercise-'+(n-1)+'">חזרה</a>':'<span class="btn dis">חזרה</span>')+
      (n<ex.length?'<a class="btn pri wide" href="#exercise-'+(n+1)+'">הבא</a>':'<a class="btn pri wide" href="#book">לספרון המלא</a>')+'</div>';
  }
  function renderBook(n){
    if(!n){
      var h='<div class="bhead"><h2>הספרון המלא</h2><p>בחרי פרק. כל פרק הוא מסך אחד.</p></div><ol class="idx">';
      ch.forEach(function(c,i){h+='<li><a href="#book-'+(i+1)+'"><span class="no">'+(i+1)+'</span><span class="tt">'+c.getAttribute('data-t')+'</span><span class="ar">&#8249;</span></a></li>';});
      h+='</ol><div class="src">התרגום לעברית מבוסס על "העבודה של ביירון קייטי: מבוא" (The Work of Byron Katie: An Introduction), &copy; 2017 Byron Katie International, Inc. המקור באנגלית באתר <a href="https://thework.com">thework.com</a>. המונחים נלקחו מהספרון הרשמי בעברית, <a href="https://thework.com/hebrew">thework.com/hebrew</a>.</div>';
      bkHost.innerHTML=h;return;
    }
    n=Math.max(1,Math.min(ch.length,n));
    var c=ch[n-1];
    bkHost.innerHTML='<div class="prog"><div class="row"><span>פרק '+n+' מתוך '+ch.length+'</span><a href="#book" style="color:var(--blue2)">תוכן העניינים</a></div><div class="bar"><i style="width:'+(n/ch.length*100).toFixed(0)+'%"></i></div></div><div class="screen chap-body"><h2>'+c.getAttribute('data-t')+'</h2>'+c.innerHTML+'</div><div class="nav">'+
      (n>1?'<a class="btn" href="#book-'+(n-1)+'">הקודם</a>':'<a class="btn" href="#book">תוכן</a>')+
      (n<ch.length?'<a class="btn pri wide" href="#book-'+(n+1)+'">הבא</a>':'<a class="btn pri wide" href="#book">לתוכן העניינים</a>')+'</div>';
  }
  function route(){
    var m=(location.hash||'#exercise-1').replace('#','').match(/^(book|exercise)(?:-(\d+))?$/);
    var tab=m?m[1]:'exercise', n=m&&m[2]?parseInt(m[2],10):0;
    ['book','exercise'].forEach(function(k){
      document.getElementById('p-'+k).classList.toggle('on',k===tab);
      document.getElementById('t-'+k).classList.toggle('on',k===tab);
    });
    if(tab==='exercise')renderEx(n||1);else renderBook(n);
    document.title='להציל את מה שנשאר | '+(tab==='book'?'הספרון המלא':'התרגיל של נינה');
  }
  var first=true;
  window.addEventListener('hashchange',function(){route();top();});
  route();
})();

(function(){var v=document.getElementById('ninavid');if(!v)return;function p(){var r=v.getBoundingClientRect();if(r.width>0&&r.top<innerHeight&&r.bottom>0){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){});}}
['click','hashchange','scroll','touchend'].forEach(function(e){addEventListener(e,function(){setTimeout(p,150)},{passive:true})});setTimeout(p,300);
if('IntersectionObserver'in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)p();})}).observe(v);}})();

(function(){var cur='1797282496';function chk(){fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(j&&j.v&&j.v!==cur){location.replace(location.pathname+'?v='+j.v+location.hash);}}).catch(function(){});}
setInterval(chk,20000);document.addEventListener('visibilitychange',function(){if(!document.hidden)chk();});})();
