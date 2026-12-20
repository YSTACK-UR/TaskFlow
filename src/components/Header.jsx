import { memo } from 'react';
import { Calendar, Check } from 'lucide-react';
import { formatHeaderDate, formatShortDate } from '../utils/taskHelpers';

function Header({ currentDate }) {
  const fullDate = formatHeaderDate(currentDate);
  const shortDate = formatShortDate(currentDate);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="TaskFlow home">
          <span className="brand-mark" aria-hidden="true">
            <Check size={22} strokeWidth={2.75} />
          </span>
          <span className="brand-text">
            <span className="brand-title">TaskFlow</span>
            <span className="brand-tagline">Plan Smart. Stay Productive.</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Page sections">
          <a href="#overview" className="nav-link">
            Overview
          </a>
          <a href="#add-task" className="nav-link">
            Add Task
          </a>
          <a href="#tasks" className="nav-link">
            My Tasks
          </a>
        </nav>

        <div className="header-meta">
          <div className="date-pill" title={fullDate} aria-label={`Today is ${fullDate}`}>
            <Calendar size={14} className="date-pill-icon" aria-hidden="true" />
            <span className="date-label-short">{shortDate}</span>
            <span className="date-label-full">{fullDate}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default memo(Header);
