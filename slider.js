console.log("hello world");
// reveal on scroll
const elements = document.querySelectorAll(
  ".dish-card-large, .menu-item, .chef-card, .testimonial_card, .section-header"
);

elements.forEach(el => el.classList.add("fade-up"));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));


// navbar shadow on scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});