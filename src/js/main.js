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

  /* Inquiry form — opens the visitor's email app with a prefilled message.
     The inquiry is delivered to the address in the form's data-email attribute
     (set from COMPANY.email in data.js), so no backend is required. */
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

      var subject = 'Website Inquiry' + (company ? ' - ' + company : '') + (product ? ' - ' + product : '');
      var body = [
        'Dear Shandong Galaxy team,',
        '',
        'I would like to inquire about your modular building products.',
        '',
        '--- Inquiry Details ---',
        'Name: ' + name,
        'Company: ' + (company || '-'),
        'Email: ' + email,
        'WhatsApp / Phone: ' + (phone || '-'),
        'Product of Interest: ' + (product || '-'),
        'Quantity: ' + (qty || '-'),
        '',
        'Message:',
        message,
        '',
        'Best regards,',
        name
      ].join('\n');

      var mailto = 'mailto:' + to
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);

      // 打开访客邮件客户端（预填收件人、主题、正文）
      window.location.href = mailto;

      var ok = form.parentElement.querySelector('.form-success');
      if (ok) {
        ok.innerHTML = '✓ Your email app is opening with the inquiry ready to send. '
          + 'Please press <strong>Send</strong> in your email app. '
          + 'If it did not open, email us directly at <a href="' + mailto + '">' + to + '</a>.';
        ok.classList.add('show');
        setTimeout(function () { ok.classList.remove('show'); }, 15000);
      }
      form.reset();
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
