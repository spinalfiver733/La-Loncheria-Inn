import { ExtrasSelector } from './ExtrasSelector'

export function OptionCard({ option, isSelected, onSelect, selectedExtras, onExtrasChange }) {
  return (
    <div
      onClick={onSelect}
      className={`w-full text-left rounded-xl border-2 transition-all duration-200 cursor-pointer overflow-hidden
        ${isSelected
          ? 'bg-lonchera-yellow border-lonchera-yellow text-black'
          : 'bg-zinc-900 border-zinc-700 text-white hover:border-lonchera-yellow'
        }`}
    >
      {option.image && (
        <img
          src={option.image}
          alt={option.name}
          className="w-full h-36 object-cover"
        />
      )}

      <div className="p-4">
        <div className="flex justify-between items-center">
          <span className="text-base font-bold">{option.name}</span>
          {option.price && (
            <span className={`text-sm font-black ${isSelected ? 'text-black' : 'text-lonchera-yellow'}`}>
              ${option.price}
            </span>
          )}
        </div>
        {option.description && (
          <p className={`text-sm mt-1 ${isSelected ? 'text-zinc-700' : 'text-zinc-400'}`}>
            {option.description}
          </p>
        )}

        {isSelected && (
          <ExtrasSelector
            extras={option.extras}
            selectedExtras={selectedExtras}
            onChange={onExtrasChange}
          />
        )}
      </div>
    </div>
  )
}
