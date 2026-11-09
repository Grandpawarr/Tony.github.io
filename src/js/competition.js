const params = new URLSearchParams(location.search);
const language = params.get("lang") === "en" ? "en" : "zh";
new CompetitionPage(SITE[language], params.get("id")).mount(document.getElementById("app"));
