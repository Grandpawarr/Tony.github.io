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
          this.el("p", { class: "tagline" }, p.tagline),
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
          this.el("a", { class: "btn", type: "application/pdf", "aria-describedby": "resume-hint", ...Component.newTab(r.file) },
            r.label, this.el("span", { "aria-hidden": "true" }, "↗"))),
        ),
      ),
      this.el("nav", { class: "quick-nav", "aria-label": labels.navigation },
        this.el("a", { href: "#about" }, labels.about),
        this.el("a", { href: "#projects" }, labels.projects),
        this.el("a", { href: "#experience" }, labels.experience),
      ),
    );
  }
}

// 區塊：「01 簡介」標題 + 內容。內容可以是一段文字，或另一個元件。
class Section extends Component {
  constructor(no, id, title, content) {
    super();
    this.no = no;
    this.id = id;
    this.title = title;
    this.content = content;
  }

  render() {
    const body = typeof this.content === "string"
      ? this.el("p", { class: "intro" }, this.content)
      : this.content.render();
    return this.el("section", { id: this.id, "aria-labelledby": `${this.id}-title` },
      this.el("h2", { id: `${this.id}-title` }, this.el("span", {}, String(this.no).padStart(2, "0")), this.title),
      body,
    );
  }
}

// 首頁只顯示概述，所有專案皆連至站內詳細頁。
class ProjectCard extends Component {
  constructor(project, index, labels, lang) {
    super();
    this.project = project;
    this.index = index;
    this.labels = labels;
    this.lang = lang;
  }

  render() {
    const p = this.project;
    const language = this.lang === "en" ? "en" : "zh";
    return this.el("a", {
      class: "card",
      href: `project.html?id=${encodeURIComponent(p.id)}&lang=${language}`,
    },
      this.el("div", { class: "card-copy" },
        this.el("div", { class: "card-head" },
          this.el("span", { class: "idx" }, String(this.index + 1).padStart(2, "0")),
          this.el("span", {}, p.period),
        ),
        this.el("h3", {}, p.name),
        this.el("p", { class: "project-summary" }, p.summary),
        this.el("span", { class: "url" }, this.labels.viewProject, this.el("i", { "aria-hidden": "true" }, " →")),
      ),
    );
  }
}

class ProjectList extends Component {
  constructor(projects, labels, lang) {
    super();
    this.projects = projects;
    this.labels = labels;
    this.lang = lang;
  }

  render() {
    return this.el("div", { class: "projects" },
      this.projects.map((p, i) => new ProjectCard(p, i, this.labels, this.lang).render()));
  }
}

// 詳細頁使用同一份雙語資料；未知 id 顯示可返回列表的提示。
class ProjectPage extends Component {
  constructor(data, id) {
    super();
    this.data = data;
    this.project = data.projects.find((p) => p.id === id);
  }

  mount(root) {
    const { labels, profile, lang } = this.data;
    const language = lang === "en" ? "en" : "zh";
    const p = this.project;
    const back = this.el("a", { class: "back-link", href: `index.html?lang=${language}#projects` }, "← ", labels.backToProjects);
    document.documentElement.lang = lang;
    document.title = p ? `${p.name}｜${profile.name}` : `${labels.notFound}｜${profile.name}`;
    document.querySelector('meta[name="description"]').content = p ? p.summary : labels.notFoundHint;
    root.classList.add("project-page");

    if (!p) {
      root.replaceChildren(back, this.el("h1", {}, labels.notFound), this.el("p", {}, labels.notFoundHint));
      return;
    }

    const renderPart = (detail) => this.el(detail.collapsed ? "details" : "div", { class: "technical-part" },
      detail.collapsed ? this.el("summary", {}, detail.title) : this.el("h3", {}, detail.title),
      this.el("p", {}, detail.body),
      ...(detail.image ? [this.el("figure", { class: "technical-figure" },
        this.el("a", Component.newTab(detail.image),
          this.el("img", { src: detail.image, alt: detail.imageAlt, loading: "lazy" })),
        this.el("figcaption", {}, detail.caption),
      )] : []),
    );

    root.replaceChildren(
      this.el("div", { class: "project-toolbar" },
        back,
        this.el("nav", { class: "language-switch", "aria-label": labels.language },
          ...[["zh", "zh-Hant", "中文"], ["en", "en", "English"]].map(([code, htmlLang, label]) =>
            this.el("a", {
              href: `project.html?id=${encodeURIComponent(p.id)}&lang=${code}`,
              lang: htmlLang, hreflang: htmlLang, "aria-current": language === code ? "page" : "false",
            }, label)),
        ),
      ),
      this.el("header", { class: "project-heading" },
        this.el("p", { class: "when" }, `${p.period} · ${p.langs}`),
        this.el("h1", {}, p.name),
        this.el("p", { class: "project-subtitle" }, p.subtitle),
        this.el("p", { class: "intro" }, p.summary),
        p.repo
          ? this.el("a", { class: "btn source-link", ...Component.newTab(`https://github.com/${p.repo}`) }, labels.viewSource, this.el("span", { "aria-hidden": "true" }, "↗"))
          : this.el("p", { class: "source-note" }, labels.sourceUnavailable),
      ),
      ...(p.results ? [this.el("section", { "aria-labelledby": "results-title" },
        this.el("h2", { id: "results-title" }, p.results.title),
        this.el("p", {}, p.results.description),
        this.el("div", { class: "result-gallery" }, p.results.images.map((item) =>
          this.el("figure", {},
            this.el("img", { src: item.src, alt: item.alt, width: "224", height: "224", loading: "lazy" }),
            this.el("figcaption", {}, item.caption),
          ))),
        this.el("p", { class: "source-note" }, p.results.note),
      )] : []),
      ...(p.flow ? [this.el("section", { class: `project-flow project-flow-${p.id}`, "aria-labelledby": "flow-title" },
        this.el("h2", { id: "flow-title" }, p.flow.title),
        this.el("p", {}, p.flow.description),
        this.el("figure", { class: "technical-figure flow-overview" },
          this.el("a", Component.newTab(p.flow.image),
            this.el("img", { src: p.flow.image, alt: p.flow.imageAlt, width: "1000", height: "360" })),
          this.el("figcaption", {}, p.flow.caption),
        ),
        this.el("div", { class: "flow-steps" }, p.flow.steps.map(renderPart)),
      )] : []),
      this.el("section", { class: "project-details", "aria-labelledby": "technical-title" },
        this.el("h2", { id: "technical-title" }, p.technicalTitle || labels.technical),
        this.el("p", {}, p.description),
        this.el("ul", { class: "tags" }, p.tags.map((tag) => this.el("li", {}, tag))),
        ...p.details.map(renderPart),
      ),
      ...(p.diagram ? [this.el("section", { "aria-labelledby": "diagram-title" },
        this.el("h2", { id: "diagram-title" }, labels.diagram),
        this.el("img", { class: "project-visual", src: p.diagram, alt: p.diagramAlt, width: "560", height: "340", loading: "lazy" }),
      )] : []),
      new Footer(profile, labels).render(),
    );
  }
}

// 競賽成果詳情；內容只使用已確認的競賽資料。
class CompetitionPage extends Component {
  constructor(data, id) {
    super();
    this.data = data;
    this.entry = data.experience.flatMap((item) => item.highlights || []).find((item) => item.id === id);
  }

  mount(root) {
    const { labels, profile, lang } = this.data;
    const language = lang === "en" ? "en" : "zh";
    const entry = this.entry;
    const back = this.el("a", { class: "back-link", href: `index.html?lang=${language}#experience` }, "← ", labels.backToExperience);
    document.documentElement.lang = lang;
    document.title = entry ? `${entry.title}｜${profile.name}` : `${labels.notFound}｜${profile.name}`;
    document.querySelector('meta[name="description"]').content = entry ? entry.overview : labels.notFoundHint;
    root.classList.add("project-page");

    if (!entry) {
      root.replaceChildren(back, this.el("h1", {}, labels.notFound), this.el("p", {}, labels.notFoundHint));
      return;
    }

    root.replaceChildren(
      this.el("div", { class: "project-toolbar" },
        back,
        this.el("nav", { class: "language-switch", "aria-label": labels.language },
          ...[["zh", "zh-Hant", "中文"], ["en", "en", "English"]].map(([code, htmlLang, label]) =>
            this.el("a", {
              href: `competition.html?id=${encodeURIComponent(entry.id)}&lang=${code}`,
              lang: htmlLang, hreflang: htmlLang, "aria-current": language === code ? "page" : "false",
            }, label)),
        ),
      ),
      this.el("header", { class: "project-heading" },
        this.el("p", { class: "when" }, entry.when),
        this.el("h1", {}, entry.title),
        this.el("p", { class: "project-subtitle" }, entry.detail),
      ),
      this.el("section", { "aria-labelledby": "competition-title" },
        this.el("h2", { id: "competition-title" }, labels.competitionOverview),
        this.el("p", { class: "intro" }, entry.overview),
      ),
      this.el("section", { "aria-labelledby": "topics-title" },
        this.el("h2", { id: "topics-title" }, labels.competitionTopics),
        this.el("ul", { class: "competition-topics" }, entry.topics.map((topic) => this.el("li", {}, topic))),
      ),
      new Footer(profile, labels).render(),
    );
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
                this.el(highlight.id ? "a" : "div", highlight.id
                  ? { class: "highlight-link", href: `competition.html?id=${encodeURIComponent(highlight.id)}&lang=${document.documentElement.lang === "en" ? "en" : "zh"}` }
                  : { class: "highlight-link" },
                  this.el("span", { class: "when" }, highlight.when),
                  this.el("div", {},
                    this.el("div", { class: "highlight-head" },
                      this.el("span", { class: "highlight-badge" }, this.labels.achievement),
                      this.el("h4", {}, highlight.title),
                    ),
                    this.el("p", { class: "what" }, highlight.detail),
                  ),
                  ...(highlight.id ? [this.el("span", { class: "highlight-arrow", "aria-hidden": "true" }, "↗")] : []),
                ),
              )),
            ) : [],
          ),
        )),
    );
  }
}

class Footer extends Component {
  constructor(profile, labels) {
    super();
    this.profile = profile;
    this.labels = labels;
  }

  render() {
    return this.el("footer", { class: "site-footer" },
      this.el("span", {}, this.labels.contact),
      this.el("a", { href: `mailto:${this.profile.email}` }, this.profile.email),
      this.el("a", Component.newTab("https://github.com/Grandpawarr"), "GitHub ↗"),
    );
  }
}
