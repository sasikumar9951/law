import { render } from "@testing-library/react";
import DynamicServiceFAQ from "@/components/non-auth-comp/(services)/dynamic-service-faq";

describe("Dynamic Service FAQ", () => {
  it("renders successfully", () => {
    const mockFaqs = [
      {
        id: 1,
        question: "Test Question?",
        answer: "Test Answer",
      },
    ];

    render(<DynamicServiceFAQ faqs={mockFaqs as any} />);
  });
});
