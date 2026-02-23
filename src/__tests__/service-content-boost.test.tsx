import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ServiceContent from "@/components/non-auth-comp/(services)/service-content";

describe("ServiceContent deep coverage", () => {
  const mockContent = {
    blocks: [
      {
        type: "list" as const,
        title: "Features",
        points: ["Feature 1", "Feature 2"],
        pointDescriptions: {
          0: ["Desc 1"],
          1: ["Desc 2"],
        } as Record<number, string[]>,
      },
      {
        type: "list" as const,
        title: "Steps",
        points: ["Step 1"],
        pointDescriptions: {
          0: ["Do this"],
        } as Record<number, string[]>,
      },
    ],
  };

  it("renders service with blocks", () => {
    render(
      <ServiceContent
        content={mockContent}
        serviceName="Test Service"
        description="Test description"
      />
    );

    expect(screen.getByText("Feature 1")).toBeInTheDocument();
    expect(screen.getByText("Step 1")).toBeInTheDocument();
  });
});
