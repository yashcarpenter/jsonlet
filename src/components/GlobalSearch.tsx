import { Search, X } from 'lucide-react'
import { Kbd } from './ui'
import { cn, MOD } from '../lib/util'

type Props = { value: string; onChange: (v: string) => void; matches: number | null; compact?: boolean }

export function GlobalSearch({ value, onChange, matches, compact }: Props) {
  return (
    <label
      className={cn(
        'flex w-full min-w-0 items-center gap-2 rounded-md border border-line bg-surface text-muted transition-colors focus-within:border-accent/60 focus-within:ring-2 focus-within:ring-accent/15',
        compact ? 'h-8 px-2.5 sm:w-44' : 'h-9 min-w-60 flex-1 basis-80 px-3 sm:max-w-[26rem]',
      )}
    >
      <Search size={compact ? 14 : 16} className="shrink-0" />
      <input
        id={compact ? undefined : 'global-search'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) {
            e.stopPropagation()
            onChange('')
          }
        }}
        placeholder="Search all visible columns"
        aria-label="Search all visible columns"
        className={cn('min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-muted', compact ? 'text-[13px]' : 'text-[14px]')}
        autoComplete="off"
        spellCheck={false}
      />
      {value ? (
        <>
          {matches !== null && <span className={cn('shrink-0 font-mono', compact ? 'text-[11px]' : 'text-[12px]')}>{matches.toLocaleString()}</span>}
          <button type="button" onClick={() => onChange('')} aria-label="Clear search" className="rounded p-0.5 hover:bg-sunken hover:text-ink">
            <X size={13} />
          </button>
        </>
      ) : (
        <span className={compact ? 'hidden' : 'hidden items-center gap-0.5 sm:flex'}>
          <Kbd>{MOD}</Kbd>
          <Kbd>K</Kbd>
        </span>
      )}
    </label>
  )
}
