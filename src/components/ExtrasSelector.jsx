export function ExtrasSelector({ extras, selectedExtras, onChange }) {
  if (!extras || extras.length === 0) return null

  function toggleExtra(extra) {
    if (selectedExtras.includes(extra)) {
      onChange(selectedExtras.filter(e => e !== extra))
    } else {
      onChange([...selectedExtras, extra])
    }
  }

  return (
    <div className="mt-3 pt-3 border-t border-black/20">
      <p className="text-xs font-bold text-black/60 mb-2 uppercase tracking-wide">
        Ingredientes opcionales:
      </p>
      <div className="flex flex-wrap gap-2">
        {extras.map(extra => {
          const checked = selectedExtras.includes(extra)
          return (
            <button
              key={extra}
              onClick={(e) => { e.stopPropagation(); toggleExtra(extra) }}
              className={`px-3 py-1 rounded-full text-sm font-semibold border-2 transition-all duration-150
                ${checked
                  ? 'bg-black text-lonchera-yellow border-black'
                  : 'bg-transparent text-black border-black/40 hover:border-black'
                }`}
            >
              {checked ? '✓ ' : ''}{extra}
            </button>
          )
        })}
      </div>
    </div>
  )
}