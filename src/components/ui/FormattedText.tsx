import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

const TOKEN_REGEX =
  /(\*\*[^*\n]+\*\*|==[^=\n]+==|\+\+[^+\n]+\+\+|!![^!\n]+!!|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*)/g;

/**
 * Renders inline formatted text with colored keywords:
 * - **text** : primary keyword (indigo/blue bold)
 * - ==text== : mnemonic / highlighted badge (amber pill)
 * - ++text++ : action / mission / positive capability (emerald bold)
 * - !!text!! : alert / threat / critical limit / key metric (rose bold)
 * - __text__ : structure / category / unit level (purple bold)
 * - `text`   : technical acronym / code (sky monospace badge)
 * - *text*   : italic note
 */
export const FormattedText: React.FC<FormattedTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  const lines = text.split('\n');

  const renderInline = (line: string, lineIdx: number) => {
    const parts = line.split(TOKEN_REGEX);
    return parts.map((part, idx) => {
      if (!part) return null;
      const key = `${lineIdx}-${idx}`;

      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={key} className="font-bold text-indigo-700 dark:text-indigo-300">
            {part.slice(2, -2)}
          </strong>
        );
      }

      if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
        return (
          <span
            key={key}
            className="inline-block px-1.5 py-0.2 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 font-extrabold text-[0.92em]"
          >
            {part.slice(2, -2)}
          </span>
        );
      }

      if (part.startsWith('++') && part.endsWith('++') && part.length > 4) {
        return (
          <strong key={key} className="font-bold text-emerald-700 dark:text-emerald-400">
            {part.slice(2, -2)}
          </strong>
        );
      }

      if (part.startsWith('!!') && part.endsWith('!!') && part.length > 4) {
        return (
          <strong key={key} className="font-bold text-rose-600 dark:text-rose-400">
            {part.slice(2, -2)}
          </strong>
        );
      }

      if (part.startsWith('__') && part.endsWith('__') && part.length > 4) {
        return (
          <strong key={key} className="font-bold text-purple-700 dark:text-purple-400">
            {part.slice(2, -2)}
          </strong>
        );
      }

      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return (
          <code
            key={key}
            className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20 font-semibold"
          >
            {part.slice(1, -1)}
          </code>
        );
      }

      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={key} className="italic text-neutral-600 dark:text-neutral-300">
            {part.slice(1, -1)}
          </em>
        );
      }

      return <React.Fragment key={key}>{part}</React.Fragment>;
    });
  };

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => (
        <React.Fragment key={lineIdx}>
          {renderInline(line, lineIdx)}
          {lineIdx < lines.length - 1 && '\n'}
        </React.Fragment>
      ))}
    </span>
  );
};

