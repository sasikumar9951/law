"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { landing } from "@/lib/text/landing";

const ServicesGrid = () => {
  const router = useRouter();

  const services = [
    {
      icon: "📞",
      title: "On Call Lawyer Consultation",
      description: "Get instant legal advice from verified lawyers via call",
      features: [
        "Immediate consultation",
        "Verified lawyers",
        "Confidential advice",
      ],
      price: "₹499",
      link: "/services",
    },
    {
      icon: "🏠",
      title: "Property Related Services",
      description:
        "Complete property legal services including paper review, title search, and agreements",
      features: [
        "Property paper review",
        "Title search report",
        "Property agreements",
      ],
      price: "₹999",
      link: "/services",
    },
    {
      icon: "📋",
      title: "Document Review Services",
      description:
        "Expert review of your legal documents with detailed PDF reports",
      features: ["PDF report", "Oral consultation", "Expert analysis"],
      price: "₹799",
      link: "/services",
    },
    {
      icon: "📝",
      title: "Drafting Services",
      description:
        "Professional drafting of rent agreements, property agreements, and more",
      features: [
        "Expert drafting",
        "Multiple packages",
        "10 min pre-consultation",
      ],
      price: "Custom",
      link: "/services",
    },
    {
      icon: "⚖️",
      title: "Legal Notices",
      description:
        "Drafting and reply to legal notices with lawyer consultation",
      features: [
        "Professional drafting",
        "Legal consultation",
        "Quick turnaround",
      ],
      price: "Custom",
      link: "/services",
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
            Our Legal Services
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive legal solutions for all your needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => router.push(service.link)}
            >
              {/* Icon */}
              <div className="text-5xl mb-4">{service.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-6">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <svg
                      className="w-4 h-4 text-green-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Price and CTA */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <span className="text-blue-600 font-bold text-lg">
                  Starting from {service.price}
                </span>
                <span className="text-blue-600 font-semibold hover:underline">
                  Learn More →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
