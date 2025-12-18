document.addEventListener("click", function (event) {
  if (event.target.hasAttribute("data-theme")) {
    const themeFile = event.target.getAttribute("data-theme");
    const themeButtons = document.querySelectorAll("[data-theme]");
    themeButtons.forEach((btn) => btn.classList.remove("active-theme"));
    event.target.classList.add("active-theme");
    document.getElementById("themeStylesheet").setAttribute("href", themeFile);
  }
});
 gsap.to("#img",{
  rotation:360,
  duration:20,
  repeat: -1,
  ease:"linear",
  transformOrigin: "50% 50%"

});

gsap.to("#img2",{
  rotation:-360,
  duration:20,
  repeat: -1,
  ease:"linear",
  transformOrigin: "50% 50%"

});



gsap.from("#id1",{
  x: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});



gsap.from("#id2",{
  x: "-100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});



gsap.from("#id3",{
  x: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});


gsap.from("#id4",{
  y: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});


gsap.from("#id5",{
  y: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});


gsap.from("#id6",{
  y: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});


gsap.from("# id7",{
  y: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});


gsap.from(".about-content ",{
  y: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});

gsap.from("#id12 ",{
  y: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});



gsap.from("#id13 ",{
  y: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});


gsap.from("#id14 ",{
  y: "+100vw",
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});