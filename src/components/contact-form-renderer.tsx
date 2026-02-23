"use client";

import { useMemo } from "react";
import { Model } from "survey-core";
import { Survey } from "survey-react-ui";
import "survey-core/defaultV2.min.css";

interface ContactFormRendererProps {
  readonly schema: any;
  readonly onComplete: (result: any) => void;
  readonly onPartialSend?: (result: any) => void;
  readonly isSubmitting?: boolean;
}

export default function ContactFormRenderer({
  schema,
  onComplete,
  onPartialSend,
  isSubmitting = false,
}: ContactFormRendererProps) {
  // ...existing code...

  // Create survey model immediately when schema changes
  const surveyModel = useMemo(() => {
    if (!schema) return null;

    const survey = new Model(schema);

    // Configure survey settings
    survey.showCompletedPage = false;
    survey.showProgressBar = "bottom";
    survey.showQuestionNumbers = "off";
    survey.showNavigationButtons = true;
    survey.allowCompleteSurveyAutomatic = false;
    survey.completeText = isSubmitting ? "Submitting..." : "Complete Form";
    survey.clearInvisibleValues = "onHidden";
    survey.checkErrorsMode = "onValueChanged";

    // Handle complete event
    survey.onComplete.add((sender, options) => {
      console.log("Survey completed! Data:", sender.data);
      console.log("All questions:", sender.getAllQuestions());

      // ...existing code...
    });
    return survey;
  }, [schema, isSubmitting]);

  // ...existing code...
  // Render logic here (example):
  return (
    <Survey model={surveyModel} />
  );
}
