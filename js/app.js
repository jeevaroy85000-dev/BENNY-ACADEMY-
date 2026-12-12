console.log("BENNY ACADEMY V3 loaded successfully!");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.log("PWA:", error));
  });
}
