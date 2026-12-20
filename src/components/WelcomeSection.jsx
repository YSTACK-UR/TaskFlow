import { memo } from 'react';

function WelcomeSection() {
  return (
    <section id="top" className="welcome-section" aria-labelledby="welcome-heading">
      <h1 id="welcome-heading" className="welcome-title">
        Good Day! <span role="img" aria-label="waving hand">👋</span>
      </h1>
      <p className="welcome-subtitle">What&apos;s your plan for today?</p>
      <p className="welcome-description">
        Organize your tasks and make every day productive.
      </p>
    </section>
  );
}

export default memo(WelcomeSection);
