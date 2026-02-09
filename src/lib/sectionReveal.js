import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function sectionReveal(selector) {
  gsap.utils.toArray(selector).forEach((section) => {
    gsap.fromTo(
      section,
      { y: 120, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        ease: "power3.out",
        duration: 1.2,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      },
    );
  });
}
