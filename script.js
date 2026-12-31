var $ = function (i) {
    return document.getElementById(i);
  },
  T = Date.parse("2027-01-01T00:00:00+08:00"),
  cur = "watch",
  moved = false;
var still = matchMedia("(prefers-reduced-motion:reduce)").matches;

function show(i) {
  if (i !== "watch" && !moved) return;
  cur = i;
  document.querySelectorAll(".s").forEach(function (s) {
    s.classList.toggle("on", s.id === i);
  });
  scrollTo(0, 0);
}

function rot(i, d) {
  $(i).setAttribute("transform", "rotate(" + d + " 65 84)");
}

function tick() {
  var left = Math.max(0, Math.ceil((T - Date.now()) / 1000)),
    t = 43200 - (left % 43200);
  rot("hh", t / 120);
  rot("mh", t / 10);
  rot("sh", (t % 60) * 6);
  var h = Math.floor(left / 3600),
    m = Math.floor((left % 3600) / 60),
    s = left % 60,
    z = function (n) {
      return (n < 10 ? "0" : "") + n;
    };
  $("clock").textContent = z(h) + " : " + z(m) + " : " + z(s);
  if (!left && !moved) {
    moved = true;
    $("wt").textContent = "Happy New Year, Bebu";
    $("ws").textContent = "2027 is here";
    $("go").textContent = "open your letter";
    $("go").disabled = false;
    if (cur === "watch")
      setTimeout(function () {
        if (cur === "watch") show("envelope");
      }, 4000);
  }
}

tick();
setInterval(tick, 250);

var io = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("v");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08 },
);

document.querySelectorAll(".paper p").forEach(function (p) {
  io.observe(p);
});

$("go").onclick = function () {
  if (!moved) return;
  show("envelope");
};

function open() {
  show("letter");
}

$("env").onclick = open;
$("env").onkeydown = function (e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    open();
  }
};

$("again").onclick = function () {
  show("letter");
};

var c = $("fx"),
  x = c.getContext("2d"),
  P = [],
  n = 0,
  vw = 0,
  vh = 0;

function resizeCanvas() {
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  vw = window.innerWidth;
  vh = window.innerHeight;
  c.width = vw * dpr;
  c.height = vh * dpr;
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", function () {
  if (cur === "end") resizeCanvas();
});

function burst() {
  var cx = Math.random() * vw,
    cy = Math.random() * vh * 0.55,
    col = ["#E3C98F", "#F4EDE0", "#D98C8C"][n % 3];
  for (var i = 0; i < 46; i++) {
    var a = (i / 46) * 6.283,
      v = 1 + Math.random() * 2.2;
    P.push({
      x: cx,
      y: cy,
      u: Math.cos(a) * v,
      w: Math.sin(a) * v,
      l: 1,
      c: col,
    });
  }
}

function fr() {
  if (cur !== "end") return;
  x.clearRect(0, 0, vw, vh);
  if (n++ % 45 === 0) burst();
  P = P.filter(function (p) {
    p.x += p.u;
    p.y += p.w;
    p.w += 0.02;
    p.l -= 0.012;
    if (p.l <= 0) return false;
    x.globalAlpha = p.l;
    x.fillStyle = p.c;
    x.fillRect(p.x, p.y, 2.5, 2.5);
    return true;
  });
  requestAnimationFrame(fr);
}

$("fin").onclick = function () {
  show("end");
  resizeCanvas();
  P = [];
  n = 0;
  if (!still) fr();
};
