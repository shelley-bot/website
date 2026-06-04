"use client";

interface F1ButtonProps {
  href: string;
  children: React.ReactNode;
}

export default function F1Button({ href, children }: F1ButtonProps) {
  return (
    <a
      href={href}
      className="relative inline-block group"
      style={{ textDecoration: "none" }}
    >
      {/* Hatch background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 4px,
            rgba(14,19,18,0.12) 4px,
            rgba(14,19,18,0.12) 5px
          )`,
        }}
      />

      {/* Hover fill */}
      <div className="absolute inset-0 bg-[#0e1312]/0 group-hover:bg-[#0e1312]/10 transition-colors duration-200" />

      {/* Corner brackets */}
      {/* top-left */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-[2px] border-l-[2px] border-[#0e1312]" />
      {/* top-right */}
      <div className="absolute top-0 right-0 w-3 h-3 border-t-[2px] border-r-[2px] border-[#0e1312]" />
      {/* bottom-left */}
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-[2px] border-l-[2px] border-[#0e1312]" />
      {/* bottom-right */}
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-[2px] border-r-[2px] border-[#0e1312]" />

      {/* Label */}
      <span className="relative z-10 block font-mono text-sm uppercase tracking-widest text-[#0e1312] px-7 py-3 font-semibold">
        {children}
      </span>
    </a>
  );
}