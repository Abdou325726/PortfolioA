// Typing effect for role
const typeEl = document.querySelector('.typewriter');
if (typeEl){
  const words = JSON.parse(typeEl.getAttribute('data-words') || '[]');
  let i = 0, j = 0, isDeleting = false;

  function type(){
    const word = words[i % words.length];
    typeEl.textContent = word.substring(0, j);
    if(!isDeleting && j < word.length){ j++; }
    else if(isDeleting && j > 0){ j--; }
    else{
      if(!isDeleting && j === word.length){ isDeleting = true; setTimeout(type, 1200); return; }
      if(isDeleting && j === 0){ isDeleting = false; i++; }
    }
    setTimeout(type, isDeleting ? 50 : 90);
  }
  type();
}

// Mobile menu
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
if(burger){
  burger.addEventListener('click', () => {
    if(!navLinks) return;
    const visible = getComputedStyle(navLinks).display !== 'none';
    if(visible){
      navLinks.style.display = 'none';
    }else{
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.right = '16px';
      navLinks.style.top = '58px';
      navLinks.style.background = 'rgba(7,12,26,.95)';
      navLinks.style.padding = '12px';
      navLinks.style.border = '1px solid rgba(255,255,255,.08)';
      navLinks.style.borderRadius = '12px';
      navLinks.style.gap = '10px';
    }
  });
}

// Year
const yearEl = document.getElementById('year');
if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

// Smooth scroll active link (basic scrollspy)
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a[href^="#"]');
function onScroll(){
  let cur = "";
  sections.forEach(sec => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 120;
    const height = sec.offsetHeight;
    if(top >= offset && top < offset + height){
      cur = "#" + sec.getAttribute('id');
    }
  });
  links.forEach(a => {
    a.style.color = (a.getAttribute('href') === cur) ? 'var(--text)' : 'var(--muted)';
  });
}
window.addEventListener('scroll', onScroll);

// Simple reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.style.transform = 'translateY(0)';
      e.target.style.opacity = '1';
      observer.unobserve(e.target);
    }
  })
}, {threshold:.08});
document.querySelectorAll('.card,.section-head,.hero-col').forEach(el=>{
  el.style.transform = 'translateY(14px)';
  el.style.opacity = '.0';
  el.style.transition = 'all .5s ease';
  observer.observe(el);
});
