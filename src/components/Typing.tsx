"use client";
import { useEffect, useState } from "react";

const WORDS = ["frontend developer", "vtex · shopify · wake", "react + typescript", "software engineer"];

export default function Typing() {
  const [text, setText] = useState(WORDS[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, c = WORDS[0].length, del = true, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = WORDS[w];
      if (!del && c < word.length) c++;
      else if (!del) { del = true; t = setTimeout(tick, 1800); return; }
      else if (c > 0) c--;
      else { del = false; w = (w + 1) % WORDS.length; }
      setText(WORDS[w].slice(0, c));
      t = setTimeout(tick, del ? 40 : 80);
    };
    t = setTimeout(tick, 1800);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="font-mono text-sm md:text-base flex flex-wrap items-center gap-x-2">
      <span className="text-accent-strong">$</span>
      <span className="text-accent-2">curl</span>
      <span className="text-muted-4">-H</span>
      <span className="text-muted-1">&quot;role: {text}<span className="cursor-blink text-accent">|</span>&quot;</span>
    </div>
  );
}
