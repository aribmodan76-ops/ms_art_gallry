// Behaviour shared by all versions: name animation, scrolling effects, page routing, contact form.
const $ = id => document.getElementById(id);

$("brand").setAttribute("aria-label", SHOP);
$("brand").innerHTML = [...SHOP].map((c, i) => i === SHOP.lastIndexOf(" ") ? "<br>" : `<span aria-hidden="true" style="animation-delay:${1.6 + i * 0.09}s">${c}</span>`).join("");
$("foot").textContent = SHOP + ". Viewings by appointment.";
$("wa").href = "https://wa.me/" + WHATSAPP;

// Floating gold dust
for (let i = 0; i < 28; i++) {
  const d = document.createElement("i");
  d.className = "dust";
  d.style.cssText = `left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 10}s;animation-delay:-${Math.random() * 15}s`;
  document.body.append(d);
}

// Sections slide in as you scroll
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); }
  }));
  document.querySelectorAll("section").forEach(s => { s.classList.add("reveal"); io.observe(s); });
}

// Scroll progress bar
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
}, { passive: true });

// 3D tilt on paintings (mouse devices only)
if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
  document.addEventListener("pointermove", e => {
    const f = e.target.closest && e.target.closest(".grid .frame");
    if (!f) return;
    const r = f.getBoundingClientRect();
    f.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - .5) * 16}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 16}deg) scale(1.04)`;
  });
  document.addEventListener("pointerout", e => {
    const f = e.target.closest && e.target.closest(".grid .frame");
    if (f) f.style.transform = "";
  });
}

// Contact page is the #enquire view
function route() {
  const contact = location.hash === "#enquire";
  document.body.classList.toggle("contact", contact);
  if (contact) scrollTo(0, 0);
  else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
addEventListener("hashchange", route);
route();

// "Enquire" buttons fill the contact form
document.addEventListener("click", e => {
  const a = e.target.dataset && e.target.dataset.ask;
  if (a) { $("msg").value = "I am interested in: " + a; location.hash = "enquire"; route(); $("name").focus(); }
});

// Contact form sends a WhatsApp message
$("form").onsubmit = e => {
  e.preventDefault();
  const text = encodeURIComponent(`Hello, I am ${$("name").value}. ${$("msg").value}`);
  window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
};
