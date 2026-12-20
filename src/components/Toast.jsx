import { memo } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

function Toast({ toast, onDismiss }) {
  if (!toast) {
    return null;
  }

  const isInfo = toast.type === 'info';

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      <div className="toast" role="status">
        {isInfo ? (
          <Info size={18} className="toast-icon toast-icon--info" aria-hidden="true" />
        ) : (
          <CheckCircle2 size={18} className="toast-icon" aria-hidden="true" />
        )}
        <span className="toast-message">{toast.message}</span>
        <button
          type="button"
          className="toast-close"
          aria-label="Dismiss notification"
          onClick={onDismiss}
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default memo(Toast);
