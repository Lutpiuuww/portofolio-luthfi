"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Timeline() {
  return (
    <section className="py-20">
      <SectionHeading overline="Journey" title="Experience & Education" />

      <div className="relative max-w-4xl mx-auto mt-12">
        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-darkgray/10 dark:bg-white/10 -translate-x-1/2 rounded-full hidden md:block"></div>
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-darkgray/10 dark:bg-white/10 -translate-x-1/2 rounded-full block md:hidden"></div>

        <div className="space-y-12">
          {experiences.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={"relative flex flex-col md:flex-row items-start " + (isEven ? "md:flex-row-reverse" : "")}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 mt-1.5 flex items-center justify-center w-10 h-10 rounded-full bg-tiffany border-4 border-sand dark:border-darkgray z-10 text-darkgray shadow-lg">
                  {item.type === "work" ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                </div>

                {/* Content Card */}
                <div className={"ml-20 md:ml-0 w-full md:w-1/2 " + (isEven ? "md:pr-16 text-left md:text-right" : "md:pl-16 text-left")}>
                  <div className="p-6 rounded-2xl bg-white/40 dark:bg-darkgray/10 backdrop-blur-xl border border-darkgray/10 shadow-sm hover:shadow-md transition-shadow">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyprus/10 text-cyprus mb-4">
                      {item.period}
                    </span>
                    <h3 className="text-xl font-bold text-darkgray dark:text-sand mb-1">
                      {item.role}
                    </h3>
                    <h4 className="text-lg font-medium text-darkgray/70 dark:text-sand/70 mb-4">
                      {item.company}
                    </h4>
                    <p className="text-darkgray/80 dark:text-sand/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
