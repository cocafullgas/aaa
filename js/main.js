document.addEventListener("DOMContentLoaded", function() {
  // ── Progress Bar ──
  const progressBar = document.getElementById("progress-bar");
  let lastScroll = 0;
  const stickyCta = document.getElementById("sticky-cta");

  window.addEventListener("scroll", function() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    progressBar.style.width = pct + "%";

    const scroll = window.scrollY;
    if (scroll > 400 && scroll > lastScroll) stickyCta.classList.add("visible");
    else if (scroll < 200) stickyCta.classList.remove("visible");
    lastScroll = scroll;
  }, { passive: true });

  // ── Scroll Reveal ──
  const reveals = document.querySelectorAll(".reveal");
  const revealObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add("visible"); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach(function(el) { revealObs.observe(el); });

  // ── Animated Numbers ──
  const counters = document.querySelectorAll("[data-counter]");
  const counterObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting && !e.target.dataset.started) {
        e.target.dataset.started = "1";
        const target = parseInt(e.target.dataset.counter);
        const suffix = e.target.dataset.suffix || "";
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(function() {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          e.target.textContent = Math.floor(current).toLocaleString("pt-BR") + suffix;
        }, 16);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(function(el) { counterObs.observe(el); });

  // ── Countdown Timer ──
  function getEndTime() {
    var stored = localStorage.getItem("penha-countdown-end");
    if (stored) { var end = parseInt(stored, 10); if (end > Date.now()) return end; }
    var end = Date.now() + 48 * 60 * 60 * 1000;
    localStorage.setItem("penha-countdown-end", String(end));
    return end;
  }
  var endTime = getEndTime();
  function updateCountdowns() {
    var diff = Math.max(0, endTime - Date.now());
    var h = String(Math.floor(diff / 3600000)).padStart(2, "0");
    var m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    var s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    document.querySelectorAll(".countdown-display").forEach(function(el) {
      el.innerHTML = '<span>' + h + '</span>:<span>' + m + '</span>:<span>' + s + '</span>';
    });
  }
  updateCountdowns();
  setInterval(updateCountdowns, 1000);

  // ── Live Viewers ──
  var viewerEl = document.getElementById("live-viewers-count");
  if (viewerEl) {
    var viewers = Math.floor(Math.random() * 18) + 12;
    viewerEl.textContent = viewers;
    setInterval(function() {
      viewers = Math.max(5, viewers + Math.floor(Math.random() * 5) - 2);
      viewerEl.textContent = viewers;
    }, 8000);
  }

  // ── Testimonial Carousel ──
  var slides = document.querySelectorAll(".testimonial-slide");
  var dots = document.querySelectorAll(".carousel-dot");
  var current = 0;
  var total = slides.length;
  var autoTimer;

  function goTo(idx) {
    current = ((idx % total) + total) % total;
    slides.forEach(function(s, i) { s.classList.toggle("active", i === current); });
    dots.forEach(function(d, i) { d.classList.toggle("active", i === current); });
  }

  function startAuto() { autoTimer = setInterval(function() { goTo(current + 1); }, 4500); }
  function resetAuto() { clearInterval(autoTimer); startAuto(); }

  document.getElementById("carousel-prev").addEventListener("click", function() { resetAuto(); goTo(current - 1); });
  document.getElementById("carousel-next").addEventListener("click", function() { resetAuto(); goTo(current + 1); });
  dots.forEach(function(d, i) { d.addEventListener("click", function() { resetAuto(); goTo(i); }); });
  startAuto();

  // ── FAQ Accordion ──
  document.querySelectorAll(".faq-question").forEach(function(btn) {
    btn.addEventListener("click", function() {
      btn.closest(".faq-item").classList.toggle("open");
    });
  });
});
