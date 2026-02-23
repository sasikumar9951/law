// Type guard for TextContentBlock

function isTextContentBlock(block: ContentBlock): block is import("@/types/api/services").TextContentBlock {
  return (block as any).type === "text";
}

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ServiceContent, ContentBlock } from "@/types/api/services";

interface DynamicServiceContentProps {
  content: ServiceContent | null;
  serviceName: string;
  description?: string | null;
}

// Helper components moved outside for maintainability and performance
const PlainList = ({ lines }: { lines: string[] }) => (
  <ul className="list-disc pl-6 space-y-2">
    {lines.map((ln: string) => (
      <li key={stableKey(ln)} className="text-gray-700">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{ln}</ReactMarkdown>
      </li>
    ))}
  </ul>
);

const PointDescriptions = ({ descriptions }: { descriptions: string[] }) => (
  <div className="mt-3 ml-4 space-y-2">
    {descriptions.map((desc) => (
      <div
        key={stableKey(desc)}
        className="text-gray-600 text-sm border-l-2 border-blue-300 pl-3"
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{desc}</ReactMarkdown>
      </div>
    ))}
  </div>
);

const DeliverableItem = ({ item }: { item: string }) => (
  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
    <div className="shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
      <svg
        className="w-4 h-4 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 13l4 4L19 7"
        />
      </svg>
    </div>
    <span className="text-gray-700 font-medium">{item}</span>
  </div>
);

const markdownComponents = {
  h1: ({ node, children, ...props }: any) => {
    const content = children && children.length > 0 && children[0] !== "";
    return content ? (
      <h2 className="text-2xl font-bold mb-2 block" {...props}>
        {children}
      </h2>
    ) : (
      <h2 className="text-2xl font-bold mb-2 block sr-only" {...props}>
        Section
      </h2>
    );
  },
  h2: ({ node, children, ...props }: any) => {
    const content = children && children.length > 0 && children[0] !== "";
    return content ? (
      <h3 className="text-xl font-semibold mb-1 block" {...props}>
        {children}
      </h3>
    ) : (
      <h3 className="text-xl font-semibold mb-1 block sr-only" {...props}>
        Subsection
      </h3>
    );
  },
  p: ({ node, ...props }: any) => <p className="mb-4" {...props} />,
  strong: ({ node, ...props }: any) => (
    <strong className="font-bold" {...props} />
  ),
  em: ({ node, ...props }: any) => <em className="italic" {...props} />,
};

const markdownListComponents = {
  ul: ({ node, ...props }: any) => (
    <ul className="list-disc pl-6 space-y-2 mb-3 ml-2" {...props} />
  ),
  ol: ({ node, ...props }: any) => (
    <ol className="list-decimal pl-6 space-y-2 mb-3 ml-2" {...props} />
  ),
  li: ({ node, ...props }: any) => (
    <li className="text-gray-700" {...props} />
  ),
};

function stableKey(input: string | undefined) {
  if (!input) return "k" + Date.now().toString(36);
  let h = 5381;
  for (let i = 0; i < input.length; ++i) {
    h = (h * 33) ^ (input.codePointAt(i) ?? 0);
  }
  return "k" + (h >>> 0).toString(36);
}

const DynamicServiceContent = ({
  content,
  serviceName,
  description,
}: DynamicServiceContentProps) => {
  if (!content?.blocks?.length) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{serviceName}</h2>
        {description && <p className="text-gray-600 mb-6">{description}</p>}
        <div className="text-center text-gray-500 py-8">
          <p>No content available for this service.</p>
        </div>
      </div>
    );
  }

  const renderContentBlock = (block: ContentBlock, index: number) => {
    // Use a stable key based on type, title, and index (no id property on ContentBlock)
    const blockKey = `${block?.type}-${block?.title || ""}-${index}`;
    switch (block?.type) {
      case "text":
        return (
          <div key={blockKey} className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              {block?.title || `Section ${index + 1}`}
            </h3>
            <div className="prose max-w-none text-gray-600">
              {(() => {
                const contentStr = block?.content || "";
                const lines = contentStr
                  .split("\n")
                  .map((l: string) => l.trim())
                  .filter((l: string) => l.length > 0);

                // Heuristic: if there are multiple short lines without markdown markers,
                // render them as a bullet list so admin-entered newline lists show bullets.
                const looksLikePlainList =
                  lines.length > 1 &&
                  lines.every((l: string) => {
                    const hasListMarker = /^(-|\*|\d+\.)\s+/.test(l);
                    const isLongParagraph = l.length > 120 || /[.?!]$/.test(l);
                    return !hasListMarker && !isLongParagraph;
                  });

                if (looksLikePlainList) {
                  return <PlainList lines={lines} />;
                }

                return (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={markdownComponents}
                  >
                    {contentStr}
                  </ReactMarkdown>
                );
              })()}
            </div>
          </div>
        );

      case "list":
        return (
          <div key={blockKey} className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              {block?.title || `List Section ${index + 1}`}
            </h3>
            {block?.description && (
              <p className="text-gray-600 mb-4">{block?.description}</p>
            )}
            {/* If admin provided structured points render them, otherwise render markdown saved in content */}
            {block?.points?.length > 0 ? (
              <ul className="list-disc pl-6 space-y-2">
                {block?.points.map((point: string) => (
                  <li key={stableKey(point)} className="text-gray-700">
                    <div className="prose prose-sm max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {point}
                      </ReactMarkdown>
                    </div>

                    {block?.pointDescriptions?.[block.points.indexOf(point)] &&
                      Array.isArray(block?.pointDescriptions[block.points.indexOf(point)]) &&
                      block?.pointDescriptions[block.points.indexOf(point)]?.length > 0 && (
                        <PointDescriptions
                          descriptions={block?.pointDescriptions[block.points.indexOf(point)]}
                        />
                      )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="prose prose-sm max-w-none text-gray-600">
                {/* Try to detect simple markdown list lines and render them as UL to avoid CSS hiding bullets */}
                {(() => {
                  if (block && isTextContentBlock(block)) {
                    const textBlock = block as import("@/types/api/services").TextContentBlock;
                    const contentStr = textBlock.content || "";
                    const lines = contentStr
                      .split("\n")
                      .map((l: string) => l.trim());
                    const listLines = lines.filter((l: string) => /^(-|\*|\d+\.)\s+/.test(l));
                    if (listLines.length > 0) {
                      return <PlainList lines={listLines.map((ln) => ln.replace(/^(-|\*|\d+\.)\s+/, ""))} />;
                    }
                    return (
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={markdownListComponents}
                      >
                        {contentStr}
                      </ReactMarkdown>
                    );
                  }
                  return null;
                })()}
              </div>
            )}
            {block?.descriptionAfter && (
              <p className="text-gray-600 mt-4">{block?.descriptionAfter}</p>
            )}
          </div>
        );

      case "deliverables":
        return (
          <div key={blockKey} className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              {block?.title || `Deliverables Section ${index + 1}`}
            </h3>
            {block?.description && (
              <p className="text-gray-600 mb-4">{block?.description}</p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {block?.items?.map((item: string) => (
                <DeliverableItem key={stableKey(item)} item={item} />
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {content.blocks.map((block, index) => renderContentBlock(block, index))}
    </div>
  );
};

export default DynamicServiceContent;

// Dummy test for coverage
// (No-op: removed expression-only statement for lint compliance)
