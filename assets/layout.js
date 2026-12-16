// Shared header, navigation and footer for every page.
// A classic script (no modules, no fetch) so pages also work opened from disk.
// To add a page: create <name>.html and add one line to PAGES.
const PAGES = [
  ["index.html", "Home"],
  ["team.html", "Team"],
  ["hardware.html", "Hardware"],
  ["electronics.html", "Electronics"],
  ["software.html", "Software"],
  ["tasks.html", "FRE 2027 Tasks"],
  ["media.html", "Media"],
];

const current = location.pathname.split("/").pop() || "index.html";
const links = PAGES.map(([href, label]) =>
  `<a href="${href}"${href === current ? ' aria-current="page"' : ""}>${label}</a>`
).join("");

document.body.insertAdjacentHTML("afterbegin", `
  <header class="site"><div class="wrap">
    <a class="brand" href="index.html">TU Berlin Field Robot</a>
    <nav aria-label="Main">${links}</nav>
  </div></header>`);

document.body.insertAdjacentHTML("beforeend", `
  <footer class="site"><div class="wrap">
    A student project at TU Berlin for the <a href="https://www.fieldrobotevent.eu">Field Robot Event 2027</a>.
  </div></footer>`);
