"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MotionWrapper from "@/components/ui/MotionWrapper";
import NetworkAnimation from "./animations/NetworkAnimation";
import DocumentAnimation from "./animations/DocumentAnimation";
import SolutionAnimation from "./animations/SolutionAnimation";

// Step configuration for the How It Works section
const steps = [
  {
    number: "01",
    title: "Join Our Community",
    description: "Create your account and become part of our growing network of electronics enthusiasts and experts.",
  },
  {
    number: "02",
    title: "Post Your Problem",
    description: "Share your electronics issue with detailed descriptions and images to get the best solutions.",
  },
  {
    number: "03",
    title: "Get Expert Solutions",
    description: "Receive verified solutions from our community of experienced technicians and hobbyists.",
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="relative z-10 py-24 md:py-32 overflow-hidden bg-transparent">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <MotionWrapper animation="fadeIn">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-20">
            <motion.div
              className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              Simple Process
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                How It Works
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in three simple steps and start solving electronics problems together
            </p>
          </div>
        </MotionWrapper>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex gap-2 p-2 bg-muted/50 rounded-2xl backdrop-blur-sm">
            {steps.map((step, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`relative px-6 py-3 rounded-xl font-medium transition-colors ${
                  activeStep === index
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Active indicator */}
                {activeStep === index && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-xl shadow-lg"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-sm font-bold">STEP {index + 1}</span>
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="relative">
          {/* Glassmorphic Container */}
          <div className="relative rounded-3xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-2xl overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                backgroundSize: '32px 32px',
              }} />
            </div>

            {/* Content Grid */}
            <div className="relative grid md:grid-cols-2 gap-8 p-6 md:p-12">
              {/* Animation Section */}
              <div className="relative p-6 md:p-8 order-2 md:order-1">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-muted/30 to-muted/10">
                  {/* Inner container with slight inset */}
                  <div className="absolute inset-2 rounded-[20px] bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm" />
                  
                  {/* Animation Content */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep}
                      initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 0.9, rotateY: 20 }}
                      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                      className="absolute inset-4 rounded-2xl overflow-hidden"
                    >
                      {activeStep === 0 && <NetworkAnimation />}
                      {activeStep === 1 && <DocumentAnimation />}
                      {activeStep === 2 && <SolutionAnimation />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Text Content Section */}
              <div className="flex flex-col justify-center p-6 md:p-8 order-1 md:order-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Step Number */}
                    <motion.div
                      className="text-8xl md:text-9xl font-bold text-primary/10 mb-4"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {steps[activeStep].number}
                    </motion.div>

                    {/* Title with Word Animation */}
                    <h3 className="text-3xl md:text-4xl font-bold mb-6">
                      {steps[activeStep].title.split(" ").map((word, i) => (
                        <motion.span
                          key={i}
                          className="inline-block mr-2"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + i * 0.1 }}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </h3>

                    {/* Description with Word Animation */}
                    <p className="text-lg text-muted-foreground mb-8">
                      {steps[activeStep].description.split(" ").map((word, i) => (
                        <motion.span
                          key={i}
                          className="inline-block mr-1"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + i * 0.03 }}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </p>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4">
                      <motion.button
                        onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                        className="px-6 py-3 rounded-xl border border-border hover:bg-muted transition-colors flex items-center gap-2"
                        whileHover={{ scale: 1.05, x: -5 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Previous
                      </motion.button>

                      <motion.button
                        onClick={() => setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0))}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg transition-shadow flex items-center gap-2"
                        whileHover={{ scale: 1.05, x: 5 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        Next
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </motion.button>
                    </div>

                    {/* Progress Indicator */}
                    <div className="flex gap-2 mt-8">
                      {steps.map((_, index) => (
                        <motion.div
                          key={index}
                          className={`h-1.5 rounded-full transition-all ${
                            index === activeStep ? "bg-primary w-12" : "bg-muted w-6"
                          }`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Accent Line */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
