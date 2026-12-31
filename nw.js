/* nw.js — BUILT 2026-09-29 · nw-js-4r (2026-12-04: Tell your story + Papers closed & sold in the menu) · nw-js-4p (2026-11-15 ads-everywhere-1a: AdHotBox house.js on every page) · nw-js-4o (2026-11-04 Legal in the menu, apps.js v1g; 4n 2026-10-16 apps.js v1f: Obituaries + All sections; 4m Privacy in the footer; 4l trophy on the Contests menu link; 4k "truck is here now" bar; 4j Contests; 4i apps-1d students ad; 4h contributors; 4g apps-1b video icon; 4f phones: loads apps.js icon grid + text ads, removes ad boxes; 4e wordmark NEWSWEED.COM in truck lettering, dark blue; favicon; 4d footer "About & contact"; 4c motto per Mark 29 Sep: "News reported with respect for the weed audience, and for all."; 4b Mark: truck OFF the header, back to the Volume ear; Volume 6 · No. = day of year;
   "Online since 2010 · In print since 2022"; special-announcement bar kept; Events; Travel & Nomads)
   was nw-js-4a (truck ear), nw-js-3a (dramatic masthead: Volume, live clock, AI term ear; 2-row nav)
   Shared by every Newsweed page:
     - the masthead, nav and footer (one copy here, so every page matches)
     - small helpers (NW.esc, NW.ago, NW.get)
     - every email opt-in form marked <form data-subscribe="source">
   A page puts <div id="nw-top"></div> at the top and <div id="nw-foot"></div> at the bottom. */

(function () {
  // Row 1: the big desks. Row 2: every section (the more pages, the more room for advertisers).
  var NAV = [
    ["/", "Home"],
    ["/states.html", "50 States"],
    ["/#markets", "Markets"],
    ["/#world", "World"],
    ["/corruptmen.html", "CorruptMen", "cm"],
    ["/dui.html", "Crime & DUI"],
    ["/legal.html", "Legal"],
    ["/classifieds.html", "Classifieds"],
    ["/obituaries.html", "Obituaries"],
    ["/events.html", "Events"],
    ["/contests.html", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.5 4h9v5a4.5 4.5 0 0 1-9 0z\"/><path d=\"M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z\"/></svg> Contests", "contestlink"],
    ["/chat.html", "Chat room"]
  ];
  var NAV2 = [
    ["/travel.html", "Travel & Nomads"],
    ["/family.html", "Family & Lacrosse"],
    ["/farm.html", "Farm & Garden"],
    ["/college.html", "Schools & Colleges"],
    ["/books.html", "Books & Libraries"],
    ["/movies.html", "Movies & Entertainment"],   // 2026-11-20 movies-1a; icon removed from the menu (Mark: 'that icon is terrible for movies and it messes up the heading')
    ["/arts.html", "Arts & Music"],
    ["/gambling.html", "Gambling"],
    ["/where.html", "Where it meets"],
    ["/dating.html", "Dating"],
    ["/writer.html?w=luis-orozco", "Medellín desk"],
    ["/writer.html", "Contributors"],
    ["/smoker.html", "Smoker of the Month"],     // 2026-12-26 smoker-1a
    ["/story.html", "Tell your story"],          // 2026-12-04 story-1a
    ["/papers.html", "Papers closed & sold"],    // 2026-12-04 papers-1a
    ["/#tribal", "Tribal nations"],
    ["/archive.html", "Archive"],
    ["/advertise.html", "Advertise"],
    ["/suggestions.html", "Suggestions"],
    ["/sections.html", "All sections"]
  ];
  // Mark, 29 Sep 2026: "The volume should actually be 6, since we first printed in 2022 and we have been
  // around online since 2010." Newspaper style: the VOLUME is the year of publication (Volume 6 in 2026,
  // Volume 7 from January 1, 2027) and the NUMBER is the day's issue (the day of the year), new every day.
  var VOLUME_2026 = 6;

  function nyNow() { return new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" })); }
  function volume() { return VOLUME_2026 + (nyNow().getFullYear() - 2026); }
  function issue() {
    var n = nyNow();
    return Math.floor((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(n.getFullYear(), 0, 1)) / 86400000) + 1;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(String(u || "")) ? String(u) : "#"; }
  function ago(iso) {
    if (!iso) return "";
    var t = Date.parse(iso); if (isNaN(t)) return "";
    var m = Math.floor((Date.now() - t) / 60000);
    if (m < 1) return "just now";
    if (m < 60) return m + "m ago";
    var h = Math.floor(m / 60);
    if (h < 24) return h + "h ago";
    var d = Math.floor(h / 24);
    return d === 1 ? "yesterday" : d + "d ago";
  }
  function stamp(iso) {
    var d = new Date(iso); if (isNaN(d)) return "";
    return d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  }
  function get(url) {
    return fetch(url, { credentials: "same-origin" }).then(function (r) { return r.json(); });
  }
  function post(url, body) {
    return fetch(url, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); });
  }

  var LOGO = '<svg viewBox="48 28 258 192" aria-hidden="true"><defs><linearGradient id="nwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2470"/><stop offset=".55" stop-color="#1a8a6e"/><stop offset="1" stop-color="#00a651"/></linearGradient></defs>'
    + '<path d="M70 170V95a45 45 0 0 1 90 0v75" fill="none" stroke="url(#nwg)" stroke-width="22" stroke-linecap="round"/>'
    + '<path d="M175 90v80a27 27 0 0 0 54 0V90" fill="none" stroke="#00a651" stroke-width="22" stroke-linecap="round"/>'
    + '<path d="M229 90v80a27 27 0 0 0 54 0V90" fill="none" stroke="#00a651" stroke-width="22" stroke-linecap="round"/></svg>';

  // The truck-sign lettering (Archivo Black) and the favicon, added once here so every page gets them.
  (function headExtras() {
    var h = document.head;
    function link(attrs) { var l = document.createElement("link"); for (var k in attrs) l.setAttribute(k, attrs[k]); h.appendChild(l); }
    if (!document.querySelector('link[href*="Archivo+Black"]')) link({ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap" });
    if (!document.querySelector('link[rel="icon"]')) {
      link({ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" });
      link({ rel: "icon", href: "/favicon-32.png", sizes: "32x32", type: "image/png" });
      link({ rel: "apple-touch-icon", href: "/apple-touch-icon.png" });
    }
  })();

  function header() {
    var el = document.getElementById("nw-top");
    if (!el) return;
    var here = location.pathname.replace(/index\.html$/, "");
    var today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "America/New_York" });
    var vol = volume(), no = issue();
    function links(list) {
      return list.map(function (n) {
        var cur = n[0] === here ? ' aria-current="page"' : "";
        return '<a href="' + n[0] + '"' + cur + (n[2] ? ' class="' + n[2] + '"' : "") + ">" + n[1] + "</a>";
      }).join("");
    }
    el.innerHTML =
      '<div class="util"><div class="wrap"><span>Newsweed · Online since 2010 · In print since 2022 · New York · Medellín</span>'
      + '<span class="sale"><b>This brand is for sale: $900,000</b> · <a href="https://wallstdomains.com/domain/newsweed.com" rel="noopener">acquisition details</a></span></div></div>'
      + '<div class="wrap"><header class="mast">'
      +   '<a class="ear ai" href="/ai.html" id="aiEar"><span class="k">AI term of the day</span><b id="aiTerm">…</b><span class="def" id="aiDef"></span></a>'
      +   '<div class="center"><a class="brand" href="/" aria-label="Newsweed home">' + LOGO
      +     '<span class="word">NEWSWEED<span class="com">.COM</span></span></a>'
      +     '<div class="motto">News reported with respect for the weed audience, and for all.</div></div>'
      +   '<div class="ear right"><span class="k">Today\'s edition</span><div class="vol">Volume ' + vol + '</div>'
      +     '<div class="zone" style="font:600 12px var(--mono);color:var(--ink2)">No. ' + no + '</div>'
      +     '<div class="clock" id="nwClock">&nbsp;</div><div class="zone">New York time</div></div>'
      + '</header></div>'
      + '<div class="edition"><div class="wrap"><span>' + esc(today) + '</span>'
      +   '<span class="red">Vol. ' + vol + ' · No. ' + no + ' · Daily edition</span>'
      +   '<span>Every edition archived · <a href="/archive.html">past editions</a></span></div></div>'
      + '<div id="nwAnnounce"></div>'
      + '<nav class="main" aria-label="Sections"><div class="wrap">' + links(NAV) + '</div><div class="wrap navrow2">' + links(NAV2) + "</div></nav>";

    // "The Newsweed truck is here now, open to all": only when Mark switches it on (tips-admin), until it expires.
    get("/api/travel?now=1").then(function (d) {
      var n = d && d.now;
      if (!n) return;
      var bar = document.createElement("div");
      bar.className = "truckhere";
      bar.innerHTML = '<div class="wrap"><b>The Newsweed truck is here</b><span>' + esc(n.place) + ", " + esc(n.state) + (n.spot ? " · " + esc(n.spot) : "")
        + " · until " + esc(new Date(n.until).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })) + " · " + esc(n.note) + '</span><a href="/travel.html#here">Details →</a></div>';
      var a = document.getElementById("nwAnnounce"); if (a) a.parentNode.insertBefore(bar, a);
    }).catch(function () {});

    // The special announcement, set from tips-admin.html. Hidden when there is none.
    get("/api/announce").then(function (d) {
      var a = d && d.announcement;
      if (!a) return;
      var link = a.link && /^(https?:\/\/|\/)/.test(a.link) ? a.link : "";
      document.getElementById("nwAnnounce").innerHTML = '<div class="announce" role="status"><div class="wrap"><b>Special announcement</b><span>' + esc(a.text) + '</span>'
        + (link ? '<a href="' + esc(link) + '">Details →</a>' : "") + '</div></div>';
    }).catch(function () {});

    function tick() {
      var c = document.getElementById("nwClock");
      if (c) c.textContent = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: "America/New_York" }) + " ET";
    }
    tick(); setInterval(tick, 1000);

    function showTerm() {
      var t = window.NW_AI.today();
      document.getElementById("aiTerm").textContent = t.term;
      document.getElementById("aiDef").textContent = t.short;
      document.getElementById("aiEar").href = "/ai.html#" + t.slug;
    }
    if (window.NW_AI) showTerm();
    else {
      var s = document.createElement("script");
      s.src = "/ai-terms.js?v=1a";
      s.onload = showTerm;
      document.head.appendChild(s);
    }
  }

  function footer() {
    var el = document.getElementById("nw-foot");
    if (!el) return;
    var build = el.getAttribute("data-build") || "";
    el.innerHTML =
      '<footer class="site"><div class="wrap">'
      + '<div class="fnav">' + NAV.concat(NAV2).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("")
      + '<a href="/newsroom.html">Newsroom &amp; tips</a><a href="/ai.html">AI glossary</a>'
      + '<a href="/editor.html">About &amp; contact</a><a href="/privacy.html">Privacy</a><a href="https://marknejmeh.substack.com" target="_blank" rel="noopener">Mark\'s Substack</a></div>'
      + "<p><b>How we report.</b> Newsweed serves the cannabis-aware audience and the general public with respect. "
      + "We do not promote or put down anyone who uses cannabis, and we never promote the use of alcohol or any drug. "
      + "On health we report published results, medical and holistic, not hype. Headlines from other outlets link to "
      + "the original publisher. Nothing here is medical, legal or investment advice.</p>"
      + '<p><b>Disclosure.</b> Newsweed.com is published by <a href="/editor.html">Mark Nejmeh</a>, who is the plaintiff in '
      + '<i>Nejmeh v. Theriva Biologics, Inc.</i>, No. 3:26-cv-00705 (D. Nev.) (<a href="https://nejmehvstheriva.com" rel="noopener">the filings</a>), '
      + "and holds shares of Theriva Biologics. He also runs Warrant Wire, JobCreation.us, WiseSleuth, ACHplug and AdHotBox, which are promoted on this site.</p>"
      + '<div class="forsale" id="acquire"><b>Newsweed.com is for sale: $900,000.</b> The site keeps publishing while it is listed. '
      + 'Serious inquiries: <a href="tel:+17329953914">732-995-3914</a> · '
      + '<a href="mailto:realroofers@gmail.com?subject=Newsweed.com%20acquisition">realroofers@gmail.com</a> · '
      + '<a href="https://wallstdomains.com/domain/newsweed.com" rel="noopener">Newsweed on Wall St Domains</a>. A merger or partnership with an established media company would also be considered.</div>'
      + '<p class="stamp">© ' + new Date().getFullYear() + " Newsweed.com · " + esc(build) + "</p>"
      + "</div></footer>";
  }

  function subscribeForms() {
    var forms = document.querySelectorAll("form[data-subscribe]");
    Array.prototype.forEach.call(forms, function (form) {
      if (form.getAttribute("data-bound")) return;
      form.setAttribute("data-bound", "1");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = form.querySelector("input[type=email]");
        var consent = form.querySelector("input[name=consent]");
        var status = form.querySelector(".status");
        var btn = form.querySelector("button");
        status.className = "status";
        if (consent && !consent.checked) {
          status.textContent = "Please tick the box so we know you want our emails.";
          status.className = "status err";
          return;
        }
        var label = btn.textContent;
        btn.disabled = true; btn.textContent = "Signing up…"; status.textContent = "";
        post("/api/subscribe", { email: email.value.trim(), consent: true, source: form.getAttribute("data-subscribe") })
          .then(function (d) {
            if (d.success) {
              status.textContent = d.alreadySubscribed ? "You're already on the list. Thank you." : "You're in. The next Newsweed email comes to you.";
              form.reset();
            } else {
              status.textContent = d.error || "Something went wrong. Please try again.";
              status.className = "status err";
            }
          })
          .catch(function () { status.textContent = "Something went wrong. Please try again."; status.className = "status err"; })
          .then(function () { btn.disabled = false; btn.textContent = label; });
      });
    });
  }

  // Phones are icon driven (apps.js). The big ad boxes come off the page right now, before the
  // AdHotBox tag loads, so nobody is counted as seeing an ad that isn't shown; small text ads replace them.
  var phone = window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
  if (phone) Array.prototype.forEach.call(document.querySelectorAll(".ad"), function (el) { el.parentNode.removeChild(el); });
  var appsJs = document.createElement("script");
  appsJs.src = "/apps.js?v=1i";   /* 2026-11-22 goodsolar-1a tile; 1h domains */
  document.body.appendChild(appsJs);

  /* ads-between-stories-1a (15 Nov 2026, Mark: "in between stories as well like a real newspaper"): a one-line ad after
     every third story in a list (never after the last); house.js fills them. */
  function withAds(rows) {
    var out = [];
    rows.forEach(function (r, i) { out.push(r); if ((i + 1) % 3 === 0 && i < rows.length - 1) out.push('<li data-house-inline data-mini></li>'); });
    return out.join("");
  }
  function adsNow() { if (window.houseInline) window.houseInline(); else setTimeout(function () { if (window.houseInline) window.houseInline(); }, 1500); }
  window.NW = { phone: phone, esc: esc, safeUrl: safeUrl, ago: ago, stamp: stamp, get: get, post: post, subscribe: subscribeForms, volume: volume, issue: issue, withAds: withAds, adsNow: adsNow };
  header();
  footer();
  subscribeForms();
  /* ads-everywhere-1a (15 Nov 2026, Mark: "newsweed should have all our ads everywhere" / "throughout every section"):
     the AdHotBox ads on every page that loads nw.js - a space after every second section (every fourth long paragraph
     on a story page), paid AdHotBox placements first, our own logo ads as fill, plus the strip above the footer. */
  if (!document.querySelector('script[src*="adhotbox.com/house.js"]')) {
    var hj = document.createElement("script"); hj.src = "https://adhotbox.com/house.js"; hj.defer = true; document.body.appendChild(hj);
  }
})();
