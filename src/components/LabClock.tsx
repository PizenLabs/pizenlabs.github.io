import { useEffect, useState } from 'react';

/** HH:MM in UTC, e.g. "20:14". Locale fixed so the shape never varies. */
const UTC_FMT = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
});

function utcNow(): string {
  return UTC_FMT.format(new Date());
}

/**
 * The lab's wall clock, in the footer meta row. An instrument readout rather
 * than decoration: it tells a visitor the lab keeps one shared time. Fifteen-
 * second ticks are enough for minute precision and keep the timer off the
 * critical path; tabular figures keep the row from shifting width.
 */
export default function LabClock() {
  const [time, setTime] = useState(utcNow);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime((current) => {
        const next = utcNow();
        return next === current ? current : next;
      });
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono tabular-nums" title="Lab time, UTC">
      {time} UTC
    </span>
  );
}
