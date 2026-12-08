import { formatDateLabel, getDayStats, readStore } from '../utils/storage';

export function HistoryView({ activeDate, onBackToday, onClearHistory }) {
  const data = readStore();
  const keys = new Set(
    Object.keys(data).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k))
  );
  keys.add(activeDate);

  const sortedKeys = [...keys].sort((a, b) => b.localeCompare(a));

  let totalTicks = 0;
  let pctSum = 0;
  const rows = sortedKeys.map((key) => {
    const stats = getDayStats(data[key], key);
    totalTicks += stats.done;
    pctSum += stats.pct;
    return { key, stats };
  });

  const avgPct = rows.length ? Math.round(pctSum / rows.length) : 0;

  return (
    <section>
      <div className="section-title">
        <div>
          <h2>Daily history</h2>
          <p>
            See how many checkboxes were ticked each day. Checklist resets automatically after
            12:00 AM.
          </p>
        </div>
        <div className="controls">
          <button className="btn" type="button" onClick={onBackToday}>
            ← Back to today
          </button>
          <button className="btn secondary" type="button" onClick={onClearHistory}>
            Clear history
          </button>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <strong>{rows.length}</strong>
          <span>Days recorded</span>
        </div>
        <div className="stat">
          <strong>{totalTicks}</strong>
          <span>Total checkboxes ticked</span>
        </div>
        <div className="stat">
          <strong>{avgPct}%</strong>
          <span>Average daily completion</span>
        </div>
      </div>

      <div className="panel">
        {rows.map(({ key, stats }) => (
          <div key={key} className="history-row">
            <div className="history-top">
              <div className="history-date">
                {formatDateLabel(key)}
                {key === activeDate && <span className="badge">Today</span>}
                {key !== activeDate && stats.pct === 100 && (
                  <span className="badge good">Complete</span>
                )}
              </div>
              <div className="history-count">
                {stats.done} / {stats.total} checkboxes ticked ({stats.pct}%)
              </div>
            </div>

            <div className="track history-track">
              <div className="fill" style={{ width: `${stats.pct}%` }} />
            </div>

            {stats.tickedNames.length > 0 ? (
              <details className="history-details">
                <summary>
                  View {stats.tickedNames.length} ticked item
                  {stats.tickedNames.length === 1 ? '' : 's'}
                </summary>
                <div className="history-items">
                  {stats.tickedNames.map((name, i) => (
                    <span key={`${name}-${i}`} className="history-chip ticked">
                      ✓ {name}
                    </span>
                  ))}
                </div>
              </details>
            ) : (
              <div className="history-details">No checkboxes ticked on this day.</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
