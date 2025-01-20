function adjustPageSize() {
  const width = window.innerWidth;
  const pageElement = document.body;

  if (width >= 992 && width <= 1600) {
    pageElement.style.transform = "scale(0.9)";
  } else if (width >= 700 && width <= 767) {
    pageElement.style.transform = "scale(0.8)";
  } else if (width >= 600 && width < 700) {
    pageElement.style.transform = "scale(0.75)";
  } else if (width <= 600) {
    pageElement.style.transform = "scale(0.5)";
  } else {
    pageElement.style.transform = "scale(1)";
  }

  pageElement.style.transformOrigin = "top center";
}

adjustPageSize();
window.addEventListener("resize", adjustPageSize);
