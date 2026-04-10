"use client";

import { useState } from "react";

// Images that exist in /public/images/
const AVAILABLE_IMAGES = new Set([
  "RED-DONE", "CLAWZY", "TALKER", "SHAGAO", "SMOOTH",
  "COOKED", "FINGERLICK", "THIRTEEN", "CLAW-INF", "SHRIMPHEART",
  "OH-SHIT", "SHALO", "CLUSTER", "HARDSHELL",
  "404", "SHRIMP-SEX", "IM-SHRIMP", "ZZZZ-SHRIMP",
  "CLAW-ATM", "SHRIMP-GOGO", "OH-NO", "BOSS-SHRIMP", "THINK-SHRIMP",
  "LOVER-SHRIMP", "SHRIMP-MUM", "JOKER-SHRIMP",
]);

export function ShrimpImage({
  code,
  size = 256,
  className = "",
}: {
  code: string;
  size?: number;
  className?: string;
}) {
  const hasImage = AVAILABLE_IMAGES.has(code);
  const [errored, setErrored] = useState(false);
  const src = hasImage && !errored ? `/images/${code}.png` : "/images/placeholder.svg";

  return (
    <img
      src={src}
      alt={code}
      width={size}
      height={size}
      className={className}
      onError={() => setErrored(true)}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}
