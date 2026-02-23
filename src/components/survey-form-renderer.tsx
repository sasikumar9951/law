import SharedSurveyFormRenderer from "./shared-survey-form-renderer";

interface SurveyFormRendererProps {
  schema: any;
  onComplete: (result: any) => void;
  onPartialSend?: (result: any) => void;
}

export default function SurveyFormRenderer({
  schema,
  onComplete,
  onPartialSend,
}: SurveyFormRendererProps) {
  return (
    <SharedSurveyFormRenderer
      schema={schema}
      onComplete={onComplete}
      onPartialSend={onPartialSend}
      completeText="Complete Form"
    />
  );
}
