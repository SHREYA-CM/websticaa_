"use client";

import React from "react";

export const WebflowPreview = () => {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 pointer-events-none select-none">

      {/* ✅ BIG WEBFLOW LEFT PANEL */}
      <img
        src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/664f0bfb372b6bebb524a65f_shape-14.svg"
        alt="webflow-panel"
        className="w-[320px] md:w-[380px] lg:w-[430px] opacity-90"
      />

      {/* ✅ THE WEBFLOW EXPERT (right blue panel) */}
      <img
        src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/664f0bfb372b6bebb524a65f_shape-14.svg"
        alt="webflow-expert"
        className="absolute top-[120px] left-[260px] w-[360px] opacity-90"
      />

      {/* ✅ LEFT TOP BLUE FRAME (designer icon) */}
      <img
        src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/640eafea2e85e8e089c74bc7_shape-42.svg"
        alt="designer-frame"
        className="absolute -top-[150px] left-[60px] w-[180px]"
      />

      {/* ✅ DESIGNER LABEL */}
      <img
        src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/640eb05b6aa303883ea79853_shape-44.svg"
        alt="designer-label"
        className="absolute -top-[75px] left-[160px] w-[160px]"
      />

      {/* ✅ AI + FIGMA + W LOGO BAR */}
      <img
        src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/664f0bfb372b6bebb524a65f_shape-14.svg"
        alt="tools-bar"
        className="absolute top-[200px] -left-[40px] w-[70px]"
      />

      {/* ✅ CLIENT LABEL */}
      <img
        src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/640eb0526aa30385e4a7974e_shape-43.svg"
        alt="client-label"
        className="absolute top-[350px] -left-[120px] w-[160px]"
      />
    </div>
  );
};

export default WebflowPreview;
