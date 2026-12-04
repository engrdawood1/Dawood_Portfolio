(() => {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const btn = document.getElementById('formBtn');
  const status = document.getElementById('formStatus');
  const EMAIL = 'dawoodshahbjr3@gmail.com';

  const show = (msg, cls) => { status.className = 'form-status ' + cls; status.innerHTML = msg; };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (d._honey) return;
    if (!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email) || !d.message.trim()) {
      show('Please fill name, a valid email and message.', 'err'); return;
    }
    btn.disabled = true; btn.querySelector('span').textContent = 'Sending...';
    show('', '');
    try {
      const res = await fetch('https://formsubmit.co/ajax/' + EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: d.name, email: d.email, type: d.type, message: d.message,
          _subject: `Portfolio ${d.type} from ${d.name}`,
          _replyto: d.email, _template: 'table', _captcha: 'false'
        })
      });
      const out = await res.json();
      if (!res.ok || out.success === 'false' || out.success === false) throw new Error(out.message || 'fail');
      show('Thank you! Your message has been sent.', 'ok');
      form.reset();
    } catch (err) {
      const body = encodeURIComponent(`${d.message}\n\n- ${d.name} (${d.email})`);
      show(`Could not send automatically. <a href="mailto:${EMAIL}?subject=${encodeURIComponent(d.type)}&body=${body}">Click here to send via email app</a>.`, 'err');
    } finally {
      btn.disabled = false; btn.querySelector('span').textContent = 'Send Message';
    }
  });
})();