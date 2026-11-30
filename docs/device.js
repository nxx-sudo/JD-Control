(function (root) {
  var PHONE_UA = /iPhone|iPod|Windows Phone|IEMobile|BlackBerry|Opera Mini|Android.+Mobile|Mobile.+Firefox/i;

  function isPhone(env) {
    var side = Math.min(env.screenW || 0, env.screenH || 0);
    if (env.coarse && side > 0 && side < 600) return true;
    if (env.uaMobile === true) return true;
    return PHONE_UA.test(env.userAgent || '');
  }

  function route(page, env) {
    var tail = (env.search || '') + (env.hash || '');
    if (page === 'controller') {
      if (env.standalone || /[?&](app|code)(=|&|$)/.test(env.search || '')) return null;
      return isPhone(env) ? null : './home/' + tail;
    }
    if (page === 'landing') return isPhone(env) ? '../' + tail : null;
    return null;
  }

  function current() {
    var nav = root.navigator || {};
    var mm = root.matchMedia ? function (q) { return root.matchMedia(q).matches; } : function () { return false; };
    var scr = root.screen || {};
    return {
      userAgent: nav.userAgent,
      uaMobile: nav.userAgentData && typeof nav.userAgentData.mobile === 'boolean' ? nav.userAgentData.mobile : null,
      coarse: mm('(pointer: coarse)'),
      screenW: scr.width,
      screenH: scr.height,
      search: root.location ? root.location.search : '',
      hash: root.location ? root.location.hash : '',
      standalone: mm('(display-mode: standalone)') || nav.standalone === true,
    };
  }

  function go(page) {
    try {
      var target = route(page, current());
      if (target) root.location.replace(target);
    } catch (e) {}
  }

  root.jdDevice = { isPhone: isPhone, route: route, go: go };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.jdDevice;
})(typeof window !== 'undefined' ? window : globalThis);
