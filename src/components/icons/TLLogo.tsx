import React from "react";
import { IconProps } from "./index";

function TLLogo({ className }: IconProps) {
  return (
    <svg
      width="300"
      height="300"
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="tl-mark-gradient"
          x1="0"
          y1="0"
          x2="300"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f3c98a" />
          <stop offset="32%" stopColor="#ef8a62" />
          <stop offset="52%" stopColor="#e0568f" />
          <stop offset="74%" stopColor="#6a6dff" />
          <stop offset="100%" stopColor="#2ec8c0" />
        </linearGradient>
      </defs>
      <g className="tl-mark-a">
      <mask id="path-1-inside-1_3_29" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M90 210L90 3.93402e-06L1.31134e-05 0L5.72268e-06 210L0 300H90L300 300V210L90 210Z"
        />
      </mask>
      <path
        d="M90 3.93402e-06L104 4.44265e-06C104 -7.73198 97.732 -14 90 -14L90 3.93402e-06ZM90 210L76 210C76 217.732 82.268 224 90 224L90 210ZM1.31134e-05 0L1.37254e-05 -14C-3.71302 -14 -7.27397 -12.525 -9.89948 -9.8995C-12.525 -7.27399 -14 -3.71303 -14 -4.92716e-07L1.31134e-05 0ZM5.72268e-06 210L14 210L14 210L5.72268e-06 210ZM0 300L-14 300C-14 303.713 -12.525 307.274 -9.8995 309.899C-7.27399 312.525 -3.71303 314 0 314V300ZM90 300L90 286H90V300ZM300 300L300 314C303.713 314 307.274 312.525 309.899 309.9C312.525 307.274 314 303.713 314 300H300ZM300 210H314C314 202.268 307.732 196 300 196L300 210ZM76 3.4254e-06L76 210L104 210L104 4.44265e-06L76 3.4254e-06ZM1.25015e-05 14L90 14L90 -14L1.37254e-05 -14L1.25015e-05 14ZM14 210L14 4.92716e-07L-14 -4.92716e-07L-14 210L14 210ZM14 300L14 210L-14 210L-14 300L14 300ZM90 286H0V314H90V286ZM300 286L90 286L90 314L300 314L300 286ZM286 210V300H314V210H286ZM90 224L300 224L300 196L90 196L90 224Z"
        className="tl-mark-fill"
        fill="currentColor"
        mask="url(#path-1-inside-1_3_29)"
      />
      </g>
      <g className="tl-mark-b">
      <mask id="path-3-inside-2_3_29" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M195 300L195 90L300 90V2.68222e-05L195 3.93402e-06L105 0L7.86805e-06 5.95375e-07L0 90L105 90L105 300H195Z"
        />
      </mask>
      <path
        d="M195 90L195 76C191.287 76 187.726 77.475 185.101 80.1005C182.475 82.726 181 86.287 181 90L195 90ZM195 300V314C202.732 314 209 307.732 209 300L195 300ZM300 90L300 104C303.713 104 307.274 102.525 309.899 99.8995C312.525 97.274 314 93.713 314 90H300ZM300 2.68222e-05H314C314 -7.73196 307.732 -14 300 -14L300 2.68222e-05ZM195 3.93402e-06L195 -14L195 -14L195 3.93402e-06ZM105 0L105 -14L105 -14L105 0ZM7.86805e-06 5.95375e-07L7.78866e-06 -14C-7.73198 -14 -14 -7.73199 -14 -6.28544e-07L7.86805e-06 5.95375e-07ZM0 90L-14 90C-14 93.713 -12.525 97.274 -9.8995 99.8995C-7.27399 102.525 -3.71303 104 -1.01725e-06 104L0 90ZM105 90L119 90C119 82.268 112.732 76 105 76L105 90ZM105 300L91 300C91 303.713 92.475 307.274 95.1005 309.899C97.726 312.525 101.287 314 105 314V300ZM181 90L181 300L209 300L209 90L181 90ZM300 76L195 76L195 104L300 104L300 76ZM286 2.68222e-05V90H314V2.68222e-05H286ZM195 14L300 14L300 -14L195 -14L195 14ZM105 14L195 14L195 -14L105 -14L105 14ZM7.94743e-06 14L105 14L105 -14L7.78866e-06 -14L7.94743e-06 14ZM14 90L14 1.81929e-06L-14 -6.28544e-07L-14 90L14 90ZM105 76L1.01725e-06 76L-1.01725e-06 104L105 104L105 76ZM119 300L119 90L91 90L91 300L119 300ZM195 286H105V314H195V286Z"
        className="tl-mark-fill"
        fill="currentColor"
        mask="url(#path-3-inside-2_3_29)"
      />
      </g>
    </svg>
  );
}

export default TLLogo;
