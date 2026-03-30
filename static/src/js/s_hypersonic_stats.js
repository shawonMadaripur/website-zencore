/** @odoo-module **/

document.addEventListener("DOMContentLoaded", () => {
  // Animate stats on scroll
  const statItems = document.querySelectorAll(".zc-stat-item");
  
  if (statItems.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translateY(0)";
              animateCounter(entry.target);
            }, index * 100);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    statItems.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(30px)";
      item.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
      observer.observe(item);
    });
  }

  // Counter animation
  function animateCounter(item) {
    const valueElement = item.querySelector(".zc-stat-value");
    if (!valueElement) return;

    const text = valueElement.textContent;
    const match = text.match(/(\d+)(\+?)/);
    if (!match) return;

    const targetNumber = parseInt(match[1]);
    const suffix = match[2];
    let currentNumber = 0;
    const duration = 2000;
    const increment = targetNumber / (duration / 16);

    const timer = setInterval(() => {
      currentNumber += increment;
      if (currentNumber >= targetNumber) {
        valueElement.textContent = targetNumber + suffix;
        clearInterval(timer);
      } else {
        valueElement.textContent = Math.floor(currentNumber) + suffix;
      }
    }, 16);
  }

  // Animate globe container on scroll
  const globeContainer = document.querySelector(".zc-globe-container");
  if (globeContainer) {
    const globeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add active class to trigger animations
            entry.target.classList.add("zc-globe-active");
            
            // Animate individual elements with stagger
            const globe = entry.target.querySelector(".zc-globe");
            const circles = entry.target.querySelectorAll(".zc-circle");
            const continents = entry.target.querySelectorAll(".zc-continent");
            const regionTags = entry.target.querySelectorAll(".zc-region-tag");
            const floatDots = entry.target.querySelectorAll(".zc-float-dot");

            // Globe entrance
            if (globe) {
              setTimeout(() => {
                globe.style.opacity = "1";
                globe.style.transform = "translate(-50%, -50%) scale(1)";
              }, 200);
            }

            // Circles fade in
            circles.forEach((circle, index) => {
              setTimeout(() => {
                circle.style.opacity = "1";
              }, 400 + (index * 150));
            });

            // Continents fade in
            continents.forEach((continent, index) => {
              setTimeout(() => {
                continent.style.opacity = "0.6";
              }, 700 + (index * 100));
            });

            // Region tags slide in
            regionTags.forEach((tag, index) => {
              setTimeout(() => {
                tag.style.opacity = "1";
                tag.style.transform = "translateY(0)";
              }, 900 + (index * 150));
            });

            // Floating dots fade in
            floatDots.forEach((dot, index) => {
              setTimeout(() => {
                dot.style.opacity = "0.7";
              }, 1100 + (index * 100));
            });

            globeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    // Set initial states
    const globe = globeContainer.querySelector(".zc-globe");
    if (globe) {
      globe.style.opacity = "0";
      globe.style.transform = "translate(-50%, -50%) scale(0.8)";
      globe.style.transition = "all 1s cubic-bezier(0.34, 1.56, 0.64, 1)";
    }

    const circles = globeContainer.querySelectorAll(".zc-circle");
    circles.forEach((circle) => {
      circle.style.opacity = "0";
      circle.style.transition = "opacity 0.8s ease";
    });

    const continents = globeContainer.querySelectorAll(".zc-continent");
    continents.forEach((continent) => {
      continent.style.opacity = "0";
      continent.style.transition = "opacity 0.6s ease";
    });

    const regionTags = globeContainer.querySelectorAll(".zc-region-tag");
    regionTags.forEach((tag) => {
      tag.style.opacity = "0";
      tag.style.transform = "translateY(20px)";
      tag.style.transition = "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)";
    });

    const floatDots = globeContainer.querySelectorAll(".zc-float-dot");
    floatDots.forEach((dot) => {
      dot.style.opacity = "0";
      dot.style.transition = "opacity 0.5s ease";
    });

    globeObserver.observe(globeContainer);
  }

  // Add pulse effect to region dots on hover
  const regionTags = document.querySelectorAll(".zc-region-tag");
  regionTags.forEach((tag) => {
    tag.addEventListener("mouseenter", () => {
      const dot = tag.querySelector(".zc-region-dot");
      if (dot) {
        dot.style.animation = "zc-pulse 0.5s ease-in-out";
      }
    });
    
    tag.addEventListener("mouseleave", () => {
      const dot = tag.querySelector(".zc-region-dot");
      if (dot) {
        dot.style.animation = "zc-pulse 2s ease-in-out infinite";
      }
    });
  });

  // Smooth parallax effect on scroll for background gradients
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        const bgGradients = document.querySelectorAll(".zc-bg-gradient");
        
        bgGradients.forEach((gradient, index) => {
          const speed = index === 0 ? 0.3 : 0.2;
          gradient.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        ticking = false;
      });
      ticking = true;
    }
  });

  // Add hover effect enhancement for stat items
  const statItemsHover = document.querySelectorAll(".zc-stat-item");
  statItemsHover.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      const bar = item.querySelector(".zc-stat-bar");
      if (bar) {
        bar.style.width = "100%";
      }
    });
    
    item.addEventListener("mouseleave", () => {
      const bar = item.querySelector(".zc-stat-bar");
      if (bar) {
        bar.style.width = "40%";
      }
    });
  });
});
