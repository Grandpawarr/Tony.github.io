// 組裝整個頁面：決定有哪些區塊、順序為何，再掛到 index.html 的 <main id="app">。

class Portfolio {
  constructor(data) {
    this.data = data;
  }

  // 區塊順序：調整這個陣列就能改變頁面順序，區塊編號會自動重算
  sections() {
    const { profile, projects, experience, labels } = this.data;
    return [
      ["about", labels.about, profile.intro],
      ["projects", labels.projects, new ProjectList(projects, labels, this.data.lang)],
      ["experience", labels.experience, new Timeline(experience, labels)],
    ];
  }

  mount(root) {
    root.classList.remove("project-page");
    document.documentElement.lang = this.data.lang;
    document.title = this.data.pageTitle;
    document.querySelector('meta[name="description"]').content = this.data.description;
    root.replaceChildren(
      new Hero(this.data.profile, this.data.labels, this.data.lang).render(),
      ...this.sections().map(([id, title, content], i) => new Section(i + 1, id, title, content).render()),
      new Footer(this.data.profile, this.data.labels).render(),
    );
  }
}

const language = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh";
new Portfolio(SITE[language]).mount(document.getElementById("app"));
