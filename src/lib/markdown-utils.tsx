import React from "react";

/**
 * Simple markdown to JSX converter - handles bold, italic, and links
 */
export function parseMarkdownToJSX(text: string): React.ReactNode {
  if (!text || typeof text !== "string") {
    console.log("Invalid input:", text);
    return text;
  }

  console.log("Parsing markdown:", text.substring(0, 100));

  const elements: React.ReactNode[] = [];
  let keyCounter = 0;
  let pos = 0;

  while (pos < text.length) {
    // Look for ** (bold)
    const boldIdx = text.indexOf("**", pos);

    if (boldIdx === -1) {
      // No more bold markers, add remaining text
      if (pos < text.length) {
        const remaining = text.substring(pos);
        elements.push(...processItalicAndLinks(remaining, keyCounter));
        keyCounter += 100;
      }
      break;
    }

    // Add text before bold marker
    if (boldIdx > pos) {
      const before = text.substring(pos, boldIdx);
      elements.push(...processItalicAndLinks(before, keyCounter));
      keyCounter += 100;
    }

    // Find closing **
    const boldEndIdx = text.indexOf("**", boldIdx + 2);
    if (boldEndIdx === -1) {
      // No closing **, treat as regular text
      elements.push(text.substring(boldIdx));
      break;
    }

    // Extract content between ** markers
    const boldContent = text.substring(boldIdx + 2, boldEndIdx);

    console.log("Found bold text:", boldContent.substring(0, 50));

    // Add bold element
    elements.push(
      React.createElement(
        "strong",
        { key: `bold-${keyCounter}`, className: "font-bold" },
        boldContent,
      ),
    );
    keyCounter++;

    pos = boldEndIdx + 2;
  }

  console.log("Elements returned:", elements.length);
  return elements.length > 0 ? elements : text;
}

function processItalicAndLinks(
  text: string,
  startKey: number,
): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  let keyCounter = startKey;
  let pos = 0;

  while (pos < text.length) {
    // Look for [ (link start)
    const linkIdx = text.indexOf("[", pos);
    const starIdx = text.indexOf("*", pos);

    let nextMarker: string | null = null;
    let nextIdx = -1;

    if (linkIdx !== -1 && (starIdx === -1 || linkIdx < starIdx)) {
      nextMarker = "[";
      nextIdx = linkIdx;
    } else if (starIdx !== -1) {
      nextMarker = "*";
      nextIdx = starIdx;
    }

    if (!nextMarker) {
      // No more markers
      if (pos < text.length) {
        elements.push(text.substring(pos));
      }
      break;
    }

    // Add text before marker
    if (nextIdx > pos) {
      elements.push(text.substring(pos, nextIdx));
    }

    if (nextMarker === "[") {
      // Process link: [text](url)
      const closeBracketIdx = text.indexOf("]", nextIdx);
      if (
        closeBracketIdx !== -1 &&
        closeBracketIdx + 1 < text.length &&
        text[closeBracketIdx + 1] === "("
      ) {
        const closeParenIdx = text.indexOf(")", closeBracketIdx + 2);
        if (closeParenIdx !== -1) {
          const linkText = text.substring(nextIdx + 1, closeBracketIdx);
          const linkUrl = text.substring(closeBracketIdx + 2, closeParenIdx);

          elements.push(
            React.createElement(
              "a",
              {
                key: `link-${keyCounter++}`,
                href: linkUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-blue-600 underline",
              },
              linkText,
            ),
          );
          pos = closeParenIdx + 1;
          continue;
        }
      }

      // Not a valid link, treat [ as text
      elements.push("[");
      pos = nextIdx + 1;
    } else if (nextMarker === "*") {
      // Make sure it's not **
      if (nextIdx + 1 < text.length && text[nextIdx + 1] === "*") {
        // This is **, skip and let parent handle it
        elements.push("*");
        pos = nextIdx + 1;
      } else {
        // Single *, look for closing *
        const closeStarIdx = text.indexOf("*", nextIdx + 1);
        if (closeStarIdx !== -1) {
          const italicContent = text.substring(nextIdx + 1, closeStarIdx);

          elements.push(
            React.createElement(
              "em",
              { key: `italic-${keyCounter++}`, className: "italic" },
              italicContent,
            ),
          );
          pos = closeStarIdx + 1;
        } else {
          // No closing *, treat as text
          elements.push(text.substring(nextIdx));
          break;
        }
      }
    }
  }

  return elements;
}
