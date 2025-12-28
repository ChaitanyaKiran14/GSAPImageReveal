"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const sectionRef = useRef<HTMLDivElement | null>(null);


  //left to right reveal
  // useGSAP(
  //   () => {
  //     gsap.fromTo(".afterImage",{ clipPath: "inset(0 100% 0 0)",}, // fully hidden
  //       { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true, pin: true, }, }//fully revealed
  //     );
  //   },
  //   { scope: sectionRef }
  // );

  //right to ledt reveal
  useGSAP(
  () => {
    gsap.fromTo(
      ".afterImage",
      { clipPath: "inset(0 0 0 100%)" }, // Clip from LEFT (fully hidden)
      { 
        clipPath: "inset(0 0 0 0%)",     // Remove left clip (fully revealed)
        ease: "none", 
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: "top top", 
          end: "bottom top", 
          scrub: true, 
          pin: true, 
        }, 
      }
    );
  },
  { scope: sectionRef }
);

  return (
    <div>

      <section className="flex justify-center items-center h-screen w-full">
        <h1 className="text-4xl font-bold">
          Just checking this scroll reveal feature
        </h1>
      </section>

      <section ref={sectionRef} className="relative h-screen w-full overflow-hidden">
        <div className="comparisonImage beforeImage absolute inset-0">
          <Image src="https://assets.codepen.io/16327/before.jpg" alt="before" fill className="object-cover" priority/>
        </div>

        <div className="comparisonImage afterImage absolute inset-0">
          <Image src="https://assets.codepen.io/16327/after.jpg"  alt="after"  fill className="object-cover"/>
        </div>
      </section>
    </div>
  );
}
