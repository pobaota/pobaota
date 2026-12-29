(function () {
  var c = document.getElementById("particles");
  if (c && c.getContext && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ctx = c.getContext("2d");
    var dots = [];
    function size() {
      c.width = innerWidth;
      c.height = innerHeight;
    }
    function spawn() {
      dots = [];
      var n = Math.min(110, Math.floor((innerWidth * innerHeight) / 14000));
      for (var i = 0; i < n; i++) {
        dots.push({
          x: Math.random() * c.width,
          y: Math.random() * c.height,
          r: Math.random() * 2.6 + 0.6,
          v: Math.random() * 0.7 + 0.2,
          a: Math.random() * 0.28 + 0.1,
        });
      }
    }
    function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#c62828";
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.y -= d.v;
        if (d.y < -4) {
          d.y = c.height + 4;
          d.x = Math.random() * c.width;
        }
        ctx.globalAlpha = d.a;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    size();
    spawn();
    tick();
    addEventListener("resize", function () {
      size();
      spawn();
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var t = btn.previousElementSibling.textContent.trim();
      function done() {
        btn.textContent = "已复制";
        setTimeout(function () {
          btn.textContent = "复制命令";
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(done);
      } else {
        var a = document.createElement("textarea");
        a.value = t;
        document.body.appendChild(a);
        a.select();
        document.execCommand("copy");
        a.remove();
        done();
      }
    });
  });
})();
