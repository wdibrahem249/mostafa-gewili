/* Moustafa Gewili — main.js */
(function(){
  'use strict';

  // ===== Loading screen =====
  window.addEventListener('load',()=>{
    const l=document.querySelector('.loader');
    if(l) setTimeout(()=>l.classList.add('hidden'),800);
  });

  // ===== Sticky navbar =====
  const nav=document.querySelector('.navbar');
  const onScroll=()=>{
    if(window.scrollY>40) nav?.classList.add('scrolled'); else nav?.classList.remove('scrolled');
    const bt=document.querySelector('.back-top');
    if(bt){ window.scrollY>400 ? bt.classList.add('show') : bt.classList.remove('show'); }
  };
  window.addEventListener('scroll',onScroll,{passive:true});

  // ===== Mobile menu =====
  const toggle=document.querySelector('.menu-toggle');
  const links=document.querySelector('.nav-links');
  toggle?.addEventListener('click',()=>{
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.addEventListener('click',()=>{toggle?.classList.remove('open');links?.classList.remove('open');});
  });

  // ===== Reveal on scroll =====
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); } });
  },{threshold:.12});
  document.querySelectorAll('.reveal,.product-card,.why-card,.brand-card,.testi-card').forEach(el=>io.observe(el));

  // ===== Back to top =====
  document.querySelector('.back-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // ===== FAQ =====
  document.querySelectorAll('.faq-q').forEach(q=>{
    q.addEventListener('click',()=>q.parentElement.classList.toggle('open'));
  });

  // ===== Filters (products page) =====
  const chips=document.querySelectorAll('.filter-chip');
  const cards=document.querySelectorAll('[data-cat]');
  chips.forEach(c=>{
    c.addEventListener('click',()=>{
      chips.forEach(x=>x.classList.remove('active'));
      c.classList.add('active');
      const f=c.dataset.filter;
      cards.forEach(card=>{
        card.style.display = (f==='all'||card.dataset.cat===f) ? '' : 'none';
      });
    });
  });

  // ===== Search =====
  const search=document.querySelector('#productSearch');
  search?.addEventListener('input',(e)=>{
    const q=e.target.value.toLowerCase().trim();
    cards.forEach(card=>{
      const t=card.innerText.toLowerCase();
      card.style.display = t.includes(q) ? '' : 'none';
    });
  });

  // ===== Product gallery thumbs =====
  document.querySelectorAll('.pd-thumbs img').forEach(t=>{
    t.addEventListener('click',()=>{
      document.querySelectorAll('.pd-thumbs img').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      const m=document.querySelector('.pd-gallery .main-img img');
      if(m) m.src=t.src;
    });
  });

  // ===== Forms =====
  const wa='201000000000'; // placeholder Egypt WhatsApp number
  document.querySelectorAll('[data-wa-product]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const p=btn.dataset.waProduct;
      const msg=encodeURIComponent(`السلام عليكم، أريد طلب: ${p}`);
      window.open(`https://wa.me/${wa}?text=${msg}`,'_blank');
    });
  });

  document.querySelector('#contactForm')?.addEventListener('submit',(e)=>{
    e.preventDefault();
    const f=e.target;
    const msg=encodeURIComponent(`الاسم: ${f.name.value}\nالبريد: ${f.email.value}\nالرسالة: ${f.message.value}`);
    window.open(`https://wa.me/${wa}?text=${msg}`,'_blank');
    f.reset();
    alert('تم فتح واتساب لإرسال رسالتك ✦');
  });

  document.querySelector('#newsForm')?.addEventListener('submit',(e)=>{
    e.preventDefault();
    e.target.reset();
    const b=e.target.querySelector('button');
    const o=b.innerText; b.innerText='✓ تم الاشتراك'; setTimeout(()=>b.innerText=o,2500);
  });

  // ===== Active nav link by URL =====
  const path=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    if(a.getAttribute('href')===path) a.classList.add('active');
  });
})();
