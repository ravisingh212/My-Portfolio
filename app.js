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

hideBtn.addEventListener("click", () => {
    
});


