const FORMSPREE_URL = "https://formspree.io/f/xaejqzvg";

const PLAYLIST = [
  { title: "BOYNEXTDOOR - 123-78", file: "audio/BOYNEXTDOOR - 123-78.mp3" },
  { title: "BOYNEXTDOOR - But I Like You", file: "audio/BOYNEXTDOOR - But I Like You.mp3" },
  { title: "BOYNEXTDOOR - Count To Love", file: "audio/BOYNEXTDOOR - Count To Love.mp3" },
  { title: "BOYNEXTDOOR - IF I SAY, I LOVE YOU", file: "audio/BOYNEXTDOOR - IF I SAY, I LOVE YOU.mp3" },
  { title: "BOYNEXTDOOR - One and Only", file: "audio/BOYNEXTDOOR - One and Only.mp3" },
  { title: "BOYNEXTDOOR - Serenade", file: "audio/BOYNEXTDOOR - Serenade.mp3" },
  { title: "BOYNEXTDOOR - So let's go see the stars", file: "audio/BOYNEXTDOOR - So let's go see the stars.mp3" },
  { title: "ILLIT - Cherish (My Love)", file: "audio/ILLIT - Cherish (My Love).mp3" },
  { title: "ILLIT - Tick-Tack", file: "audio/ILLIT - Tick-Tack.mp3" },
  { title: "NewJeans - Attention", file: "audio/NewJeans - Attention.mp3" },
  { title: "NewJeans - Bubble Gum", file: "audio/NewJeans - Bubble Gum.mp3" },
  { title: "NewJeans - Ditto", file: "audio/NewJeans - Ditto.mp3" },
  { title: "NewJeans - ETA", file: "audio/NewJeans - ETA.mp3" },
  { title: "NewJeans - How Sweet", file: "audio/NewJeans - How Sweet.mp3" },
  { title: "NewJeans - Hype Boy", file: "audio/NewJeans - Hype Boy.mp3" },
  { title: "NewJeans - OMG", file: "audio/NewJeans - OMG.mp3" },
  { title: "NewJeans - Supernatural", file: "audio/NewJeans - Supernatural.mp3" }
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

const CreditCard = {
  props: ["title", "items"],
  data() { return { open: false }; },
  template: `
    <div class="click-card" :class="{ open: open }">
      <button class="cc-head-btn" type="button" :aria-expanded="open" @click="open = !open">
        <span class="cc-text"><b>{{ title }}</b></span>
        <span class="cc-plus">{{ open ? '−' : '+' }}</span>
      </button>
      <div v-if="open" class="cc-detail">
        <ul class="credit-list">
          <li v-for="(item, idx) in items" :key="idx">
            <template v-if="item.links">
              <template v-for="(lk, li) in item.links" :key="li">
                <a :href="lk.url" target="_blank" rel="noopener">{{ lk.label }}</a><span v-if="li < item.links.length - 1">, </span>
              </template>
              <span v-if="item.text"> {{ item.text }}</span>
            </template>
            <template v-else-if="item.url">
              <a :href="item.url" target="_blank" rel="noopener">{{ item.label }}</a>
              <span v-if="item.text"> {{ item.text }}</span>
            </template>
            <span v-else>{{ item.text }}</span>
          </li>
        </ul>
      </div>
    </div>`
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
        this.error = "The mailbox is not connected yet.";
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
  components: { Modal, ClickCard, CreditCard, PhotoCard, MailLetter, Guestbook, Survey },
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
              slug: "barbie",
              shortTitle: "BARBIE",
              title: "Barbie Princess and the Pauper",
              year: "2004",
              genre: "Drama / Romance",
              rating: "★★★★★",
              poster: "img/barbie.jpg",
              posterBroken: false,
              note: "Musical that I always sing to. Peak comfort movie!",
              quote: "Wroof!"
            },
            {
              slug: "project-hail-mary",
              shortTitle: "HAIL MARY",
              title: "Project Hail Mary",
              year: "2026",
              genre: "Sci-Fi",
              rating: "★★★★★",
              poster: "img/phm.jpg",
              posterBroken: false,
              note: "Space, clever problem-solving, and the most wholesome sci-fi friendship ever.",
              quote: "Fist my bump! ✦"
            },
            {
              slug: "stand-by-me",
              shortTitle: "STAND BY ME",
              title: "Stand By Me",
              year: "1986",
              genre: "Coming of Age",
              rating: "★★★★★",
              poster: "img/stand-by-me.jpg",
              posterBroken: false,
              note: "Nostalgic summer adventure and one of the best friendship stories ever told.",
              quote: "I never had any friends later on like the ones I had when I was twelve."
            },
            {
              slug: "anastasia",
              shortTitle: "ANASTASIA",
              title: "Anastasia",
              year: "1997",
              genre: "Animation / Musical",
              rating: "★★★★★",
              poster: "img/anastasia.jpg",
              posterBroken: false,
              note: "Once Upon a December still gives me chills every single time.",
              quote: "Together in Paris!"
            }
          ]
        },
        {
          id: "games",
          shortName: "Games",
          title: "Play video games",
          items: [
            {
              slug: "re2",
              shortTitle: "RE2",
              title: "Resident Evil 2",
              year: "2019",
              genre: "Survival Horror",
              rating: "★★★★★",
              poster: "img/re2.jpg",
              posterBroken: false,
              note: "Claire Redfield forever! Tense, atmospheric, and endlessly replayable.",
              quote: "I'm not leaving anyone behind."
            },
            {
              slug: "life-is-strange",
              shortTitle: "LIFE IS STRANGE",
              title: "Life is Strange",
              year: "2015",
              genre: "Narrative Adventure",
              rating: "★★★★★",
              poster: "img/life-is-strange.jpg",
              posterBroken: false,
              note: "Indie soundtrack, Arcadia Bay autumn vibes, and choices that stay with you.",
              quote: "This action will have consequences..."
            },
            {
              slug: "alice-madness-returns",
              shortTitle: "ALICE",
              title: "Alice: Madness Returns",
              year: "2011",
              genre: "Dark Fantasy",
              rating: "★★★★★",
              poster: "img/alice.jpg",
              posterBroken: false,
              note: "Stunning gothic Wonderland art direction and unforgettable combat.",
              quote: "Every adventure requires a first step."
            },
            {
              slug: "edith-finch",
              shortTitle: "EDITH FINCH",
              title: "What Remains of Edith Finch",
              year: "2017",
              genre: "Interactive Story",
              rating: "★★★★★",
              poster: "img/edith-finch.jpg",
              posterBroken: false,
              note: "Short, poetic, and one of the most creative storytelling games ever made.",
              quote: "What remains is the story."
            }
          ]
        },
        {
          id: "books",
          shortName: "Books",
          title: "Read fiction and non-fiction",
          items: [
            {
              slug: "harry-potter",
              shortTitle: "HARRY POTTER",
              title: "Harry Potter",
              year: "1997",
              genre: "Fantasy",
              rating: "★★★★★",
              poster: "img/harry-potter.jpg",
              posterBroken: false,
              note: "Magical world-building, Hogwarts coziness, and a childhood classic.",
              quote: "Happiness can be found, even in the darkest of times, if one only remembers to turn on the light."
            },
            {
              slug: "percy-jackson",
              shortTitle: "PERCY JACKSON",
              title: "Percy Jackson",
              year: "2005",
              genre: "Fantasy",
              rating: "★★★★★",
              poster: "img/percy-jackson.jpg",
              posterBroken: false,
              note: "Funny, fast-paced, and nostalgic Greek mythology adventures.",
              quote: "Look, I didn't want to be a half-blood."
            },
            {
              slug: "silk-silver-spices-slaves",
              shortTitle: "SILK & SILVER",
              title: "Silk, Silver, Spices, Slaves",
              year: "History",
              genre: "Non-Fiction",
              rating: "★★★★★",
              poster: "img/lio.jpg",
              posterBroken: false,
              note: "Fascinating history of global trade routes, galleons, and connected worlds.",
              quote: "History woven across oceans."
            },
            {
              slug: "secret-garden",
              shortTitle: "SECRET GARDEN",
              title: "The Secret Garden",
              year: "1911",
              genre: "Classic",
              rating: "★★★★★",
              poster: "img/secret-garden.jpg",
              posterBroken: false,
              note: "Gentle, blooming, and one of the coziest classic stories ever written.",
              quote: "Where you tend a rose, a thistle cannot grow."
            }
          ]
        },
        {
          id: "cards",
          shortName: "Cards",
          title: "Collect cards",
          items: [
            { slug: "pokemon", shortTitle: "POKÉMON", title: "Pokémon TCG", year: "1996", genre: "TCG", rating: "★★★★★", poster: "img/pokemon.jpg", posterBroken: false, note: "Hunting cute illustration rares and organizing binder pages." },
            { slug: "lorcana", shortTitle: "LORCANA", title: "Disney Lorcana", year: "2023", genre: "TCG", rating: "★★★★★", poster: "img/lorcana.jpg", posterBroken: false, note: "Gorgeous storybook artwork on every card." },
            { slug: "lol-cards", shortTitle: "RIFTBOUND", title: "League of Legends Cards", year: "2025", genre: "TCG", rating: "★★★★☆", poster: "img/lol.jpg", posterBroken: false, note: "Collecting favorite champions and shiny foils." },
            { slug: "photocards", shortTitle: "PHOTOCARDS", title: "K-Pop Photocards", year: "Y2K", genre: "Binder", rating: "★★★★★", poster: "img/kpop.jpg", posterBroken: false, note: "Decorating toploaders with stickers and keeping them in my orange binder!" }
          ]
        },
        {
          id: "fandoms",
          shortName: "Fandoms",
          title: "Geek about my fandoms",
          items: [
            { slug: "boynextdoor", shortTitle: "BOYNEXTDOOR", title: "BOYNEXTDOOR", year: "2023", genre: "K-Pop", rating: "★★★★★", poster: "img/bnd.jpg", posterBroken: false, note: "Cozy next-door concept, fun stages, and the inspiration for this whole site!" },
            { slug: "newjeans", shortTitle: "NEWJEANS", title: "NewJeans", year: "2022", genre: "K-Pop", rating: "★★★★★", poster: "img/njz.jpg", posterBroken: false, note: "Peak Y2K aesthetics, dreamy tracks, and retro web design inspo." },
            { slug: "f1", shortTitle: "F1", title: "Formula 1", year: "Racing", genre: "Motorsport", rating: "★★★★★", poster: "img/f1.jpg", posterBroken: false, note: "Lights out and away we go! Race weekends, pit strategies, and high-speed drama." },
            { slug: "angel-engine", shortTitle: "ANGEL ENGINE", title: "Angel Engine", year: "2025", genre: "Horror / Lore", rating: "★★★★★", poster: "img/angel-engine.jpg", posterBroken: false, note: "Creepy, atmospheric analog-horror lore and late-night deep dives." }
          ]
        }
      ],
      photos: [
        { name: "Photo 1", img: "img/photo1.jpg", fact: "wow sipag" },
        { name: "Photo 2", img: "img/photo2.jpg", fact: "kunwari nageencode" },
        { name: "Photo 3", img: "img/photo3.jpg", fact: "tumalsik ang bola" },
        { name: "Photo 4", img: "img/photo4.jpg", fact: "pretty garden" },
        { name: "Photo 5", img: "img/photo5.jpg", fact: "kasama umuwi si teddy" },
        { name: "Photo 6", img: "img/photo6.jpg", fact: "saur young" },
        { name: "Photo 7", img: "img/photo7.jpg", fact: "final destination yarn" },
        { name: "Photo 8", img: "img/photo8.jpg", fact: "dog-dog dog-dog" },
        { name: "Photo 9", img: "img/photo9.jpg", fact: "wag pls" }
      ],
      skills: [
        { title: "HTML", detail: "The structure of a page: headings, tables, images and links" },
        { title: "CSS", detail: "Colors and layout, using Flexbox and Grid" },
        { title: "GitHub", detail: "Saving my code and sharing it online" }
      ],

      credits: [
        { title: "Web Development",
          items: [
            { label: "W3Schools Tutorials", url: "https://www.w3schools.com/", text: "main reference for learning HTML, CSS, GitHub" },
            { label: "GitHub", url: "https://github.com/silvermiszt/webprog-CF251-html-lessons", text: "upload my code and run my website" },
            {
              links: [
                { label: "Vue Components", url: "https://vuejs.org/guide/essentials/component-basics.html" },
                { label: "List Rendering", url: "https://vuejs.org/guide/essentials/list.html" }
              ],
              text: "for the gallery and hobbies"
            },
            {
              links: [
                { label: "localStorage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" },
                { label: "IntersectionObserver", url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API" }
              ],
              text: "for theme preferences, guestbook notes/stickers, and nav highlighting"
            },
            { label: "Google Fonts", url: "https://fonts.google.com/", text: "for Fredoka and DotGothic16" },
            { label: "Formspree", url: "https://formspree.io/", text: "for the private mailbox form" }
          ]
        },
        {
          title: "Photos, Stickers, and Music",
          items: [
            { label: "Pinterest", url: "https://ph.pinterest.com/", text: "for Y2K design inspiration and the BOYNEXTDOOR, NewJeans, and ILLIT sticker sheets. Credit to the original artists" },
            { text: "Profile and gallery photos were supplied by me" },
            { label: "Google Images & Pinterest", url: "https://ph.pinterest.com/", text: "for movie posters, game covers, book covers, card photos, and fandom pictures" },
            { text: "Cassette playlist tracks by BOYNEXTDOOR, ILLIT, and NewJeans" }
          ]
        },
        {
          title: "AI Assistance & Learning Resources",
          items: [
            { label: "Claude (Anthropic)", url: "https://claude.ai/share/c4cf46f5-c25d-43fe-a4f3-907f518abf91", text: "helped me plan the design, write and fix the code, and explain how it works. I tested and edited the code myself" },
            { label: "W3Schools", url: "https://www.w3schools.com/", text: "served as a learning reference for HTML, CSS, JavaScript, and Vue.js" },
            { label: "GitHub", url: "https://github.com/silvermiszt/webprog-CF251-html-lessons", text: "HTML lessons and coursework reference" },
            { label: "Khan Academy", url: "https://www.khanacademy.org/", text: "coding shapes and colors" }
          ]
        },
        {
          title: "Validation Tools",
          items: [
            { label: "W3C HTML Validator", url: "https://validator.w3.org/nu/" },
            { label: "W3C CSS Validator", url: "https://jigsaw.w3.org/css-validator/" },
            { label: "Responsive Test Tool", url: "https://responsivetesttool.com/" }
          ]
        },
        {
          title: "Acknowledgements",
          items: [
            { text: "Personal photographs featured on this website were provided by me, family, and friends. All photographs, graphics, stickers, and other visual materials are credited to their respective owners and creators" },
            { text: "All music featured on this website is credited to its respective artists, composers, producers, and copyright holders" },
            { text: "All credits and rights belong to their respective owners" }
          ]
        }          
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
      this.audioMsg = "Music file not found.";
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
          this.audioMsg = "Music file not found.";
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
        this.audioMsg = "Music file not found.";
      });
    },
    nextTrack() {
      this.audioMsg = "";
      this.track = (this.track + 1) % this.playlist.length;
      this.loadTrack();
      audioEl.play().catch(() => {
        this.audioMsg = "Music file not found.";
      });
    }
  }
}).mount("#app");

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const themes = [
  { id: "bnd",   label: "BND" },
  { id: "bunny", label: "NJZ" },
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
