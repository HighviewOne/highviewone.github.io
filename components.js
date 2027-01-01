/* global React, window */
const {
  useState,
  useEffect,
  useMemo
} = React;
const prefersReducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ----- Icons ----------------------------------------------------- */
const Icon = ({
  name,
  size = 16
}) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: "false"
  };
  const map = {
    arrow: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "M7 17 17 7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 7h8v8"
    })),
    download: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "M12 3v12"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m7 10 5 5 5-5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5 21h14"
    })),
    mail: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("rect", {
      width: "20",
      height: "16",
      x: "2",
      y: "4",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
    })),
    linkedin: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
    }), /*#__PURE__*/React.createElement("rect", {
      width: "4",
      height: "12",
      x: "2",
      y: "9"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "4",
      cy: "4",
      r: "2"
    })),
    github: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 18c-4.51 2-5-2-7-2"
    })),
    cloud: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "M17.5 19a4.5 4.5 0 0 0 0-9 7 7 0 0 0-13.6 2A4 4 0 0 0 6 19h11.5z"
    })),
    ops: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "M2 12h4l3-9 4 18 3-9h6"
    })),
    code: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "m16 18 6-6-6-6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m8 6-6 6 6 6"
    })),
    ml: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 1v6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 17v6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4.2 4.2l4.3 4.3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M15.5 15.5l4.3 4.3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M1 12h6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M17 12h6"
    })),
    hw: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("rect", {
      x: "4",
      y: "4",
      width: "16",
      height: "16",
      rx: "2"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "9",
      y: "9",
      width: "6",
      height: "6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 1v3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M15 1v3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 20v3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M15 20v3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M20 9h3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M20 14h3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M1 9h3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M1 14h3"
    })),
    sec: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
    })),
    doc: /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
      d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "14 2 14 8 20 8"
    }))
  };
  return map[name] || null;
};

/* ----- Top bar --------------------------------------------------- */
function Topbar({
  active
}) {
  const navRef = React.useRef(null);
  // On phones the menu scrolls sideways: keep the current section's link in view.
  // Scrolls only the menu itself, so it can't interrupt the page's own scrolling.
  React.useEffect(() => {
    const nav = navRef.current;
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;
    const link = nav.querySelector("a.active");
    const box = nav.getBoundingClientRect();
    const left = link ? nav.scrollLeft + link.getBoundingClientRect().left - box.left - (box.width - link.offsetWidth) / 2 : 0;
    nav.scrollTo({
      left,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }, [active]);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [["about", "About"], ["work", "Work"], ["projects", "Projects"], ["skills", "Skills"], ["education", "Education"], ["contact", "Contact"]];
  return /*#__PURE__*/React.createElement("header", {
    className: "topbar",
    style: {
      borderBottomColor: scrolled ? "var(--line)" : "transparent"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container topbar-inner"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    className: "brand"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono-mark"
  }, "MA"), /*#__PURE__*/React.createElement("div", {
    className: "brand-name"
  }, "Michael Altamirano ", /*#__PURE__*/React.createElement("span", {
    className: "dim"
  }, "/ engineer"))), /*#__PURE__*/React.createElement("nav", {
    className: "nav-links",
    ref: navRef
  }, links.map(([id, label]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: `#${id}`,
    className: active === id ? "active" : "",
    "aria-current": active === id ? "true" : undefined
  }, label))), /*#__PURE__*/React.createElement("div", {
    className: "top-actions"
  }, /*#__PURE__*/React.createElement("a", {
    className: "icon-btn",
    href: "https://github.com/HighviewOne",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "GitHub"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "github"
  })), /*#__PURE__*/React.createElement("a", {
    className: "icon-btn",
    href: "https://www.linkedin.com/in/michaelaltamirano/",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "LinkedIn"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "linkedin"
  })), /*#__PURE__*/React.createElement("a", {
    className: "btn-primary",
    href: "assets/documents/Michael_Altamirano_Resume.pdf",
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Resume ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow",
    size: 14
  })))));
}

/* ----- Rotator --------------------------------------------------- */
function Rotator({
  words
}) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState(words[0]);
  const [phase, setPhase] = useState("typing");
  const [still] = useState(prefersReducedMotion);
  useEffect(() => {
    if (still) return;
    let timer;
    const target = words[idx];
    if (phase === "typing") {
      if (text.length < target.length) {
        timer = setTimeout(() => setText(target.slice(0, text.length + 1)), 60);
      } else {
        timer = setTimeout(() => setPhase("deleting"), 1800);
      }
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timer = setTimeout(() => setText(target.slice(0, text.length - 1)), 32);
      } else {
        const nextIdx = (idx + 1) % words.length;
        setIdx(nextIdx);
        setPhase("typing");
      }
    }
    return () => clearTimeout(timer);
  }, [text, phase, idx, words, still]);
  return /*#__PURE__*/React.createElement("span", {
    className: "rotator",
    "aria-hidden": "true"
  }, text || " ");
}

/* ----- Hero ------------------------------------------------------- */
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    className: "hero",
    id: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "Open to opportunities \xB7 Los Angeles \xB7 U.S. Citizen"), /*#__PURE__*/React.createElement("h1", null, "Senior engineer", /*#__PURE__*/React.createElement("br", null), "shipping reliable\xA0", /*#__PURE__*/React.createElement("span", {
    className: "sr-only"
  }, window.ROTATOR[0]), /*#__PURE__*/React.createElement(Rotator, {
    words: window.ROTATOR
  })), /*#__PURE__*/React.createElement("p", {
    className: "hero-lede"
  }, "30+ years building things that don't fall over, from ", /*#__PURE__*/React.createElement("strong", null, "NASA's Deep Space Network"), " to a ", /*#__PURE__*/React.createElement("strong", null, "1,000-server fleet at DirecTV"), ", to ", /*#__PURE__*/React.createElement("strong", null, "FAA airspace modernization"), " today. Now closing the loop with cloud-native and ML-aware infrastructure."), /*#__PURE__*/React.createElement("div", {
    className: "hero-actions"
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn-primary",
    href: "assets/documents/Michael_Altamirano_Resume.pdf",
    download: true
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "download",
    size: 14
  }), " Download Resume"), /*#__PURE__*/React.createElement("a", {
    className: "btn-ghost",
    href: "#contact"
  }, "Get in touch")), /*#__PURE__*/React.createElement("div", {
    className: "stat-band"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-num"
  }, "30", /*#__PURE__*/React.createElement("span", {
    className: "suffix"
  }, "+ yrs")), /*#__PURE__*/React.createElement("div", {
    className: "stat-label"
  }, "Building reliable systems")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-num"
  }, "1,000", /*#__PURE__*/React.createElement("span", {
    className: "suffix"
  }, "+")), /*#__PURE__*/React.createElement("div", {
    className: "stat-label"
  }, "Server fleet (DirecTV)")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-num"
  }, "21", /*#__PURE__*/React.createElement("span", {
    className: "suffix"
  }, "M")), /*#__PURE__*/React.createElement("div", {
    className: "stat-label"
  }, "Set-top box subscribers (DirecTV)")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-num"
  }, "FAA"), /*#__PURE__*/React.createElement("div", {
    className: "stat-label"
  }, "Airspace modernization \xB7 current")))));
}

/* ----- About ----------------------------------------------------- */
function About() {
  return /*#__PURE__*/React.createElement("section", {
    id: "about"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-label"
  }, "About"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Depth, judgment, and a long memory for what breaks."))), /*#__PURE__*/React.createElement("div", {
    className: "about-grid"
  }, /*#__PURE__*/React.createElement("dl", {
    className: "about-meta"
  }, /*#__PURE__*/React.createElement("dt", null, "Based"), /*#__PURE__*/React.createElement("dd", null, "Los Angeles, CA"), /*#__PURE__*/React.createElement("dt", null, "Status"), /*#__PURE__*/React.createElement("dd", null, "U.S. Citizen \xB7 Open to opportunities"), /*#__PURE__*/React.createElement("dt", null, "Currently"), /*#__PURE__*/React.createElement("dd", null, "Electronics Engineer, Leidos (FAA)"), /*#__PURE__*/React.createElement("dt", null, "Focus"), /*#__PURE__*/React.createElement("dd", null, "SRE \xB7 Platforms \xB7 ML systems")), /*#__PURE__*/React.createElement("div", {
    className: "about-prose"
  }, /*#__PURE__*/React.createElement("p", null, "I'm a Systems / Reliability Engineer with 30+ years of experience and the kind of background that's hard to manufacture. I started on NASA's Deep Space Network, spent 12 years validating power semiconductors at International Rectifier / Infineon, then 12+ years at DirecTV, the last eight running a 1,000-server fleet for VOD and streaming."), /*#__PURE__*/React.createElement("p", null, "Today, I'm at Leidos supporting ", /*#__PURE__*/React.createElement("strong", null, "FAA National Airspace System modernization"), ". I design system integration packages for FAA communications, radar automation, control and monitoring, and weather equipment across the Western Service Area. Current work includes NEXCOM Radios, Air-to-Ground Protocol Converters, and Airport Cable Loops."), /*#__PURE__*/React.createElement("p", null, "Across all of it, the through-line is the same: rigorous testing, a healthy fear of single points of failure, and clean handoffs to whoever runs it next. I bring depth where the system is unforgiving, and I'm actively extending that depth into modern data and ML platforms."), /*#__PURE__*/React.createElement("div", {
    className: "now-card"
  }, /*#__PURE__*/React.createElement("h3", null, "Currently building"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "FAA NAS modernization at Leidos: NEXCOM radios, A/G protocol converters, cable loops"), /*#__PURE__*/React.createElement("li", null, "SoCal NOD Tracker: daily foreclosure-filing pipeline on GCP (BigQuery, dbt, Terraform)"), /*#__PURE__*/React.createElement("li", null, "Peer reviewer for ML Zoomcamp 2025 & AI Dev Tools Zoomcamp 2025")))))));
}

/* ----- Career arc ------------------------------------------------- */
function CareerArc() {
  const [active, setActive] = useState("leidos");
  return /*#__PURE__*/React.createElement("section", {
    id: "work"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-label"
  }, "Work"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Three decades, one arc."), /*#__PURE__*/React.createElement("p", {
    className: "section-kicker"
  }, "Select a year to see what I was doing."))), /*#__PURE__*/React.createElement("div", {
    className: "arc"
  }, /*#__PURE__*/React.createElement("div", {
    className: "arc-track"
  }, /*#__PURE__*/React.createElement("div", {
    className: "arc-line"
  }), window.ARC_NODES.map(n => /*#__PURE__*/React.createElement("button", {
    key: n.id,
    type: "button",
    className: "arc-node" + (active === n.id ? " active" : ""),
    "aria-pressed": active === n.id,
    onClick: () => setActive(n.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "arc-year"
  }, n.year), /*#__PURE__*/React.createElement("span", {
    className: "arc-dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "arc-name"
  }, n.short)))), /*#__PURE__*/React.createElement("div", {
    "aria-live": "polite"
  }, window.ARC_NODES.map(node => /*#__PURE__*/React.createElement("div", {
    className: "arc-detail",
    key: node.id,
    hidden: node.id !== active
  }, /*#__PURE__*/React.createElement("div", {
    className: "arc-detail-meta"
  }, /*#__PURE__*/React.createElement("div", {
    className: "role"
  }, node.role), /*#__PURE__*/React.createElement("div", {
    className: "span"
  }, node.span), /*#__PURE__*/React.createElement("div", {
    className: "loc"
  }, node.loc)), /*#__PURE__*/React.createElement("div", {
    className: "arc-detail-body"
  }, /*#__PURE__*/React.createElement("h3", null, node.company), /*#__PURE__*/React.createElement("p", {
    className: "summary"
  }, node.headline), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--ink-3)",
      fontSize: 13,
      marginBottom: 14
    }
  }, node.summary), /*#__PURE__*/React.createElement("ul", null, node.bullets.map((b, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, b))))))))));
}

/* ----- Projects --------------------------------------------------- */
function Projects() {
  const [filter, setFilter] = useState("all");
  const counts = useMemo(() => {
    const c = {
      all: window.PROJECTS.length
    };
    window.PROJECT_FILTERS.forEach(f => {
      if (f.id === "all") return;
      c[f.id] = window.PROJECTS.filter(p => p.domains.includes(f.id)).length;
    });
    return c;
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    id: "projects"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-label"
  }, "Projects"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Things I've shipped."))), /*#__PURE__*/React.createElement("div", {
    className: "proj-toolbar"
  }, window.PROJECT_FILTERS.map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    type: "button",
    className: "chip" + (filter === f.id ? " active" : ""),
    "aria-pressed": filter === f.id,
    onClick: () => setFilter(f.id)
  }, f.label, " ", /*#__PURE__*/React.createElement("span", {
    className: "count"
  }, counts[f.id] || 0)))), /*#__PURE__*/React.createElement("div", {
    className: "proj-grid"
  }, window.PROJECTS.map(p => {
    const visible = filter === "all" || p.domains.includes(filter);
    return /*#__PURE__*/React.createElement("article", {
      key: p.id,
      className: "proj-card" + (p.featured ? " featured" : "") + (p.image ? " has-image" : "") + (visible ? "" : " hidden")
    }, p.image && /*#__PURE__*/React.createElement("a", {
      className: "proj-photo",
      href: p.image.full,
      target: "_blank",
      rel: "noopener noreferrer"
    }, /*#__PURE__*/React.createElement("img", {
      src: p.image.thumb,
      alt: p.image.alt,
      width: "140",
      height: "188",
      loading: "lazy"
    })), /*#__PURE__*/React.createElement("h3", null, p.title), /*#__PURE__*/React.createElement("p", {
      className: "summary"
    }, p.summary), /*#__PURE__*/React.createElement("div", {
      className: "proj-tags"
    }, p.tags.map(t => /*#__PURE__*/React.createElement("span", {
      key: t
    }, t))), p.links && /*#__PURE__*/React.createElement("div", {
      className: "foot"
    }, p.links.map(l => /*#__PURE__*/React.createElement("a", {
      key: l.href,
      href: l.href,
      target: "_blank",
      rel: "noopener noreferrer"
    }, l.label, " ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrow",
      size: 12
    })))));
  }))));
}

/* ----- Skills ----------------------------------------------------- */
function Skills() {
  return /*#__PURE__*/React.createElement("section", {
    id: "skills"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-label"
  }, "Skills"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Range, with depth where it matters."))), /*#__PURE__*/React.createElement("div", {
    className: "skills-matrix"
  }, window.SKILLS.map(g => /*#__PURE__*/React.createElement("div", {
    className: "skill-cell",
    key: g.title
  }, /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement("span", {
    className: "icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: g.icon,
    size: 12
  })), g.title), g.items.map(it => /*#__PURE__*/React.createElement("div", {
    className: "row",
    key: it.name
  }, /*#__PURE__*/React.createElement("span", {
    className: "name"
  }, it.name), /*#__PURE__*/React.createElement("span", {
    className: "level"
  }, it.level))))))));
}

/* ----- Education ------------------------------------------------- */
function Education() {
  return /*#__PURE__*/React.createElement("section", {
    id: "education"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-label"
  }, "Education"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Two masters. Two bachelors. Always learning."))), /*#__PURE__*/React.createElement("div", {
    className: "edu-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "edu-list"
  }, window.EDUCATION.map(e => {
    const content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "yr"
    }, e.yr), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "deg"
    }, e.deg), /*#__PURE__*/React.createElement("div", {
      className: "school"
    }, e.school)));
    return e.href ? /*#__PURE__*/React.createElement("a", {
      className: "edu-row",
      key: e.deg + e.yr,
      href: e.href,
      target: "_blank",
      rel: "noopener noreferrer"
    }, content, /*#__PURE__*/React.createElement(Icon, {
      name: "arrow",
      size: 14
    })) : /*#__PURE__*/React.createElement("div", {
      className: "edu-row",
      key: e.deg + e.yr
    }, content);
  })), /*#__PURE__*/React.createElement("div", {
    className: "edu-list"
  }, window.RECENT_LEARNING.map(e => {
    const content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "yr"
    }, e.yr), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "deg"
    }, e.deg), /*#__PURE__*/React.createElement("div", {
      className: "school"
    }, e.school)));
    return e.href ? /*#__PURE__*/React.createElement("a", {
      className: "edu-row",
      key: e.deg,
      href: e.href,
      target: "_blank",
      rel: "noopener noreferrer"
    }, content, /*#__PURE__*/React.createElement(Icon, {
      name: "arrow",
      size: 14
    })) : /*#__PURE__*/React.createElement("div", {
      className: "edu-row",
      key: e.deg
    }, content);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 56
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "subsection-label"
  }, "Certifications"), /*#__PURE__*/React.createElement("div", {
    className: "cert-grid"
  }, window.CERTS.map(c => {
    const inner = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "cert-thumb"
    }, c.img ? /*#__PURE__*/React.createElement("img", {
      src: c.img,
      alt: "",
      loading: "lazy"
    }) : /*#__PURE__*/React.createElement("div", {
      className: "cert-pdf"
    }, "PDF")), /*#__PURE__*/React.createElement("div", {
      className: "label"
    }, c.label));
    return c.href ? /*#__PURE__*/React.createElement("a", {
      className: "cert-card",
      key: c.label,
      href: c.href,
      target: "_blank",
      rel: "noopener noreferrer"
    }, inner) : /*#__PURE__*/React.createElement("div", {
      className: "cert-card",
      key: c.label
    }, inner);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "subsection-label"
  }, "Endorsements"), /*#__PURE__*/React.createElement("div", {
    className: "doc-links"
  }, window.DOCUMENTS.map(d => /*#__PURE__*/React.createElement("a", {
    key: d.label,
    href: d.href,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "doc-link"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "doc",
    size: 13
  }), d.label))))));
}

/* ----- Contact --------------------------------------------------- */
function Contact() {
  return /*#__PURE__*/React.createElement("section", {
    id: "contact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-label"
  }, "Contact"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, "Let's build something reliable."))), /*#__PURE__*/React.createElement("div", {
    className: "contact-card"
  }, /*#__PURE__*/React.createElement("h3", null, "Open to senior roles", /*#__PURE__*/React.createElement("br", null), "and federal contract work."), /*#__PURE__*/React.createElement("p", null, "SRE, platform / infrastructure, systems engineering, electronics engineering, or ML-platform-adjacent. On-site Los Angeles, hybrid, or remote."), /*#__PURE__*/React.createElement("div", {
    className: "contact-actions"
  }, /*#__PURE__*/React.createElement("a", {
    className: "btn-primary",
    href: "mailto:mikealtamirano@yahoo.com"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 14
  }), " mikealtamirano@yahoo.com"), /*#__PURE__*/React.createElement("a", {
    className: "btn-ghost",
    href: "https://www.linkedin.com/in/michaelaltamirano/",
    target: "_blank",
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "linkedin",
    size: 14
  }), " LinkedIn"), /*#__PURE__*/React.createElement("a", {
    className: "btn-ghost",
    href: "https://github.com/HighviewOne",
    target: "_blank",
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "github",
    size: 14
  }), " GitHub")), /*#__PURE__*/React.createElement("div", {
    className: "contact-meta"
  }, /*#__PURE__*/React.createElement("span", null, "Los Angeles, CA"), /*#__PURE__*/React.createElement("span", null, "U.S. Citizen"), /*#__PURE__*/React.createElement("span", null, "Public Trust (FAA)")))));
}

/* ----- Footer ---------------------------------------------------- */
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "site-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container footer-inner"
  }, /*#__PURE__*/React.createElement("div", null, "\xA9 ", window.BUILD_DATE.split(" ").pop(), " Michael Altamirano"), /*#__PURE__*/React.createElement("div", null, "Last updated \xB7 ", window.BUILD_DATE)));
}
Object.assign(window, {
  Topbar,
  Hero,
  About,
  CareerArc,
  Projects,
  Skills,
  Education,
  Contact,
  Footer
});