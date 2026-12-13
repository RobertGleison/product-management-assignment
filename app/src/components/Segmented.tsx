/** Pill-style segmented control used at the top of the Compete and Goals tabs. */
export default function Segmented({ items, active, label }: { items: { id: string; label: string; pick: () => void }[]; active: string; label: string }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      style={{ margin: '12px 20px 0', padding: '4px', borderRadius: '14px', background: '#F1EADF', display: 'flex', flex: 'none' }}
    >
      {items.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={t.pick}
            style={{
              flex: 1,
              minWidth: 0,
              height: '38px',
              border: 0,
              borderRadius: '11px',
              background: on ? '#FFFFFF' : 'transparent',
              boxShadow: on ? '0 1px 3px rgba(31,27,45,0.1)' : 'none',
              color: on ? '#1F1B2D' : '#5E5868',
              fontFamily: 'inherit',
              fontSize: '14px',
              fontWeight: on ? 700 : 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
