(function () {
  "use strict";

  var data = window.PORTFOLIO;
  var user = data.githubUser;
  var CACHE_KEY = "portfolio-repos-v1";
  var CACHE_MS = 30 * 60 * 1000;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "text") {
        node.textContent = attrs[key];
      } else if (key === "class") {
        node.className = attrs[key];
      } else {
        node.setAttribute(key, attrs[key]);
      }
    });
    (children || []).forEach(function (child) {
      if (child) { node.appendChild(child); }
    });
    return node;
  }

  function areaName(id) {
    var match = data.areas.filter(function (a) { return a.id === id; })[0];
    return match ? match.name : "Other";
  }

  // ---------- theme ----------
  function currentTheme() {
    var set = document.documentElement.getAttribute("data-theme");
    if (set) { return set; }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function initTheme() {
    var button = document.getElementById("theme-toggle");
    var label = document.getElementById("theme-label");
    function sync() {
      label.textContent = currentTheme() === "dark" ? "Light" : "Dark";
    }
    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      sync();
    });
    sync();
  }

  // ---------- research areas ----------
  function renderAreas() {
    var host = document.getElementById("areas");
    data.areas.forEach(function (area) {
      host.appendChild(el("article", { class: "area" }, [
        el("h3", { text: area.name }),
        el("p", { text: area.text })
      ]));
    });
  }

  // ---------- projects ----------
  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) { return ""; }
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  function renderProjects(live) {
    var host = document.getElementById("project-cards");
    host.textContent = "";
    data.projects.forEach(function (project) {
      var info = live ? live[project.repo] : null;
      var url = "https://github.com/" + user + "/" + project.repo;
      var description = (info && info.description) || project.description;
      var topics = (info && info.topics && info.topics.length ? info.topics : project.topics)
        .filter(function (t) { return t !== "python"; })
        .slice(0, 5);

      var meta = el("p", { class: "card-meta" }, [
        el("span", { text: (info && info.language) || "Python" }),
        info ? el("span", { text: info.stars + (info.stars === 1 ? " star" : " stars") }) : null,
        info && info.updated ? el("span", { text: "Updated " + formatDate(info.updated) }) : null
      ]);

      var badge = el("img", {
        class: "badge",
        alt: "Test workflow status for " + project.repo,
        loading: "lazy",
        src: url + "/actions/workflows/tests.yml/badge.svg"
      });

      host.appendChild(el("article", { class: "card" }, [
        el("p", { class: "card-area", text: areaName(project.area) }),
        el("h3", {}, [el("a", { href: url, text: project.repo })]),
        el("p", { class: "card-desc", text: description }),
        el("ul", { class: "tools", "aria-label": "Tools" },
          project.tools.map(function (t) { return el("li", { text: t }); })),
        el("ul", { class: "topics", "aria-label": "Topics" },
          topics.map(function (t) { return el("li", { text: t }); })),
        meta,
        el("div", { class: "card-foot" }, [
          el("a", { class: "btn small primary", href: url, text: "Repository" }),
          el("a", { class: "btn small", href: url + "/releases/latest", text: "Latest release" }),
          el("a", { class: "badge-link", href: url + "/actions/workflows/tests.yml" }, [badge])
        ])
      ]));
    });
  }

  function readCache() {
    try {
      var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY));
      if (cached && Date.now() - cached.time < CACHE_MS) { return cached.repos; }
    } catch (e) {}
    return null;
  }

  function loadProjects() {
    var status = document.getElementById("projects-status");
    renderProjects(null);

    var cached = readCache();
    if (cached) {
      renderProjects(cached);
      status.textContent = "Live data from GitHub.";
      return;
    }

    fetch("https://api.github.com/users/" + user + "/repos?per_page=100", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (response) {
        if (!response.ok) { throw new Error("GitHub API returned " + response.status); }
        return response.json();
      })
      .then(function (repos) {
        var live = {};
        repos.forEach(function (r) {
          live[r.name] = {
            description: r.description,
            topics: r.topics || [],
            stars: r.stargazers_count,
            language: r.language,
            updated: r.pushed_at
          };
        });
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), repos: live }));
        } catch (e) {}
        renderProjects(live);
        status.textContent = "Live data from GitHub.";
      })
      .catch(function () {
        status.textContent = "GitHub could not be reached; showing saved project details.";
      });
  }

  // ---------- publications ----------
  var pubState = { area: "all", query: "" };

  function pubMatches(pub) {
    if (pubState.area !== "all" && pub.area !== pubState.area) { return false; }
    if (!pubState.query) { return true; }
    var haystack = (pub.title + " " + pub.authors + " " + pub.venue + " " + pub.year).toLowerCase();
    return haystack.indexOf(pubState.query) !== -1;
  }

  function renderPublications() {
    var host = document.getElementById("pub-list");
    var shown = data.publications.filter(pubMatches);
    host.textContent = "";

    shown.forEach(function (pub) {
      var repoLink = pub.repo
        ? el("a", {
            class: "pub-repo",
            href: "https://github.com/" + user + "/" + pub.repo,
            text: "Related toolkit: " + pub.repo
          })
        : null;
      host.appendChild(el("li", { class: "pub" }, [
        el("span", { class: "pub-year", text: String(pub.year) }),
        el("div", { class: "pub-body" }, [
          el("p", { class: "pub-title", text: pub.title }),
          el("p", { class: "pub-authors", text: pub.authors }),
          pub.venue ? el("p", { class: "pub-venue", text: pub.venue }) : null,
          el("p", { class: "pub-tags" }, [
            el("span", { class: "tag", text: areaName(pub.area) }),
            repoLink
          ])
        ])
      ]));
    });

    if (!shown.length) {
      host.appendChild(el("li", { class: "pub empty", text: "No publications match this filter." }));
    }
    document.getElementById("pub-count").textContent =
      "Showing " + shown.length + " of " + data.publications.length;
  }

  function initPublications() {
    var chips = document.getElementById("pub-chips");
    var options = [{ id: "all", name: "All" }].concat(
      data.areas.filter(function (area) {
        return data.publications.some(function (p) { return p.area === area.id; });
      })
    );
    if (data.publications.some(function (p) { return p.area === "other"; })) {
      options.push({ id: "other", name: "Other" });
    }

    options.forEach(function (option) {
      var chip = el("button", {
        class: "chip",
        type: "button",
        "aria-pressed": option.id === "all" ? "true" : "false",
        text: option.name
      });
      chip.addEventListener("click", function () {
        pubState.area = option.id;
        Array.prototype.forEach.call(chips.children, function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        renderPublications();
      });
      chips.appendChild(chip);
    });

    document.getElementById("pub-search").addEventListener("input", function (event) {
      pubState.query = event.target.value.trim().toLowerCase();
      renderPublications();
    });

    renderPublications();
  }

  // ---------- summary numbers ----------
  function renderStats() {
    var years = data.publications.map(function (p) { return p.year; });
    var tools = data.projects.reduce(function (n, p) { return n + p.tools.length; }, 0);
    document.getElementById("stat-projects").textContent = String(data.projects.length);
    document.getElementById("stat-tools").textContent = String(tools);
    document.getElementById("stat-pubs").textContent = String(data.publications.length);
    document.getElementById("stat-years").textContent =
      Math.min.apply(null, years) + "–" + Math.max.apply(null, years);
    document.getElementById("year").textContent = String(new Date().getFullYear());
  }

  initTheme();
  renderStats();
  renderAreas();
  loadProjects();
  initPublications();
})();
