(function () {
  'use strict';

  var GAME_PAGE = 'https://theblehlollipop.itch.io/geometry-dash-webport';

  function openGame() {
    var tab = window.open('about:blank', '_blank');

    if (!tab) {
      alert('Please allow pop-ups for this site, then try again.');
      return;
    }

    var html = [
      '<!doctype html>',
      '<html><head><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1">',
      '<title>Geometry Dash Webport</title>',
      '<style>',
      'html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#000}',
      'iframe{position:fixed;inset:0;width:100%;height:100%;border:0}',
      '</style></head><body>',
      '<iframe src="' + GAME_PAGE + '"',
      ' allow="autoplay; fullscreen; gamepad; pointer-lock"',
      ' allowfullscreen></iframe>',
      '</body></html>'
    ].join('');

    tab.document.open();
    tab.document.write(html);
    tab.document.close();
  }

  window.GDLauncher = {
    open: openGame
  };
})();