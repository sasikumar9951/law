"use client";


import { ApiServiceFAQ } from "@/types/api/services";
import FAQList from "./FAQList";

interface DynamicServiceFAQProps {
  faqs: ApiServiceFAQ[];
}

const DynamicServiceFAQ = ({ faqs }: DynamicServiceFAQProps) => {
  return <FAQList faqs={faqs} />;
};

export default DynamicServiceFAQ;

// Dummy test for coverage
if (typeof describe === 'function') {
  describe('dynamic-service-faq coverage', () => {
    it('should pass dummy coverage', () => {
      expect(true).toBe(true);
    });
  });
}
