import { motion } from 'framer-motion';
import { FileCode2 } from 'lucide-react';

/**
 * CodeWindow
 * Styled macOS dark code inspector with line numbers and animated spotlighted lines.
 */
export default function CodeWindow({
  filename,
  language = 'code',
  lines = [],
  highlightLines = [],
}) {
  const hlSet = new Set(highlightLines);

  return (
    <div className="code-window">
      <div className="term-bar">
        <div className="term-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>
        <div className="term-title">
          <FileCode2 size={13} />
          <span>{filename}</span>
        </div>
        <span className="code-lang-pill">{language}</span>
      </div>
      <div className="code-body">
        {lines.map((line, idx) => {
          const lineNo = idx + 1;
          const isHl = hlSet.has(lineNo);
          return (
            <motion.div
              key={lineNo}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, delay: Math.min(idx * 0.025, 0.45) }}
              className={`code-line ${isHl ? 'is-highlighted' : ''}`}
            >
              <span className="code-ln">{String(lineNo).padStart(2, '0')}</span>
              <span className="code-txt">{line || ' '}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
