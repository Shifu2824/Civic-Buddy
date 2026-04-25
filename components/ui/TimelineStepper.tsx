"use client";

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Step {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
}

interface TimelineStepperProps {
  steps: Step[];
}

export function TimelineStepper({ steps }: TimelineStepperProps) {
  return (
    <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 py-6">
      {steps.map((step, index) => (
        <motion.div 
          key={step.id} 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="mb-10 last:mb-0 ml-8 relative"
        >
          {/* Icon node */}
          <span className="absolute -left-12 flex items-center justify-center w-8 h-8 bg-white border-2 border-primary rounded-full text-primary ring-4 ring-white">
            {step.icon}
          </span>
          
          <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900">
            {step.id}. {step.title}
          </h3>
          <p className="block mb-2 text-sm font-normal leading-relaxed text-gray-500">
            {step.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
