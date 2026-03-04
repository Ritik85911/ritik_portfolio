document.addEventListener("DOMContentLoaded", function () {

  /* =========================
     PAGE FADE IN ON LOAD
  ========================== */
  document.body.classList.add("fade-in");


  /* =========================
     TYPING EFFECT
  ========================== */
  const text = "Front-End Developer | AI Mentor | Robotics Enthusiast";
  let index = 0;

  function typeEffect() {
    if (index < text.length) {
      document.getElementById("typing").innerHTML += text.charAt(index);
      index++;
      setTimeout(typeEffect, 70);
    }
  }

  typeEffect();


  /* =========================
     MOBILE MENU
  ========================== */
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-list");

  if (toggle) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }


  /* =========================
     SMOOTH PAGE TRANSITION
  ========================== */

  const links = document.querySelectorAll("a");

  links.forEach(link => {
    link.addEventListener("click", function (e) {

      const target = link.getAttribute("href");

      // Ignore internal section links (#about, #skills etc)
      if (target.startsWith("#") || link.target === "_blank") {
        return;
      }

      e.preventDefault();

      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = target;
      }, 600);
    });
  });

});