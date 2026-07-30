/* Combined script - all pages. Each block runs only on its own page
   (guarded by body class). Behavior identical to original per-page scripts. */


/* ==================== INDEX PAGE ==================== */
if (document.body.classList.contains('page-index')) {
(function() {
document.addEventListener("DOMContentLoaded",function(){
  document.getElementById("nav-logo").src = "images/vision-royal-rangers-logo.webp";
  document.getElementById("footer-logo").src = "images/vision-royal-rangers-logo.webp";
  document.getElementById("hero-bg").src = "images/banner-new.jpg";
  document.getElementById("hero-arrow").src = "images/arrow.webp";
  document.getElementById("ball-icon").src = "images/holistic.webp";
  document.getElementById("current-year").textContent = new Date().getFullYear();
  document.getElementById("s1").src = "images/multi-centres.webp";
  document.getElementById("s2").src = "images/struct-prog.webp";
  document.getElementById("s3").src = "images/modern-fac.webp";
  document.getElementById("s4").src = "images/clear-path.webp";
  document.getElementById("why-img").src = "images/why-choose.jpg";
  document.getElementById("ic1").src = "images/cert-coaches.webp";
  document.getElementById("ic2").src = "images/holistic.webp";
  document.getElementById("ic3").src = "images/pathways.webp";
  document.getElementById("prog1").src = "images/programs.jpg";
  document.getElementById("prog2").src = "images/why-choose.jpg";
  document.getElementById("prog3").src = "images/ach3.jpg";
  document.getElementById("prog4").src = "images/ach4.jpg";
  document.getElementById("prog5").src = "images/ach1.jpg";
  document.getElementById("ach-main").src = "images/ach1.jpg";
  document.getElementById("ach-rsa").src = "images/rsa.jpg";
  document.getElementById("ach-dhyan").src = "images/dhyan.jpg";
  document.getElementById("ach-goa").src = "images/goa.jpg";

  // Store image sources for swap
  const achImages = {
    'ach-rsa-src': "images/ach1.jpg",
    'ach-dhyan-src': "images/ach2.jpg",
    'ach-goa-src': "images/ach3.jpg",
  };
  const achMain = document.getElementById("ach-main");
  const achRows = document.querySelectorAll(".ach-row");
  achRows.forEach(row => {
    row.addEventListener("mouseenter", function(){
      achRows.forEach(r => r.classList.remove("active-ach"));
      this.classList.add("active-ach");
      const imgKey = this.getAttribute("data-img");
      achMain.style.opacity = "0";
      setTimeout(() => {
        achMain.src = achImages[imgKey];
        achMain.style.opacity = "1";
      }, 220);
    });
  });
  document.getElementById("t1").src = "images/kyle.jpg";
  document.getElementById("t2").src = "images/stephen.jpg";
  document.getElementById("t3").src = "images/img510.jpg";
  document.getElementById("t4").src = "images/kyle.jpg";
  document.getElementById("t5").src = "images/stephen.jpg";
  document.getElementById("t6").src = "images/img510.jpg";
  [1,2,3,4,5,6].forEach(i=>document.getElementById("play"+i).src="images/play-icon.webp");
  document.getElementById("map-img").src = "images/map.jpg";

  // Slider logic
  const slider = document.getElementById("testiSlider");
  const cardWidth = 280 + 18; // card width + gap
  let sliderPos = 0;
  const maxSlide = (6 - 4) * cardWidth; // 6 cards, show ~4.5

  document.getElementById("tnext").addEventListener("click",()=>{
    sliderPos = Math.min(sliderPos + cardWidth, maxSlide);
    slider.style.transform = `translateX(-${sliderPos}px)`;
  });
  document.getElementById("tprev").addEventListener("click",()=>{
    sliderPos = Math.max(sliderPos - cardWidth, 0);
    slider.style.transform = `translateX(-${sliderPos}px)`;
  });

});

// Video modal
const YT_URL = "https://www.youtube.com/embed/r1CYidNUbjY?autoplay=1&rel=0";
function openVideo(){
  document.getElementById("vidFrame").src = YT_URL;
  document.getElementById("vidModal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeVideo(e, force){
  if(force || (e && e.target===document.getElementById("vidModal"))){
    document.getElementById("vidModal").classList.remove("open");
    document.getElementById("vidFrame").src = "";
    document.body.style.overflow = "";
  }
}
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeVideo(null,true); });

  window.closeVideo = closeVideo;
  window.openVideo = openVideo;
})();
}


/* ==================== ABOUT PAGE ==================== */
if (document.body.classList.contains('page-about')) {
(function() {
const cursor=document.getElementById('ball-cursor');
  let mx=-200,my=-200,cx=-200,cy=-200;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
  document.addEventListener('mouseleave',()=>{mx=-200;my=-200;});
  (function loop(){cx+=(mx-cx)*0.16;cy+=(my-cy)*0.16;cursor.style.left=cx+'px';cursor.style.top=cy+'px';requestAnimationFrame(loop);})();
  function toggleMenu(){document.getElementById('mobileMenu').classList.toggle('open');}
  const obs=new IntersectionObserver((entries)=>{entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),i*80);obs.unobserve(e.target);}});},{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

  window.toggleMenu = toggleMenu;
})();
}


/* ==================== CONTACT PAGE ==================== */
if (document.body.classList.contains('page-contact')) {
(function() {
// ── Canvas Map (OSM-style greyscale) ──
  (function() {
    const canvas = document.getElementById('mapCanvas');
    if (!canvas) return;
    function draw() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const W = rect.width * dpr;
      const H = rect.height * dpr;
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Base ground
      ctx.fillStyle = '#e8e6e0';
      ctx.fillRect(0, 0, W, H);

      // Background subtle grid texture
      ctx.strokeStyle = '#dddad4';
      ctx.lineWidth = 0.5 * dpr;
      for (let x = 0; x < W; x += 40*dpr) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
      for (let y = 0; y < H; y += 40*dpr) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }

      // ── Land blocks / neighborhoods ──
      const blocks = [
        [0.02,0.04,0.18,0.22],[0.22,0.02,0.14,0.18],[0.38,0.02,0.2,0.15],
        [0.62,0.04,0.16,0.2],[0.80,0.02,0.18,0.22],
        [0.02,0.3,0.14,0.2],[0.18,0.28,0.18,0.24],[0.38,0.22,0.22,0.26],
        [0.62,0.26,0.16,0.22],[0.8,0.26,0.18,0.2],
        [0.02,0.56,0.16,0.24],[0.2,0.58,0.16,0.22],[0.38,0.54,0.2,0.26],
        [0.62,0.52,0.18,0.26],[0.82,0.5,0.16,0.28],
        [0.04,0.82,0.18,0.16],[0.24,0.82,0.14,0.16],[0.4,0.8,0.18,0.18],
        [0.6,0.8,0.2,0.18],[0.82,0.78,0.16,0.2],
      ];
      blocks.forEach(([x,y,w,h]) => {
        ctx.fillStyle = '#dedad4';
        ctx.fillRect(x*W, y*H, w*W, h*H);
        ctx.strokeStyle = '#ccc9c2'; ctx.lineWidth = dpr;
        ctx.strokeRect(x*W, y*H, w*W, h*H);
      });

      // ── Park areas (green) ──
      ctx.fillStyle = '#d0e0c8';
      [[0.04,0.32,0.1,0.12],[0.65,0.55,0.12,0.1],[0.3,0.62,0.08,0.1]].forEach(([x,y,w,h]) => {
        ctx.beginPath(); ctx.roundRect(x*W,y*H,w*W,h*H,6*dpr); ctx.fill();
        ctx.strokeStyle = '#b8d0a8'; ctx.lineWidth = dpr; ctx.stroke();
      });

      // ── Water ──
      ctx.fillStyle = '#c4d8e8';
      ctx.beginPath(); ctx.ellipse(0.88*W,0.2*H,0.07*W,0.06*H,0,0,Math.PI*2); ctx.fill();

      // ── Main roads (thick, white/light) ──
      const drawRoad = (points, width, color='#ffffff', border='#d0cdc6') => {
        // Border
        ctx.strokeStyle = border; ctx.lineWidth = (width+3)*dpr; ctx.lineCap='round'; ctx.lineJoin='round';
        ctx.beginPath(); ctx.moveTo(points[0][0]*W, points[0][1]*H);
        for(let i=1;i<points.length;i++) ctx.lineTo(points[i][0]*W,points[i][1]*H); ctx.stroke();
        // Fill
        ctx.strokeStyle = color; ctx.lineWidth = width*dpr;
        ctx.beginPath(); ctx.moveTo(points[0][0]*W,points[0][1]*H);
        for(let i=1;i<points.length;i++) ctx.lineTo(points[i][0]*W,points[i][1]*H); ctx.stroke();
      };

      // Highways (diagonal like NH-48)
      drawRoad([[0,0.42],[0.22,0.48],[0.45,0.52],[0.65,0.48],[1,0.4]], 14, '#f5f2ed', '#bbb8b0');
      drawRoad([[0.3,0],[0.32,0.25],[0.35,0.5],[0.38,0.75],[0.36,1]], 14, '#f5f2ed', '#bbb8b0');
      drawRoad([[0.58,0],[0.6,0.3],[0.62,0.6],[0.64,1]], 16, '#f5f2ed', '#bbb8b0');

      // Main roads
      drawRoad([[0,0.24],[1,0.24]], 8, '#fff', '#ccc9c2');
      drawRoad([[0,0.54],[1,0.56]], 10, '#fff', '#ccc9c2');
      drawRoad([[0,0.78],[1,0.78]], 7, '#fff', '#ccc9c2');
      drawRoad([[0.14,0],[0.14,1]], 8, '#fff', '#ccc9c2');
      drawRoad([[0.5,0],[0.5,1]], 7, '#fff', '#ccc9c2');
      drawRoad([[0.76,0],[0.76,1]], 8, '#fff', '#ccc9c2');

      // Minor roads
      drawRoad([[0,0.36],[0.3,0.36],[0.3,0.56]], 4, '#fafafa', '#d0cdc6');
      drawRoad([[0.5,0.36],[0.76,0.36]], 4, '#fafafa', '#d0cdc6');
      drawRoad([[0.14,0.68],[0.5,0.68]], 4, '#fafafa', '#d0cdc6');
      drawRoad([[0.76,0.68],[1,0.68]], 4, '#fafafa', '#d0cdc6');

      // ── Road labels ──
      ctx.fillStyle = 'rgba(80,75,68,0.7)';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `bold ${11*dpr}px sans-serif`;
      ctx.fillText('Gurugram', 0.22*W, 0.44*H);
      ctx.fillText('गुरुग्राम', 0.22*W, 0.5*H);
      ctx.font = `${10*dpr}px sans-serif`;
      ctx.fillText('Baliawas', 0.48*W, 0.62*H);
      ctx.fillText('Faridabad', 0.72*W, 0.62*H);
      ctx.fillText('NH-48', 0.62*W, 0.38*H);
      ctx.font = `${9*dpr}px sans-serif`;
      ctx.fillText('Gamesforest', 0.5*W, 0.56*H);
      ctx.fillStyle = 'rgba(80,75,68,0.5)';
      ctx.fillText('Dhankot', 0.1*W, 0.38*H);
      ctx.fillText('Maruti Kunj', 0.28*W, 0.86*H);
      ctx.fillText('Dhouj', 0.44*W, 0.92*H);
      ctx.fillText('Noida', 0.88*W, 0.1*H);
      ctx.fillText('नोएडा', 0.88*W, 0.15*H);

      // ── Location dot (Gamesforest) ──
      const px = 0.48*W, py = 0.52*H;
      ctx.fillStyle = 'rgba(107,15,26,0.15)';
      ctx.beginPath(); ctx.arc(px,py,22*dpr,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#6B0F1A';
      ctx.beginPath(); ctx.arc(px,py,8*dpr,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = 'white';
      ctx.beginPath(); ctx.arc(px,py,3.5*dpr,0,Math.PI*2); ctx.fill();
    }

    function init() {
      if (canvas.offsetWidth > 0) { draw(); }
      else { setTimeout(init, 100); }
    }
    window.addEventListener('resize', () => { clearTimeout(window._mapT); window._mapT = setTimeout(draw, 150); });
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
    else { init(); }
  })();

  // ── Football Cursor ──
  const cursor = document.getElementById('ball-cursor');
  let mx = -200, my = -200, cx = -200, cy = -200;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  document.addEventListener('mouseleave', () => { mx = -200; my = -200; });
  (function loop() {
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
    requestAnimationFrame(loop);
  })();

  // ── Mobile Menu ──
  function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }

  // ── Scroll Reveal ──
  const revealEls = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 120);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => obs.observe(el));

  // ── Form Submit via FormSubmit.co ──
  async function submitForm(e) {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const btn = document.getElementById('submitBtn');
    const data = new FormData(form);
    data.append('_to', 'manik@designawebsite.in');
    data.append('_captcha', 'false');
    data.append('_subject', 'New Inquiry from Vision Football Website');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    try {
      await fetch('https://formsubmit.co/ajax/manik@designawebsite.in', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      });
    } catch(err) {}

    form.reset();
    btn.style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  }

  window.submitForm = submitForm;
  window.toggleMenu = toggleMenu;
})();
}


/* ==================== PROGRAMS PAGE ==================== */
if (document.body.classList.contains('page-programs')) {
(function() {
// Cursor
  const cursor=document.getElementById('ball-cursor');
  let mx=-200,my=-200,cx=-200,cy=-200;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
  document.addEventListener('mouseleave',()=>{mx=-200;my=-200;});
  (function loop(){cx+=(mx-cx)*0.16;cy+=(my-cy)*0.16;cursor.style.left=cx+'px';cursor.style.top=cy+'px';requestAnimationFrame(loop);})();

  // Mobile menu
  function toggleMenu(){document.getElementById('mobileMenu').classList.toggle('open');}

  // Scroll reveal
  const obs=new IntersectionObserver((entries)=>{entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),i*80);obs.unobserve(e.target);}});},{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

  // Gallery carousel
  const photos = ['images/gallery-1.jpg','images/gallery-2.jpg','images/gallery-3.jpg','images/gallery-4.jpg','images/gallery-5.jpg'];
  let galCenter = 2; // index of center photo in photos array
  const cards = document.querySelectorAll('.gallery-card');

  function updateGallery() {
    const total = photos.length;
    cards.forEach((card, pos) => {
      const photoIdx = (galCenter - 2 + pos + total * 10) % total;
      card.querySelector('img').src = photos[photoIdx];
    });
    document.getElementById('galPrev').classList.toggle('active', true);
    document.getElementById('galNext').classList.toggle('active', true);
  }

  function gallerySlide(dir) {
    galCenter = (galCenter + dir + photos.length) % photos.length;
    updateGallery();
  }

  // Click side cards to bring to center
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const pos = parseInt(card.dataset.pos);
      const diff = pos - 2; // 2 is center position
      if (diff !== 0) {
        galCenter = (galCenter + diff + photos.length) % photos.length;
        updateGallery();
      }
    });
  });

  window.gallerySlide = gallerySlide;
  window.toggleMenu = toggleMenu;
})();
}


/* ==================== TEAM PAGE ==================== */
if (document.body.classList.contains('page-team')) {
(function() {
// Cursor
  const cursor=document.getElementById('ball-cursor');
  let mx=-200,my=-200,cx=-200,cy=-200;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
  document.addEventListener('mouseleave',()=>{mx=-200;my=-200;});
  (function loop(){cx+=(mx-cx)*0.16;cy+=(my-cy)*0.16;cursor.style.left=cx+'px';cursor.style.top=cy+'px';requestAnimationFrame(loop);})();

  // Mobile menu
  function toggleMenu(){document.getElementById('mobileMenu').classList.toggle('open');}

  // Scroll reveal
  const obs=new IntersectionObserver((entries)=>{entries.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),i*80);obs.unobserve(e.target);}});},{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

  // Carousel
  const track = document.getElementById('carouselTrack');
  let currentIndex = 0;

  function getVisibleCount() {
    const w = window.innerWidth;
    if (w <= 480) return 2;
    if (w <= 768) return 2;
    if (w <= 1024) return 3;
    return 4;
  }

  function getCardWidth() {
    const cards = track.querySelectorAll('.coach-card');
    if (!cards.length) return 0;
    const card = cards[0];
    const gap = 16;
    return card.offsetWidth + gap;
  }

  function slide(dir) {
    const total = track.querySelectorAll('.coach-card').length;
    const visible = getVisibleCount();
    const maxIndex = total - visible;
    currentIndex = Math.max(0, Math.min(currentIndex + dir, maxIndex));
    track.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
    document.getElementById('prevBtn').classList.toggle('active', currentIndex > 0);
    document.getElementById('nextBtn').classList.toggle('active', currentIndex < maxIndex);
  }

  window.addEventListener('resize', () => { currentIndex = 0; track.style.transform = 'translateX(0)'; });

  window.slide = slide;
  window.toggleMenu = toggleMenu;
})();
}


// Football Cursor
const cursor = document.getElementById("ball-cursor");

let mx = -200,
    my = -200,
    cx = -200,
    cy = -200;

document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
});

document.addEventListener("mouseleave", () => {
    mx = -200;
    my = -200;
});

(function loop() {
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;

    cursor.style.left = cx + "px";
    cursor.style.top = cy + "px";

    requestAnimationFrame(loop);
})();