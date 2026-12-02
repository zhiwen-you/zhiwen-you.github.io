// Initialize medium zoom.
$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee", // + 'ee' for trasparency.
    // Keep zoomed previews smaller than the full viewport.
    margin: Math.round(Math.min(window.innerWidth, window.innerHeight) * 0.18),
  });
});
