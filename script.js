(function(){
  var pages=['home','about','gallery','journal','synthesis'];
  function show(){
    var id=(location.hash||'#home').slice(1); if(pages.indexOf(id)<0) id='home';
    pages.forEach(function(p){document.getElementById(p).hidden=(p!==id)});
    document.querySelectorAll('nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id)});
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',show); show();
  var tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(b){b.setAttribute('aria-selected',b===t)});
    document.querySelectorAll('.unit').forEach(function(u){u.hidden=(u.id!==t.dataset.unit)});
  })});
})();
