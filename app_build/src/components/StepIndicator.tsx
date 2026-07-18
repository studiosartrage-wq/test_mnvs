interface StepIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

export default function StepIndicator({
  currentStep,
  totalSteps = 5,
}: StepIndicatorProps) {
  return (
    <div className="step-indicator">
      {Array.from({ length: totalSteps }, (_, i) => {
        const stepNum = i + 1;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={stepNum} className="step-indicator__step">
            <div
              className={`step-indicator__circle ${
                isActive ? 'step-indicator__circle--active' : ''
              } ${isCompleted ? 'step-indicator__circle--completed' : ''}`}
            >
              {isCompleted ? '✓' : stepNum}
            </div>
            {stepNum < totalSteps && (
              <div
                className={`step-indicator__line ${
                  stepNum < currentStep ? 'step-indicator__line--active' : ''
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
