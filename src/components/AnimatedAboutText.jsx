import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const aboutText = `Driven BSIT student interested in network infrastructure, with a passion for building secure, scalable, and efficient systems. 
Every configuration is a commitment to reliability— the kind that users never see but always depend on.

When I'm not optimizing networks, you can find me:

✨ Strategizing pulls in my favorite gacha games (a different kind of resource management)
🌐 Continuously adding to my skill set by working on side projects that interest me
🏊‍♂️ Taking a break from the screen by touching grass and swimming
✈️ Planning my next travel adventure to experience new cultures and cuisines.`;

const AnimatedAboutText = ({ className }) => {
  const containerRef = useRef(null);
  const lineRefs = useRef([]);
  const lines = aboutText.split("\n").filter((line) => line.trim() !== "");

  useGSAP(() => {
    if (lineRefs.current.length > 0) {
      gsap.from(lineRefs.current, {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.25,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        },
      });
    }
  });

  return (
    <div
      ref={containerRef}
      className={`-mt-30 w-full leading-relaxed ${className || ""}`}
    >
      {lines.map((line, index) => {
        const isEmojiLine = /^[✨🌐🏊✈️]/.test(line.trim());
        const isBreakLine = line.endsWith(":");
        const isHeaderLine = index === 0 || index === 1; // first two lines = header

        return (
          <span
            key={index}
            ref={(el) => (lineRefs.current[index] = el)}
            className={`block text-pretty text-white tracking-wide
              ${isHeaderLine ? "mb-6 font-extrabold text-5xl" : ""}
              ${isBreakLine ? "mt-8 mb-4 font-bold text-4xl" : ""}
              ${isEmojiLine && !isHeaderLine ? "ml-6 mb-3 text-3xl" : ""}
              ${!isHeaderLine && !isBreakLine && !isEmojiLine ? "mb-4 text-3xl" : ""}
            `}
          >
            {line}
          </span>
        );
      })}
    </div>
  );
};

export default AnimatedAboutText;
