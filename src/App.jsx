import { useState } from 'react'
import { dailyMenu, initialOrder } from './data/menuData'
import { Header } from './components/Header'
import { MenuSection } from './components/MenuSection'
import { ChatBot } from './components/ChatBot'

function App() {
  const [order, setOrder] = useState(initialOrder)

  function handleSelect(sectionId, option) {
    setOrder(prev => ({
      ...prev,
      [sectionId]: option.name,
      [`${sectionId}Extras`]: [],
      ...(sectionId === 'fuerte' ? { precio: option.price } : {})
    }))
  }

  function handleExtrasChange(sectionId, newExtras) {
    setOrder(prev => ({
      ...prev,
      [`${sectionId}Extras`]: newExtras
    }))
  }

  function formatExtras(extras) {
    if (!extras || extras.length === 0) return ''
    return ` (${extras.join(', ')})`
  }

  function sendOrder() {
    const mensaje =
      `*Pedido - La Lonchera Inn*\n` +
      `${dailyMenu.date}\n\n` +
      `*1er Tiempo:* ${order.sopa || 'Sin selección'}${formatExtras(order.sopaExtras)}\n` +
      `*2do Tiempo:* ${order.segundo || 'Sin selección'}${formatExtras(order.segundoExtras)}\n` +
      `*3er Tiempo:* ${order.fuerte || 'Sin selección'}${formatExtras(order.fuerteExtras)}\n` +
      (order.agua ? `*Agua:* Agua de Guayaba - ${order.agua}\n` : '') +
      `\n` +
      `*Total: $${order.precio}*\n` +
      (order.horaRecogida ? `*Hora de recogida:* ${order.horaRecogida}\n` : '') +
      (order.notas ? `*Notas:* ${order.notas}` : '')
    //const url = `https://wa.me/525535185191?text=${encodeURIComponent(mensaje)}`
    const url = `https://wa.me/525518772960?text=${encodeURIComponent(mensaje)}`
    window.open(url, '_blank')
  }

  const pedidoCompleto = order.fuerte !== ''

  return (
    <div className="bg-black min-h-screen text-white pb-32">

      <Header date={dailyMenu.date} />

      <main className="max-w-lg mx-auto px-4 pt-6">
        {dailyMenu.sections.map((section) => (
          <MenuSection
            key={section.id}
            section={section}
            order={order}
            onSelect={handleSelect}
            onExtrasChange={handleExtrasChange}
          />
        ))}

        {/* HORA DE RECOGIDA */}
        <div className="mb-6">
          <h2 className="text-lonchera-yellow font-bold text-lg mb-3">🕐 Hora de recogida</h2>
          <div className="w-full bg-zinc-900 border-2 border-zinc-700 rounded-xl p-4 flex items-center gap-3
                          focus-within:border-lonchera-yellow transition-colors">
            <input
              type="time"
              className="bg-transparent text-white text-base font-medium focus:outline-none w-full
                         [color-scheme:dark]"
              value={order.horaRecogida}
              onChange={(e) => setOrder(prev => ({ ...prev, horaRecogida: e.target.value }))}
            />
          </div>
        </div>

        {/* NOTAS ADICIONALES */}
        <div className="mb-6">
          <h2 className="text-lonchera-yellow font-bold text-lg mb-3">📝 Notas adicionales</h2>
          <textarea
            className="w-full bg-zinc-900 border-2 border-zinc-700 rounded-xl p-4 text-white
                       placeholder-zinc-500 focus:outline-none focus:border-lonchera-yellow resize-none"
            rows={3}
            placeholder="Sin cebolla, extra salsa, para llevar..."
            value={order.notas}
            onChange={(e) => setOrder(prev => ({ ...prev, notas: e.target.value }))}
          />
        </div>
      </main>

      {/* BARRA INFERIOR STICKY */}
      <div className="fixed bottom-0 left-0 right-0 bg-zinc-950 border-t-2 border-zinc-800 px-4 py-4">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-4">
          <div>
            <p className="text-zinc-400 text-xs">Total estimado</p>
            <p className="text-lonchera-yellow text-2xl font-black">
              {order.precio ? `$${order.precio}` : '—'}
            </p>
          </div>
          <button
            onClick={sendOrder}
            disabled={!pedidoCompleto}
            className={`flex-1 py-3 rounded-xl font-bold text-base transition-all duration-200
              ${pedidoCompleto
                ? 'bg-lonchera-yellow text-black hover:brightness-95 active:scale-95'
                : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              }`}
          >
            📲 Pedir por WhatsApp
          </button>
        </div>
      </div>

      <ChatBot />
    </div>
  )
}

export default App
