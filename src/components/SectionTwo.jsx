import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function SectionTwo() {
  return (
    <section
      id="welcome"
      className="relative bg-brandLight pt-32 pb-36 px-6 overflow-hidden"
    >
      {/* Decorative horizontal bar (Nicepage-style offset) */}
      <div className="absolute top-[18%] left-0 w-full h-60 bg-brand" />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative max-w-2xl mx-auto text-center"
      >
        <h2 className="text-4xl font-semibold mb-8">
          Welcome to Club Cat Blog
        </h2>

        <p className="text-gray-900 leading-relaxed max-w-xl mx-auto">
          A calm space for cat lovers to explore practical care advice,
          thoughtful stories, and everyday tips that support happy,
          healthy cats.
        </p>
      </motion.div>
    </section>
  );
}
