const moreBtn = document.querySelector(".info .metadata .moreBtn");
const title = document.querySelector(".info .metadata .title");


moreBtn.addEventListener("click", () => {
  moreBtn.classList.toogle("clicked");
  title.classList.toogle("clamp");
});
