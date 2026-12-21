import { Fragment, memo } from 'react';

import { parseInline, parseMarkdown, settlePartial, type Block, type Inline } from '../../lib/tutor/markdown';
import { cn } from '../../lib/utils';

function renderInline(nodes: Inline[]) {
  return nodes.map((node, i) => {
    switch (node.type) {
      case 'text':   return <Fragment key={i}>{node.text}</Fragment>;
      case 'code':   return <code key={i} className="rounded bg-df-s2 px-1 py-0.5 font-mono text-[0.9em]">{node.text}</code>;
      case 'strong': return <strong key={i} className="font-semibold text-df-tx">{renderInline(node.children)}</strong>;
      case 'em':     return <em key={i}>{renderInline(node.children)}</em>;
      case 'del':    return <del key={i} className="text-df-rose decoration-df-rose/60">{renderInline(node.children)}</del>;
    }
  });
}

const DEPTH = ['pl-5', 'pl-10', 'pl-14'];

function renderBlock(block: Block, key: number) {
  switch (block.type) {
    case 'heading':
      return <h3 key={key} className="pt-1 text-[15px] font-semibold text-df-tx">{renderInline(block.content)}</h3>;
    case 'paragraph':
      return <p key={key} className="whitespace-pre-line">{renderInline(block.content)}</p>;
    case 'quote':
      return <p key={key} className="border-l-2 border-df-line pl-3 text-df-tx3">{renderInline(block.content)}</p>;
    case 'rule':
      return <hr key={key} className="border-df-line-soft" />;
    case 'list':
      return (
        <ul key={key} className="space-y-1.5">
          {block.items.map((item, i) => (
            <li key={i} className={cn('relative', DEPTH[item.depth])}>
              <span aria-hidden={item.number === null} className="absolute -ml-5 w-4 text-df-tx4 tabular-nums">
                {item.number === null ? '•' : `${item.number}.`}
              </span>
              {renderInline(item.content)}
            </li>
          ))}
        </ul>
      );
    case 'table':
      return (
        // Focusable, so a table wider than a phone can be scrolled from the keyboard too.
        <div key={key} tabIndex={0} className="overflow-x-auto rounded-[14px] border border-df-line">
          {/* break-word, not the inherited `anywhere`: that lets a column shrink until
              "Komma" wraps mid-word, where the table should scroll instead. */}
          <table className="w-full border-collapse text-left text-[14px] [overflow-wrap:break-word]">
            <thead className="bg-df-s2">
              <tr>
                {block.header.map((cell, i) => (
                  <th key={i} scope="col" className="px-3 py-2 font-semibold text-df-tx">{renderInline(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-df-line-soft">
                  {row.map((cell, c) => <td key={c} className="px-3 py-2">{renderInline(cell)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/** `streaming` hides markup that is only half written. */
export const TutorMarkdown = memo(function TutorMarkdown({ text, streaming = false }: { text: string; streaming?: boolean }) {
  return (
    <div className="space-y-3 font-body text-[15px] leading-relaxed text-df-tx2 [overflow-wrap:anywhere]">
      {parseMarkdown(streaming ? settlePartial(text) : text).map(renderBlock)}
    </div>
  );
});

/** For a line inside a card, where block markup would only get in the way. */
export function InlineMarkdown({ text }: { text: string }) {
  return <>{renderInline(parseInline(text))}</>;
}
