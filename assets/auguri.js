// Countdown fino alla mezzanotte di Natale (ora italiana), poi mostra gli auguri.
(function(){
  var TARGET = new Date("2026-12-25T00:00:00+01:00").getTime();
  var preview = /[?&]anteprima/.test(location.search);
  var $ = function(id){return document.getElementById(id)};
  function pad(n){return (n<10?"0":"")+n}
  function open(){document.body.classList.add("open")}
  function tick(){
    var d = TARGET - Date.now();
    if (preview || d <= 0) { open(); return; }
    var s = Math.floor(d/1000);
    $("g").textContent = Math.floor(s/86400);
    $("h").textContent = pad(Math.floor(s%86400/3600));
    $("m").textContent = pad(Math.floor(s%3600/60));
    $("s").textContent = pad(s%60);
    setTimeout(tick, 1000 - (Date.now()%1000));
  }
  tick();
  // Neve
  var c = $("snow"), x = c.getContext("2d"), f = [], W, H;
  function size(){W = c.width = innerWidth; H = c.height = innerHeight}
  size(); addEventListener("resize", size);
  for (var i=0;i<70;i++) f.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.6,v:Math.random()*.6+.3,o:Math.random()*6});
  (function loop(t){
    x.clearRect(0,0,W,H); x.fillStyle="rgba(255,255,255,.8)";
    f.forEach(function(p){p.y+=p.v; p.x+=Math.sin(t/1500+p.o)*.3; if(p.y>H){p.y=-4;p.x=Math.random()*W}
      x.beginPath(); x.arc(p.x,p.y,p.r,0,7); x.fill()});
    requestAnimationFrame(loop);
  })(0);
})();
