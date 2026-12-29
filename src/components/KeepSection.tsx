const script = `(function () {
  var key = "epil_ton_section";
  var line = function () { return window.innerHeight * 0.35; };
  var sections = function () { return document.querySelectorAll("main section"); };

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[hreflang]");
    if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    try {
      sessionStorage.removeItem(key);
      if (window.scrollY < 80) return;
      var list = sections();
      for (var i = list.length - 1; i >= 0; i--) {
        var box = list[i].getBoundingClientRect();
        if (box.top <= line()) {
          var part = Math.min(1, (line() - box.top) / box.height);
          sessionStorage.setItem(key, JSON.stringify({ path: link.pathname, index: i, part: part, time: Date.now() }));
          return;
        }
      }
    } catch (error) {}
  });

  try {
    var saved = JSON.parse(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
    if (!saved || saved.path !== location.pathname || Date.now() - saved.time > 15000) return;
    var restore = function () {
      var section = sections()[saved.index];
      if (!section) return;
      var box = section.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + box.height * saved.part - line(), behavior: "instant" });
    };
    restore();
    var position = window.scrollY;
    window.addEventListener("load", function () {
      if (Math.abs(window.scrollY - position) < 4) restore();
    });
  } catch (error) {}
})();`;

export function KeepSection() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
