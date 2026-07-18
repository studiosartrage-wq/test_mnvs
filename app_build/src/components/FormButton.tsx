import { useNavigate } from 'react-router-dom';

interface FormButtonProps {
  backPath?: string;
  nextPath: string;
  nextLabel?: string;
  showBack?: boolean;
}

export default function FormButton({
  backPath,
  nextPath,
  nextLabel = 'Continue',
  showBack = true,
}: FormButtonProps) {
  const navigate = useNavigate();

  return (
    <div className="form-buttons">
      {showBack && backPath ? (
        <button
          className="btn-back"
          onClick={() => navigate(backPath)}
          aria-label="Go back"
        >
          ←
        </button>
      ) : (
        <div />
      )}
      <button
        className="btn-continue"
        onClick={() => navigate(nextPath)}
      >
        {nextLabel} →
      </button>
    </div>
  );
}
