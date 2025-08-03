var tl = gsap.timeline()
var load = document.querySelector("#loader")
var loadh2 = document.querySelector("#loader h2")

function time() {
    var a = 0
setInterval(function(){
    a = a + Math.floor(Math.random()*15)
    if(a<100){
        loadh2.innerHTML = a + "%"
    }
    else{
        a = 100
        loadh2.innerHTML = a + "%"
    }
},500)
}
time()

tl.to("#loader h2",{
    scale: 1.2,
    duration: 5,
    // opacity: 0,
    stagger: 1
})
tl.to("#loader h2",{
    opacity: 0,
    delay: 1
})

tl.to("#loader",{
    y: -1000,
    duration: 1
},"cha")


tl.from("#page1 #nav h3,#nav h4",{
  opacity: 0,
  y: -100,
  stagger: 0.2,
  duration: 1,
  // delay: 2
},"so")
tl.from("#page1 #nav1 h3,#nav1 h4",{
  opacity: 0,
  y: 100,
  stagger: 0.2,
  duration: 1,
  // delay: 2
},"so")
gsap.to("#page1 img",{
    // rotate: 360,
    duration: 10,
    delay: 1,
    rotationY: 2000,     
  transformOrigin: "center center", 
  repeat: -1,        
  yoyo: true,        
  ease: "none"
})





gsap.to(".video-container", {
  scrollTrigger: {
      trigger: "#page2",
      start: "top top",
      end: "bottom bottom",
      scrub: 2,
      // markers: true 
  },
  width: "100vw",
  height: "100vh",
  top: "10%",
});


  gsap.to("#page3 img", {
    scrollTrigger: {
      trigger: "#page3",
      start: "top center",  
      end: "bottom top",    
      scrub: true          
    },
    duration: 50,
    delay: 1,
    rotation: 360,      
  transformOrigin: "center center", 
            
  });


  gsap.registerPlugin(TextPlugin);
  const texts = ["Bonjour", "Bobri Den", "Hello", "Czesc"];
    let currentTextIndex = 0;
    function changeText() {
      currentTextIndex = (currentTextIndex + 1) % texts.length;
      gsap.to("#page3 button", {
        duration: 10,        
        text: texts[currentTextIndex],
        ease: "none",         
        onComplete: changeText 
      });
    }
    changeText();


    gsap.utils.toArray("#nav3 img").forEach((img, index) => {
        gsap.to(img, {
          y: () => window.scrollY * 0.1 * (index + 1), 
          ease: "none", 
          scrollTrigger: {
            trigger: "#nav3", 
            start: "top top",
            end: "bottom bottom", 
            scrub: true
          }
        });
      });




 var tl = gsap.timeline({
        scrollTrigger:{
            scroller:'body',
            trigger:'#page5',
            pin:true,
            scrub:2,
            start:'top top',
            // markers:true
    }
})
tl
    
.to('#page5 #one',{
        bottom:'110%'
})
.to('#page5 #two',{
        bottom:'110%'
})
.to('#page5 #three',{
        bottom:'110%'
})
    

gsap.to("#page6 h1,#page6 img",{
  // top: "100%",
  opacity: 1,
  transform: "translateX(-100%)",
  scrollTrigger:{
      trigger: "#page6",
      duration: 2,    
      // markers: true,
      start: "top 0",
      end: "top -200%",
      scrub: 2,
      pin: true
  }

})
gsap.to("#cir", {
  scrollTrigger: {
      trigger: "#page6",
      start: "top top",
      end: "bottom bottom",
      scrub: 2
  },
  width: "100vw",
  height: "100vh",
  borderRadius: "0%",
  duration: 60,
  delay: 1
  // scale:2,
});