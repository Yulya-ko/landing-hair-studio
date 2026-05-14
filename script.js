gsap.registerPlugin(ScrollTrigger);

/* HERO ANIMATION */

gsap.from(".hero-subtitle",{
  opacity:0,
  y:30,
  duration:1,
  delay:0.2
});

gsap.from(".hero h1",{
  opacity:0,
  y:60,
  duration:1.2,
  delay:0.4
});

gsap.from(".hero p",{
  opacity:0,
  y:40,
  duration:1,
  delay:0.7
});

gsap.from(".hero-buttons",{
  opacity:0,
  y:30,
  duration:1,
  delay:1
});

/* SECTION ANIMATIONS */

gsap.utils.toArray("section").forEach((section)=>{

  gsap.from(section,{
    scrollTrigger:{
      trigger:section,
      start:"top 80%",
      toggleActions:"play none none none"
    },

    opacity:0,
    y:80,
    duration:1.2,
    ease:"power3.out"
  });

});

/* CARD ANIMATION */

gsap.utils.toArray(".card").forEach((card, index)=>{

  gsap.from(card,{
    scrollTrigger:{
      trigger:card,
      start:"top 90%"
    },

    opacity:0,
    y:50,
    duration:1,
    delay:index * 0.15,
    ease:"power3.out"
  });

});

/* TESTIMONIALS */

gsap.utils.toArray(".testimonial").forEach((item,index)=>{

  gsap.from(item,{
    scrollTrigger:{
      trigger:item,
      start:"top 90%"
    },

    opacity:0,
    scale:0.9,
    duration:1,
    delay:index * 0.2
  });

});

/* STICKY HEADER EFFECT */

window.addEventListener("scroll",()=>{

  const header = document.querySelector("header");

  if(window.scrollY > 50){

    header.style.background = "rgba(255,255,255,0.95)";
    header.style.boxShadow = "0 5px 30px rgba(0,0,0,0.08)";

  } else {

    header.style.background = "rgba(255,255,255,0.7)";
    header.style.boxShadow = "none";

  }

});

/* FORM VALIDATION */

const form = document.getElementById("contactForm");

form.addEventListener("submit",function(e){

  e.preventDefault();

  const name = document
    .getElementById("name")
    .value
    .trim();

  const email = document
    .getElementById("email")
    .value
    .trim();

  const message = document
    .getElementById("message")
    .value
    .trim();

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(name.length < 2){

    alert("Name must contain at least 2 letters.");
    return;

  }

  if(!emailPattern.test(email)){

    alert("Please enter a valid email.");
    return;

  }

  if(message.length < 10){

    alert("Message must be at least 10 characters.");
    return;

  }

  alert("Appointment request sent successfully!");

  form.reset();

});