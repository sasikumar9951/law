
import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Section, Text, Hr } from "@react-email/components";
import { render } from "@react-email/render";
import { main, container, h1, h3, text, detailText, boxContainer, hr, footer } from "./emailStyles";

export type CaseAssignedTemplateParams = {
  lawyerName: string;
  customerName: string;
  serviceName: string;
  caseId: string;
  customerEmail: string;
  customerPhone: string;
  companyName: string;
};

export const generateCaseAssignedEmail = async (
  params: CaseAssignedTemplateParams
) => {
  const {
    lawyerName,
    customerName,
    serviceName,
    caseId,
    customerEmail,
    customerPhone,
    companyName,
  } = params;

  const htmlContent = (
    <Html>
      <Head />
      <Preview>New Case Assigned - {serviceName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={{ ...h1, color: "#007bff" }}>New Case Assigned</Heading>

          <Text style={text}>Dear {lawyerName},</Text>

          <Text style={text}>
            A new case has been assigned to you for{" "}
            <strong>{serviceName}</strong>.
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
              <strong>Client Name:</strong> {customerName}
            </Text>
            <Text style={detailText}>
              <strong>Client Email:</strong> {customerEmail}
            </Text>
            <Text style={detailText}>
              <strong>Client Phone:</strong> {customerPhone}
            </Text>
          </Section>

          <Text style={text}>
            Please review the case details and contact the client as soon as
            possible to begin working on their case.
          </Text>

          <Text style={text}>
            You can access the case details through your dashboard.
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
    New Case Assigned
    
    Dear ${lawyerName},
    
    A new case has been assigned to you for ${serviceName}.
    
    Case Details:
    - Case ID: ${caseId}
    - Service: ${serviceName}
    - Client Name: ${customerName}
    - Client Email: ${customerEmail}
    - Client Phone: ${customerPhone}
    
    Please review the case details and contact the client as soon as possible to begin working on their case.
    
    You can access the case details through your dashboard.
    
    Best regards,
    Team ${companyName}
  `;

  return {
    subject: `New Case Assigned - ${serviceName}`,
    html: await render(htmlContent),
    text: textContent,
  };
};


