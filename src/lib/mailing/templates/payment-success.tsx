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
  text as textStyle,
  detailText,
  boxContainer,
  hr,
  footer,
} from "./emailStyles";

export type PaymentSuccessTemplateParams = {
  readonly serviceName: string;
  readonly customerName: string;
  readonly amount: number;
  readonly transactionId: string;
  readonly caseId: string;
  readonly companyName: string;
};

export async function generatePaymentSuccessEmail(
  params: Readonly<PaymentSuccessTemplateParams>,
) {
  const {
    serviceName,
    customerName,
    amount,
    transactionId,
    caseId,
    companyName,
  } = params;

  const html = await render(
    <Html>
      <Head />
      <Preview>Payment Successful - {serviceName}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={{ ...h1, color: "#28a745" }}>
            Payment Successful!
          </Heading>

          <Text style={textStyle}>Dear {customerName},</Text>

          <Text style={textStyle}>
            Your payment for <strong>{serviceName}</strong> has been processed
            successfully.
          </Text>

          <Section style={boxContainer}>
            <Heading as="h3" style={h3}>
              Payment Details:
            </Heading>

            <Text style={detailText}>
              <strong>Amount:</strong> ₹{amount}
            </Text>

            <Text style={detailText}>
              <strong>Transaction ID:</strong> {transactionId}
            </Text>

            <Text style={detailText}>
              <strong>Case ID:</strong> {caseId}
            </Text>

            <Text style={detailText}>
              <strong>Service:</strong> {serviceName}
            </Text>
          </Section>

          <Text style={textStyle}>
            Our team will review your case and get back to you shortly. You will
            receive updates about your case status via email and WhatsApp.
          </Text>

          <Text style={textStyle}>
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
    </Html>,
  );

  const text = `
Payment Successful!

Dear ${customerName},

Your payment for ${serviceName} has been processed successfully.

Payment Details:
- Amount: ₹${amount}
- Transaction ID: ${transactionId}
- Case ID: ${caseId}
- Service: ${serviceName}

Our team will review your case and get back to you shortly.
You will receive updates about your case status via email and WhatsApp.

If you have any questions, please don't hesitate to contact us.

Best regards,
Team ${companyName}
`;

  return {
    subject: `Payment Successful - ${serviceName}`,
    html,
    text,
  };
}
