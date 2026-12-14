// SLA Paving | Website interactions.
// Content is kept in content.js. This file handles rendering and behavior.

const byId = (id) => document.getElementById(id);
const photoURL = (file, width = 800) => PHOTO_BASE + file + '/:/rs=w:' + width;

// 1. Service cards
function renderServices() {
  byId('serviceCards').innerHTML = serviceData.map(([name, description, icon]) => `
    <article class="service">
      <div class="num" aria-hidden="true"><svg viewBox="0 0 24 24">${icon}</svg></div>
      <h3>${name}</h3>
      <p>${description}</p>
    </article>
  `).join('');
}

// 2. Project and customer review cards
function renderProjects() {
  for (const [name, location, category, initials, domain] of projects) {
    const card = document.createElement('article');
    card.className = 'project';
    const mark = document.createElement('div');
    mark.className = 'brandmark';
    mark.setAttribute('aria-hidden', 'true');
    const fallback = document.createElement('span');
    fallback.textContent = initials;
    mark.append(fallback);

    if (domain) {
      const image = new Image();
      image.alt = '';
      image.hidden = true;
      image.src = 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(domain) + '&sz=128';
      mark.append(image);
    }

    const title = document.createElement('h3');
    title.textContent = name;
    const place = document.createElement('p');
    place.textContent = location || 'Location not published';
    const type = document.createElement('div');
    type.className = 'category';
    type.textContent = category;
    card.append(mark, title, place, type);
    byId('projectRail').append(card);
  }
}

// Apply image fallback behavior to originals and carousel clones.
function initializeProjectLogos() {
  document.querySelectorAll('.brandmark img').forEach(image => {
    const reveal = () => {
      const usable = image.naturalWidth > 16;
      image.hidden = !usable;
      image.previousElementSibling.hidden = usable;
    };
    image.addEventListener('load', reveal);
    image.addEventListener('error', reveal);
    if (image.complete) reveal();
  });
}

function renderReviews() {
  for (const [quote, author, date] of reviews) {
    const card = document.createElement('article');
    card.className = 'review';
    card.innerHTML = '<div class="stars" aria-label="Five stars">★★★★★</div><blockquote></blockquote><footer><span></span></footer>';
    card.querySelector('blockquote').textContent = '“' + quote + '”';
    const footer = card.querySelector('footer');
    footer.insertBefore(document.createTextNode(author), footer.firstChild);
    footer.querySelector('span').textContent = date;
    byId('reviewRail').append(card);
  }
}

// 3. Reusable continuous carousel.
// Both rails pause on hover, keyboard focus, touch or the manual pause button.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function carousel(id, speed) {
  const rail = byId(id);
  const controls = document.querySelector('[data-controls="' + id + '"]');
  const pause = controls.querySelector('.pause');
  const originals = [...rail.children];
  if (!originals.length) return;

  // Clone cards once to create a seamless looping track.
  for (const item of originals) {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    rail.append(clone);
  }

  let manual = reduceMotion.matches;
  let hovered = false;
  let focused = false;
  let touching = false;
  let last = 0;
  let position = 0;
  let until = 0;

  function updatePauseButton() {
    pause.textContent = manual ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-pressed', String(manual));
    pause.setAttribute('aria-label', (manual ? 'Play' : 'Pause') + (id === 'projectRail' ? ' projects' : ' reviews'));
  }

  function cycleWidth() {
    return rail.children[originals.length].offsetLeft - rail.children[0].offsetLeft;
  }

  function normalize() {
    const width = cycleWidth();
    if (width > 0 && rail.scrollLeft >= width) {
      rail.scrollLeft -= width;
      position = rail.scrollLeft;
    }
  }

  function step(direction) {
    until = performance.now() + 1000;
    const width = cycleWidth();
    if (direction < 0 && rail.scrollLeft < 2 && width > 0) rail.scrollLeft = width;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 14;
    const stride = originals[0].getBoundingClientRect().width + gap;
    rail.scrollBy({ left: direction * stride, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    position = rail.scrollLeft;
  }

  controls.querySelector('.prev').addEventListener('click', () => step(-1));
  controls.querySelector('.next').addEventListener('click', () => step(1));
  pause.addEventListener('click', () => {
    manual = !manual;
    updatePauseButton();
  });
  reduceMotion.addEventListener('change', event => {
    manual = event.matches;
    updatePauseButton();
  });
  for (const area of [rail, controls]) {
    area.addEventListener('pointerenter', () => { hovered = true; });
    area.addEventListener('pointerleave', () => { hovered = false; });
  }
  rail.addEventListener('focusin', () => { focused = true; });
  rail.addEventListener('focusout', () => { focused = false; });
  rail.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  rail.addEventListener('touchend', () => {
    touching = false;
    until = performance.now() + 1400;
  }, { passive: true });
  rail.addEventListener('touchcancel', () => { touching = false; }, { passive: true });
  rail.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  });

  function tick(now) {
    const elapsed = Math.min(now - (last || now), 40);
    last = now;
    if (!manual && !hovered && !focused && !touching && !document.hidden && now > until) {
      normalize();
      if (Math.abs(rail.scrollLeft - position) > 2) position = rail.scrollLeft;
      position += elapsed * speed;
      rail.scrollLeft = position;
      normalize();
    } else {
      position = rail.scrollLeft;
      if (now > until && !touching) normalize();
    }
    requestAnimationFrame(tick);
  }

  updatePauseButton();
  requestAnimationFrame(tick);
}

// 4. Photo gallery and native dialog lightbox
function initializeGallery() {
  const dialog = byId('lightbox');
  const largePhoto = byId('largePhoto');
  photos.forEach((file, index) => {
    const button = document.createElement('button');
    const description = 'SLA Paving gallery photograph ' + (index + 1);
    button.setAttribute('aria-label', 'Enlarge project photo ' + (index + 1));
    const image = new Image();
    image.loading = 'lazy';
    image.src = photoURL(file);
    image.alt = description;
    button.append(image);
    button.addEventListener('click', () => {
      largePhoto.src = photoURL(file, 1400);
      largePhoto.alt = description;
      dialog.showModal();
    });
    byId('galleryGrid').append(button);
  });
  byId('closeBox').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

// 5. Instagram.
// Display actual public post embeds when post URLs are configured.
// Until then, clearly distinguish the company gallery from Instagram posts.
function initializeInstagram() {
  const social = byId('socialTiles');
  byId('socialLink').href = instagram.profile;
  const posts = instagram.posts.filter(url => {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' &&
        ['www.instagram.com', 'instagram.com'].includes(parsed.hostname) &&
        /^\/(p|reel)\/[A-Za-z0-9_-]+\/?$/.test(parsed.pathname);
    } catch {
      return false;
    }
  });

  if (posts.length) {
    social.classList.add('has-embeds');
    for (const url of posts.slice(0, 3)) {
      const wrapper = document.createElement('section');
      wrapper.className = 'instagram-embed';
      const embed = document.createElement('blockquote');
      embed.className = 'instagram-media';
      embed.dataset.instgrmPermalink = url;
      embed.dataset.instgrmVersion = '14';
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'View this post on Instagram ↗';
      embed.append(link);
      wrapper.append(embed);
      social.append(wrapper);
    }
    // Official Instagram embed script; no account credentials or tokens in the repo.
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.instagram.com/embed.js';
    document.body.append(script);
  } else {
    for (const file of photos.slice(0, 3)) {
      const link = document.createElement('a');
      link.href = 'https://slapaving.com/gallery';
      link.target = '_blank';
      link.rel = 'noopener';
      const image = new Image();
      image.loading = 'lazy';
      image.src = photoURL(file, 400);
      image.alt = 'SLA Paving company gallery photograph';
      const label = document.createElement('span');
      label.textContent = 'Company gallery';
      link.append(image, label);
      social.append(link);
    }
  }
}

// 6. Responsive navigation
function initializeNavigation() {
  const button = byId('menuBtn');
  const nav = byId('navLinks');
  const dropdown = document.querySelector('.drop');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    button.textContent = open ? '✕' : '☰';
  }

  button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      setMenu(false);
      dropdown.open = false;
    }
  });
  document.addEventListener('click', event => {
    if (!dropdown.contains(event.target)) dropdown.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      dropdown.open = false;
      setMenu(false);
    }
  });
}

// 7. Quote form opens an email draft (there is no backend).
function initializeQuoteForm() {
  byId('quoteForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.target);
    const subject = 'Quote request: ' + form.get('service');
    const body = [
      'Name: ' + form.get('name'),
      'Email: ' + form.get('email'),
      'Service: ' + form.get('service'),
      '',
      'Project details:',
      form.get('details')
    ].join('\n');
    location.href = 'mailto:seth@slapaving.com?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });
}

// Start after HTML has parsed (scripts use the defer attribute).
renderServices();
renderProjects();
renderReviews();
carousel('projectRail', 0.045);
carousel('reviewRail', 0.027);
initializeProjectLogos();
initializeGallery();
initializeInstagram();
initializeNavigation();
initializeQuoteForm();
byId('year').textContent = new Date().getFullYear();
