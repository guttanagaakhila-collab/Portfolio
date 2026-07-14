// ===========================
// Counter Animation
// ===========================
document.querySelectorAll("[data-count]").forEach((counter) => {
    const target = +counter.dataset.count;
    let current = 0;

    const updateCounter = () => {
        current++;

        counter.innerText = current + "+";

        if (current < target) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});

// ===========================
// Smooth Scroll Navigation
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });
});

// ===========================
// Navbar Scroll Effect
// ===========================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background = "rgba(255,255,255,0.9)";
        navbar.style.backdropFilter = "blur(12px)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

    }else{

        navbar.style.background = "rgba(255,255,255,.8)";
        navbar.style.boxShadow = "none";

    }

});

// ===========================
// Fade In Animation
// ===========================
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.2
});

document.querySelectorAll("section").forEach(section=>{
    observer.observe(section);
});

// ===========================
// Hover Scale Effect
// ===========================
document.querySelectorAll(".card,.item,.image-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-8px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});

// ===========================
// Active Navigation
// ===========================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop-120;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

// ===============================
// Dark / Light Theme
// ===============================

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeButton.innerHTML="☀️";

    }else{

        themeButton.innerHTML="🌙";

    }

});

// ===========================
// Typing Animation
// ===========================

const roles = [
    "Computer Science Student",
    "Full Stack Developer",
    "Machine Learning Enthusiast",
    "Problem Solver",
    "AI Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function type() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typing.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(type, 1500);
            return;
        }

    } else {

        typing.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

    }

    setTimeout(type, deleting ? 50 : 100);
}

type();