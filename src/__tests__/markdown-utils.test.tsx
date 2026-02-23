import { parseMarkdownToJSX } from "../lib/markdown-utils";
import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";

describe("parseMarkdownToJSX", () => {
  it("renders plain text", () => {
    const jsx = parseMarkdownToJSX("Hello world");
    const { getByText } = render(<>{jsx}</>);
    expect(getByText("Hello world")).toBeInTheDocument();
  });

  it("renders bold text", () => {
    const jsx = parseMarkdownToJSX("This is **bold** text");
    const { getByText } = render(<>{jsx}</>);
    const bold = getByText("bold");

    // Updated expectation
    expect(bold.tagName).toBe("STRONG");
  });

  it("renders italic text", () => {
    const jsx = parseMarkdownToJSX("This is *italic* text");
    const { getByText } = render(<>{jsx}</>);
    const italic = getByText("italic");

    // Updated expectation
    expect(italic.tagName).toBe("EM");
  });

  it("renders links", () => {
    const jsx = parseMarkdownToJSX("A [link](https://example.com)");
    const { getByText } = render(<>{jsx}</>);
    const link = getByText("link");

    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "https://example.com");
  });

  it("handles mixed content", () => {
    const jsx = parseMarkdownToJSX("**Bold** and *italic* and [link](#)");
    const { getByText } = render(<>{jsx}</>);

    expect(getByText("Bold").tagName).toBe("STRONG");
    expect(getByText("italic").tagName).toBe("EM");
    expect(getByText("link")).toHaveAttribute("href", "#");
  });

  it("handles empty string", () => {
    const jsx = parseMarkdownToJSX("");
    expect(jsx).toEqual("");
  });
});