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
import { render } from "@react-email/render";
import {
  main,
  container,
  h1,
  h3,
  text,
  detailText,
  boxContainer,
  hr,
  footer,
} from "./emailStyles";

export type PaymentFailureTemplateParams = {
  serviceName: string;
  customerName: string;
  paymentAmount: number;
  paymentDate: string;
  caseId: string;
  errorMessage: string;
  companyName: string;
};

export async function generatePaymentFailureEmail(
  params: PaymentFailureTemplateParams,
) {
  const {
    serviceName,
    customerName,
    paymentAmount,
    caseId,
    errorMessage,
    companyName,
  } = params;

  const html = await render(
    <Html>
      <Head />
      <Preview>Payment Failed - {serviceName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={{ ...h1, color: "#dc3545" }}>Payment Failed</Heading>

          <Text style={text}>Dear {customerName},</Text>

          <Text style={text}>
            We're sorry, but your payment for <strong>{serviceName}</strong>{" "}
            could not be processed.
          </Text>

          <Section style={boxContainer}>
            <Heading as="h3" style={h3}>
              Payment Details:
            </Heading>

            <Text style={detailText}>
              <strong>Amount:</strong> ₹{paymentAmount}
            </Text>

            <Text style={detailText}>
              <strong>Case ID:</strong> {caseId}
            </Text>

            <Text style={detailText}>
              <strong>Service:</strong> {serviceName}
            </Text>

            <Text style={detailText}>
              <strong>Error:</strong> {errorMessage}
            </Text>
          </Section>

          <Text style={text}>
            Please try again with a different payment method or contact your
            bank if the issue persists.
          </Text>

          <Text style={text}>
            If you continue to experience issues, please contact our support
            team for assistance.
          </Text>

          <Hr style={hr} />

          <Text style={footer}>
            Best regards,
            <br />
            Team {companyName}
          </Text>
        </Container>
      </Body>
    </Html>,
  );

  const textVersion = `
Payment Failed

Dear ${customerName},

We're sorry, but your payment for ${serviceName} could not be processed.

Payment Details:
- Amount: ₹${paymentAmount}
- Case ID: ${caseId}
- Service: ${serviceName}
- Error: ${errorMessage}

Please try again with a different payment method or contact your bank if the issue persists.

If you continue to experience issues, please contact our support team for assistance.

Best regards,
Team ${companyName}
`;

  return {
    subject: `Payment Failed - ${serviceName}`,
    html,
    text: textVersion,
  };
}
