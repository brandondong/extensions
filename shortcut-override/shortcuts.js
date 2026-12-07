function shouldForceDefaultBrowserBehavior(e) {
  const k = e.key;
  if (e.ctrlKey) {
    if (k === "l" ||
      k === "Home" ||
      k === "End" ||
      !isNaN(parseInt(k))) {
      return true;
    }
  } else if (e.altKey) {
    if (k === "ArrowLeft" || k === "ArrowRight") {
      return true;
    }
  }
  return false;
}

// Relies on content scripts running first and so this event listener taking precedence.
document.addEventListener("keydown", e => {
  if (shouldForceDefaultBrowserBehavior(e)) {
    e.stopImmediatePropagation();
  }
}, true);