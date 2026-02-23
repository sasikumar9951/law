import { render, screen } from "@testing-library/react";
import Partner from "@/components/non-auth-comp/(services)/partner";

describe("Partner deep coverage", () => {
  it("renders main sections", () => {
    render(<Partner />);

    // Top heading
    expect(screen.getByText("PARTNERSHIP FIRM")).toBeInTheDocument();

    // Section heading
    expect(screen.getByText("How It Works")).toBeInTheDocument();

    // One of the steps
    expect(
      screen.getByText("Choose your required Product & Pay"),
    ).toBeInTheDocument();
  });
});
