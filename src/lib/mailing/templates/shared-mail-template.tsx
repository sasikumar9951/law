import React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
} from "@react-email/components";

export type SharedMailTemplateBoxItem = {
  readonly label: string;
  readonly value: React.ReactNode;
};

export type SharedMailTemplateProps = {
  readonly preview: string;
  readonly heading: string;
  readonly salutation: string;
  readonly message: React.ReactNode;
  readonly boxHeading: string;
  readonly boxItems: ReadonlyArray<SharedMailTemplateBoxItem>;
  readonly companyName: string;
  readonly footer?: React.ReactNode;
};

export function SharedMailTemplate({
  preview,
  heading,
  salutation,
  message,
  boxHeading,
  boxItems,
  companyName,
  footer,
}: Readonly<SharedMailTemplateProps>) {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>{heading}</Heading>
          <Text style={text}>{salutation}</Text>
          <Text style={text}>{message}</Text>
          <Section style={boxContainer}>
            <Heading as="h3" style={h3}>
              {boxHeading}
            </Heading>
            {boxItems.map((item) => {
              let valueKey = "";
              if (typeof item.value === "string" || typeof item.value === "number" || typeof item.value === "boolean") {
                valueKey = String(item.value);
              } else if (React.isValidElement(item.value)) {
                valueKey = JSON.stringify(item.value.props ?? {});
              } else {
                try {
                  valueKey = JSON.stringify(item.value);
                } catch {
                  valueKey = "[complex]";
                }
              }
              return (
                <Text style={detailText} key={item.label + valueKey}>
                  <strong>{item.label}</strong> {item.value}
                </Text>
              );
            })}
          </Section>
          <Hr style={hr} />
          <Text style={footerText}>
            {footer || (
              <>
                Regards,<br />
                <strong>{companyName}</strong>
              </>
            )}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

// Styles (copy from any template for now)
const main = {
  backgroundColor: "#f6f9fc",
  padding: "24px 0",
};
const container = {
  backgroundColor: "#fff",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  margin: "0 auto",
  padding: "32px",
  maxWidth: "480px",
};
const h1 = {
  color: "#22223b",
  fontSize: "24px",
  fontWeight: 700,
  marginBottom: "16px",
};
const h3 = {
  color: "#22223b",
  fontSize: "18px",
  fontWeight: 600,
  margin: "16px 0 8px 0",
};
const text = {
  color: "#22223b",
  fontSize: "16px",
  margin: "8px 0",
};
const detailText = {
  color: "#22223b",
  fontSize: "15px",
  margin: "2px 0",
};
const boxContainer = {
  backgroundColor: "#f1f3f8",
  borderRadius: "6px",
  padding: "16px 20px",
  margin: "20px 0",
};
const hr = {
  border: "none",
  borderTop: "1px solid #e0e0e0",
  margin: "24px 0 12px 0",
};
const footerText = {
  color: "#6c757d",
  fontSize: "14px",
  margin: 0,
};
