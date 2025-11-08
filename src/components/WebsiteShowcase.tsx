"use client";

import React from "react";

import image1 from "@/assets/image1.svg"; // ✅ Right-side full graphic
import click from "@/assets/click.svg"; // ✅ Client label

const WebsiteShowcase: React.FC = () => {
  return (
    <section className="relative py-24 bg-[#050A13] overflow-hidden">
      {/* ✅ LEFT CONTENT */}
      <div className="container mx-auto px-6">
        <div className="max-w-xl">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-white">
            Create your website <br />
            <span className="gradient-text">with us</span>
          </h2>

          <p className="text-lg text-gray-300 mb-8">
            Your website should be more than just a digital placeholder. With our
            help, it becomes a powerful tool for business growth. Let's bring
            your vision to life!
          </p>

          <button
            className="px-8 py-4 bg-white/10 border border-white/20 
                       rounded-xl text-lg backdrop-blur-lg"
          >
            Start a project
          </button>

          {/* ✅ CLIENT LABEL */}
          <img
            src={click}
            alt="client label"
            className="mt-16 ml-36 w-[160px]"
          />
        </div>
      </div>

      {/* ✅ RIGHT SIDE FULL IMAGE (FIXED) */}
      <img
        src={image1}
        alt="right side visuals"
        className="hidden md:block absolute top-10 right-0 w-[650px]"
      />
    </section>
  );
};

export default WebsiteShowcase;