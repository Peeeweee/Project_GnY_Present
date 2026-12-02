import { useEffect, useState } from 'react';
import { RotateCcw, FastForward, Terminal as TerminalIcon } from 'lucide-react';

/**
 * AnimatedTerminal
 * Simulates a real developer terminal with typewriter command entry
 * and staggered line-by-line stdout output.
 *
 * steps: Array<{ prompt?: string, command: string, output: Array<{ text: string, tone?: 'default'|'success'|'warn'|'info'|'dim'|'accent' }> }>
 */
export default function AnimatedTerminal({
  title = 'powershell — C:\\Users\\Paulo\\Documents\\Project_USeP_Grado',
  steps = [],
  compact = false,
}) {
  const [runId, setRunId] = useState(0);
  const [instant, setInstant] = useState(false);
  const [phase, setPhase] = useState({ stepIdx: 0, charIdx: 0, outIdx: -1, done: false });

  useEffect(() => {
    if (instant) {
      setPhase({ stepIdx: steps.length, charIdx: 0, outIdx: 0, done: true });
      return undefined;
    }

    setPhase({ stepIdx: 0, charIdx: 0, outIdx: -1, done: false });
    let cancelled = false;
    let timer = null;

    const tick = (sIdx, cIdx, oIdx) => {
      if (cancelled) return;
      const step = steps[sIdx];
      if (!step) {
        setPhase({ stepIdx: steps.length, charIdx: 0, outIdx: 0, done: true });
        return;
      }

      if (oIdx === -1) {
        if (cIdx < step.command.length) {
          setPhase({ stepIdx: sIdx, charIdx: cIdx + 1, outIdx: -1, done: false });
          timer = setTimeout(() => tick(sIdx, cIdx + 1, -1), 24);
        } else {
          setPhase({ stepIdx: sIdx, charIdx: step.command.length, outIdx: 0, done: false });
          timer = setTimeout(() => tick(sIdx, step.command.length, 0), 260);
        }
      } else if (oIdx < (step.output || []).length) {
        setPhase({ stepIdx: sIdx, charIdx: step.command.length, outIdx: oIdx + 1, done: false });
        timer = setTimeout(() => tick(sIdx, step.command.length, oIdx + 1), 115);
      } else {
        timer = setTimeout(() => tick(sIdx + 1, 0, -1), 420);
      }
    };

    timer = setTimeout(() => tick(0, 0, -1), 320);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [steps, runId, instant]);

  return (
    <div className={`term-window ${compact ? 'is-compact' : ''}`}>
      <div className="term-bar">
        <div className="term-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>
        <div className="term-title">
          <TerminalIcon size={13} />
          <span>{title}</span>
        </div>
        <div className="term-actions">
          {!phase.done && (
            <button
              type="button"
              className="term-btn"
              onClick={() => setInstant(true)}
              title="Show full output immediately"
            >
              <FastForward size={12} />
              <span>Instant</span>
            </button>
          )}
          <button
            type="button"
            className="term-btn"
            onClick={() => {
              setInstant(false);
              setRunId((n) => n + 1);
            }}
            title="Replay terminal animation"
          >
            <RotateCcw size={12} />
            <span>Replay</span>
          </button>
        </div>
      </div>

      <div className="term-body">
        {steps.map((step, idx) => {
          if (!instant && idx > phase.stepIdx) return null;
          const isCurrent = !instant && idx === phase.stepIdx;
          const typedCmd = isCurrent ? step.command.slice(0, phase.charIdx) : step.command;
          const visibleOutputs = isCurrent
            ? phase.outIdx > 0
              ? (step.output || []).slice(0, phase.outIdx)
              : []
            : step.output || [];

          return (
            <div key={`${idx}-${step.command}`} className="term-block">
              <div className="term-cmd-line">
                <span className="term-prompt">{step.prompt || 'PS>'}</span>
                <span className="term-cmd">{typedCmd}</span>
                {isCurrent && phase.outIdx === -1 && <span className="term-cursor" />}
              </div>
              {visibleOutputs.map((line, lIdx) => (
                <div
                  key={lIdx}
                  className={`term-out tone-${line.tone || 'default'}`}
                >
                  {line.text}
                </div>
              ))}
            </div>
          );
        })}
        {phase.done && (
          <div className="term-cmd-line">
            <span className="term-prompt">PS&gt;</span>
            <span className="term-cursor" />
          </div>
        )}
      </div>
    </div>
  );
}
