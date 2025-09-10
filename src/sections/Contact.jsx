import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import { socials } from "../constants";
import gsap from "gsap";

const Contact = () => {
  const text = `Interested in collaborating on a project or idea?
    I’M open to new opportunities and ideas!`;
  const items = [
    "Aspiring network engineer.",
    "Passionate about problem-solving.",
    "Specializing in cloud technologies.",
    "Developing scalable solutions.",
    "Open to new opportunities."
  ];

  // GSAP animation for the social link containers
  useGSAP(() => {
    gsap.from(".social-link", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: ".social-link",
      },
    });
  }, []);

  return (
    //the whole section
    <section
      id="contact"
      className="flex flex-col justify-between min-h-screen bg-black"
    >
      {/*The header section */}
      <div>
        <AnimatedHeaderSection
          subTitle={"Have an idea in mind?"}
          title={"Contact"}
          text={text}
          textColor={"text-white"}
          withScrollTrigger={true}
        />

        <div className="flex px-10 font-light text-white uppercase lg:text-[32px] text-[26px] leading-none mb-10">
          <div className="flex flex-col w-full gap-10">
            {/* Container for the first social */}
            <div className="social-link">
              <h2>E-mail</h2>
              {/* The line to separate it */}
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="text-xl tracking-wider lowercase md:text-2xl lg:text-3xl">
                bolimadavealdwin@gmail.com
              </p>
            </div>
            {/* Container for the second social */}
            <div className="social-link">
              <h2>Phone</h2>
              {/* The line to separate it */}
              <div className="w-full h-px my-2 bg-white/30" />
              <p className="text-xl lowercase md:text-2xl lg:text-3xl">
                +9176187572
              </p>
            </div>
            {/* Container for the third social */}
            <div className="social-link">
              <h2>Social Media</h2>
              {/* The line to separate it */}
              <div className="w-full h-px my-2 bg-white/30" />
              <div className="flex flex-wrap gap-2">
                {/* Go through the socials array similar to the navbar */}
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="text-xs leading-loose tracking-wides uppercase md:text-sm hover:text-white/80 transition-colors duration-200"
                  >
                    {"{ "}
                    {social.name}
                    {" }"}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* The bottom footer */}
      <Marquee 
        items={items} 
        className="text-white bg-transparent"
      />
    </section>
  );
};

export default Contact;
