
import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Section, Text, Hr } from "@react-email/components";
import { render } from "@react-email/render";
import { main, container, h1, h3, text, detailText, boxContainer, hr, footer } from "./emailStyles";

export type CaseStatusUpdateTemplateParams = {
  customerName: string;
  serviceName: string;
  caseId: string;
  oldStatus: string;
  newStatus: string;
  companyName: string;
};

export const generateCaseStatusUpdateEmail = async (
  params: CaseStatusUpdateTemplateParams
) => {
  const {
    customerName,
    serviceName,
    caseId,
    oldStatus,
    newStatus,
    companyName,
  } = params;

  const htmlContent = (
    <Html>
      <Head />
      <Preview>Case Status Updated - {serviceName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={{ ...h1, color: "#17a2b8" }}>Case Status Updated</Heading>

          <Text style={text}>Dear {customerName},</Text>

          <Text style={text}>
            Your case status for <strong>{serviceName}</strong> has been
            updated.
          </Text>

          <Section style={boxContainer}>
            <Heading as="h3" style={h3}>
              Case Details:
            </Heading>
            <Text style={detailText}>
              <strong>Case ID:</strong> {caseId}
            </Text>
            <Text style={detailText}>
              <strong>Service:</strong> {serviceName}
            </Text>
            <Text style={detailText}>
              <strong>Previous Status:</strong> {oldStatus}
            </Text>
            <Text style={detailText}>
              <strong>New Status:</strong>{" "}
              <span style={{ color: "#007bff", fontWeight: "bold" }}>
                {newStatus}
              </span>
            </Text>
          </Section>

          <Text style={text}>
            We will keep you updated on any further developments regarding your
            case.
          </Text>

          <Text style={text}>
            If you have any questions, please don't hesitate to contact us.
          </Text>

          <Hr style={hr} />

          <Text style={footer}>
            Best regards,
            <br />
            Team {companyName}
          </Text>
        </Container>
      </Body>
    </Html>
  );

  const textContent = `
    Case Status Updated
    
    Dear ${customerName},
    
    Your case status for ${serviceName} has been updated.
    
    Case Details:
    - Case ID: ${caseId}
    - Service: ${serviceName}
    - Previous Status: ${oldStatus}
    - New Status: ${newStatus}
    
    We will keep you updated on any further developments regarding your case.
    
    If you have any questions, please don't hesitate to contact us.
    
    Best regards,
    Team ${companyName}
  `;

  return {
    subject: `Case Status Updated - ${serviceName}`,
    html: await render(htmlContent),
    text: textContent,
  };
};


