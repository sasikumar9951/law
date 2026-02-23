"use client";

import { motion } from "framer-motion";

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: "Choose Your Service",
      description:
        "Browse our wide range of legal services and select the one that fits your needs",
    },
    {
      number: 2,
      title: "Connect with Expert",
      description:
        "Get matched with a verified lawyer specialized in your required domain",
    },
    {
      number: 3,
      title: "Get Solution",
      description:
        "Receive professional consultation, documents, or reports as per your service",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600">
            Get legal help in three simple steps
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Step Number Circle */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="mx-auto w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center mb-6 text-4xl font-bold shadow-lg"
              >
                {step.number}
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-center leading-relaxed">
                {step.description}
              </p>

              {/* Connector line (only for non-last items on desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-4 w-8 h-0.5 bg-blue-300"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
