// Booking form: opens WhatsApp with the details filled in, so no form server is needed.
(function () {
  var ar = document.documentElement.lang === 'ar';
  Array.prototype.forEach.call(document.querySelectorAll('form[data-wa-form]'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [ar ? 'مرحباً ميديور، أريد حجز استشارة' : 'Hello Medure, I would like to book a consultation'];
      Array.prototype.forEach.call(f.querySelectorAll('input,select,textarea'), function (el) {
        var label = f.querySelector('label[for="' + el.id + '"]');
        if (label && el.value.trim()) lines.push(label.textContent.trim() + ': ' + el.value.trim());
      });
      location.href = 'https://wa.me/919947111300?text=' + encodeURIComponent(lines.join('\n'));
    });
  });
})();
