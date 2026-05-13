import { useEffect } from "react";

import gsap from "gsap";

function useGsapReveal(className) {

  useEffect(() => {

    gsap.fromTo(

      className,

      {
        opacity: 0,
        y: 100,
      },

      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
      }
    );

  }, [className]);
}

export default useGsapReveal;