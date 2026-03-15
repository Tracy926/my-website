import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

//GSAP Animations for Service Summary Section
const ServiceSummary = () => {
  useGSAP(() => {
    // Only run animations on desktop
    if (window.innerWidth >= 768) {
      gsap.to("#title-service-1", {
        xPercent: 20,
        scrollTrigger: {
          target: "#title-service-1",
          scrub: true,
        },
      });
      gsap.to("#title-service-2", {
        xPercent: -30,
        scrollTrigger: {
          target: "#title-service-2",
          scrub: true,
        },
      });
      gsap.to("#title-service-3", {
        xPercent: 50,
        scrollTrigger: {
          target: "#title-service-3",
          scrub: true,
        },
      });
      gsap.to("#title-service-4", {
        xPercent: -30,
        scrollTrigger: {
          target: "#title-service-2",
          scrub: true,
        },
      });
    }
  });

  //the text in this section 
  return (
    <section className="mt-20 overflow-hidden font-light leading-snug text-center mb-42 contact-text-responsive">
      <div id="title-service-1" className="md:transform-none">
        <p>Network Infrastructure</p>
      </div>
      <div
        id="title-service-2"
        className="flex flex-col md:flex-row items-center justify-center gap-3 md:translate-x-16"
      >
        <p className="font-normal">CCNA</p>
        {/*Gold line*/}
        <div className="w-10 h-1 md:w-32 bg-gold rotate-90 md:rotate-0" />
        <p>Routing & Switching</p>
      </div>
      <div
        id="title-service-3"
        className="flex flex-col md:flex-row items-center justify-center gap-3 md:-translate-x-48"
      >
        <p>Cloud Computing</p>
        <div className="w-10 h-1 md:w-32 bg-gold rotate-90 md:rotate-0" />
        <p>Cybersecurity</p>
      </div>
      <div
        id="title-service-4"
        className="flex flex-col md:flex-row items-center justify-center gap-3 md:translate-x-16"
      >
        <p className="font-normal">Automation</p>
        {/*Gold line*/}
        <div className="w-10 h-1 md:w-32 bg-gold rotate-90 md:rotate-0" />
        <p>IT Consulting</p>
      </div>
    </section>
  );
};

export default ServiceSummary;