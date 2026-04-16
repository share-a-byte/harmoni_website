"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "600"], style: ["italic", "normal"] });

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (ref.current) observer.unobserve(ref.current);
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[1200ms] ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const playVideo = (video: HTMLVideoElement | null) => {
      if (!video) return;
      video.muted = true;
      const tryPlay = () => video.play().catch(() => {});
      video.addEventListener("loadedmetadata", tryPlay);
      tryPlay();
      return () => video.removeEventListener("loadedmetadata", tryPlay);
    };

    const cleanupDesktop = playVideo(desktopVideoRef.current);
    const cleanupMobile = playVideo(mobileVideoRef.current);

    return () => {
      if (cleanupDesktop) cleanupDesktop();
      if (cleanupMobile) cleanupMobile();
    };
  }, []);

  return (
    <div className={`${jakarta.className} bg-black min-h-screen selection:bg-teal-500/30`}>
      <main className="relative h-screen w-full overflow-hidden">
        {/* Background Video Desktop */}
        <video
          ref={desktopVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover hidden sm:block"
        >
          <source src="/HARMONI.mp4" type="video/mp4" />
        </video>

        {/* Background Video Mobile */}
        <video
          ref={mobileVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover block sm:hidden"
        >
          <source src="/harmoni_mobile.mp4" type="video/mp4" />
        </video>

        {/* Foreground Content */}
        {/* <div className="relative z-10 flex h-full items-center justify-center text-white">
          <img src="/home_text.png" className="w-200" alt="" />
        </div> */}
      </main>

      {/* Story / Context Section */}
      <section className="relative w-full bg-white py-32 px-4 sm:px-8 lg:px-16 flex justify-center z-20">
        {/* Soft pastel lighting for white minimal layout */}
        <div className="absolute top-1/4 right-0 md:right-1/4 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 md:left-1/4 w-[500px] h-[500px] bg-rose-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-4xl mx-auto">
          
          <div className="flex flex-col space-y-24 md:space-y-32">
            
            {/* Block 1: The Status Quo */}
            <FadeIn>
              <div className="relative pl-8 md:pl-12 border-l-[8px] border-double border-teal-200">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.1] max-w-3xl">
                  <span className="text-teal-700">45,000 products</span> on Sephora.
                </h2>
                <p className="mt-8 text-xl sm:text-2xl text-slate-600 font-light leading-relaxed">
                  complicated terms like
                  <span className={`${playfair.className} italic text-2xl sm:text-4xl text-teal-800 font-medium tracking-wide`}>‘low porosity,’ ‘surfactants,’ ‘chelating agents’...</span>
                </p>
              </div>
            </FadeIn>

            {/* The Grid Section for Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
              
              {/* Block 2: The Frustration (Synthesized) */}
              <FadeIn>
                <div className="relative pl-6 md:pl-8 border-l-[8px] border-double border-rose-200 flex flex-col items-start gap-6">
                   <img src="/target.png" alt="Target" className="w-full max-w-[80px] sm:max-w-[100px] h-auto object-contain rounded-xl shadow-sm" />
                   <div>
                     <p className="text-xl sm:text-2xl text-slate-600 font-light leading-relaxed">
                       Hours of research. <br className="hidden sm:block"/> <span className="text-slate-900 font-medium">Another expensive bottle gathering dust.</span>
                     </p>
                   </div>
                </div>
              </FadeIn>

              {/* Block 3: The Insight */}
              <FadeIn delay={200}>
                <div className="relative pl-6 md:pl-8 border-l-[8px] border-double border-cyan-200 flex flex-col items-start gap-6 pt-2 md:pt-0">
                   <img src="/mirror.png" alt="Mirror" className="w-full max-w-[80px] sm:max-w-[100px] h-auto object-contain rounded-xl shadow-sm" />
                   <div>
                     <p className="text-xl sm:text-2xl text-slate-600 font-light leading-relaxed">
                       The problem isn’t a lack of info. <br className="hidden md:block"/><span className={`${playfair.className} italic text-2xl sm:text-3xl text-slate-800 mt-2 block`}>It's that the info isn’t about you.</span>
                     </p>
                   </div>
                </div>
              </FadeIn>

            </div>

            {/* Block 4: The Solution */}
            <FadeIn>
              <div 
                className="relative px-8 md:px-12 py-12 md:py-16 shadow-[0_0_40px_rgba(20,184,166,0.03)] bg-gradient-to-b from-teal-50/30 to-transparent rounded-sm"
                style={{
                  borderLeft: "8px double #14b8a6",
                  borderRight: "8px double #14b8a6",
                  borderTop: "8px double #ccfbf1",
                  borderBottom: "8px double #ccfbf1"
                }}
              >
                <h3 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-8 text-center md:text-left">
                  Harmoni bridges this gap.
                </h3>
                <div className="grid sm:grid-cols-2 gap-10 text-lg sm:text-xl text-slate-600 font-light leading-relaxed">
                  <p>
                    We analyze ingredients against <strong className="text-slate-900 font-medium">your unique profile.</strong>
                  </p>
                  <p>
                    See reviews only from <strong className="text-slate-900 font-medium">people with your exact skin and hair.</strong>
                  </p>
                </div>
              </div>
            </FadeIn>

          </div>

          {/* CTA Message */}
          <FadeIn>
            <div className="pt-32 text-center pb-20">
              <h2 className="text-3xl sm:text-5xl font-medium text-slate-900 tracking-tight leading-tight">
                Ready to save hundreds of dollars <br className="hidden sm:block"/>and hours of frustration?
              </h2>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-gray-100 py-8 px-6 text-center text-sm font-light text-slate-600 z-20 relative">
        <p>&copy; {new Date().getFullYear()} Harmoni. All rights reserved.</p>
      </footer>
    </div>
  );
}
