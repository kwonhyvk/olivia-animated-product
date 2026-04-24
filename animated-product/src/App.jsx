import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const container = useRef();

  useLayoutEffect(() => {
    
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-title", {
        y: 50,
        opacity: 0,
        duration: 1
      })
        .from(".hero-subtitle", {
          y: 30,
          opacity: 0,
          duration: 0.8
        }, "-=0.5")
        .from(".box1", {
          xPercent: -100,
          opacity: 0,
          rotation: -45,
          duration: 1
        }, "-=0.5")
        .from(".box2", {
          y: 100,
          opacity: 0,
          rotation: 45,
          duration: 1
        }, "-=0.8")
        .from(".box3", {
          xPercent: 100,
          opacity: 0,
          rotation: 90,
          duration: 1
        }, "-=0.8");

    ScrollTrigger.refresh();

gsap.from(".section2-title", {
  scrollTrigger: {
    trigger: ".section2",
    start: "top 80%",
    toggleActions: "play none none none"
  },
  y: 50,
  opacity: 0,
  duration: 1
});

gsap.from(".card", {
  scrollTrigger: {
    trigger: ".section2",
    start: "top center",
   
  },
  y: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5
});

let panels = gsap.utils.toArray(".panel");

let scrollTween = gsap.to(panels, {
  xPercent: -100 * (panels.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".section3",
    pin: true,
    scrub: 1,
    snap: 1 / (panels.length - 1),
    end: "+=1500"
  }
});

gsap.utils.toArray(".panel h2, .panel p").forEach((el) => {
  gsap.from(el, {
    opacity: 0,
    y: 50,
    duration: 0.5,
    scrollTrigger: {
      trigger: el,
      containerAnimation: scrollTween,
      start: "left center"
    }
  });
});

gsap.to(".last", {
  scale: 1.1,
  scrollTrigger: {
    trigger: ".last",
    containerAnimation: scrollTween,
    start: "left center",
    scrub: true
  }
});

gsap.from(".content", {
  opacity: 0,
  y: 50,
  duration: 0.1,
  scrollTrigger: {
    trigger: ".section3",
    start: "top center"
  }
});

let tlCTA = gsap.timeline({
  scrollTrigger: {
    trigger: ".section4",
    start: "top top",
    end: "+=100%",
    scrub: 1,
    pin: true,
  }
});

tlCTA.from(".cta-title", {
  opacity: 0,
  y: 50,
  duration: 1
});

tlCTA.to(".cta-title", {
  scale: 0.7,
  y: -100,
  duration: 1
});

tlCTA.fromTo(".cta-btn",
  {
    opacity: 0,
    y: 50,
    scale: 0.9
  },
  {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1,
    ease: "power2.out"
  },
  "-=0.5"
);

tlCTA.to(".section4", {
  backgroundColor: "#4f46e5",
  duration: 1
}, "-=0.7");

    }, container);

    return () => ctx.revert();
    
  }, []);

  const handleClick = () => {
  const glow = document.querySelector(".screen-glow");

  if (!glow) return;

  const tl = gsap.timeline();

  tl.set(glow, { scale: 0.8, opacity: 0 });

  tl.to(glow, {
    opacity: 1,
    duration: 0.2
  });

  tl.to(glow, {
    scale: 1.5,
    duration: 0.6,
    ease: "power4.out"
  });

  tl.to(glow, {
    opacity: 0,
    duration: 0.5
  });
};

  return (
    <>
    <div ref={container}>

      
      <section className="hero">
        <h1 className="hero-title">Animate Your Ideas</h1>
        <p className="hero-subtitle">
          Create immersive experiences with GSAP
        </p>

        <div className="box box1"></div>
        <div className="box box2"></div>
        <div className="box box3"></div>
      </section>

      <section className="section2">
  <h2 className="section2-title">Our Features</h2>

  <div className="cards">
    <div className="card">
      <h3>Speed</h3>
      <p>We deliver our services in speed</p>
    </div>

    <div className="card">
      <h3>Control</h3>
      <p>We deliver our services in control</p>
    </div>

    <div className="card">
      <h3>Creativity</h3>
      <p>We deliver our services in creativity</p>
      </div>
     </div>
    </section>

 <section className="section3">
  <div className="horizontal-container">

    <div className="panel">
      <img src="https://i.pinimg.com/474x/70/c0/f5/70c0f5a1b140c10fbdd991c6d61c6385.jpg" />
       <div className="overlay"></div>
       <h2 className="overlay-text">Luka</h2>
       <p className="content p">ini punya oli</p>
    </div>

    <div className="panel">
      <img src="https://i.pinimg.com/474x/dd/b6/06/ddb6068f1838a70e015a6f9e8ef3e7a3.jpg" />
     <div className="overlay"></div>
       <h2 className="overlay-text">Luka</h2>
       <p className="content p">ini punya oli</p>
    </div>

    <div className="panel">
      <img src="https://i.pinimg.com/736x/4f/6b/1e/4f6b1eff18f7525e1973b3a5d86627d8.jpg" />
    <div className="overlay"></div>
       <h2 className="overlay-text">Luka</h2>
       <p className="content p">ini punya oli</p></div>

    <div className="panel">
      <img src="https://i.pinimg.com/736x/27/3d/da/273dda8ddd649e2bf1dfa92583d2110b.jpg" />
     <div className="overlay"></div>
       <h2 className="overlay-text">Luka</h2>
       <p className="content p">ini punya oli</p>
    </div>

  </div>
</section>
      </div>

      <section className="section4">
        <div className="screen-glow"></div>
    <div className="cta-container">
      <h1 className="cta-title">Ready to Build?</h1>
      <button className="cta-btn" onClick={handleClick}>
  Get Started
</button>
      
    </div>
  </section>

    </>
  );
}

export default App;