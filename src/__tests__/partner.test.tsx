import { render } from "@testing-library/react";
import Partner from "@/components/non-auth-comp/(services)/partner";

const fullServiceData = {
  id: "test-id",
  slug: "test-slug",
  isActive: true,
  categoryName: "test-category",
  formId: "form-1",

  name: "Test Partnership Service",
  description:
    "**Bold description** with _markdown_ and a [link](https://example.com)",

  rating: [{ rating: 4 }, { rating: 5 }],
  reviewCount: 2,
  customerCount: 10,
  averageRating: undefined,

  contentSections: [
    {
      title: "List Section",
      type: "list",
      description: "List description with *markdown*.",
      points: ["Point **one**", "Point _two_"],
      descriptionAfter: "After list description.",
    },
    {
      title: "Text Section",
      type: "text",
      content: "# Heading\nParagraph with **bold** and _italic_.",
    },
    {
      title: "Image Section",
      type: "image",
      imageUrl: "https://via.placeholder.com/150",
      caption: "Sample image caption",
    },
    {
      title: "Table Section",
      type: "table",
      rows: [
        ["Header 1", "Header 2"],
        ["Cell 1", "Cell 2"],
      ],
      caption: "Sample table caption",
    },
  ],
} as any; 

describe("Partner Component", () => {
  it("renders default UI", () => {
    render(<Partner />);
  });

  it("renders all branches with full serviceData", () => {
    render(<Partner serviceData={fullServiceData} contentImage="" />);
  });
});
