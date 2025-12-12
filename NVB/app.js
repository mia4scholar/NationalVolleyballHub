const apiUrl = "https://v1.volleyball.api-sports.io/leagues?";

/*fetch(apiUrl, {
  method: "GET",
  headers: {
    "x-apisports-key": "e365103867a0603dbaaa9b2e5cce301e"
  }
})
.then(response => response.json())
.then(data => {
  document.getElementById("stats").innerText = JSON.stringify(data, null, 2);
})
.catch(error => console.error("Error:", error));*/


// ================= HOME SLIDESHOW =================
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".carousel-slide");

  // Safety check
  if (slides.length === 0) return;

  let currentSlide = 0;

  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
  }, 5000); // change every 5 seconds
});


// ================= HISTORY SCROLL ANIMATION =================
document.addEventListener("DOMContentLoaded", function () {
  const panels = document.querySelectorAll(".fade-in");

  function revealPanels() {
    panels.forEach(panel => {
      const panelTop = panel.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (panelTop < windowHeight - 100) {
        panel.classList.add("show");
      }
    });
  }

  // Run on scroll
  window.addEventListener("scroll", revealPanels);

  // Run once on load (important!)
  revealPanels();
});

// ================= API CONFIG =================
const API_KEY = "e365103867a0603dbaaa9b2e5cce301e";
const BASE_URL = "https://v1.volleyball.api-sports.io";

document.addEventListener("DOMContentLoaded", function () {
  const teamsCarousel = document.getElementById("teamsCarousel");

  fetch("https://v1.volleyball.api-sports.io/leagues?country=USA", {
    headers: {
      "x-apisports-key": "e365103867a0603dbaaa9b2e5cce301e"
    }
  })
    .then(res => res.json())
    .then(data => {
      console.log("Leagues response:", data);

      data.response.forEach(league => {
        const card = document.createElement("div");
        card.className = "team-card";

        card.innerHTML = `
          <img src="${league.logo}" alt="${league.name}">
          <h3>${league.name}</h3>
          <p>${league.country.name}</p>
          <p><em>${league.type}</em></p>
        `;

        teamsCarousel.appendChild(card);
      });
    })
    .catch(err => console.error(err));
});
