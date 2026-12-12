const themeToggle = document.getElementById('themeToggle');

function setTheme(theme) {
  documeconst FORMSPREE_URL = "https://formspree.io/f/xaejqzvg";

const PLAYLIST = [
  { title: "ILLIT - Tick-Tack", file: "audio/ILLIT - Tick-Tack.mp3" },
  { title: "Song two", file: "audio/song2.mp3" }
];

const GREETING = "Hi!~ You can call me Gab :]";

const Modal = {
  props: ["title"],
  emits: ["close"],
  mounted() {
    this._prev = document.activeElement;
    this._scrollY = window.scrollY;
    document.body.style.overflow = "hidden";
    this._key = (e) => { if (e.key === "Escape") this.$emit("close"); };
    window.addEventListener("keydown", this._key);
    this.$refs.closeBtn.focus({ preventScroll: true });
  },
  unmounted() {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", this._key);
    if (this._prev && this._prev.focus) {
      this._prev.focus({ preventScroll: true });
    }
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, this._scrollY);
    html.style.scrollBehavior = prevBehavior;
  },
  template: `
    <div class="overlay" @click.self="$emit('close')">
      <div class="window gab-modal" role="dialog" aria-modal="true" :aria-label="title">
        <div class="window-bar">
          <span class="dots"><i></i><i></i><i></i></span>
          <span class="window-title">{{ title }}</span>
          <button ref="closeBtn" class="close-x" type="button" aria-label="Close" @click="$emit('close')">✕</button>
        </div>
        <div class="window-body modal-body"><slot></slot></div>
      </div>
    </div>`
};

const ClickCard = {
  props: ["title", "sub", "detail", "emoji"],
  data() { return { open: false }; },
  template: `
    <button class="click-card" :class="{ open: open }" type="button" :aria-expanded="open" @click="open = !open">
      <span class="cc-head">
        <span v-if="emoji" class="cc-emoji">{{ emoji }}</span>
        <span class="cc-text"><b>{{ title }}</b><small v-if="sub">{{ sub }}</small></span>
        <span class="cc-plus">{{ open ? '−' : '+' }}</span>
      </span>
      <span v-if="open" class="cc-detail">{{ detail }}</span>
    </button>`
};

const PhotoCard = {
  props: ["photo"],
  data() { return { flipped: false, broken: false }; },
  template: `
    <button class="polaroid" :class="{ flipped: flipped }" type="button" @click="flipped = !flipped"
            :aria-label="'Flip photo of ' + photo.name">
      <div class="pic">
        <div v-if="flipped" class="fact">{{ photo.fact }}</div>
        <span v-else-if="broken">🖼️</span>
        <img v-else :src="photo.img" :alt="photo.name" @error="broken = true">
      </div>
      <h3>{{ photo.name }}</h3>
    </button>`
};

const MailLetter = {
  data() { return { name: "", letter: "", trap: "", status: "idle", error: "" }; },
  methods: {
    async send() {
      if (!this.letter.trim()) { this.error = "Please write your letter first."; return; }
      this.error = "";
      if (this.trap) { this.status = "sent"; return; }

      if (FORMSPREE_URL.includes("YOUR_FORM_ID")) {
        this.error = "The mailbox is not connected yet. The site owner needs to add the Formspree link in script.js.";
        return;
      }
      this.status = "sending";
      try {
        const res = await fetch(FORMSPREE_URL, {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ name: this.name.trim() || "Anonymous", message: this.letter.trim() })
        });
        if (res.ok) {
          this.status = "sent";
          this.name = ""; this.letter = "";
        } else {
          this.status = "idle";
          this.error = "Oops, the letter did not send. Please try again.";
        }
      } catch (e) {
        this.status = "idle";
        this.error = "Could not reach the mailbox. Check your internet and try again.";
      }
    },
    again() { this.status = "idle"; }
  },
  template: `
    <div>
      <div v-if="status !== 'sent'" class="gb-form">
        <p class="lead">Write me a private letter. Only I can read it. It will not show up on the guestbook wall.</p>
        <label for="m-name">Your name (optional)</label>
        <input id="m-name" v-model="name" maxlength="40" placeholder="Leave blank to stay anonymous" autocomplete="off">
        <label for="m-letter">Your letter</label>
        <textarea id="m-letter" v-model="letter" maxlength="1000" placeholder="Feedback, a secret, anything you want to say..."></textarea>
        <input v-model="trap" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p v-if="error" class="msg-error" role="alert">{{ error }}</p>
        <button class="btn-pill solid" type="button" :disabled="status === 'sending'" @click="send">
          {{ status === 'sending' ? 'Sending...' : 'Drop it in the mailbox' }}
        </button>
      </div>
      <div v-else class="result">
        <div class="big-emoji">💌</div>
        <h3>Letter delivered!</h3>
        <p>Thank you for writing to me.</p>
        <button class="btn-pill outline" type="button" @click="again">Write another</button>
      </div>
    </div>`
};

const STICKER_TRAY = [
  { src: "img/stickers/nj-logo.png",       alt: "NewJeans logo sticker" },
  { src: "img/stickers/nj-bunny.png",      alt: "NewJeans skating bunny sticker" },
  { src: "img/stickers/nj-cd.png",         alt: "NewJeans CD sticker" },
  { src: "img/stickers/bnd-house.png",     alt: "BOYNEXTDOOR house sticker" },
  { src: "img/stickers/bnd-bonedo.png",    alt: "BONEDO sticker" },
  { src: "img/stickers/bnd-cat.png",       alt: "BOYNEXTDOOR cat sticker" },
  { src: "img/stickers/bnd-blackcat.png",  alt: "BOYNEXTDOOR black cat sticker" },
  { src: "img/stickers/illit-phone.png",   alt: "ILLIT Not Cute phone sticker" },
  { src: "img/stickers/illit-penguin.png", alt: "ILLIT penguin sticker" },
  { src: "img/stickers/illit-label.png",   alt: "ILLIT Not Cute Anymore label sticker" },
  { src: "img/stickers/illit-clip.png",    alt: "ILLIT blue bread clip sticker" },
  { src: "img/stickers/illit-ticket.png",  alt: "ILLIT admission ticket sticker" }
];
const DEFAULT_STICKERS = [
  { id: 1, src: "img/stickers/bnd-house.png",   alt: "BOYNEXTDOOR house sticker", x: 18,  y: 195, size: 68 },
  { id: 2, src: "img/stickers/nj-bunny.png",    alt: "NewJeans skating bunny sticker", x: 112, y: 185, size: 68 },
  { id: 3, src: "img/stickers/illit-phone.png", alt: "ILLIT Not Cute phone sticker", x: 205, y: 195, size: 68 }
];
const Guestbook = {
  data() {
    return {
      name: "", msg: "", error: "", notes: [],
      tray: STICKER_TRAY,
      stickers: [],
      dragId: null,
      dragOffset: { x: 0, y: 0 },
      resizeId: null,
      resizeStart: { x: 0, y: 0, size: 68 }
    };
  },
  created() {
    try {
      const saved = JSON.parse(localStorage.getItem("gab-notes"));
      if (Array.isArray(saved)) this.notes = saved;
    } catch (e) {}
    if (this.notes.length === 0) {
      this.notes = [{ name: "Gab", msg: "Welcome to my door! Leave a note ♡" }];
    }
    try {
      const savedStickers = JSON.parse(localStorage.getItem("gab-guestbook-stickers-v2"));
      if (Array.isArray(savedStickers) && savedStickers.length) {
        this.stickers = savedStickers;
      } else {
        this.stickers = DEFAULT_STICKERS.map(s => ({ ...s }));
      }
    } catch (e) {
      this.stickers = DEFAULT_STICKERS.map(s => ({ ...s }));
    }
  },
  unmounted() {
    window.removeEventListener("pointermove", this.onDrag);
    window.removeEventListener("pointerup", this.stopDrag);
    window.removeEventListener("pointermove", this.onResize);
    window.removeEventListener("pointerup", this.stopResize);
  },
  methods: {
    add() {
      if (!this.name.trim() || !this.msg.trim()) { this.error = "Please type your name and a message."; return; }
      this.error = "";
      this.notes.unshift({ name: this.name.trim(), msg: this.msg.trim() });
      this.name = ""; this.msg = "";
      try { localStorage.setItem("gab-notes", JSON.stringify(this.notes)); } catch (e) {}
    },
    saveStickers() {
      try { localStorage.setItem("gab-guestbook-stickers-v2", JSON.stringify(this.stickers)); } catch (e) {}
    },
    addSticker(item) {
      const wall = this.$refs.wall;
      const maxX = wall ? Math.max(60, wall.clientWidth - 78) : 240;
      const maxY = wall ? Math.max(60, wall.clientHeight - 78) : 200;
      this.stickers.push({
        id: Date.now() + Math.random(),
        src: item.src,
        alt: item.alt,
        x: Math.round(16 + Math.random() * (maxX - 24)),
        y: Math.round(16 + Math.random() * (maxY - 24)),
        size: 68
      });
      this.saveStickers();
    },
    resetStickers() {
      this.stickers = DEFAULT_STICKERS.map(s => ({ ...s }));
      this.saveStickers();
    },
    removeSticker(id) {
      this.stickers = this.stickers.filter(s => s.id !== id);
      this.saveStickers();
    },
    startDrag(sticker, e) {
      const wall = this.$refs.wall;
      if (!wall) return;
      const rect = wall.getBoundingClientRect();
      this.dragId = sticker.id;
      this.dragOffset = {
        x: e.clientX - rect.left - sticker.x,
        y: e.clientY - rect.top - sticker.y
      };
      window.addEventListener("pointermove", this.onDrag);
      window.addEventListener("pointerup", this.stopDrag);
    },
    onDrag(e) {
      if (this.dragId === null) return;
      const wall = this.$refs.wall;
      const sticker = this.stickers.find(s => s.id === this.dragId);
      if (!wall || !sticker) return;
      const rect = wall.getBoundingClientRect();
      const sz = sticker.size || 68;
      const nx = e.clientX - rect.left - this.dragOffset.x;
      const ny = e.clientY - rect.top - this.dragOffset.y;
      sticker.x = Math.max(4, Math.min(rect.width - sz - 4, Math.round(nx)));
      sticker.y = Math.max(4, Math.min(rect.height - sz - 4, Math.round(ny)));
    },
    stopDrag() {
      if (this.dragId !== null) {
        this.dragId = null;
        this.saveStickers();
      }
      window.removeEventListener("pointermove", this.onDrag);
      window.removeEventListener("pointerup", this.stopDrag);
    },
    startResize(sticker, e) {
      this.resizeId = sticker.id;
      this.resizeStart = { x: e.clientX, y: e.clientY, size: sticker.size || 68 };
      window.addEventListener("pointermove", this.onResize);
      window.addEventListener("pointerup", this.stopResize);
    },
    onResize(e) {
      if (this.resizeId === null) return;
      const sticker = this.stickers.find(s => s.id === this.resizeId);
      if (!sticker) return;
      const delta = Math.max(e.clientX - this.resizeStart.x, e.clientY - this.resizeStart.y);
      sticker.size = Math.max(38, Math.min(160, Math.round(this.resizeStart.size + delta)));
    },
    stopResize() {
      if (this.resizeId !== null) {
        this.resizeId = null;
        this.saveStickers();
      }
      window.removeEventListener("pointermove", this.onResize);
      window.removeEventListener("pointerup", this.stopResize);
    }
  },
  template: `
    <div class="gb-wrap">
      <div class="window">
        <div class="window-bar"><span class="dots"><i></i><i></i><i></i></span><span class="window-title">new_note.txt</span></div>
        <div class="window-body">
          <div class="gb-form">
            <label for="gb-name">Your name</label>
            <input id="gb-name" v-model="name" maxlength="30" placeholder="e.g. Hanni">
            <label for="gb-msg">Your message</label>
            <textarea id="gb-msg" v-model="msg" maxlength="200" placeholder="Say hi~"></textarea>
            <p v-if="error" class="msg-error">{{ error }}</p>
            <button class="btn-pill solid" type="button" @click="add">Stick it on the wall</button>
          </div>
        </div>
      </div>

      <div class="window">
        <div class="window-bar">
          <span class="dots"><i></i><i></i><i></i></span>
          <span class="window-title">guestbook_wall.exe</span>
          <span class="scene-bar-hint">drag, resize ↘, or ✕ ★</span>
        </div>
        <div class="sticker-tray">
          <span class="tray-label">Stickers:</span>
          <button v-for="item in tray" :key="item.src" class="tray-btn" type="button"
                  :aria-label="'Add ' + item.alt" @click="addSticker(item)">
            <img :src="item.src" :alt="item.alt">
          </button>
          <button class="tray-reset" type="button" @click="resetStickers">Reset</button>
        </div>
        <div ref="wall" class="notes-wall">
          <div v-for="(n, i) in notes" :key="i + n.name + n.msg" class="note" :class="'c' + (i % 4)">
            <p>{{ n.msg }}</p>
            <b>- {{ n.name }}</b>
          </div>
          <div v-for="s in stickers" :key="s.id"
               class="gb-sticker" :class="{ dragging: dragId === s.id }"
               :style="{ left: s.x + 'px', top: s.y + 'px', width: (s.size || 68) + 'px', height: (s.size || 68) + 'px' }"
               role="button" tabindex="0" :aria-label="s.alt"
               @pointerdown.prevent="startDrag(s, $event)">
            <img :src="s.src" :alt="s.alt" draggable="false">
            <button class="sticker-del" type="button" :aria-label="'Delete ' + s.alt"
                    @pointerdown.stop @click.stop="removeSticker(s.id)">✕</button>
            <button class="sticker-resize" type="button" :aria-label="'Resize ' + s.alt"
                    @pointerdown.stop.prevent="startResize(s, $event)">↘</button>
          </div>
        </div>
      </div>
    </div>`
};

const Survey = {
  data() {
    return {
      submitted: false,
      answers: {},
      questions: [
        { q: "Your perfect weekend is...", options: [
          { text: "Hanging out with friends near home", vibe: "cozy" },
          { text: "Shopping and taking photos in cute outfits", vibe: "bunny" },
          { text: "Playing games or watching movies all night", vibe: "night" } ] },
        { q: "Pick a snack", options: [
          { text: "Warm street food", vibe: "cozy" },
          { text: "Strawberry milk and candy", vibe: "bunny" },
          { text: "Instant noodles at 2 AM", vibe: "night" } ] },
        { q: "Pick a song mood", options: [
          { text: "Fun and a little cheeky", vibe: "cozy" },
          { text: "Dreamy and smooth", vibe: "bunny" },
          { text: "Chill and a bit moody", vibe: "night" } ] }
      ],
      results: {
        cozy:  { title: "Next-door vibe",  text: "You are the friendly one next door. Warm, fun, and easy to talk to." },
        bunny: { title: "Bunny Y2K vibe",  text: "You are soft, stylish, and always a little dreamy." },
        night: { title: "Night owl vibe",  text: "You are calm, cozy, and at your best late at night." }
      }
    };
  },
  computed: {
    allAnswered() { return Object.keys(this.answers).length === this.questions.length; },
    winner() {
      const count = { cozy: 0, bunny: 0, night: 0 };
      Object.values(this.answers).forEach(v => count[v]++);
      return Object.keys(count).sort((a, b) => count[b] - count[a])[0];
    }
  },
  methods: { reset() { this.answers = {}; this.submitted = false; } },
  template: `
    <div class="window survey-box">
      <div class="window-bar"><span class="dots"><i></i><i></i><i></i></span><span class="window-title">which_vibe.exe</span></div>
      <div class="window-body">
        <div v-if="!submitted">
          <fieldset v-for="(item, qi) in questions" :key="qi">
            <legend>{{ item.q }}</legend>
            <label v-for="o in item.options" :key="o.text" class="opt">
              <input type="radio" :name="'q' + qi" :value="o.vibe" v-model="answers[qi]">
              {{ o.text }}
            </label>
          </fieldset>
          <button class="btn-pill solid" type="button" :disabled="!allAnswered" @click="submitted = true">Show my result</button>
          <p v-if="!allAnswered" class="hint" style="margin-top:.8rem">Answer all 3 questions first.</p>
        </div>
        <div v-else class="result">
          <div class="big-emoji">{{ results[winner].emoji }}</div>
          <h3>{{ results[winner].title }}</h3>
          <p>{{ results[winner].text }}</p>
          <button class="btn-pill outline" type="button" @click="reset">Try again</button>
        </div>
      </div>
    </div>`
};

const audioEl = new Audio();

Vue.createApp({
  components: { Modal, ClickCard, PhotoCard, MailLetter, Guestbook, Survey },
  data() {
    return {
      open: null,
      activeHobby: null,
      selectedItem: null,
      avatarBroken: false,
      typed: "",

      playlist: PLAYLIST,
      track: 0,
      playing: false,
      audioMsg: "",

      petBubble: "",
      petHopping: false,
      petIdx: 0,

      education: [
        { title: "College", sub: "Asia Pacific College", detail: "BS in Computer Science with Specialization in Cybersecurity and Forensics" },
        { title: "Senior high school", sub: "Pasay City National Science High School", detail: "STEM strand" }
      ],
      hobbies: [
        {
          id: "movies",
          shortName: "Watchlist",
          title: "Watch movies, series and YouTube",
          items: [
            {
              slug: "narnia",
              shortTitle: "NARNIA",
              title: "The Chronicles of Narnia",
              year: "2005",
              genre: "Fantasy",
              rating: "★★★★★",
              poster: "img/narnia.jpg",
              posterBroken: false,
              note: "Winter woods, the antique wardrobe, and pure childhood magic. Always my comfort rewatch.",
              quote: "Once a king or queen of Narnia, always a king or queen of Narnia."
            },
            {
              slug: "project-hail-mary",
              shortTitle: "HAIL MARY",
              title: "Project Hail Mary",
              year: "2026",
              genre: "Sci-Fi",
              rating: "★★★★★",
              poster: "img/hail-mary.jpg",
              posterBroken: false,
              note: "Space, clever problem-solving, and the most wholesome sci-fi friendship ever.",
              quote: "Fist my bump! ✦"
            },
            {
              slug: "spider-verse",
              shortTitle: "SPIDER-VERSE",
              title: "Into the Spider-Verse",
              year: "2018",
              genre: "Animation",
              rating: "★★★★★",
              poster: "img/spiderverse.jpg",
              posterBroken: false,
              note: "Every single frame looks like a comic book come alive, plus an iconic soundtrack.",
              quote: "Anyone can wear the mask."
            },
            {
              slug: "howls-moving-castle",
              shortTitle: "HOWL'S CASTLE",
              title: "Howl's Moving Castle",
              year: "2004",
              genre: "Anime",
              rating: "★★★★★",
              poster: "img/howl.jpg",
              posterBroken: false,
              note: "Cozy magic, Calcifer's crackle, and the dreamiest Joe Hisaishi waltz.",
              quote: "A heart's a heavy burden."
            }
          ]
        },
        {
          id: "games",
          shortName: "Games",
          title: "Play video games",
          items: [
            { slug: "minecraft", shortTitle: "MINECRAFT", title: "Minecraft", year: "2011", genre: "Sandbox", rating: "★★★★★", note: "Building cozy cottages, exploring caves, and late-night server sessions." },
            { slug: "stardew", shortTitle: "STARDEW", title: "Stardew Valley", year: "2016", genre: "Cozy Sim", rating: "★★★★★", note: "Farming, pixel-art sunsets, and relaxing lo-fi vibes." },
            { slug: "valorant", shortTitle: "VALORANT", title: "Valorant", year: "2020", genre: "FPS", rating: "★★★★☆", note: "Playing duos/squads with friends when we want some adrenaline." },
            { slug: "resident-evil", shortTitle: "RESIDENT EVIL", title: "Resident Evil", year: "1996", genre: "Survival", rating: "★★★★★", note: "Claire Redfield forever! Classic survival horror." }
          ]
        },
        {
          id: "books",
          shortName: "Books",
          title: "Read fiction and non-fiction",
          items: [
            { slug: "narnia-book", shortTitle: "NARNIA", title: "The Lion, the Witch and the Wardrobe", year: "1950", genre: "Fantasy", rating: "★★★★★", poster: "img/narnia.jpg", posterBroken: false, note: "A timeless story that feels like stepping into another world." },
            { slug: "hail-mary-book", shortTitle: "HAIL MARY", title: "Project Hail Mary (Novel)", year: "2021", genre: "Sci-Fi", rating: "★★★★★", poster: "img/hail-mary.jpg", posterBroken: false, note: "Andy Weir's best page-turner — science + heart." },
            { slug: "little-prince", shortTitle: "LITTLE PRINCE", title: "The Little Prince", year: "1943", genre: "Classic", rating: "★★★★★", note: "Short, gentle, and hits differently every time you reread it." },
            { slug: "percy-jackson", shortTitle: "PERCY JACKSON", title: "Percy Jackson", year: "2005", genre: "Fantasy", rating: "★★★★★", note: "Funny, fast-paced, and nostalgic." }
          ]
        },
        {
          id: "cards",
          shortName: "Cards",
          title: "Collect cards",
          items: [
            { slug: "pokemon", shortTitle: "POKÉMON", title: "Pokémon TCG", year: "1996", genre: "TCG", rating: "★★★★★", note: "Hunting cute illustration rares and organizing binder pages." },
            { slug: "lorcana", shortTitle: "LORCANA", title: "Disney Lorcana", year: "2023", genre: "TCG", rating: "★★★★★", note: "Gorgeous storybook artwork on every card." },
            { slug: "lol-cards", shortTitle: "RIFTBOUND", title: "League of Legends Cards", year: "2025", genre: "TCG", rating: "★★★★☆", note: "Collecting favorite champions and shiny foils." },
            { slug: "photocards", shortTitle: "PHOTOCARDS", title: "K-Pop Photocards", year: "Y2K", genre: "Binder", rating: "★★★★★", note: "Decorating toploaders with stickers and keeping them in my orange binder!" }
          ]
        },
        {
          id: "fandoms",
          shortName: "Fandoms",
          title: "Geek about my fandoms",
          items: [
            { slug: "boynextdoor", shortTitle: "BOYNEXTDOOR", title: "BOYNEXTDOOR", year: "2023", genre: "K-Pop", rating: "★★★★★", note: "Cozy next-door concept, fun stages, and the inspiration for this whole site!" },
            { slug: "newjeans", shortTitle: "NEWJEANS", title: "NewJeans", year: "2022", genre: "K-Pop", rating: "★★★★★", note: "Peak Y2K aesthetics, dreamy tracks, and retro web design inspo." },
            { slug: "illit", shortTitle: "ILLIT", title: "ILLIT", year: "2024", genre: "K-Pop", rating: "★★★★★", note: "Tick-Tack is literally on my cassette deck right now!" },
            { slug: "dc-comics", shortTitle: "RED HOOD", title: "DC / Jason Todd", year: "2005", genre: "Comics", rating: "★★★★★", note: "Batfamily lore and late-night comic deep dives." }
          ]
        }
      ],
      photos: [
        { name: "Jason Todd",      img: "img/jason.jpg",  fact: "Write your fun fact here" },
        { name: "Claire Redfield", img: "img/claire.jpg", fact: "Write your fun fact here" },
        { name: "George Harrison", img: "img/george.jpg", fact: "Write your fun fact here" },
        { name: "Olivia Rodrigo",  img: "img/olivia.jpg", fact: "Write your fun fact here" }
      ],
      skills: [
        { title: "HTML", detail: "The structure of a page: headings, tables, images and links." },
        { title: "CSS", detail: "Colors and layout, using Flexbox and Grid." },
        { title: "GitHub", detail: "Saving my code and sharing it online." }
      ]
    };
  },
  computed: {
    shortTitle() {
      const t = this.playlist[this.track].title;
      return t.length > 20 ? t.slice(0, 19) + "…" : t;
    }
  },
  mounted() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.typed = GREETING;
    } else {
      let i = 0;
      const timer = setInterval(() => {
        this.typed = GREETING.slice(0, ++i);
        if (i >= GREETING.length) clearInterval(timer);
      }, 70);
    }

    audioEl.addEventListener("play",  () => { this.playing = true; });
    audioEl.addEventListener("pause", () => { this.playing = false; });
    audioEl.addEventListener("ended", () => { this.nextTrack(); });
    audioEl.addEventListener("error", () => {
      this.playing = false;
      this.audioMsg = "Music file not found. Check the audio folder and names in script.js.";
    });
  },
  methods: {
    petClick() {
      const lines = ["meow~ ★", "hydrated? ★", "who's there?", "purr~ ♪", "check my shelf!"];
      this.petBubble = lines[this.petIdx % lines.length];
      this.petIdx++;
      this.petHopping = false;
      requestAnimationFrame(() => { this.petHopping = true; });
      clearTimeout(this._petTimer);
      this._petTimer = setTimeout(() => { this.petBubble = ""; }, 2600);
      clearTimeout(this._hopTimer);
      this._hopTimer = setTimeout(() => { this.petHopping = false; }, 500);
    },
    openHobbies() {
      this.activeHobby = null;
      this.selectedItem = null;
      this.open = "hobbies";
    },
    closeHobbies() {
      this.open = null;
      this.activeHobby = null;
      this.selectedItem = null;
    },
    selectHobby(h) {
      this.activeHobby = h;
      this.selectedItem = null;
    },
    backToHobbiesList() {
      this.activeHobby = null;
      this.selectedItem = null;
    },
    cardPalette(idx) {
      const palettes = [
        { "--nj-bar": "#86B9E6", "--nj-body": "#EAF4FF", "--nj-shadow": "#D64550" },
        { "--nj-bar": "#CBE5FF", "--nj-body": "#F3EEFF", "--nj-shadow": "#9C89B8" },
        { "--nj-bar": "#FFC4E1", "--nj-body": "#FFF0F6", "--nj-shadow": "#D64550" },
        { "--nj-bar": "#B5EBD6", "--nj-body": "#F2FBF7", "--nj-shadow": "#2F8F83" }
      ];
      return palettes[idx % palettes.length];
    },
    loadTrack() { audioEl.src = this.playlist[this.track].file; },
    togglePlay() {
      this.audioMsg = "";
      if (!audioEl.src) this.loadTrack();
      if (audioEl.paused) {
        audioEl.play().catch(() => {
          this.audioMsg = "Music file not found. Add your mp3 to the audio folder and check script.js.";
        });
      } else {
        audioEl.pause();
        audioEl.currentTime = 0;
      }
    },
    prevTrack() {
      this.audioMsg = "";
      this.track = (this.track - 1 + this.playlist.length) % this.playlist.length;
      this.loadTrack();
      audioEl.play().catch(() => {
        this.audioMsg = "Music file not found. Add your mp3 to the audio folder and check script.js.";
      });
    },
    nextTrack() {
      this.audioMsg = "";
      this.track = (this.track + 1) % this.playlist.length;
      this.loadTrack();
      audioEl.play().catch(() => {
        this.audioMsg = "Music file not found. Add your mp3 to the audio folder and check script.js.";
      });
    }
  }
}).mount("#app");

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const themes = [
  { id: "bnd",   label: "BND" },
  { id: "bunny", label: "Bunny" },
  { id: "night", label: "Night" }
];
const themeBtn = document.getElementById("theme-btn");
let themeIndex = 0;

try {
  const found = themes.findIndex(t => t.id === localStorage.getItem("gab-theme-v2"));
  if (found >= 0) themeIndex = found;
} catch (e) {}

function applyTheme() {
  root.setAttribute("data-theme", themes[themeIndex].id);
  themeBtn.textContent = "Theme: " + themes[themeIndex].label;
  try { localStorage.setItem("gab-theme-v2", themes[themeIndex].id); } catch (e) {}
}
themeBtn.addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % themes.length;
  applyTheme();
});
applyTheme();

if (!reduceMotion) {
  const symbols = ["✦", "♡", "✧", "★"];
  const colors = ["#FFFFFF", "#B5EBD6", "#A9D6FF", "#FFC4E1"];
  let lastTime = 0;

  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastTime < 60) return;
    lastTime = now;
    const s = document.createElement("span");
    s.className = "fx sparkle";
    s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    s.style.left = e.clientX + "px";
    s.style.top = e.clientY + "px";
    s.style.color = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 800);
  });

  document.addEventListener("click", (e) => {
    const h = document.createElement("span");
    h.className = "fx heart-pop";
    h.textContent = ["💖", "🐰", "🚪", "✨"][Math.floor(Math.random() * 4)];
    h.style.left = e.clientX - 10 + "px";
    h.style.top = e.clientY - 10 + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1100);
  });
}

const links = document.querySelectorAll(".nav-links a");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(sec => observer.observe(sec));

document.getElementById("to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});
e.setItem('theme', theme); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || 'light');

themeToggle.addEventListener('click', function () {
  const now = document.documentElement.getAttribute('data-theme');
  setTheme(now === 'dark' ? 'light' : 'dark');
});

const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');

document.querySelectorAll('.grid-container img').forEach(function (img) {
  img.addEventListener('click', function () {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

lightbox.addEventListener('click', closeLightbox);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('main section');

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });

sections.forEach(function (section) { observer.observe(section); });
