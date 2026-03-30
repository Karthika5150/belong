"use client";
import React, { useEffect } from "react";
import Img1 from "../../../public/assets/sec-img1.png";
import Img2 from "../../../public/assets/sec-img2.png";
import Img3 from "../../../public/assets/sec-img3.png";
import Img4 from "../../../public/assets/sec-img4.png";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

// must put it

gsap.registerPlugin(ScrollTrigger);

const Section1 = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".section",
        start: "top 0",
        end: "600",
        scrub: true,
        pin: true,
      },
    });
    tl.to(".sec-text", {
      webkitBackgroundClip: "text",
      color: "#333",
      duration: 5,
      x: 0,
      y: 550,
      ease: "linear",
      opacity: 1,
      scrollBehavior: "smooth",
    });
    tl.to(".sec1-right", {
      duration: 5,
      y: -80,
      ease: "linear",
    });
    tl.fromTo(
      ".sec1-left",
      {
        duration: 5,
        y: 0,
        ease: "linear",
        border: "1px solid red",
      },
      {
        duration: 5,
        y: -200,
        ease: "linear",
        border: "1px solid blue",
      }
    );
  }, []);

  useEffect(() => {
    gsap.fromTo(
      ".bg-zoom",
      {
        scale: 1,
        duration: 6,
        yoyo: true,
        repeatDelay: 1,
        height: "1100px",
        repeat: -1,
        ease: "linear",
      },
      {
        scale: 1.02,
        duration: 7,
        yoyo: true,
        repeat: -1,
        ease: "linear",
      }
    );
    gsap.fromTo(
      ".bg-zoom-1",
      { scale: 1, duration: 7, yoyo: true, repeat: -1, ease: "linear" },
      { scale: 1.05, duration: 10, yoyo: true, repeat: -1, ease: "linear" }
    );
  }, []);

  return (
    <section>
      <main className="cursor-pointer section">
        <div className="w-full h-[1000px] relative">
          <Image
            src={Img1}
            alt="bg"
            className="w-full h-full object-cover bg-zoom"
          />

          <div className="absolute right-0.5 bottom-[50px] w-[410px] h-[370px] sec1-right">
            {" "}
            <Image
              src={Img2}
              alt="bg"
              className="w-full h-full object-cover "
            />
          </div>
          <div className="w-full h-auto absolute -bottom-[110px] bg-zoom-1">
            <Image src={Img3} alt="bg" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -left-[130px] bottom-[70px]  w-[460px] h-[340px] sec1-left">
            {" "}
            <Image
              src={Img4}
              alt="bg"
              className="w-full h-full object-cover "
            />
          </div>
          <div className="sec1-bg"></div>
        </div>
        <div className="absolute w-full top-[35%] flex justify-center ">
          <h2 className="text-white text-[140px] sec-text">belong</h2>
        </div>
      </main>
    </section>
  );
};

export default Section1;
