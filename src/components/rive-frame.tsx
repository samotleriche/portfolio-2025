"use client";

import { useEffect } from "react";
import { useRive, Layout, Fit, Alignment } from "@rive-app/react-canvas";

export default function RiveFrame({
  src,
  stateMachine = "State Machine 1",
}: {
  src: string;
  stateMachine?: string;
}) {
  const { rive, RiveComponent } = useRive({
    src,
    stateMachine,
    autoplay: true,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
  });

  useEffect(() => {
    rive?.resizeDrawingSurfaceToCanvas();
  }, [rive]);

  return <RiveComponent style={{ width: "100%", height: "100%" }} />;
}
