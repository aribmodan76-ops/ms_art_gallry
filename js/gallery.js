// Plain JavaScript gallery (used by the main index.html)
let current = "Serigraphs";
function show() {
  const q = $("q").value.toLowerCase();
  const artist = $("artist").value;
  const list = PAINTINGS.filter(p => p.type === current && (p.title + " " + p.details).toLowerCase().includes(q) && (!artist || artistOf(p) === artist));
  $("grid").innerHTML = list.map((p, i) => `
  <figure style="animation-delay:${Math.min(i, 8) * 0.12}s"><div class="frame"><div class="art" ${p.image ? `style="background-image:url('${IMG(p)}')" role="img" aria-label="${p.title}"` : ""}>${p.image ? "" : "Photo coming soon"}</div></div>
  <figcaption><strong>${artistOf(p)}</strong><span>${p.title}. ${infoOf(p)}. Price on request.</span>
  ${BIOS[artistOf(p)] ? `<details><summary>About the artist</summary><p>${BIOS[artistOf(p)]}</p></details>` : ""}
  <button data-ask="${p.title} (${p.details})">Enquire</button></figcaption></figure>`).join("") || "<p>No works to show here yet. Please contact us.</p>";
  document.querySelectorAll("#filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent === current));
}
["Paintings", "Serigraphs"].forEach(t => {
  const b = document.createElement("button");
  b.textContent = t; b.onclick = () => { current = t; show(); };
  $("filters").append(b, " ");
});
[...new Set(PAINTINGS.map(artistOf))].filter(a => !a.startsWith("Artist name")).sort().forEach(a => $("artist").add(new Option(a)));
$("artist").onchange = show;
$("q").oninput = show;
show();
