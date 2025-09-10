import { useRef } from "react";
import Marquee from "../components/Marquee";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ContactSummary = () => {
  const containerRef = useRef(null);
  const items = [
    "Innovation",
    "Precision",
    "Trust",
    "Collaboration",
    "Excellence",
  ];
  const items2 = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "MySQL",
    "PHP",
  ];

  // pin the section when it comes to the center of the viewport
  // markers can be used for debugging
  useGSAP(() => {
    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        markers: false,
      },
    });
  }, []);
  return (
    //classname for the whole section
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16"
    >
      {/* Top thing that is sliding around aka Marquee */}
      <Marquee 
        items={items} />

      {/* Middle text */}
      <div className="overflow-hidden font-light text-center contact-text-responsive">
        <p>
          “ If you can dream it,  <br />
          <span className="font-normal">you can do it. ”</span><br />
          <span className="text-gold ml-50"> - Enzo Ferrari</span> 
        </p>
      </div>

      {/* Bottom thing that is sliding around aka Marquee */}
      <Marquee
        items={items2}
        reverse={true}
        className="text-black bg-transparent border-y-2"
        iconClassName="stroke-gold stroke-2 text-primary"
        icon="material-symbols-light:square"
      />
    </section>
  );
};

export default ContactSummary;
