

  
  gsap.registerPlugin(ScrollTrigger);

    const stages = gsap.utils.toArray(".stage");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-stack",
        start: "top top",
        end: "+=300%",
        scrub: 1,
        pin: true,
        snap: { snapTo: "labels", duration: {min:0.6, max:0.9}, ease: "power1.inOut" }
      }
    });

    stages.forEach((stage, i) => {
      const next = stages[i + 1];
      if (!next) return;

      const img = stage.querySelector(".hero-img");
      const nextImg = next.querySelector(".hero-img");

      tl.addLabel(`stage${i}`)
        .to(stage, { y: -100, scale: 0.9, opacity: 0, duration: 0.6, ease: "power2.inOut" })
        .to(img, { y: -150, scale: 0.9, duration: 0.6, ease: "power2.inOut" }, "<")
        .fromTo(next, 
          { y: 100, scale: 0.95, opacity: 0 }, 
          { y: 0, scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" }, "<")
        .fromTo(nextImg, 
    
      { y: 120, scale: 0.95 }, 
          { y: 0, scale: 1, duration: 1, ease: "power2.out" }, "<+0.1");
    });

    gsap.set(stages[0], { y: 0, scale: 1, opacity: 1 });
  
  


  
  gsap.registerPlugin(ScrollTrigger);

    // Function to split the text into individual characters
    function splitTextIntoSpans(selector) {
        const element = document.querySelector(selector);
        if (!element) return;

        const textContent = element.textContent;
        element.innerHTML = '';

        textContent.split('').forEach(char => {
            const span = document.createElement('span');
            span.textContent = char;
            if (char === ' ') span.innerHTML = '&nbsp;';
            element.appendChild(span);
        });
    }

    splitTextIntoSpans('.text-reveal');

    gsap.to('.text-reveal span', {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.text-reveal',
            start: 'top 100%',
            end: 'bottom 70%',
            scrub: true,
        },
    });









gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.card').forEach((card, i) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 50%",
          toggleActions: "play none none none"
        }
      });
    });

    document.addEventListener('click', function(e){
      const btn = e.target.closest('.btn');
      if(!btn) return;
      const name = btn.getAttribute('data-name');
      const price = btn.getAttribute('data-price');
      alert(`${name} added to cart — ₹${price}`);
    });



// ---------- NAVBAR: GSAP intro + mobile slide ----------
document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined') return; // ensure GSAP loaded

  const logo = document.querySelector('.logo');
  const navItems = gsap.utils.toArray('.nav-links li');
  const menuToggle = document.querySelector('.menu-toggle');
  const navPanel = document.querySelector('.nav-links');

  if (!logo || !navPanel || !menuToggle) return;

  // initial setup
  gsap.set(logo, { y: -8, opacity: 0 });
  gsap.set(menuToggle, { y: -8, opacity: 0 });
  gsap.set(navItems, { y: -8, opacity: 0 });

  // ensure panel x is off-canvas on mobile, visible on desktop
  gsap.set(navPanel, { x: window.innerWidth > 768 ? 0 : '100%' });

  // intro timeline (logo, toggle, nav items)
  const introTL = gsap.timeline();
  introTL.to(logo, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
         .to(menuToggle, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, '-=0.45')
         .to(navItems, { y: 0, opacity: 1, stagger: 0.12, duration: 0.45, ease: 'power2.out' }, '-=0.35');

  // mobile menu timeline (paused)
  const menuTL = gsap.timeline({ paused: true });
  menuTL.to(navPanel, { x: 0, duration: 0.5, ease: 'power3.out' })
        .fromTo(navItems,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, stagger: 0.08, duration: 0.35 },
                '-=0.35');

  let menuOpen = false;

  function openMenu() {
    menuTL.play();
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // prevent background scrolling
    menuOpen = true;
  }
  function closeMenu() {
    menuTL.reverse();
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuOpen = false;
  }

  menuToggle.addEventListener('click', () => {
    if (window.innerWidth > 768) return; // only for mobile
    menuOpen ? closeMenu() : openMenu();
  });

  // close menu when clicking a link (mobile)
  navItems.forEach(li => {
    const a = li.querySelector('a');
    if (!a) return;
    a.addEventListener('click', () => {
      if (window.innerWidth <= 768 && menuOpen) closeMenu();
    });
  });

  // handle resize: ensure panel visible on desktop and off-canvas on mobile
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      // desktop: reset made inline by GSAP
      gsap.set(navPanel, { x: 0 });
      gsap.set(navItems, { clearProps: 'all' });
      document.body.style.overflow = '';
      menuOpen = false;
      menuTL.pause(0).clear();
    } else {
      // mobile: keep off-canvas until opened
      gsap.set(navPanel, { x: '100%' });
      gsap.set(navItems, { opacity: 0, y: 0 });
      menuOpen = false;
    }
  });
});




   gsap.registerPlugin(ScrollTrigger);

    // Image reveal animation
    gsap.to(".fullscreen-img", {
      opacity: 1,
      scale: 0.8,
      rotate: 0,
      filter: "blur(0px)",
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".fullscreen-img",
        start: "top center",
        end: "bottom center",
        scrub: true
      }
    });

    // Text + button reveal
    gsap.to(".overlay-content", {
      opacity: 1,
      y: -50,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".overlay-content",
        start: "top 50%",
        end: "top 50%",
        scrub: true
      }
    });




     gsap.registerPlugin(ScrollTrigger);

    // Video scaling only
    gsap.to(".showcase-video", {
      scale: 1,
      top: "0%",
      left: "0%",
      width: "100%",
      height: "100%",
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".showcase-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true
      }
    });