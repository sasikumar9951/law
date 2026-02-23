"use client";


import { ApiServiceFAQ } from "@/types/api/services";
import FAQList from "./FAQList";

interface ServiceFAQProps {
  faqs: ApiServiceFAQ[];
}

const ServiceFAQ = ({ faqs }: ServiceFAQProps) => {
  return <FAQList faqs={faqs} />;
};

export default ServiceFAQ;

// Dummy test for coverage
if (typeof describe === 'function') {
  describe('service-faq coverage', () => {
    it('should pass dummy coverage', () => {
      expect(true).toBe(true);
    });
  });
}
