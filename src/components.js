// 畫面元件：每個 class 負責畫出一種區塊，render() 回傳一個 DOM 元素。
// 文字一律以文字節點放入（不用 innerHTML），內容裡有 < > 也不會被當成 HTML。

class Component {
  render() {
    throw new Error(`${this.constructor.name} 必須實作 render()`);
  }

  // 建立元素：this.el("a", { class: "btn", href: "…" }, "文字", 子元素, [子元素陣列]…)
  el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    node.append(...children.flat());
    return node;
  }

  // 在新分頁開啟的連結屬性
  static newTab(href) {
    return { href, target: "_blank", rel: "noopener" };
  }
}

// 開頭：姓名、語言切換，以及簡介上方的履歷 PDF 入口。
class Hero extends Component {
  constructor(profile, labels, lang) {
    super();
    this.profile = profile;
    this.labels = labels;
    this.lang = lang;
  }

  render() {
    const p = this.profile;
    const labels = this.labels;
    return this.el("header", { class: "hero" },
      this.el("div", { class: "hero-top" },
        this.el("div", {},
          this.el("p", { class: "prompt" }, `~/${p.handle} `, this.el("b", {}, "$"), " whoami"),
          this.el("h1", {}, p.name),
          this.el("p", { class: "alternate-name", lang: this.lang === "en" ? "zh-Hant" : "en" }, p.alternateName),
          this.el("a", { class: "contact", href: `mailto:${p.email}` }, p.email),
        ),
        this.el("nav", { class: "language-switch", "aria-label": labels.language },
          this.el("a", { href: "?lang=zh", lang: "zh-Hant", hreflang: "zh-Hant", "aria-current": this.lang === "zh-Hant" ? "page" : "false" }, "中文"),
          this.el("a", { href: "?lang=en", lang: "en", hreflang: "en", "aria-current": this.lang === "en" ? "page" : "false" }, "English"),
        ),
      ),
      this.el("div", { class: "resume-panel", role: "group", "aria-labelledby": "resume-title" },
        this.el("div", {},
          this.el("h2", { id: "resume-title" }, labels.resumes),
          this.el("p", { id: "resume-hint" }, labels.resumeHint),
        ),
        this.el("div", { class: "actions" }, p.resumes.map((r) =>
          this.el("a", { class: "btn", type: "application/pdf", "aria-describedby": "resume-hint", ...Component.newTab(r.file) }, r.label)),
        ),
      ),
    );
  }
}

// 區塊：「01 簡介」標題 + 內容。內容可以是一段文字，或另一個元件。
class Section extends Component {
  constructor(no, title, content) {
    super();
    this.no = no;
    this.title = title;
    this.content = content;
  }

  render() {
    const body = typeof this.content === "string"
      ? this.el("p", { class: "intro" }, this.content)
      : this.content.render();
    return this.el("section", {},
      this.el("h2", {}, this.el("span", {}, String(this.no).padStart(2, "0")), this.title),
      body,
    );
  }
}

// 有 repo 的卡片可點；尚未提供 repo 的專案顯示為一般文章。
class ProjectCard extends Component {
  constructor(project, index) {
    super();
    this.project = project;
    this.index = index;
  }

  // 0x01、0x02…（真的十六進位，第 10 個是 0x0A）
  get code() {
    return "0x" + (this.index + 1).toString(16).toUpperCase().padStart(2, "0");
  }

  render() {
    const p = this.project;
    return this.el(p.repo ? "a" : "article", {
      class: "card", ...(p.repo ? Component.newTab(`https://github.com/${p.repo}`) : {}),
    },
      this.el("div", { class: "card-head" },
        this.el("span", { class: "idx" }, this.code),
        this.el("span", {}, `${p.period} · ${p.langs}`),
      ),
      this.el("h3", {}, p.name),
      this.el("p", { class: "sub" }, p.subtitle),
      this.el("p", {}, p.description),
      this.el("ul", { class: "tags" }, p.tags.map((t) => this.el("li", {}, t))),
      p.repo
        ? this.el("span", { class: "url" }, `github.com/${p.repo} `, this.el("i", { "aria-hidden": "true" }, "↗"))
        : [],
    );
  }
}

// 專案列表：依順序產生卡片
class ProjectList extends Component {
  constructor(projects) {
    super();
    this.projects = projects;
  }

  render() {
    return this.el("div", { class: "projects" },
      this.projects.map((p, i) => new ProjectCard(p, i).render()));
  }
}

// 經歷時間軸：左邊年份、右邊內容
class Timeline extends Component {
  constructor(items, labels) {
    super();
    this.items = items;
    this.labels = labels;
  }

  render() {
    return this.el("ol", { class: "timeline" },
      this.items.map((it) =>
        this.el("li", {},
          this.el("span", { class: "when" }, it.when),
          this.el("div", { class: "timeline-content" },
            this.el("h3", {}, it.title),
            this.el("p", { class: "what" }, it.detail),
            it.courses?.length ? this.el("div", { class: "coursework" },
              this.el("h4", {}, this.labels.courses),
              this.el("ul", { class: "course-list" }, it.courses.map((course) => this.el("li", {}, course))),
            ) : [],
            it.highlights?.length ? this.el("ul", { class: "highlights" },
              it.highlights.map((highlight) => this.el("li", {},
                this.el("span", { class: "when" }, highlight.when),
                this.el("div", {},
                  this.el("h4", {}, highlight.title),
                  this.el("p", { class: "what" }, highlight.detail),
                ),
              )),
            ) : [],
          ),
        )),
    );
  }
}
