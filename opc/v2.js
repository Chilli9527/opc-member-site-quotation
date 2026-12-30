/* ---------- 報名表 → WhatsApp ---------- */
var WHATSAPP = "85365878811";
function go(kind){
  var n = document.getElementById('name').value.trim();
  var w = document.getElementById('wa').value.trim();
  var e = document.getElementById('em').value.trim();
  var msg = "我想報名：" + kind + "\n姓名：" + n + "\nWhatsApp：" + w + "\nEmail：" + e;
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
  return false;
}
document.getElementById('f').addEventListener('submit', function(){
  if (window.fbq) { fbq('track','Lead'); }
}, true);

/* ---------- scroll progress ---------- */
(function(){
  var bar = document.querySelector('.progress');
  if (!bar) return;
  function tick(){
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (window.scrollY / h) * 100 : 0;
    bar.style.width = p.toFixed(1) + '%';
  }
  window.addEventListener('scroll', tick, {passive:true});
  window.addEventListener('resize', tick);
  tick();
})();

/* ---------- reveal on scroll ---------- */
(function(){
  if (!('IntersectionObserver' in window)) return;
  var els = document.querySelectorAll('.reveal');
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, {threshold: .12, rootMargin: '0px 0px -8% 0px'});
  els.forEach(function(el){ io.observe(el); });
  setTimeout(function(){ els.forEach(function(el){ el.classList.add('in'); }); }, 2600);
})();

/* ---------- testimonial lightbox ---------- */
(function(){
  var lb = document.getElementById('lightbox');
  var img = document.getElementById('lb-img');
  if (!lb || !img) return;
  document.querySelectorAll('.shot img').forEach(function(el){
    function open(){
      img.src = el.currentSrc || el.src;
      img.alt = el.alt || '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    }
    el.addEventListener('click', open);
    el.addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
  function close(){ lb.hidden = true; img.src = ''; document.body.style.overflow = ''; }
  lb.addEventListener('click', function(e){ if (e.target === lb || e.target.id === 'lb-close') close(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !lb.hidden) close(); });
})();
