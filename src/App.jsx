import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE_STATS } from './data/plannerData';
import { HeroArt } from './components/Illustrations';
import { TodayView } from './components/TodayView';
import { HistoryView } from './components/HistoryView';
import {
  loadDayState,
  readStore,
  saveDayState,
  todayKey,
  writeStore,
} from './utils/storage';

export default function App() {
  const [activeDate, setActiveDate] = useState(() => todayKey());
  const initialDay = useRef(loadDayState(activeDate));
  const [checks, setChecks] = useState(() => initialDay.current.checks);
  const [custom, setCustom] = useState(() => initialDay.current.custom);
  const [view, setView] = useState(() =>
    window.location.hash === '#history' ? 'history' : 'today'
  );
  const [, setHistoryVersion] = useState(0);

  const activeDateRef = useRef(activeDate);
  activeDateRef.current = activeDate;

  const checkDateRollover = useCallback(() => {
    const nowKey = todayKey();
    if (nowKey !== activeDateRef.current) {
      activeDateRef.current = nowKey;
      const fresh = loadDayState(nowKey);
      setActiveDate(nowKey);
      setChecks(fresh.checks);
      setCustom(fresh.custom);
      setHistoryVersion((v) => v + 1);
      return nowKey;
    }
    return null;
  }, []);

  useEffect(() => {
    let timerId = null;

    function scheduleNextMidnight() {
      clearTimeout(timerId);
      const now = new Date();
      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0,
        0,
        0,
        250
      );
      const ms = Math.max(1000, nextMidnight.getTime() - now.getTime());
      timerId = setTimeout(() => {
        checkDateRollover();
        scheduleNextMidnight();
      }, Math.min(ms, 2147483647));
    }

    scheduleNextMidnight();
    const intervalId = setInterval(checkDateRollover, 30000);
    const onFocus = () => checkDateRollover();
    const onVisibility = () => {
      if (!document.hidden) checkDateRollover();
    };

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      clearTimeout(timerId);
      clearInterval(intervalId);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [checkDateRollover]);

  function switchView(nextView) {
    setView(nextView);
    window.history.replaceState(null, '', nextView === 'history' ? '#history' : '#today');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function persist(targetDate, nextChecks, nextCustom) {
    saveDayState(targetDate, nextChecks, nextCustom);
    setHistoryVersion((v) => v + 1);
  }

  function handleToggleBase(key, isChecked) {
    const rolledDate = checkDateRollover();
    const targetDate = rolledDate || activeDateRef.current;
    const baseChecks = rolledDate ? loadDayState(targetDate).checks : checks;
    const baseCustom = rolledDate ? loadDayState(targetDate).custom : custom;

    const nextChecks = { ...baseChecks, [key]: isChecked };
    setChecks(nextChecks);
    persist(targetDate, nextChecks, baseCustom);
  }

  function handleToggleCustom(idx, isChecked) {
    if (checkDateRollover()) return;
    const nextCustom = custom.map((item, i) =>
      i === idx ? { ...item, done: isChecked } : item
    );
    setCustom(nextCustom);
    persist(activeDateRef.current, checks, nextCustom);
  }

  function handleDeleteCustom(idx) {
    if (checkDateRollover()) return;
    const nextCustom = custom.filter((_, i) => i !== idx);
    setCustom(nextCustom);
    persist(activeDateRef.current, checks, nextCustom);
  }

  function handleAddCustom(text) {
    const rolledDate = checkDateRollover();
    const targetDate = rolledDate || activeDateRef.current;
    const baseChecks = rolledDate ? loadDayState(targetDate).checks : checks;
    const baseCustom = rolledDate ? loadDayState(targetDate).custom : custom;

    const nextCustom = [...baseCustom, { text, done: false }];
    setCustom(nextCustom);
    persist(targetDate, baseChecks, nextCustom);
  }

  function handleClearCustom() {
    checkDateRollover();
    setCustom([]);
    persist(activeDateRef.current, checks, []);
  }

  function handleResetToday() {
    checkDateRollover();
    if (!window.confirm('Reset all checklist ticks for today?')) return;
    const clearedChecks = {};
    Object.keys(checks).forEach((k) => {
      clearedChecks[k] = false;
    });
    const clearedCustom = custom.map((item) => ({ ...item, done: false }));
    setChecks(clearedChecks);
    setCustom(clearedCustom);
    persist(activeDateRef.current, clearedChecks, clearedCustom);
  }

  function handleClearHistory() {
    if (!window.confirm("Clear all past history? Today's checklist will stay.")) return;
    const data = readStore();
    const todayData = data[activeDateRef.current];
    const next = todayData ? { [activeDateRef.current]: todayData } : {};
    writeStore(next);
    setHistoryVersion((v) => v + 1);
  }

  return (
    <div className="wrap">
      <header className="hero">
        <div>
          <div className="eyebrow">Your one-page daily planner</div>
          <h1>
            30 days. Small steps.
            <br />
            Stronger you.
          </h1>
          <p>
            Balance semester preparation, placement learning, fitness, English practice, meals
            and your downtime. Tick tasks as you complete them.
          </p>
          <div className="controls" style={{ marginTop: 18 }}>
            <button
              type="button"
              className={`btn${view === 'today' ? ' active' : ''}`}
              onClick={() => {
                const wasHistory = view === 'history';
                switchView('today');
                if (!wasHistory) {
                  document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Today&apos;s checklist
            </button>
            <button
              type="button"
              className={`btn${view === 'history' ? ' active' : ''}`}
              onClick={() => switchView('history')}
            >
              History
            </button>
            <button type="button" className="btn secondary" onClick={handleResetToday}>
              Reset today&apos;s ticks
            </button>
          </div>
        </div>
        <HeroArt />
      </header>

      <div className="stats">
        {PROFILE_STATS.map((stat) => (
          <div key={stat.label} className="stat">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>

      {view === 'today' ? (
        <TodayView
          activeDate={activeDate}
          checks={checks}
          custom={custom}
          onToggleBase={handleToggleBase}
          onToggleCustom={handleToggleCustom}
          onDeleteCustom={handleDeleteCustom}
          onAddCustom={handleAddCustom}
          onClearCustom={handleClearCustom}
        />
      ) : (
        <HistoryView
          activeDate={activeDate}
          onBackToday={() => switchView('today')}
          onClearHistory={handleClearHistory}
        />
      )}

      <footer>
        30-Day Life Planner · Your checklist is saved on this device/browser using local storage.
      </footer>
    </div>
  );
}
