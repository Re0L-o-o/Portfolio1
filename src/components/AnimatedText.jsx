import { useEffect, useRef } from "react";
import { animate, stagger, splitText } from "animejs";


export default function AnimatedText({ text }) {
  const textRef = useRef(null);

  useEffect(() => {
    // Split chars
  splitText(textRef.current, {
      chars: { class: "split-char" }
    });

    // Animate
    animate(".split-char", {
      y: ["0rem", "-1rem", "0rem"],
      loop: true,
      delay: stagger(100),
    });
  }, []);

 return <p ref={textRef}>{text}</p>;
}