import { render } from "@testing-library/react";
import Faq from "@/components/non-auth-comp/faq";

describe("Faq Component", () => {
  it("renders without crashing", () => {
    render(<Faq />);
  });
});
