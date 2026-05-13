const preloader = document.getElementById("preloader");

window.addEventListener("load", () => {
  setTimeout(() => {
    preloader.classList.add("hide");
  }, 450);
});

const rain = document.getElementById("rain");
const rainAmount = window.innerWidth < 768 ? 70 : 145;

for(let i = 0; i < rainAmount; i++){
  const drop = document.createElement("span");
  drop.className = "drop";
  drop.style.left = Math.random() * 112 + "%";
  drop.style.animationDuration = (0.72 + Math.random() * 0.95) + "s";
  drop.style.animationDelay = Math.random() * 3 + "s";
  drop.style.opacity = (0.16 + Math.random() * 0.55).toString();
  drop.style.height = (48 + Math.random() * 86) + "px";
  rain.appendChild(drop);
}

const topbar = document.getElementById("topbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if(currentScroll > lastScroll && currentScroll > 120){
    topbar.classList.add("hide");
  }else{
    topbar.classList.remove("hide");
  }

  lastScroll = currentScroll;
});

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.16
});

reveals.forEach((item) => revealObserver.observe(item));

const counters = document.querySelectorAll("[data-count]");
let countersStarted = false;

function animateCounters(){
  if(countersStarted) return;

  const trigger = document.querySelector(".hero-stats");
  if(!trigger) return;

  const rect = trigger.getBoundingClientRect();

  if(rect.top < window.innerHeight - 90){
    countersStarted = true;

    counters.forEach((counter) => {
      const target = Number(counter.dataset.count);
      let current = 0;
      const duration = 1500;
      const frameTime = 16;
      const steps = duration / frameTime;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;

        if(current >= target){
          counter.textContent = target;
          clearInterval(timer);
        }else{
          counter.textContent = Math.ceil(current);
        }
      }, frameTime);
    });
  }
}

window.addEventListener("scroll", animateCounters);
animateCounters();

const glow = document.getElementById("cursorGlow");

window.addEventListener("mousemove", (event) => {
  if(!glow) return;
  glow.style.left = event.clientX + "px";
  glow.style.top = event.clientY + "px";
});
