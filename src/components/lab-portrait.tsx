"use client";

import { useState } from "react";
import AnimatedAvatar from "@/components/animated-avatar";

export default function LabPortrait() {
  const [engaged, setEngaged] = useState(false);

  return (
    <div
      className="h-full w-full"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
    >
      <AnimatedAvatar engaged={engaged} />
    </div>
  );
}
