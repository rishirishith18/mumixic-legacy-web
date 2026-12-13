/* Strict ES5 JavaScript for iOS 5.0 - 10.3.4 Mobile Safari compatibility */
(function () {
  var npModes = ["cover", "lyrics", "up next"];
  var npIndex = 0;
  var isGrid = true;

  window.mcCycleNowPlayingMode = function () {
    npIndex = (npIndex + 1) % npModes.length;
    var mode = npModes[npIndex];
    var btn = document.getElementById("np-mode-btn");
    if (btn) {
      btn.innerHTML = "mode: " + mode;
    }
    var coverView = document.getElementById("np-cover-view");
    var lyricsView = document.getElementById("np-lyrics-view");
    var queueView = document.getElementById("np-queue-view");
    if (coverView) coverView.className = (mode === "cover") ? "np-view" : "np-view np-hidden";
    if (lyricsView) lyricsView.className = (mode === "lyrics") ? "np-view" : "np-view np-hidden";
    if (queueView) queueView.className = (mode === "up next") ? "np-view" : "np-view np-hidden";
  };

  window.mcToggleGridMode = function () {
    isGrid = !isGrid;
    var box = document.getElementById("home-preview-grid");
    var lbl = document.getElementById("layout-mode-label");
    if (box) {
      box.className = isGrid ? "tile-grid" : "tile-list";
    }
    if (lbl) {
      lbl.innerHTML = isGrid ? "grid" : "list";
    }
  };

  window.mcSelectTab = function (sectionId, clickedEl) {
    var nav = document.getElementById("nav-tabs");
    if (nav) {
      var links = nav.getElementsByTagName("a");
      for (var i = 0; i < links.length; i++) {
        links[i].className = "seg-item";
      }
    }
    if (clickedEl) {
      clickedEl.className = "seg-item seg-active";
    }
    var target = document.getElementById(sectionId);
    if (target && target.scrollIntoView) {
      target.scrollIntoView(true);
      return false;
    }
    return true;
  };

  function refreshGitHubReleaseInfo() {
    if (typeof XMLHttpRequest === "undefined") return;
    try {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", "https://api.github.com/repos/rishirishith18/MumixicLegacy/releases/latest", true);
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4 || xhr.status !== 200) return;
        try {
          var data = JSON.parse(xhr.responseText);
          if (!data || !data.tag_name) return;
          var verEl = document.getElementById("version-badge");
          if (verEl) verEl.innerHTML = data.tag_name;
          if (data.assets && data.assets.length > 0) {
            var asset = data.assets[0];
            var dlEl = document.getElementById("primary-download-link");
            var txtEl = document.getElementById("download-btn-text");
            var metaEl = document.getElementById("release-meta");
            if (dlEl && asset.browser_download_url) dlEl.href = asset.browser_download_url;
            if (txtEl) txtEl.innerHTML = "download ipa (" + data.tag_name.toLowerCase() + ")";
            if (metaEl && asset.size) {
              var kb = Math.round(asset.size / 1024);
              metaEl.innerHTML = asset.name + " &middot; " + kb + " KB &middot; Universal armv7 &middot; Min iOS 9.0 working (iOS 5 - 8 needs testing)";
            }
          }
        } catch (parseErr) {}
      };
      xhr.send(null);
    } catch (netErr) {}
  }

  window.mcOpenShot = function (linkEl, titleText) {
    var modal = document.getElementById("shot-modal");
    var modalImg = document.getElementById("shot-modal-img");
    var modalTitle = document.getElementById("shot-modal-title");
    if (!modal || !modalImg || !linkEl) return true;
    var thumb = linkEl.getElementsByTagName("img")[0];
    modalImg.src = linkEl.getAttribute("href");
    modalImg.alt = thumb ? thumb.alt : (titleText || "Screenshot");
    if (modalTitle) {
      modalTitle.innerHTML = titleText || "screenshot";
    }
    modal.className = "shot-modal";
    return false;
  };

  window.mcCloseShot = function () {
    var modal = document.getElementById("shot-modal");
    var modalImg = document.getElementById("shot-modal-img");
    if (modal) {
      modal.className = "shot-modal shot-modal-hidden";
    }
    if (modalImg) {
      modalImg.src = "";
    }
  };

  window.mcCloseShotBackdrop = function (ev) {
    var e = ev || window.event;
    var target = e ? (e.target || e.srcElement) : null;
    if (target && target.id === "shot-modal") {
      window.mcCloseShot();
    }
  };

  if (document.addEventListener) {
    document.addEventListener("keydown", function (ev) {
      if (ev && ev.keyCode === 27) {
        window.mcCloseShot();
      }
    }, false);
  }

  function updateVisitorCount() {
    var countEl = document.getElementById("visitor-count");
    if (!countEl || typeof XMLHttpRequest === "undefined") return;
    var alreadyCounted = false;
    try {
      if (window.sessionStorage && window.sessionStorage.getItem("mc_visitor_counted")) {
        alreadyCounted = true;
      }
    } catch (storageErr) {}

    var endpoint = alreadyCounted
      ? "https://countapi.mileshilliard.com/api/v1/get/mumixic-legacy-vercel-app"
      : "https://countapi.mileshilliard.com/api/v1/hit/mumixic-legacy-vercel-app";

    try {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", endpoint, true);
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4 || xhr.status !== 200) return;
        try {
          var data = JSON.parse(xhr.responseText);
          if (data && typeof data.value !== "undefined" && data.value !== null) {
            countEl.innerHTML = String(data.value);
            if (!alreadyCounted) {
              try {
                if (window.sessionStorage) {
                  window.sessionStorage.setItem("mc_visitor_counted", "1");
                }
              } catch (saveErr) {}
            }
          }
        } catch (parseErr) {}
      };
      xhr.send(null);
    } catch (netErr) {}
  }

  refreshGitHubReleaseInfo();
  updateVisitorCount();
})();
