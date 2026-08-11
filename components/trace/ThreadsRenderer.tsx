'use client';

import type { TraceSnapshot, ThreadState } from '@/lib/trace/types';

const THREAD_STYLE: Record<ThreadState, string> = {
  running: 'border-accent bg-accentwash text-accent',
  blocked: 'border-bad bg-badwash text-bad',
  idle: 'border-line bg-surface2 text-faint',
  gone: 'border-linesoft bg-transparent text-faint line-through opacity-50',
};

function PaneTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <p className="text-faint mb-2 flex justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
      <span>{children}</span>
      {right ? <span>{right}</span> : null}
    </p>
  );
}

/**
 * Renderer for the `threads` family: async state machines, thread pools, the
 * GIL, event loops. Pure function of the snapshot — it holds no state, so the
 * same markup is produced for a given step every time (which is what makes the
 * CI snapshot tests meaningful).
 */
export function ThreadsRenderer({ snapshot }: { snapshot: TraceSnapshot }) {
  const running = snapshot.threadOrder.filter((id) => snapshot.threads[id].state === 'running');
  const blocked = snapshot.threadOrder.filter((id) => snapshot.threads[id].state === 'blocked');

  return (
    <div className="min-w-0 p-4">
      <PaneTitle right={`${running.length} running · ${blocked.length} blocked`}>
        Thread pool
      </PaneTitle>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {snapshot.threadOrder.map((id) => {
          const t = snapshot.threads[id];
          return (
            <span
              key={id}
              data-state={t.state}
              className={`rounded-sm border px-2 py-1 font-mono text-[11px] transition-colors duration-200 ${THREAD_STYLE[t.state]}`}
            >
              <b className="font-semibold">{id}</b>
              {t.frame ? <span className="opacity-80"> · {t.frame}</span> : null}
            </span>
          );
        })}
      </div>

      {snapshot.ioOrder.length > 0 && (
        <>
          <PaneTitle>Pending I/O (completion port)</PaneTitle>
          <div className="mb-4">
            {snapshot.ioOrder.map((id) => {
              const io = snapshot.io[id];
              return (
                <div
                  key={id}
                  className="border-linesoft text-mid flex justify-between gap-3 border-b border-dotted py-1 font-mono text-[11px]"
                >
                  <span className="truncate">{io.label}</span>
                  <span
                    className={`shrink-0 text-[10px] tracking-wider uppercase ${
                      io.state === 'pending' ? 'text-accent' : 'text-teal'
                    }`}
                  >
                    {io.state}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}

      {snapshot.queue.length > 0 && (
        <>
          <PaneTitle right={`depth ${snapshot.queue.length}`}>Work item queue</PaneTitle>
          <div className="mb-4 flex flex-wrap gap-1.5">
            {snapshot.queue.map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="border-line text-mid rounded-sm border border-dashed px-2 py-1 font-mono text-[11px]"
              >
                {item}
              </span>
            ))}
          </div>
        </>
      )}

      <PaneTitle right={`state = ${snapshot.machine.state}`}>State machine</PaneTitle>
      <div>
        {Object.entries(snapshot.machine.fields).length === 0 ? (
          <p className="text-faint font-mono text-[11px]">no hoisted locals yet</p>
        ) : (
          Object.entries(snapshot.machine.fields).map(([k, v]) => (
            <div key={k} className="text-mid flex gap-2 py-0.5 font-mono text-[11px]">
              <b className="text-ink inline-block w-16 shrink-0 font-semibold">{k}</b>
              <span className={v === null ? 'text-faint' : ''}>{v ?? 'null'}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
