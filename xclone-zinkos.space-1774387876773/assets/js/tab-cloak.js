(function () {
  const PRESET_KEY = "tabCloakPreset";
  const CUSTOM_KEY = "tabCloakCustom";

  const defaultCloak = {
    id: "none",
    label: "None",
    title: "zinko's space",
    favicon: ""
  };

  const cloaks = [
    defaultCloak,
    {
      id: "google-classroom",
      label: "Google Classroom",
      title: "Home - Classroom",
      favicon: "https://ssl.gstatic.com/classroom/favicon.png"
    },
    {
      id: "google-docs",
      label: "Google Docs",
      title: "Google Docs",
      favicon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico"
    },
    {
      id: "google-drive",
      label: "Google Drive",
      title: "My Drive - Google Drive",
      favicon: "https://ssl.gstatic.com/images/branding/product/2x/drive_2020q4_32dp.png"
    },
    {
      id: "google-sheets",
      label: "Google Sheets",
      title: "Untitled spreadsheet - Google Sheets",
      favicon: "https://ssl.gstatic.com/docs/spreadsheets/favicon3.ico"
    },
    {
      id: "google-slides",
      label: "Google Slides",
      title: "Untitled presentation - Google Slides",
      favicon: "https://ssl.gstatic.com/docs/presentations/images/favicon5.ico"
    },
    {
      id: "google-calendar",
      label: "Google Calendar",
      title: "Google Calendar",
      favicon: "https://ssl.gstatic.com/calendar/images/dynamiclogo_2020q4/calendar_31_2x.png"
    },
    {
      id: "gmail",
      label: "Gmail",
      title: "Inbox (1) - youremail@gmail.com - Gmail",
      favicon: "https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico"
    },
    {
      id: "google-classroom-stream",
      label: "Classroom Stream",
      title: "Stream - Classroom",
      favicon: "https://ssl.gstatic.com/classroom/favicon.png"
    },
    {
      id: "khan-academy",
      label: "Khan Academy",
      title: "Khan Academy | Free Online Courses",
      favicon: "https://cdn.kastatic.org/images/favicon.ico"
    },
    {
      id: "clever",
      label: "Clever",
      title: "Clever | Portal",
      favicon: "https://assets.clever.com/favicon.ico"
    },
    {
      id: "schoology",
      label: "Schoology",
      title: "Home | Schoology",
      favicon: "https://asset-cdn.schoology.com/sites/all/themes/schoology_theme/favicon.ico"
    },
    {
      id: "canvas",
      label: "Canvas",
      title: "Dashboard",
      favicon: "https://du11hjcvx0uqb.cloudfront.net/dist/images/favicon-e10d657a73.ico"
    },
    {
      id: "wikipedia",
      label: "Wikipedia",
      title: "Wikipedia, the free encyclopedia",
      favicon: "https://en.wikipedia.org/static/favicon/wikipedia.ico"
    },
    {
      id: "notion",
      label: "Notion",
      title: "Notion - Notes, docs, tasks",
      favicon: "https://www.notion.so/images/favicon.ico"
    },
    {
      id: "google-meet",
      label: "Google Meet",
      title: "Meet",
      favicon: "https://ssl.gstatic.com/meet/favicon.ico"
    },
    {
      id: "google-forms",
      label: "Google Forms",
      title: "Untitled form - Google Forms",
      favicon: "https://ssl.gstatic.com/docs/forms/forms_icon_2020q4.ico"
    },
    {
      id: "google-keep",
      label: "Google Keep",
      title: "Google Keep - Notes and Lists",
      favicon: "https://www.gstatic.com/images/branding/product/1x/keep_2020q4_32dp.png"
    },
    {
      id: "quizlet",
      label: "Quizlet",
      title: "Quizlet | Learning tools and flashcards",
      favicon: "https://quizlet.com/favicon.ico"
    },
    {
      id: "kahoot",
      label: "Kahoot!",
      title: "Kahoot! | Learning games",
      favicon: "https://kahoot.com/favicon.ico"
    },
    {
      id: "edpuzzle",
      label: "Edpuzzle",
      title: "Edpuzzle",
      favicon: "https://edpuzzle.imgix.net/favicons/favicon.ico"
    },
    {
      id: "desmos",
      label: "Desmos",
      title: "Desmos | Graphing Calculator",
      favicon: "https://www.desmos.com/assets/img/apps/graphing/favicon.ico"
    },
    {
      id: "geogebra",
      label: "GeoGebra",
      title: "GeoGebra | Free Math Apps",
      favicon: "https://www.geogebra.org/apps/icons/geogebra.ico"
    },
    {
      id: "microsoft-365",
      label: "Microsoft 365",
      title: "Microsoft 365",
      favicon: "https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.001/assets/brand-icons/product/svg/m365_32x1.svg"
    },
    {
      id: "outlook",
      label: "Outlook",
      title: "Outlook",
      favicon: "https://res.cdn.office.net/assets/mail/pwa/v1/pngs/favicon.ico"
    },
    {
      id: "word-online",
      label: "Word Online",
      title: "Document1 - Word",
      favicon: "https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.001/assets/brand-icons/product/svg/word_32x1.svg"
    },
    {
      id: "excel-online",
      label: "Excel Online",
      title: "Book1 - Excel",
      favicon: "https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.001/assets/brand-icons/product/svg/excel_32x1.svg"
    },
    {
      id: "powerpoint-online",
      label: "PowerPoint Online",
      title: "Presentation1 - PowerPoint",
      favicon: "https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.001/assets/brand-icons/product/svg/powerpoint_32x1.svg"
    },
    {
      id: "onedrive",
      label: "OneDrive",
      title: "My files - OneDrive",
      favicon: "https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.001/assets/brand-icons/product/svg/onedrive_32x1.svg"
    },
    {
      id: "schoology-courses",
      label: "Schoology Courses",
      title: "Courses | Schoology",
      favicon: "https://asset-cdn.schoology.com/sites/all/themes/schoology_theme/favicon.ico"
    },
    {
      id: "wikipedia-math",
      label: "Wikipedia (Math)",
      title: "Mathematics - Wikipedia",
      favicon: "https://en.wikipedia.org/static/favicon/wikipedia.ico"
    },
    {
      id: "news",
      label: "News",
      title: "Top stories - Google News",
      favicon: "https://ssl.gstatic.com/news-static/favicons/EN-FR/news.ico"
    },
    {
      id: "custom",
      label: "Custom",
      title: "",
      favicon: ""
    }
  ];

  function readCustomCloak() {
    try {
      const raw = localStorage.getItem(CUSTOM_KEY);
      if (!raw) return { title: "", favicon: "" };
      const parsed = JSON.parse(raw);
      return {
        title: typeof parsed.title === "string" ? parsed.title : "",
        favicon: typeof parsed.favicon === "string" ? parsed.favicon : ""
      };
    } catch {
      return { title: "", favicon: "" };
    }
  }

  function getPresetById(id) {
    return cloaks.find((item) => item.id === id) || defaultCloak;
  }

  function getActiveCloak() {
    const presetId = localStorage.getItem(PRESET_KEY) || "none";
    if (presetId === "custom") {
      const custom = readCustomCloak();
      return {
        id: "custom",
        label: "Custom",
        title: custom.title || defaultCloak.title,
        favicon: custom.favicon || ""
      };
    }
    return getPresetById(presetId);
  }

  function setFavicon(url) {
    let icon = document.querySelector('link[rel~="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }

    if (url) {
      icon.href = url;
    } else {
      icon.removeAttribute("href");
    }
  }

  function applyTabCloak() {
    const cloak = getActiveCloak();
    if (cloak.title) document.title = cloak.title;
    setFavicon(cloak.favicon);
    return cloak;
  }

  function savePreset(id) {
    localStorage.setItem(PRESET_KEY, id);
    return applyTabCloak();
  }

  function saveCustom(values) {
    const payload = {
      title: typeof values.title === "string" ? values.title.trim() : "",
      favicon: typeof values.favicon === "string" ? values.favicon.trim() : ""
    };
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(payload));
    localStorage.setItem(PRESET_KEY, "custom");
    return applyTabCloak();
  }

  function resetCloak() {
    localStorage.removeItem(PRESET_KEY);
    return applyTabCloak();
  }

  window.TabCloak = {
    PRESET_KEY,
    CUSTOM_KEY,
    cloaks,
    apply: applyTabCloak,
    getActive: getActiveCloak,
    getPresetById,
    savePreset,
    saveCustom,
    reset: resetCloak
  };

  applyTabCloak();
})();
