import { OptionCard } from './OptionCard'

export function MenuSection({ section, order, onSelect, onExtrasChange }) {
  if (section.type === 'info-only') {
    return (
      <div className="mb-6">
        <h2 className="text-lonchera-yellow font-bold text-lg mb-3">{section.title}</h2>
        <div className="w-full p-4 rounded-xl border-2 bg-zinc-900 border-zinc-700 text-white">
          {section.description
            ? <p className="text-base font-medium">{section.description}</p>
            : <p className="text-zinc-500 italic">Por anunciar</p>
          }
        </div>
      </div>
    )
  }

  if (section.type === 'agua') {
    const selected = order[section.id]
    return (
      <div className="mb-6">
        <h2 className="text-lonchera-yellow font-bold text-lg mb-3">{section.title}</h2>
        <div className="w-full p-4 rounded-xl border-2 bg-zinc-900 border-zinc-700">
          {section.description && (
            <p className="text-white text-base font-medium mb-3">{section.description}</p>
          )}
          <div className="flex gap-3">
            {section.options.map((option) => {
              const isSelected = selected === option.name
              return (
                <button
                  key={option.name}
                  onClick={() => onSelect(section.id, option)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all duration-200 text-sm font-semibold
                    ${isSelected
                      ? 'bg-lonchera-yellow border-lonchera-yellow text-black'
                      : 'bg-zinc-800 border-zinc-600 text-white hover:border-lonchera-yellow'
                    }`}
                >
                  <span className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0
                    ${isSelected ? 'bg-black border-black' : 'border-zinc-500'}`}
                  >
                    {isSelected && <span className="text-lonchera-yellow text-xs leading-none">✓</span>}
                  </span>
                  {option.name}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mb-6">
      <h2 className="text-lonchera-yellow font-bold text-lg mb-3">{section.title}</h2>
      <div className="flex flex-col gap-3">
        {section.options.map((option) => {
          const isSelected = order[section.id] === option.name
          const selectedExtras = order[`${section.id}Extras`] || []

          return (
            <OptionCard
              key={option.name}
              option={option}
              isSelected={isSelected}
              onSelect={() => onSelect(section.id, option)}
              selectedExtras={selectedExtras}
              onExtrasChange={(newExtras) => onExtrasChange(section.id, newExtras)}
            />
          )
        })}
      </div>
    </div>
  )
}
