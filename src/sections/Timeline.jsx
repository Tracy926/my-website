import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// import timelineData from index.js
import { timelineData } from "../constants/index";

gsap.registerPlugin(ScrollTrigger);

const Timeline = () => {
  const timelineRefs = useRef([]);
  const isDesktop = useMediaQuery({ minWidth: "48rem" }); // 768px

  useGSAP(() => {
    timelineRefs.current.forEach((el, index) => {
      if (!el) return;
      gsap.from(el, {
        opacity: 0,
        x: index % 2 === 0 ? -100 : 100, // alternate left/right
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
      });
    });
  }, []);

  return (
    <section id="timeline" className="bg-black text-white py-20 px-6 lg:px-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl lg:text-6xl font-bold mb-4">My Journey</h2>
        <p className="text-lg lg:text-xl text-white/70">
          A timeline of my skills, experiences, and growth in tech.
        </p>
      </div>

      <div className="relative border-l-2 border-white/30 ml-6 lg:ml-20">
        {timelineData.map((event, index) => (
          <div
            ref={(el) => (timelineRefs.current[index] = el)}
            key={index}
            className="mb-12 relative pl-8 lg:pl-16"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-[0.6rem] lg:-left-[0.8rem] top-2 w-4 h-4 lg:w-6 lg:h-6 bg-white rounded-full shadow-lg"></span>

            {/* Content */}
            <div
              className={`p-6 rounded-2xl shadow-md ${
                isDesktop ? "bg-white/5 backdrop-blur-md" : "bg-transparent"
              }`}
            >
              <h3 className="text-2xl lg:text-3xl font-semibold mb-2">{event.title}</h3>
              <span className="block text-sm text-white/40 mb-3">{event.year}</span>
                    {/* If description is an array, render each line separately */}
                    {Array.isArray(event.description) ? (
                        event.description.map((line, i) => (
                        <p key={i} className="text-lg text-white/70">
                            {line}
                        </p>
                        ))
                    ) : (
                        <p className="text-lg text-white/70 whitespace-pre-line">
                        {event.description}
                        </p>
                    )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
