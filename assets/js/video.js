// Patient story videos: play in a pop-up player on the page instead of leaving for YouTube.
// Links keep their YouTube href, so they still work if this script does not load.
(function () {
  var links = document.querySelectorAll('a[data-yt]');
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var ar = document.documentElement.lang === 'ar';
  var dlg = document.createElement('dialog');
  dlg.className = 'yt-dialog';
  dlg.setAttribute('aria-label', ar ? 'فيديو تجربة المريض' : 'Patient story video');
  dlg.innerHTML =
    '<button type="button" class="yt-close" aria-label="' + (ar ? 'إغلاق' : 'Close') + '">&times;</button>' +
    '<div class="yt-frame"></div>' +
    '<a class="yt-out" target="_blank" rel="noopener">' + (ar ? 'شاهد على يوتيوب' : 'Watch on YouTube') + '</a>';
  document.body.appendChild(dlg);

  var frame = dlg.querySelector('.yt-frame');
  var out = dlg.querySelector('.yt-out');

  function close() { dlg.close(); }
  dlg.addEventListener('close', function () { frame.innerHTML = ''; }); // stops the video
  dlg.querySelector('.yt-close').addEventListener('click', close);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); }); // click outside the player

  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // let people open YouTube in a new tab on purpose
      e.preventDefault();
      var id = a.getAttribute('data-yt');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1';
      f.title = a.textContent.trim() || 'Patient story';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      frame.innerHTML = '';
      frame.appendChild(f);
      out.href = a.href;
      dlg.showModal();
    });
  });
})();
