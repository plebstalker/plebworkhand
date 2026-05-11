"use client";

import { useEffect, useState } from "react";

interface AIAvatarProps {
  isSpeaking: boolean;
}

export function AIAvatar({ isSpeaking }: AIAvatarProps) {
  const [mouthOpen, setMouthOpen] = useState(false);

  useEffect(() => {
    if (!isSpeaking) {
      setMouthOpen(false);
      return;
    }

    // Animate mouth while speaking
    const interval = setInterval(() => {
      setMouthOpen((prev) => !prev);
    }, 150);

    return () => clearInterval(interval);
  }, [isSpeaking]);

  return (
    <div className="relative flex items-center justify-center">
      {/* Avatar circle */}
      <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border-4 border-primary/30 flex items-center justify-center">
        {/* Face */}
        <svg
          viewBox="0 0 100 100"
          className="w-28 h-28 md:w-40 md:h-40"
        >
          {/* Left eye */}
          <ellipse
            cx="35"
            cy="40"
            rx="8"
            ry="10"
            fill="currentColor"
            className="text-foreground"
          />
          {/* Right eye */}
          <ellipse
            cx="65"
            cy="40"
            rx="8"
            ry="10"
            fill="currentColor"
            className="text-foreground"
          />
          {/* Eye highlights */}
          <circle cx="38" cy="37" r="3" fill="white" />
          <circle cx="68" cy="37" r="3" fill="white" />
          {/* Mouth */}
          <ellipse
            cx="50"
            cy="70"
            rx={mouthOpen ? 12 : 15}
            ry={mouthOpen ? 10 : 4}
            fill="currentColor"
            className="text-primary transition-all duration-100"
          />
          {/* Blush */}
          <ellipse cx="22" cy="55" rx="8" ry="5" fill="#ffb8a0" opacity="0.5" />
          <ellipse cx="78" cy="55" rx="8" ry="5" fill="#ffb8a0" opacity="0.5" />
        </svg>

        {/* Speaking indicator rings */}
        {isSpeaking && (
          <>
            <div className="absolute inset-0 rounded-full border-2 border-primary/40 animate-ping" />
            <div
              className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping"
              style={{ animationDelay: "0.2s" }}
            />
          </>
        )}
      </div>
    </div>
  );
}
