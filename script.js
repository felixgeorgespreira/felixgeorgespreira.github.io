const form = document.querySelector('#contact-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  document.querySelector('#form-status').textContent = 'Opening your email app. Review the draft and send it there, or email me directly using the link above.';
  window.location.href = `mailto:preirafelixgeorges@gmail.com?subject=${subject}&body=${body}`;
});

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  for (const element of document.querySelectorAll('.section-intro, .project-row, .about-layout, .skill-category')) {
    element.setAttribute('data-animate', '');
    element.classList.add('pending');
    observer.observe(element);
  }
}
