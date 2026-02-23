"use client";

import { useEffect, useMemo } from "react";
import { Model } from "survey-core";
import { Survey } from "survey-react-ui";
import "survey-core/defaultV2.min.css";

interface SharedSurveyFormRendererProps {
  readonly schema: any;
  readonly onComplete: (result: any) => void;
  readonly onPartialSend?: (result: any) => void;
  readonly isSubmitting?: boolean;
  readonly completeText?: string;
}

export default function SharedSurveyFormRenderer({
  schema,
  onComplete,
  onPartialSend,
  isSubmitting = false,
  completeText = "Complete Form",
}: SharedSurveyFormRendererProps) {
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
    survey.completeText = isSubmitting ? "Submitting..." : completeText;
    survey.clearInvisibleValues = "onHidden";
    survey.checkErrorsMode = "onValueChanged";

    // Extracted: createSurveyResult

    function mapQuestion(question: any, index: number) {
      return {
        questionName: question.name,
        questionTitle: question.title || question.name,
        questionType: question.getType(),
        value: question.value,
        displayValue: question.displayValue || question.value,
        page: {
          name: question.page?.name || "",
          title: question.page?.name || "",
          index: 0,
          description: "",
        },
        panel: null,
        isRequired: question.isRequired,
        choices: question.choices?.map((choice: any) => ({
          value: choice.value,
          text: choice.text,
        })),
        metadata: {
          questionIndex: index,
          hasComment: question.hasComment || false,
          hasOther: question.hasOther || false,
          inputType: question.inputType,
          placeholder: question.placeholder,
        },
      };
    }

    function createSurveyResult(sender: Model) {
      return {
        surveyInfo: {
          title: schema.title || "Survey",
          description: schema.description || "",
          logoPosition: schema.logoPosition || "left",
          totalPages: sender.pageCount,
          totalQuestions: sender.questionCount,
          completedAt: new Date().toISOString(),
        },
        simpleData: sender.data,
        detailedResponses: sender.getAllQuestions().map((q, i) => mapQuestion(q, i)),
        surveySchema: schema,
      };
    }

    survey.onComplete.add((sender, options) => {
      onComplete(createSurveyResult(sender));
    });
    // Handle partial send if needed
    if (onPartialSend) {
      survey.onPartialSend.add((sender, options) => {
        onPartialSend(sender.data);
      });
    }
    // ...existing code...
    return survey;
  }, [schema, onComplete, onPartialSend, isSubmitting, completeText]);

  // Update complete button text when submitting state changes
  // ...existing code...

  // Reset form submission state when schema changes
  useEffect(() => {
    // setIsFormSubmitted(false); // removed useless assignment
  }, [schema]);

  // Set survey as ready after a brief delay to ensure proper initialization
  // ...existing code...

  if (!schema) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No form schema available</p>
      </div>
    );
  }

  if (!surveyModel) {
    return (
      <div className="flex items-center justify-center py-6">
        <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent mr-2"></div>
        <span className="text-gray-600 text-sm">Preparing form...</span>
      </div>
    );
  }

  return (
    <div className="survey-container" style={{ background: "white" }}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
           .survey-container {
             background: white !important;
           }
           .survey-container .sd-root-modern {
             background: white !important;
           }
           .survey-container .sd-container-modern {
             background: white !important;
           }
           .survey-container .sd-page {
             background: white !important;
           }
           .survey-container .sd-body {
             background: white !important;
           }
           .survey-container .sd-element {
             background: white !important;
           }
           .survey-container .sd-question {
             background: white !important;
           }
           .survey-container .sd-panel {
             background: white !important;
           }
           .survey-container .sd-title {
             background: white !important;
             color: black !important;
           }
           .survey-container .sd-description {
             background: white !important;
             color: black !important;
           }
           .survey-container .sd-input {
             background: white !important;
             color: black !important;
           }
           .survey-container .sd-selectbase {
             background: white !important;
           }
           .survey-container .sd-item {
             background: white !important;
             color: black !important;
           }
           .survey-container .sd-progress {
             background: white !important;
           }
           .survey-container .survey-container .sd-navigation {
             background: white !important;
           }
           .survey-container .sd-btn {
             background: #3b82f6 !important;
             color: white !important;
             border: none !important;
             padding: 0.75rem 1.5rem !important;
             border-radius: 0.375rem !important;
             font-weight: 500 !important;
             cursor: pointer !important;
             transition: background-color 0.2s !important;
           }
           .survey-container .sd-btn:hover {
             background: #2563eb !important;
           }
           .survey-container .sd-btn:disabled {
             background: #9ca3af !important;
             cursor: not-allowed !important;
           }
           .survey-container .sd-root-modern .sd-container-modern {
             background: white !important;
           }
           .survey-container .sd-root-modern .sd-page {
             background: white !important;
           }
           .survey-container .sd-root-modern .sd-body {
             background: white !important;
           }
           .survey-container * {
             color: black !important;
           }
           .survey-container .sd-btn,
           .survey-container .sd-btn * {
             color: white !important;
           }
           .survey-container .sd-input {
             box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06) !important;
             border: 1px solid #e5e7eb !important;
             border-radius: 0.375rem !important;
             color: black !important;
           }
           .survey-container .sd-input:focus {
             box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1), 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06) !important;
             border-color: #3b82f6 !important;
             outline: none !important;
           }
           .survey-container .sd-selectbase .sd-item {
             box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06) !important;
             border: 1px solid #e5e7eb !important;
             border-radius: 0.375rem !important;
             padding: 0.75rem !important;
             margin: 0.25rem 0 !important;
             color: black !important;
           }
           .survey-container .sd-selectbase .sd-item:hover {
             box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important;
           }
           .survey-container .sd-selectbase .sd-item.sd-item--checked {
             box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1), 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06) !important;
             border-color: #3b82f6 !important;
           }
         `,
        }}
      />
      <Survey className="bg-white" model={surveyModel} />
    </div>
  );
}
