/**
 * Loading spinner with pulsing AI-themed animation.
 */
export default function LoadingSpinner({ message = "Loading…" }) {
  return (
    <div className="loading-spinner" id="loading-spinner">
      <div className="loading-spinner__circles">
        <div className="loading-spinner__circle loading-spinner__circle--1" />
        <div className="loading-spinner__circle loading-spinner__circle--2" />
        <div className="loading-spinner__circle loading-spinner__circle--3" />
      </div>
      <p className="loading-spinner__message">{message}</p>
    </div>
  );
}
