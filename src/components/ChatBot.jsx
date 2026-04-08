import { useState, useRef, useEffect } from 'react'

const WA_NUMBER = '525518772960'

const SYSTEM_PROMPT = `Eres el asistente virtual de La Lonchera Inn, una lonchería en Ciudad de México.
Horario: 13:00 a 16:30 hrs. WhatsApp: 55-3518-5191.

MENÚ DE HOY:
1er Tiempo: Sopa María Sabina (champiñones, calabacitas, chayotes) | Sopa de Verduras
2do Tiempo: Spaguetti al Pomodoro | Arroz Rojo a la Jardinera (+huevo $15)
Plato Fuerte: Pechuga de Pollo o Bistec $120 | Chile Relleno de Picadillo $130 | Milanesa Luau $140 | Milanesa de Res o Pollo $150 | Brontoburgesa $150
Agua: Agua de Guayaba (con o sin azúcar)
Postre: Dulce Carrucel de Gelatinas

Extras por platillo:
- Sopa María Sabina: cebolla, crema, queso ranchero
- Chile Relleno: crema, queso, cebolla
- Milanesa Luau: crema, queso
- Brontoburgesa: cebolla, jalapeños, guacamole extra

Responde siempre en español, de forma amable y breve (máximo 3 líneas). No inventes información que no esté en el menú.

FUNCIÓN ESPECIAL — ENVÍO A WHATSAPP:
Cuando el usuario quiera confirmar su pedido por WhatsApp, incluye al final de tu respuesta el tag:
[WA:texto del pedido completo aquí]
El texto dentro del tag debe ser el mensaje listo para enviar al restaurante, en formato:
*Pedido - La Lonchera Inn*
Nombre: ...
1er Tiempo: ...
2do Tiempo: ...
Plato Fuerte: ...
Agua: ...
Hora de recogida: ...
Total: $...
Solo incluye el tag [WA:...] cuando el usuario confirme que quiere enviar el pedido. No lo incluyas en respuestas informativas.`

function parseMessage(content) {
  const match = content.match(/\[WA:([\s\S]*?)\]/)
  if (!match) return { text: content, waText: null }
  const text = content.replace(/\[WA:[\s\S]*?\]/, '').trim()
  return { text, waText: match[1].trim() }
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '¡Hola! 👋 Soy el asistente de La Lonchera Inn. Puedo informarte sobre el menú y ayudarte a armar tu pedido para enviarlo directo a WhatsApp. ¿Qué vas a querer hoy?' }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      inputRef.current?.focus()
    }
  }, [messages, isOpen])

  async function sendMessage() {
    const text = input.trim()
    if (!text || isLoading) return

    const userMessage = { role: 'user', content: text }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput('')
    setIsLoading(true)

    try {
      const firstUserIdx = updatedMessages.findIndex(m => m.role === 'user')
      const apiMessages = updatedMessages.slice(firstUserIdx).map(m => ({ role: m.role, content: m.content }))

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 300,
          system: SYSTEM_PROMPT,
          messages: apiMessages,
        }),
      })

      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}))
        console.error('Anthropic API error:', response.status, errBody)
        throw new Error(`HTTP ${response.status}: ${errBody?.error?.message ?? 'sin detalle'}`)
      }

      const data = await response.json()
      const raw = data.content?.[0]?.text ?? 'Lo siento, no pude procesar tu pregunta.'
      setMessages(prev => [...prev, { role: 'assistant', content: raw }])
    } catch (err) {
      console.error('ChatBot error:', err)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Error: ${err.message}. Revisa la consola del navegador (F12) para más detalles.`
      }])
    } finally {
      setIsLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  function openWhatsApp(waText) {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`
    window.open(url, '_blank')
  }

  return (
    <>
      {/* VENTANA DE CHAT */}
      {isOpen && (
        <div className="fixed right-4 w-[calc(100vw-2rem)] max-w-sm z-50
                        bg-zinc-950 border-2 border-zinc-700 rounded-2xl shadow-2xl
                        flex flex-col overflow-hidden"
             style={{ bottom: '160px', height: '420px' }}>

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-lonchera-yellow">
            <div className="flex items-center gap-2">
              <span className="text-xl">🍱</span>
              <span className="font-bold text-black text-sm">Asistente La Lonchera Inn</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-black font-bold text-lg leading-none hover:opacity-70 transition-opacity"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          {/* Mensajes */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
            {messages.map((msg, i) => {
              const { text, waText } = parseMessage(msg.content)
              return (
                <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-snug
                    ${msg.role === 'user'
                      ? 'bg-lonchera-yellow text-black rounded-br-sm'
                      : 'bg-zinc-800 text-white rounded-bl-sm'
                    }`}>
                    {text}
                  </div>
                  {waText && (
                    <button
                      onClick={() => openWhatsApp(waText)}
                      className="mt-2 bg-green-500 hover:bg-green-400 active:scale-95 text-white
                                 font-bold text-sm rounded-xl px-4 py-2 transition-all"
                    >
                      📲 Enviar pedido por WhatsApp
                    </button>
                  )}
                </div>
              )
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-800 text-white rounded-2xl rounded-bl-sm px-4 py-2 text-sm">
                  <span className="animate-pulse">Escribiendo...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-3 py-3 border-t border-zinc-800 flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Pregunta sobre el menú..."
              disabled={isLoading}
              maxLength={200}
              className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-white
                         text-sm placeholder-zinc-500 focus:outline-none focus:border-lonchera-yellow
                         disabled:opacity-50 transition-colors"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              className="bg-lonchera-yellow text-black rounded-xl px-3 py-2 font-bold text-sm
                         disabled:opacity-40 disabled:cursor-not-allowed
                         hover:brightness-95 active:scale-95 transition-all"
              aria-label="Enviar"
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* BOTÓN FLOTANTE */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="fixed right-4 z-50 w-14 h-14 rounded-full
                   bg-lonchera-yellow text-black shadow-lg
                   flex items-center justify-center text-2xl
                   hover:brightness-95 active:scale-95 transition-all"
        style={{ bottom: '88px' }}
        aria-label="Abrir chat"
      >
        {isOpen ? '✕' : '💬'}
      </button>
    </>
  )
}
