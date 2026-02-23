"use client";

import { motion } from "framer-motion";

const Second = () => {
  const reasons = [
    {
      icon: "shield",
      title: "Verified Expert Lawyers",
      description:
        "All our lawyers are verified professionals with proven expertise in their respective domains",
    },
    {
      icon: "bolt",
      title: "Quick & Efficient",
      description:
        "Get instant consultations and fast document processing. Most services completed within 24-48 hours",
    },
    {
      icon: "rupee",
      title: "Affordable Pricing",
      description:
        "Transparent pricing with no hidden charges. Multiple packages to suit your needs and budget",
    },
    {
      icon: "package",
      title: "Comprehensive Services",
      description:
        "One-stop solution for all your legal needs from consultation to documentation",
    },
  ];

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case "shield":
        return (
          <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
        );
      case "bolt":
        return (
          <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0110 2v5H6a1 1 0 00-.82 1.573l7 10A1 1 0 0016 17v-5h4a1 1 0 00.82-1.573l-7-10a1 1 0 00-1.7.046z" clipRule="evenodd" />
          </svg>
        );
      case "rupee":
        return (
          <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8.16 5.314l4.897-1.596A1 1 0 0115 4.97v4.82a33.94 33.94 0 01-5.5 1.378c.973 1.372 1.5 2.96 1.5 4.632 0 2.97-1.84 5.742-4.5 6.868V15.97c1.418-.674 2.5-2.102 2.5-3.74 0-.993-.287-1.923-.784-2.718a1 1 0 00-1.36.096l-2.696 3.348a1 1 0 01-.78.288H2a1 1 0 01-1-1v-.5a1 1 0 011-1h.191l2.696-3.348a1 1 0 00.096-1.36 3.994 3.994 0 01-.784-2.718 5 5 0 011.384-3.268z" />
          </svg>
        );
      case "package":
        return (
          <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-gray-50">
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
            Why Choose Vakilfy?
          </h2>
          <p className="text-lg text-gray-600">
            Your trusted partner for all legal matters
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6"
              >
                {getIcon(reason.icon)}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Second;
