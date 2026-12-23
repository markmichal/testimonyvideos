(function () {
  var data = window.TESTIMONIES;
  var $ = function (id) { return document.getElementById(id); };
  var topic = "", openItem = null;

  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function clock(s) { return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function spoken(s) { return Math.floor(s / 60) + " minutes " + (s % 60) + " seconds"; }
  function slug(v) { return v.name.toLowerCase().replace(/'s?(?=\s|$)/g, "").replace(/ story$/, "").replace(/[^a-z0-9]+/g, "-"); }
  function plain(t) { return t.toLowerCase().replace(/[\u2018\u2019]/g, "'"); }

  /* Where a video plays from: YouTube once it's posted, the Google Drive file until then. */
  function onDrive(v) { return !v.id && !!v.drive; }
  function player(v, byHand) {
    if (onDrive(v)) return "https://drive.google.com/file/d/" + v.drive + "/preview";
    return "https://www.youtube-nocookie.com/embed/" + v.id + "?rel=0&playsinline=1" + (byHand ? "&autoplay=1" : "");
  }

  /* The copy button, or when it will be posted. No link to pass around until it's on YouTube. */
  function linkOrWait(v) {
    if (!v.id) return make("span", "wait", "Will be posted on YouTube " + (v.month ? "in " + v.month : "soon"));
    var copy = make("button", "", "Copy YouTube link");
    copy.type = "button";
    copy.setAttribute("aria-label", "Copy YouTube link for " + v.name);
    copy.onclick = function () { copyLink(v); };
    return copy;
  }

  /* One video: picture, Shorts if it has any, name, blurb, buttons */
  function build(v, tag) {
    var li = make(tag, "item");
    li.video = v;
    var play = make("button", "play");
    play.type = "button";
    play.setAttribute("aria-label", "Play " + v.name + (v.line ? ", " + v.line : "") + ", " + spoken(v.secs));
    var img = make("img");
    img.src = "thumbs/" + (v.thumb || v.id) + ".jpg";
    img.alt = "";
    img.width = 960; img.height = 540;
    if (tag === "li") img.loading = "lazy";
    play.append(img);
    play.onclick = function () { open(li, true); };

    var go = make("span", "go", clock(v.secs));
    go.setAttribute("aria-hidden", "true");
    play.append(go);
    if (v.button === "top-right") play.classList.add("top-right");
    li.append(play);
    if (v.shorts) li.append(strip(li, v));
    li.append(make(tag === "li" ? "h3" : "h2", "name", (v.pick ? "** " : "") + v.name));
    if (v.about) li.append(make("p", "about", v.about));
    if (v.note) li.append(make("p", "about note", v.note));

    var acts = make("div", "acts");
    acts.append(linkOrWait(v));
    li.append(acts);
    return li;
  }

  /* Small vertical clips under a story's video. Click one and it plays big, where the video was. */
  function strip(li, v) {
    var row = make("div", "strip");
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "Shorts from " + v.name);
    v.shorts.forEach(function (s) {
      var b = make("button");
      b.type = "button";
      b.title = s.name + " (" + clock(s.secs) + ")";
      b.setAttribute("aria-label", "Play the Short " + s.name + ", " + s.secs + " seconds");
      var img = make("img");
      img.src = "thumbs/" + (s.thumb || s.id) + ".jpg"; img.alt = ""; img.width = 360; img.height = 640; img.loading = "lazy";
      b.append(img);
      b.onclick = function () { open(li, true, b); };
      b.short = s;
      row.append(b);
    });
    return row;
  }

  /* Plays right where it is. Only one video is open at a time. "tile" is the Short that was clicked, or nothing. */
  function open(li, byHand, tile) {
    if (openItem) close(openItem);
    var v = li.video, s = tile && tile.short, now = s || v;
    var frame = make("div", "frame" + (s ? " tall" : ""));
    var f;
    if (now.file) {
      f = make("video");
      f.src = now.file; f.poster = "thumbs/" + now.thumb + ".jpg";
      f.controls = true; f.setAttribute("controlsList", "nodownload"); f.playsInline = true; f.autoplay = !!byHand;
      f.setAttribute("aria-label", now.name);
    } else {
      f = make("iframe");
      f.src = player(now, byHand);
      f.title = now.name;
      f.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
    }
    frame.append(f);
    li.querySelector(".play").hidden = true;
    li.querySelector(".play").style.display = "none";
    li.prepend(frame);
    li.classList.add("open");

    var acts = li.querySelector(".acts");
    if (s) {
      li.classList.add("on-short");
      tile.setAttribute("aria-current", "true");
      acts = make("div", "acts extra");
      acts.append(linkOrWait(s));
      var full = make("button", "", "Watch the full story");
      full.type = "button";
      full.onclick = function () { open(li, true); };
      acts.append(full);
      li.append(make("p", "name extra", s.name), make("p", "about extra", "A Short from " + v.name), acts);
    } else if (v.id) {
      var yt = make("a", "extra", "Watch on YouTube");
      yt.href = "https://youtu.be/" + v.id; yt.target = "_blank"; yt.rel = "noopener";
      acts.append(yt);
    }
    var x = make("button", "extra", "Close video");
    x.type = "button";
    x.onclick = function () { close(li); (tile || li.querySelector(".play")).focus(); };
    acts.append(x);
    openItem = li;
    f.focus({ preventScroll: true });
    var r = li.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) li.scrollIntoView({ block: "start" });
  }
  function close(li) {
    li.querySelector(".frame").remove();
    li.querySelectorAll(".extra").forEach(function (e) { e.remove(); });
    li.querySelector(".play").hidden = false;
    li.querySelector(".play").style.display = "";
    li.classList.remove("open", "on-short");
    li.querySelectorAll("[aria-current]").forEach(function (e) { e.removeAttribute("aria-current"); });
    openItem = null;
  }

  var timer;
  function say(text) {
    $("said").textContent = text;
    $("said").classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(function () { $("said").classList.remove("on"); }, 3500);
  }
  function copyLink(v) {
    var url = "https://youtu.be/" + v.id;
    var failed = function () { say("Could not copy. The link is " + url); };
    if (!navigator.clipboard) return failed();
    navigator.clipboard.writeText(url).then(function () { say("YouTube link copied: " + v.name); }, failed);
  }

  function matches(v, words) {
    if (topic === "quick") { if (v.secs >= 180) return false; }
    else if (topic && v.topics.indexOf(topic) < 0) return false;
    if (!words.length) return true;
    var hay = plain([v.name, v.line, v.about, v.event].concat(v.topics.map(function (t) { return data.topics[t] + " " + (data.alsoFind[t] || ""); })).join(" "));
    return words.every(function (w) { return hay.indexOf(w) >= 0; });
  }

  function draw() {
    if (openItem) { if ($("newest").contains(openItem)) close(openItem); else openItem = null; }
    var words = plain($("q").value).split(/\s+/).filter(Boolean);
    var looking = !!(topic || words.length), n = 0;
    var list = $("list");
    list.textContent = "";

    data.events.forEach(function (g) {
      var found = g.videos.filter(function (v) {
        /* The newest video is already at the top, so it only joins the list during a search. */
        return (looking || v.name !== data.newest) && matches(v, words);
      });
      if (!found.length) return;
      n += found.length;
      var s = make("section", "event");
      var h = make("h2", "", g.title);
      var ul = make("ul", "grid");
      found.forEach(function (v) { ul.append(build(v, "li")); });
      s.append(h, ul);
      list.append(s);
    });

    document.body.classList.toggle("looking", looking);
    var count = $("count");
    count.hidden = !looking;
    count.textContent = looking ? (n === 0 ? "No videos match that." : n === 1 ? "1 video" : n + " videos") : "";
    if (looking) {
      var b = make("button", "", "Show all videos");
      b.type = "button";
      b.onclick = function () { topic = ""; $("q").value = ""; mark(); draw(); $("q").focus(); };
      count.append(b);
      if (!n) list.append(make("p", "none", "Try one word, like hope or school, or pick a topic above."));
    }
  }

  function mark() {
    document.querySelectorAll("#topics button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.value === topic));
    });
  }

  data.events.forEach(function (e) { e.videos.forEach(function (v) { v.event = e.title; }); });

  Object.keys(data.topics).concat("quick").forEach(function (key) {
    var b = make("button", "", data.topics[key] || "Under 3 minutes");
    b.type = "button"; b.value = key;
    b.onclick = function () { topic = topic === key ? "" : key; mark(); draw(); };
    $("topics").append(b);
  });
  mark();
  $("q").addEventListener("input", draw);

  data.events.forEach(function (e) {
    e.videos.forEach(function (v) {
      if (v.name !== data.newest) return;
      $("newest").append(make("p", "label", "Newest video, " + e.title), build(v, "article"));
    });
  });
  draw();

  /* A link like .../testimonyvideos/#sawyer opens the page at that story. */
  function fromAddress() {
    var want = decodeURIComponent(location.hash.slice(1));
    if (!want || want === "stories") return;
    document.querySelectorAll(".item").forEach(function (li) { if (slug(li.video) === want) open(li, false); });
  }
  addEventListener("hashchange", fromAddress);
  fromAddress();
})();
