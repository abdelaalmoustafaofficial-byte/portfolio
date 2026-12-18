/* Slots: each entry points at videos/<slot>.mp4 and videos/<slot>.jpg.
   To swap a video, drop new files in with the same slot names, or edit the entry here. */
(function () {
  var REELS = [
    {
      slot: "pier88",
      title: "PIER 88",
      desc: "Food and drink footage cut for a vertical feed: pacing, on-screen captions and sound.",
      len: "0:11"
    },
    {
      slot: "smokery",
      title: "THE SMOKERY",
      desc: "Ambience cut built on rhythm and colour, with Arabic on-screen text.",
      len: "0:11"
    },
    {
      slot: "soskin",
      title: "SOSKIN",
      desc: "Product reel: close-ups, Arabic captions and a clean brand look.",
      len: "0:11"
    },
    {
      slot: "amora",
      title: "AMORA",
      desc: "Product reveal with timed subtitles and a clean grade.",
      len: "0:10"
    },
    {
      slot: "amo-sample",
      title: "Brand sample \u00b7 AMO Studio",
      desc: "A 20-second brand sample: pacing, on-screen text and sound.",
      len: "0:20",
      rawTitle: true
    },
    {
      slot: "reel-5",
      title: "Real estate reel",
      desc: "Listing promo with Arabic typography, motion titles and a consistent frame.",
      len: "0:19"
    },
    {
      slot: "reel-6",
      title: "Property showcase",
      desc: "Project roundup with titles, transitions and a consistent brand frame.",
      len: "0:16"
    }
  ];

  var grid = document.getElementById("grid");
  var player = document.getElementById("player");
  var video = document.getElementById("playerVideo");
  var closeBtn = document.getElementById("playerClose");
  var titleEl = document.getElementById("playerTitle");
  var descEl = document.getElementById("playerDesc");
  var lastFocus = null;

  var PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

  REELS.forEach(function (reel) {
    var li = document.createElement("li");
    li.className = "card";

    if (reel.placeholder) {
      var ph = document.createElement("div");
      ph.className = "thumb ph";
      var phText = document.createElement("span");
      phText.className = "ph-text";
      phText.textContent = "New reel coming";
      ph.appendChild(phText);
      var phCap = document.createElement("p");
      phCap.className = "cap";
      phCap.innerHTML = "&nbsp;";
      li.appendChild(ph);
      li.appendChild(phCap);
      grid.appendChild(li);
      return;
    }

    var btn = document.createElement("button");
    btn.className = "thumb";
    btn.type = "button";
    btn.setAttribute("aria-label", "Play " + reel.title + ", " + reel.len);

    var img = document.createElement("img");
    img.src = "videos/" + reel.slot + ".jpg";
    img.alt = "";
    img.loading = "eager";
    img.decoding = "async";
    img.width = 720;
    img.height = 1280;

    var play = document.createElement("span");
    play.className = "play";
    play.innerHTML = PLAY_ICON;

    btn.appendChild(img);
    btn.appendChild(play);
    btn.addEventListener("click", function () { open(reel, btn); });

    var cap = document.createElement("p");
    cap.className = "cap";
    var name = document.createElement("b");
    name.textContent = reel.rawTitle ? reel.title : "Spec edit \u00b7 " + reel.title;
    cap.appendChild(name);
    cap.appendChild(document.createTextNode(reel.len));

    li.appendChild(btn);
    li.appendChild(cap);
    grid.appendChild(li);
  });

  var heroVisual = document.getElementById("heroVisual");
  if (heroVisual && REELS.some(function (r) { return !r.placeholder; })) {
    var featured = REELS.filter(function (r) { return !r.placeholder; })[0];
    var hb = document.createElement("button");
    hb.className = "thumb";
    hb.type = "button";
    hb.setAttribute("aria-label", "Play featured video: " + featured.title);
    var hi = document.createElement("img");
    hi.src = "videos/" + featured.slot + ".jpg";
    hi.alt = "";
    hi.width = 720;
    hi.height = 1280;
    var hp = document.createElement("span");
    hp.className = "play";
    hp.innerHTML = PLAY_ICON;
    hb.appendChild(hi);
    hb.appendChild(hp);
    hb.addEventListener("click", function () { open(featured, hb); });
    heroVisual.appendChild(hb);
  }

  function open(reel, trigger) {
    lastFocus = trigger || null;
    titleEl.textContent = reel.title;
    descEl.textContent = reel.desc;
    video.poster = "videos/" + reel.slot + ".jpg";
    video.src = "videos/" + reel.slot + ".mp4";
    player.hidden = false;
    document.body.style.overflow = "hidden";
    var attempt = video.play();
    if (attempt && attempt.catch) { attempt.catch(function () {}); }
    closeBtn.focus();
  }

  function close() {
    video.pause();
    video.removeAttribute("src");
    video.load();
    player.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) { lastFocus.focus(); }
  }

  closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !player.hidden) { close(); }
  });
})();
