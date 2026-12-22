"use client";

export function StaggerText({ text }: { text: string }) {
  return (
    <span className="char-stagger" aria-label={text}>
      {[...text].map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          aria-hidden="true"
          style={{ transitionDelay: `${idx * 14}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
