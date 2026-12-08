import { useState } from 'react';
import {
  FALLBACK_MEAL_SVG,
  getBaseTasksForDate,
  getCategoriesForDate,
  SCHEDULE_ROWS,
} from '../data/plannerData';
import { formatDateLabel } from '../utils/storage';
import { CategoryArt } from './Illustrations';

export function TodayView({
  activeDate,
  checks,
  custom,
  onToggleBase,
  onToggleCustom,
  onDeleteCustom,
  onAddCustom,
  onClearCustom,
}) {
  const [newTask, setNewTask] = useState('');

  const categories = getCategoriesForDate(activeDate);
  const baseTasks = getBaseTasksForDate(activeDate);
  const baseDone = baseTasks.filter((t) => !!checks[t.key]).length;
  const customDone = custom.filter((item) => !!item.done).length;
  const done = baseDone + customDone;
  const total = baseTasks.length + custom.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  function handleAdd() {
    const trimmed = newTask.trim();
    if (!trimmed) return;
    onAddCustom(trimmed);
    setNewTask('');
  }

  return (
    <div>
      <section className="panel progress-panel">
        <div className="progress-head">
          <span>
            Today&apos;s progress{' '}
            <span className="badge">{formatDateLabel(activeDate)}</span>
          </span>
          <span>
            {pct}% · {done}/{total} tasks
          </span>
        </div>
        <div className="track">
          <div className="fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="progress-sub">
          Automatically resets every day at 12:00 AM. Each day&apos;s ticked count is saved in History.
        </div>
      </section>

      <div className="section-title" id="categories">
        <div>
          <h2>Daily checklist</h2>
          <p>Tick each item. Your progress saves in this browser.</p>
        </div>
        <div className="controls">
          <button className="btn secondary" type="button" onClick={onClearCustom}>
            Clear added tasks
          </button>
        </div>
      </div>

      <main className="grid">
        {categories.map((category) => (
          <section key={category.id} className="category" data-category={category.id}>
            <div className="cat-top">
              <div className="art" style={{ background: category.artBg }}>
                <CategoryArt id={category.id} />
              </div>
              <div>
                <h3>
                  {category.title}
                  {category.badge && <span className="badge">{category.badge}</span>}
                </h3>
                <p>{category.subtitle}</p>
              </div>
            </div>
            <div className="tasks">
              {category.tasks.map((task) => {
                const checked = !!checks[task.key];
                return (
                  <label key={task.key} className={`task${checked ? ' done' : ''}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => onToggleBase(task.key, e.target.checked)}
                    />
                    <span>
                      {task.title}
                      {task.time && <small className="time">{task.time}</small>}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      <div className="section-title">
        <div>
          <h2>Daily time plan &amp; meals</h2>
          <p>Use this as a flexible template; adjust around college and exam timings.</p>
        </div>
      </div>

      <section className="panel schedule">
        {SCHEDULE_ROWS.map((row) => (
          <div key={row.when} className="schedule-row">
            <div className="when">{row.when}</div>
            <div className="activity">{row.activity}</div>
            {row.img ? (
              <div className="meal food-cell">
                <img
                  src={row.img}
                  alt={row.alt}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.dataset.fb) return;
                    e.currentTarget.dataset.fb = '1';
                    e.currentTarget.src = FALLBACK_MEAL_SVG;
                  }}
                />
                <span>{row.meal}</span>
              </div>
            ) : (
              <div className="meal">{row.meal}</div>
            )}
          </div>
        ))}
      </section>

      <div className="note">
        <strong>Health note:</strong> Because you have previously mentioned hernia surgery, keep
        exercise gentle and only do movements cleared by your treating clinician. Avoid straining,
        breath-holding or pushing through pain. Food portions should suit your appetite and
        activity; do not skip meals or crash diet.
      </div>

      <section className="panel custom-panel">
        <strong>Add your own task</strong>
        <div className="add-row">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd();
            }}
            placeholder="Example: Revise Unit 2 questions"
          />
          <button className="btn" type="button" onClick={handleAdd}>
            Add task
          </button>
        </div>
        <div className="tasks custom-tasks-list">
          {custom.map((item, idx) => (
            <label key={`${item.text}-${idx}`} className={`task${item.done ? ' done' : ''}`}>
              <input
                type="checkbox"
                checked={!!item.done}
                onChange={(e) => onToggleCustom(idx, e.target.checked)}
              />
              <span>{item.text}</span>
              <button
                type="button"
                className="btn secondary del-btn"
                title="Remove task"
                onClick={(e) => {
                  e.preventDefault();
                  onDeleteCustom(idx);
                }}
              >
                ×
              </button>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
