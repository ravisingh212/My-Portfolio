let projectBtn = document.querySelector(".projects");
let skillBtn = document.querySelector(".skills-btn");
let contactBtn = document.querySelector(".contact");
let homeBtn = document.querySelector(".home");
let hideBtn = document.querySelector(".hide-div"); 

homeBtn.addEventListener("click", () =>{
    window.scrollTo({
        top:0,
        behavior:"smooth",
    });
});


skillBtn.addEventListener("click", () =>{
    window.scrollTo({
        top:480,
        behavior:"smooth",
    });
});

projectBtn.addEventListener("click", () =>{
    window.scrollTo({
        top:1038,
        behavior:"smooth",
    });
});

contactBtn.addEventListener("click", () =>{
    window.scrollTo({
        top:1300,
        behavior:"smooth",
    });
});


const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Jab scroll karke div par aayein
      entry.target.classList.add('active');
    } else {
      // Jab scroll karke div se door jayein (Upar ya Neeche)
      entry.target.classList.remove('active');
    }
  });
}, {
  threshold: 0.1 // Jab div 10% dikhe tab animation start ho
});

const cards = document.querySelectorAll('.project-card');
cards.forEach((card) => observer.observe(card));

