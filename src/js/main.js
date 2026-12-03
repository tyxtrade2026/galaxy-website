/**
 * Shandong Galaxy · Client-side interactions
 */
(function () {
  'use strict';

  /* Mobile menu */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* Inquiry form — sends directly via FormSubmit.co (no email app required).
     Recipient comes from the form's data-email attribute (COMPANY.email in data.js).
     Fallback: if the network request fails, open the visitor's email app. */
  document.querySelectorAll('.inquiry-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var to = form.getAttribute('data-email') || 'sales@galaxyprefabhouse.com';
      var val = function (name) {
        var el = form.querySelector('[name="' + name + '"]');
        return el ? el.value.trim() : '';
      };
      var name = val('name'), company = val('company'), email = val('email');
      var phone = val('phone'), product = val('product'), qty = val('qty');
      var message = val('message');

      var subject = 'New Website Inquiry - ' + (company || name)
        + (product ? ' - ' + product : '');
      var btn = form.querySelector('button[type="submit"]');
      var oldLabel = btn ? btn.textContent : '';
      var ok = form.parentElement.querySelector('.form-success');

      if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }
      if (ok) { ok.classList.remove('show'); }

      // FormSubmit AJAX endpoint: https://formsubmit.co/ajax/EMAIL
      // _subject / _replyto are special fields; others become email body fields.
      var payload = {
        _subject: subject,
        _replyto: email,
        _template: 'table',
        Name: name,
        Company: company || '-',
        Email: email,
        'WhatsApp / Phone': phone || '-',
        'Product of Interest': product || '-',
        Quantity: qty || '-',
        Message: message
      };

      function fallback() {
        var mailBody = [
          'Name: ' + name, 'Company: ' + (company || '-'), 'Email: ' + email,
          'WhatsApp / Phone: ' + (phone || '-'),
          'Product of Interest: ' + (product || '-'), 'Quantity: ' + (qty || '-'),
          '', message
        ].join('\n');
        var mailto = 'mailto:' + to + '?subject=' + encodeURIComponent(subject)
          + '&body=' + encodeURIComponent(mailBody);
        if (ok) {
          ok.innerHTML = '✓ Your inquiry is ready. Please press <strong>Send</strong> in your '
            + 'email app, or email us directly at <a href="' + mailto + '">' + to + '</a>.';
          ok.classList.add('show');
          setTimeout(function () { ok.classList.remove('show'); }, 15000);
        }
        window.location.href = mailto;
      }

      if (typeof fetch !== 'function') { fallback(); return; }

      fetch('https://formsubmit.co/ajax/' + to, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      })
      .then(function (res) {
        if (!res.ok) throw new Error('submit failed: ' + res.status);
        return res.json();
      })
      .then(function () {
        if (btn) { btn.textContent = oldLabel; btn.disabled = false; }
        form.reset();
        if (ok) {
          ok.innerHTML = '✓ Thank you! Your inquiry has been sent to our team. '
            + 'We will get back to you shortly.';
          ok.classList.add('show');
          setTimeout(function () { ok.classList.remove('show'); }, 12000);
        }
      })
      .catch(function () {
        if (btn) { btn.textContent = oldLabel; btn.disabled = false; }
        fallback();
      });
    });
  });

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* Current year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
