window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

function buyNow() {
  alert("Demo CTA — replace with purchase logic");
}
