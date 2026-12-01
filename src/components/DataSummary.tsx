import { Database } from 'lucide-react'
import { Button, Popover } from './ui'
import type { TableModel } from '../lib/json'

const dot: Record<string, string> = {
  string: 'bg-tok-str',
  number: 'bg-tok-num',
  boolean: 'bg-tok-bool',
  date: 'bg-accent',
  object: 'bg-tok-key',
  array: 'bg-tok-key',
  mixed: 'bg-muted',
}

/** Compact data-profile control. The information stays available without permanently consuming a table row. */
export function DataSummary({ model }: { model: TableModel }) {
  const stats: [string, number][] = [
    ['Records', model.rows.length],
    ['Columns', model.cols.length],
    ['Nested objects', model.nestedObjectCount],
    ['Array fields', model.arrayFieldCount],
  ]
  return (
    <Popover
      width={340}
      trigger={(p) => (
        <Button size="sm" {...p} className={p.open ? 'bg-sunken' : ''} title="View data profile">
          <Database size={13} /> Data
        </Button>
      )}
    >
      {() => (
        <div className="p-3">
          <h3 className="mb-2 text-[11px] font-semibold tracking-wide text-muted uppercase">Data profile</h3>
          <div className="grid grid-cols-2 gap-2">
            {stats.map(([label, value]) => (
              <div key={label} className="rounded-md border border-line bg-sunken/50 px-2.5 py-2">
                <div className="font-mono text-[14px] font-semibold tabular-nums text-ink">{value.toLocaleString()}</div>
                <div className="text-[11.5px] text-muted">{label}</div>
              </div>
            ))}
          </div>
          <h3 className="mt-3 mb-2 text-[11px] font-semibold tracking-wide text-muted uppercase">Column types</h3>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(model.typeSummary).map(([type, count]) => (
              <span key={type} className="inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-1 text-[12px]">
                <span className={`h-1.5 w-1.5 rounded-full ${dot[type] ?? 'bg-muted'}`} />
                <span>{type}</span>
                <span className="font-mono text-muted">{count}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </Popover>
  )
}
