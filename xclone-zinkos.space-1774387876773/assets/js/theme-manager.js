(function () {
  const THEME_KEY = "theme";
  const MIKU_PLUSH_KEY = "mikuPlushImage";
  const DEFAULT_MIKU_PLUSH = "/images/miku-plush.png";
  const VALID_THEMES = new Set(["light", "dark", "miku", "teto"]);
  const VOCALOID_THEMES = new Set(["miku", "teto"]);
  const VOCALOID_IMAGE_MAP = {
    miku: "/images/miku-plush.png",
    teto: "/images/teto-plush.png",
    meiko: "/images/meiko-plush.png"
  };

  function normalizeTheme(theme) {
    if (["rin", "len", "luka", "kaito", "meiko"].includes(theme)) return "teto";
    return VALID_THEMES.has(theme) ? theme : "light";
  }

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return normalizeTheme(saved);
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function ensureMikuPlushElement() {
    let el = document.getElementById("mikuPlushOverlay");
    if (el) return el;

    el = document.createElement("img");
    el.id = "mikuPlushOverlay";
    el.className = "miku-plush";
    el.alt = "Hatsune Miku plush";
    el.hidden = true;
    document.body.appendChild(el);
    return el;
  }

  function getMikuPlushImage() {
    const value = localStorage.getItem(MIKU_PLUSH_KEY);
    return typeof value === "string" ? value.trim() : "";
  }

  function getActiveVocaloidTheme() {
    const specificThemes = ["teto", "meiko"];
    for (const theme of specificThemes) {
      if (document.body.classList.contains(`theme-${theme}`)) return theme;
    }
    if (document.body.classList.contains("theme-miku")) return "miku";
    return "";
  }

  function refreshMikuPlush() {
    const el = ensureMikuPlushElement();
    const activeTheme = getActiveVocaloidTheme();
    const shouldShowPlush = activeTheme === "miku";
    const defaultImage = activeTheme === "teto"
      ? (VOCALOID_IMAGE_MAP.teto || VOCALOID_IMAGE_MAP.meiko || "")
      : (VOCALOID_IMAGE_MAP[activeTheme] || "");
    const image = activeTheme === "miku"
      ? (getMikuPlushImage() || DEFAULT_MIKU_PLUSH)
      : defaultImage;

    if (shouldShowPlush && image) {
      el.src = image;
      el.alt = `${activeTheme} overlay`;
      el.hidden = false;
    } else {
      el.hidden = true;
      el.removeAttribute("src");
    }
  }

  function setTheme(theme, options = {}) {
    const { persist = true } = options;
    const normalized = normalizeTheme(theme);
    const isVocaloidTheme = VOCALOID_THEMES.has(normalized);

    document.body.classList.toggle("theme-dark", normalized === "dark");
    document.body.classList.toggle("theme-miku", isVocaloidTheme);
    document.body.classList.toggle("theme-teto", normalized === "teto");
    document.body.classList.toggle("theme-meiko", normalized === "teto");
    document.body.classList.toggle("theme-show-miku-plush", normalized === "miku");

    if (persist) {
      localStorage.setItem(THEME_KEY, normalized);
    }

    refreshMikuPlush();
    return normalized;
  }

  function setMikuPlushImage(value) {
    const trimmed = typeof value === "string" ? value.trim() : "";
    if (trimmed) {
      localStorage.setItem(MIKU_PLUSH_KEY, trimmed);
    } else {
      localStorage.removeItem(MIKU_PLUSH_KEY);
    }
    refreshMikuPlush();
    return trimmed;
  }

  window.SiteTheme = {
    THEME_KEY,
    MIKU_PLUSH_KEY,
    DEFAULT_MIKU_PLUSH,
    getTheme: getPreferredTheme,
    setTheme,
    getMikuPlushImage,
    setMikuPlushImage,
    refresh: refreshMikuPlush
  };
})();
