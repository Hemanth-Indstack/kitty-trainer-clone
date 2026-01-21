import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function SectionOne() {
  return (
    <section
      id="hero"
      className="relative h-[72vh] bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1518791841217-8f162f1e1131)",
      }}
    >
      {/* Dark overlay (Nicepage-style) */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content container */}
      <div className="relative max-w-7xl mx-auto h-full px-6 flex items-end">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="ml-auto mb-24 text-right max-w-xl text-white"
        >
          <h5 className="uppercase tracking-widest text-sm mb-3">
            Tips for life with cats
          </h5>

          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            Cat Stories, News,
            <br />
            Tips & Tricks
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
