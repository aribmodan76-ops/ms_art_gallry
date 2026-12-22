// Vue version of the gallery (Vue 3 loaded from a CDN, no build step needed)
Vue.createApp({
  data: () => ({ types: ["Paintings", "Serigraphs"], type: "Serigraphs", q: "", artist: "", bios: BIOS }),
  computed: {
    artists() { return [...new Set(PAINTINGS.map(artistOf))].filter(a => !a.startsWith("Artist name")).sort(); },
    list() {
      const q = this.q.toLowerCase();
      return PAINTINGS.filter(p => p.type === this.type && (p.title + " " + p.details).toLowerCase().includes(q) && (!this.artist || artistOf(p) === this.artist));
    }
  },
  methods: { artistOf, infoOf, imgOf: IMG },
  template: `
  <div>
    <div id="filters"><button v-for="t in types" :key="t" :aria-pressed="t === type" @click="type = t">{{ t }}</button></div>
    <label>Artist <select v-model="artist"><option value="">All artists</option><option v-for="a in artists" :key="a">{{ a }}</option></select></label>
    <label>Search <input type="search" v-model="q"></label>
    <transition-group tag="div" class="grid" id="grid" name="fade">
      <figure v-for="(p, i) in list" :key="p.image || p.title" :style="{ animationDelay: Math.min(i, 8) * 0.12 + 's' }">
        <div class="frame"><div class="art" role="img" :aria-label="p.title" :style="p.image ? { backgroundImage: 'url(' + imgOf(p) + ')' } : null">{{ p.image ? "" : "Photo coming soon" }}</div></div>
        <figcaption>
          <strong>{{ artistOf(p) }}</strong>
          <span>{{ p.title }}. {{ infoOf(p) }}. Price on request.</span>
          <details v-if="bios[artistOf(p)]"><summary>About the artist</summary><p>{{ bios[artistOf(p)] }}</p></details>
          <button :data-ask="p.title + ' (' + p.details + ')'">Enquire</button>
        </figcaption>
      </figure>
    </transition-group>
    <p v-if="!list.length">No works to show here yet. Please contact us.</p>
  </div>`
}).mount("#gallery-root");
