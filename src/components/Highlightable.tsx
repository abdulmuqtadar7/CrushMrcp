"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  text: string;
  enabled: boolean;
  className?: string;
}

interface Range {
  start: number;
  end: number;
}

function mergeRanges(ranges: Range[]): Range[] {
  if (ranges.length === 0) return ranges;
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const out: Range[] = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const last = out[out.length - 1];
    const cur = sorted[i];
    if (cur.start <= last.end) {
      last.end = Math.max(last.end, cur.end);
    } else {
      out.push(cur);
    }
  }
  return out;
}

function subtractRange(ranges: Range[], r: Range): Range[] {
  const out: Range[] = [];
  for (const x of ranges) {
    if (r.end <= x.start || r.start >= x.end) {
      out.push(x);
    } else {
      if (x.start < r.start) out.push({ start: x.start, end: r.start });
      if (x.end > r.end) out.push({ start: r.end, end: x.end });
    }
  }
  return out;
}

export function Highlightable({ text, enabled, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [ranges, setRanges] = useState<Range[]>([]);

  useEffect(() => {
    setRanges([]);
  }, [text]);

  const onMouseUp = () => {
    if (!enabled) return;
    const sel = typeof window !== "undefined" ? window.getSelection() : null;
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
    const root = ref.current;
    if (!root) return;
    const range = sel.getRangeAt(0);
    if (!root.contains(range.commonAncestorContainer)) return;

    const pre = range.cloneRange();
    pre.selectNodeContents(root);
    pre.setEnd(range.startContainer, range.startOffset);
    const start = pre.toString().length;
    const end = start + range.toString().length;
    if (end <= start) return;

    setRanges((rs) => {
      const overlapsExisting = rs.some((r) => start < r.end && end > r.start);
      const next = overlapsExisting
        ? subtractRange(rs, { start, end })
        : mergeRanges([...rs, { start, end }]);
      return next;
    });
    sel.removeAllRanges();
  };

  if (ranges.length === 0) {
    return (
      <div ref={ref} className={className} onMouseUp={onMouseUp}>
        {text}
      </div>
    );
  }

  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  sorted.forEach((r, i) => {
    if (r.start > cursor) parts.push(text.slice(cursor, r.start));
    parts.push(
      <mark key={i} className="user-highlight">
        {text.slice(r.start, r.end)}
      </mark>
    );
    cursor = r.end;
  });
  if (cursor < text.length) parts.push(text.slice(cursor));

  return (
    <div ref={ref} className={className} onMouseUp={onMouseUp}>
      {parts}
    </div>
  );
}
