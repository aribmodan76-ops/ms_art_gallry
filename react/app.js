// React version of the gallery (React 18 loaded from a CDN, no build step needed)
const { useState, useMemo } = React;
const html = htm.bind(React.createElement);

function Card({ p, i }) {
  const a = artistOf(p), bio = BIOS[a], img = IMG(p);
  return html`<figure style=${{ animationDelay: Math.min(i, 8) * 0.12 + "s" }}>
    <div className="frame"><div className="art" role="img" aria-label=${p.title} style=${img ? { backgroundImage: `url('${img}')` } : null}>${img ? "" : "Photo coming soon"}</div></div>
    <figcaption>
      <strong>${a}</strong>
      <span>${p.title}. ${infoOf(p)}. Price on request.</span>
      ${bio && html`<details><summary>About the artist</summary><p>${bio}</p></details>`}
      <button data-ask=${p.title + " (" + p.details + ")"}>Enquire</button>
    </figcaption>
  </figure>`;
}

function Gallery() {
  const [type, setType] = useState("Serigraphs");
  const [q, setQ] = useState("");
  const [artist, setArtist] = useState("");
  const artists = useMemo(() => [...new Set(PAINTINGS.map(artistOf))].filter(a => !a.startsWith("Artist name")).sort(), []);
  const list = PAINTINGS.filter(p => p.type === type && (p.title + " " + p.details).toLowerCase().includes(q.toLowerCase()) && (!artist || artistOf(p) === artist));
  return html`<div>
    <div id="filters">${["Paintings", "Serigraphs"].map(t => html`<button key=${t} aria-pressed=${t === type} onClick=${() => setType(t)}>${t}</button>`)}</div>
    <label>Artist <select value=${artist} onChange=${e => setArtist(e.target.value)}><option value="">All artists</option>${artists.map(a => html`<option key=${a}>${a}</option>`)}</select></label>
    <label>Search <input type="search" value=${q} onChange=${e => setQ(e.target.value)} /></label>
    <div className="grid" id="grid">${list.length ? list.map((p, i) => html`<${Card} key=${p.image || p.title} p=${p} i=${i} />`) : html`<p>No works to show here yet. Please contact us.</p>`}</div>
  </div>`;
}

ReactDOM.createRoot(document.getElementById("gallery-root")).render(html`<${Gallery} />`);
