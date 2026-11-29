(function () {
  "use strict";

  var screen = document.querySelector(".screen");
  var layout = document.querySelector(".layout");
  var track = document.querySelector(".track");
  var fill = document.querySelector(".fill");
  var total = null;
  var needed = null;
  var preview = /(?:^|[?&])preview(?:=1)?(?:&|$)/.test(location.search);

  function resize() {
    var width = screen.clientWidth;
    var height = screen.clientHeight;
    var scale = Math.min(width / 1920, height / 1080);
    var canvasWidth = width / scale;
    var canvasHeight = height / scale;
    layout.style.setProperty("--scale", scale);
    // Expand the layout symmetrically around the original Figma coordinates.
    layout.style.width = canvasWidth + "px";
    layout.style.height = canvasHeight + "px";
    layout.style.marginLeft = -canvasWidth / 2 + "px";
    layout.style.marginTop = -canvasHeight / 2 + "px";
    layout.style.setProperty("--offset-y", (canvasHeight - 1080) / 2 + "px");
    layout.style.setProperty("--readable-scale", Math.max(1, Math.min(.9, width / 460) / scale));
    screen.style.setProperty("--blur", Math.max(5, 12.5 * Math.max(width / 1920, height / 1080)) + "px");
    screen.style.setProperty("--bar-height", Math.max(4, 16 * scale) + "px");
  }

  function render() {
    track.classList.toggle("preview", preview);
    track.classList.toggle("pending", !preview && !(total > 0 && needed !== null));
    if (preview) {
      track.setAttribute("aria-valuenow", "34");
    } else if (total > 0 && needed !== null) {
      var progress = Math.max(0, Math.min(100, 100 * (total - needed) / total));
      fill.style.width = progress + "%";
      track.setAttribute("aria-valuenow", String(Math.round(progress)));
    } else {
      fill.style.width = "";
      track.removeAttribute("aria-valuenow");
    }
  }

  window.SetFilesTotal = function (count) {
    if (count !== null && count !== "" && isFinite(count) && Number(count) >= 0) {
      total = Number(count);
      render();
    }
  };
  window.SetFilesNeeded = function (count) {
    if (count !== null && count !== "" && isFinite(count) && Number(count) >= 0) {
      needed = Number(count);
      render();
    }
  };

  window.addEventListener("resize", resize);
  resize();
  render();
}());
