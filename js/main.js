(() => {
  'use strict';
  const safeInit = (fn) => { try { fn(); } catch (error) { console.error(`[AERIS] ${fn.name}:`, error); } };

  function initHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const sync = () => header.classList.toggle('scrolled', scrollY > 24);
    addEventListener('scroll', sync, { passive: true }); sync();
  }

  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.mobile-menu');
    const backdrop = document.querySelector('.menu-backdrop');
    if (!toggle || !menu || !backdrop) return;
    const setOpen = (open) => {
      menu.classList.toggle('open', open); backdrop.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open); toggle.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open)); toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.querySelectorAll('[data-menu-close], .mobile-menu a').forEach(el => el.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    addEventListener('resize', () => { if (innerWidth > 1020) setOpen(false); });
  }

  function initFAQ() {
    document.querySelectorAll('.faq-list article').forEach(item => {
      const button = item.querySelector('button'); if (!button) return;
      button.addEventListener('click', () => {
        const open = !item.classList.contains('open');
        item.classList.toggle('open', open); button.setAttribute('aria-expanded', String(open));
      });
    });
  }

  function initCookieConsent() {
    const banner = document.getElementById('cookie-banner'); const button = document.getElementById('accept-cookies');
    if (!banner || !button) return;
    const storageKey = 'aerisCookieConsent:v2';
    banner.hidden = false; banner.classList.remove('hiding');
    const dismiss = () => {
      try { localStorage.setItem(storageKey, 'accepted'); } catch (_) {}
      banner.classList.add('hiding'); button.blur(); setTimeout(() => { banner.hidden = true; }, 320);
    };
    button.addEventListener('click', dismiss);
    let accepted = false; try { accepted = localStorage.getItem(storageKey) === 'accepted'; } catch (_) {}
    if (accepted) { banner.hidden = true; return; }
  }

  function initServiceTabs() {
    const buttons = [...document.querySelectorAll('[data-price-tab]')]; if (!buttons.length) return;
    const data = {
      therapy:{kicker:'Терапевтическая стоматология',title:'Лечение с заботой о каждом зубе',copy:'Точная диагностика и работа под увеличением помогают сохранить здоровые ткани.',items:[['Консультация терапевта','2 500 ₽'],['Лечение кариеса','от 8 500 ₽'],['Лечение каналов','от 14 000 ₽']]},
      implant:{kicker:'Имплантация',title:'Надёжное восстановление зубов',copy:'Цифровое планирование и проверенные системы имплантов с прогнозируемым результатом.',items:[['Консультация хирурга','3 000 ₽'],['Установка импланта','от 55 000 ₽'],['Коронка на импланте','от 48 000 ₽']]},
      ortho:{kicker:'Ортодонтия',title:'Ровная улыбка в любом возрасте',copy:'Подбираем эстетичный и комфортный способ коррекции прикуса.',items:[['Диагностика ортодонта','7 500 ₽'],['Брекет-система','от 90 000 ₽'],['Элайнеры','от 180 000 ₽']]},
      hygiene:{kicker:'Профилактика',title:'Чистота, которую видно и ощущаешь',copy:'Бережно удаляем налёт и помогаем сохранить здоровье зубов и дёсен.',items:[['Профессиональная гигиена','от 6 000 ₽'],['Air Flow','от 4 500 ₽'],['Отбеливание','от 24 000 ₽']]}
    };
    const render = key => { const value=data[key]; if(!value)return; document.querySelector('[data-price-kicker]').textContent=value.kicker; document.querySelector('[data-price-title]').textContent=value.title; document.querySelector('[data-price-copy]').textContent=value.copy; document.querySelector('[data-price-list]').innerHTML=value.items.map(i=>`<li><span>${i[0]}</span><strong>${i[1]}</strong></li>`).join(''); buttons.forEach(b=>{const active=b.dataset.priceTab===key;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));}); };
    buttons.forEach(button => button.addEventListener('click', () => render(button.dataset.priceTab)));
  }

  function initDoctorsSlider() {
    const next=document.querySelector('[data-doctor-next]'),prev=document.querySelector('[data-doctor-prev]'),dots=[...document.querySelectorAll('[data-doctor-index]')]; if(!next||!prev)return;
    const people=[['Анна Воронцова','Главный врач, стоматолог-терапевт','Специализируется на комплексном лечении и эстетических реставрациях. Работает с микроскопом и сохраняет даже сложные зубы.','16 лет','Пн, Ср, Пт'],['Михаил Белов','Стоматолог-хирург, имплантолог','Проводит имплантацию и сложные хирургические вмешательства с цифровым планированием и бережным восстановлением.','14 лет','Вт, Чт, Сб'],['Мария Лебедева','Стоматолог-ортодонт','Исправляет прикус у взрослых и подростков на брекетах и элайнерах. Ценит понятные планы и предсказуемый результат.','12 лет','Пн, Чт, Вс'],['Игорь Соколов','Стоматолог-ортопед','Создаёт естественные виниры, коронки и комплексные эстетические работы с точной передачей формы и оттенка.','11 лет','Ср, Пт, Сб']];
    let index=0; const nodes={num:document.querySelector('[data-doctor-number]'),name:document.querySelector('[data-doctor-name]'),role:document.querySelector('[data-doctor-role]'),copy:document.querySelector('[data-doctor-copy]'),exp:document.querySelector('[data-doctor-exp]'),days:document.querySelector('[data-doctor-days]')};
    const render=i=>{index=(i+people.length)%people.length;const p=people[index];nodes.num.textContent=String(index+1).padStart(2,'0');nodes.name.textContent=p[0];nodes.role.textContent=p[1];nodes.copy.textContent=p[2];nodes.exp.textContent=p[3];nodes.days.textContent=p[4];dots.forEach((d,n)=>{d.classList.toggle('active',n===index);d.setAttribute('aria-selected',String(n===index));});};
    next.addEventListener('click',()=>render(index+1));prev.addEventListener('click',()=>render(index-1));dots.forEach((d,i)=>d.addEventListener('click',()=>render(i)));
    let start=0;const stage=document.querySelector('.doctor-stage');stage.addEventListener('pointerdown',e=>{start=e.clientX;stage.setPointerCapture(e.pointerId)});stage.addEventListener('pointerup',e=>{const dx=e.clientX-start;if(Math.abs(dx)>50)render(index+(dx<0?1:-1));});
  }

  function initBeforeAfter() {
    const root=document.querySelector('[data-comparison]'); if(!root)return; const input=root.querySelector('input'),cover=root.querySelector('.comparison-cover'),line=root.querySelector('.comparison-line');
    const update=()=>{const v=input.value;cover.style.right=`${100-v}%`;line.style.left=`${v}%`;}; input.addEventListener('input',update);update();
  }

  function initReviews() {
    const track=document.querySelector('[data-review-track]');if(!track)return;const move=dir=>track.scrollBy({left:dir*(track.clientWidth*.72),behavior:'smooth'});document.querySelector('[data-review-next]')?.addEventListener('click',()=>move(1));document.querySelector('[data-review-prev]')?.addEventListener('click',()=>move(-1));
  }

  function initFormValidation() {
    const form=document.querySelector('.appointment-form');if(!form)return;const date=form.elements.date;date.min=new Date().toISOString().split('T')[0];
    const validate=field=>{let message='';if(field.type==='checkbox'&&!field.checked)message='Подтвердите согласие';else if(!field.value.trim())message='Заполните поле';else if(field.name==='phone'&&!/^\+?[\d\s()\-]{10,}$/.test(field.value))message='Проверьте номер';field.classList.toggle('invalid',!!message);field.setAttribute('aria-invalid',String(!!message));const error=field.closest('label')?.querySelector('.field-error');if(error)error.textContent=message;return !message;};
    form.addEventListener('submit',e=>{e.preventDefault();const fields=[...form.querySelectorAll('[required]')];if(!fields.map(validate).every(Boolean)){fields.find(f=>f.classList.contains('invalid'))?.focus();return;}form.reset();form.querySelector('.form-success').hidden=false;});form.querySelectorAll('[required]').forEach(f=>f.addEventListener('change',()=>validate(f)));
  }

  function initAnimations() {
    const items=[...document.querySelectorAll('.reveal')];if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window)){items.forEach(i=>i.classList.add('visible'));return;}const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08,rootMargin:'0px 0px 70px'});items.forEach(i=>observer.observe(i));
    setTimeout(() => items.forEach(item => item.classList.add('visible')), 1400);
    const counters=[...document.querySelectorAll('[data-counter]')];const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,target=Number(el.dataset.counter),start=performance.now();const tick=now=>{const p=Math.min(1,(now-start)/900),value=Math.round(target*(1-Math.pow(1-p,3)));el.textContent=value.toLocaleString('ru-RU')+(target<100?'+':'+');if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);counterObserver.unobserve(el);}),{threshold:.5});counters.forEach(c=>counterObserver.observe(c));
  }

  [initHeader,initMobileMenu,initFAQ,initCookieConsent,initServiceTabs,initDoctorsSlider,initBeforeAfter,initReviews,initFormValidation,initAnimations].forEach(safeInit);
})();
