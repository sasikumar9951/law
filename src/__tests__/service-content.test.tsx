import { render } from "@testing-library/react";
import ServiceContent from "@/components/non-auth-comp/(services)/service-content";

describe("Service Content", () => {
  it("renders successfully", () => {
    const mockContent = [
      {
        title: "Test Title",
        description: "Test Description",
        blocks: [
          {
            type: "paragraph",
            content: "Test paragraph content",
          },
        ],
      },
    ];

    render(
      <ServiceContent
        content={mockContent as any}
        serviceName="Test Service"
      />,
    );
  });
});
