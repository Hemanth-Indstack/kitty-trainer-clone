import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function CardsSection() {
  return (
    <section id="topics" className="bg-brandLight py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

        {/* COLUMN 1 */}
        <div className="flex flex-col gap-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1543852786-1cf6624b9987"
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-center">
              <h4 className="text-lg font-semibold mb-2">Cat Cafés</h4>
              <p className="text-sm text-gray-600">
                Calm social spaces where cats and people feel at home.
              </p>
            </div>
          </motion.div>

          {/* Spacer */}
          <div className="hidden md:block h-24" />
        </div>

        {/* COLUMN 2 (SHIFTED DOWN) */}
        <div className="flex flex-col gap-16 md:pt-24">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1516979187457-637abb4f9353"
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-center">
              <h4 className="text-lg font-semibold mb-2">Cat Care</h4>
              <p className="text-sm text-gray-600">
                Everyday habits that help cats live healthier lives.
              </p>
            </div>
          </motion.div>
        </div>

        {/* COLUMN 3 */}
        <div className="flex flex-col gap-16">
          <div className="hidden md:block h-32" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1573865526739-10659fec78a5"
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-center">
              <h4 className="text-lg font-semibold mb-2">Pet Guides</h4>
              <p className="text-sm text-gray-600">
                Step-by-step advice for confident cat ownership.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
