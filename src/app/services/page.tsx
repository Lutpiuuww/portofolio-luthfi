"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { services, processSteps, personalInfo } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/services/ServiceCard';
import PageTransition from '@/components/ui/PageTransition';
import Button from '@/components/ui/Button';
import { Mail, MessageCircle, ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-sand overflow-hidden">
        {/* Hero Section */}
        <section className="bg-darkgray py-20 px-6 sm:px-12 md:px-24 rounded-b-[3rem] shadow-2xl relative z-10">
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            <SectionHeading 
              overline="Services" 
              title="What I Offer" 
              subtitle="Comprehensive digital solutions tailored to your unique needs, from initial concept to final deployment."
              align="center"
              className="mb-0 [&>h2]:text-white [&>p]:text-sand/80" 
            />
          </div>
        </section>

        {/* Services Grid Section */}
        <section className="py-24 px-6 sm:px-12 md:px-24 relative">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
            >
              {services.map((service) => (
                <motion.div key={service.id} variants={itemVariants} className="h-full">
                  <ServiceCard service={service} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 px-6 sm:px-12 md:px-24 bg-cyprus/5 relative">
          <div className="max-w-7xl mx-auto">
            <SectionHeading 
              overline="Process" 
              title="How I Work" 
              align="center" 
              className="mb-20"
            />

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              className="relative flex flex-col lg:flex-row gap-8 lg:gap-4 justify-between"
            >
              {/* Connecting Line (Desktop) */}
              <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-cyprus/20 via-tiffany/50 to-cyprus/20 -z-10 rounded-full" />
              
              {/* Connecting Line (Mobile) */}
              <div className="block lg:hidden absolute top-[10%] bottom-[10%] left-10 w-1 bg-gradient-to-b from-cyprus/20 via-tiffany/50 to-cyprus/20 -z-10 rounded-full" />

              {processSteps.map((step, index) => (
                <motion.div 
                  key={step.step}
                  variants={itemVariants}
                  className="relative flex flex-row lg:flex-col items-center lg:items-center text-left lg:text-center flex-1 z-10"
                >
                  <div className="flex-shrink-0 w-20 h-20 rounded-full bg-tiffany border-8 border-sand text-darkgray font-black text-2xl flex items-center justify-center shadow-xl mb-0 lg:mb-6 mr-6 lg:mr-0 z-10">
                    {step.step}
                  </div>
                  
                  <div className="bg-white/40 backdrop-blur-md border border-white/60 p-6 rounded-2xl w-full lg:w-[90%] mx-auto hover:border-tiffany/50 transition-colors shadow-lg">
                    <h3 className="text-xl font-bold text-cyprus mb-3">{step.title}</h3>
                    <p className="text-darkgray/70 text-sm md:text-base leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow for Desktop */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-6 top-[3rem] text-cyprus/40 transform -translate-y-1/2">
                      <ArrowRight size={32} />
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="py-24 px-6 sm:px-12 md:px-24">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative p-10 md:p-16 rounded-[3rem] bg-darkgray overflow-hidden text-center shadow-2xl"
            >
              {/* Decorative Orbs */}
              <div className="absolute -top-20 -left-20 w-64 h-64 bg-tiffany/20 rounded-full blur-[80px]" />
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-cyprus rounded-full blur-[80px]" />

              <div className="relative z-10 flex flex-col items-center">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                  Ready to Start Your Project?
                </h2>
                <p className="text-sand/80 text-lg md:text-xl max-w-2xl mb-12">
                  Let's create something amazing together. Reach out to discuss your ideas, and I'll help you bring them to life.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
                  <Button 
                    href={`mailto:${personalInfo.email}`} 
                    variant="primary" 
                    size="lg"
                    icon={<Mail size={20} />}
                    className="w-full sm:w-auto"
                  >
                    Send Email
                  </Button>
                  
                  <Button 
                    href={`https://wa.me/62${personalInfo.phone.substring(1)}`} 
                    variant="secondary" 
                    size="lg"
                    icon={<MessageCircle size={20} />}
                    className="w-full sm:w-auto bg-white/5 border-tiffany/50 hover:bg-tiffany hover:text-darkgray"
                  >
                    WhatsApp
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
