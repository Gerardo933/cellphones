'use client'
import { useState } from 'react'
import Link from 'next/link'

const plans = [
  {
    name: 'Básico',
    price: '150–200',
    highlight: false,
    border: 'border-gray-200',
    features: [
      'Diseño estándar de catálogo',
      'Compatible con modelos populares',
      '1 revisión de diseño',
      'Entrega en 5–7 días hábiles',
    ],
  },
  {
    name: 'Personalizado',
    price: '220–350',
    highlight: true,
    border: 'border-violet-500',
    features: [
      'Diseño 100% personalizado',
      'Tu foto o diseño a elegir',
      '3 revisiones de diseño',
      'Acabado premium brillante',
      'Entrega en 7–10 días hábiles',
    ],
  },
  {
    name: 'Premium',
    price: '380–600',
    highlight: false,
    border: 'border-purple-300',
    features: [
      'Diseño exclusivo con resina',
      'Elementos 3D o brillos',
      'Revisiones ilimitadas',
      'Caja de regalo incluida',
      'Entrega en 10–15 días hábiles',
      'Soporte post-venta',
    ],
  },
]

export default function Propuesta() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">Propuesta de Servicios</h1>
        <p className="text-gray-500 mt-2 text-lg">Elige el plan que mejor se adapte a tus necesidades</p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl border-2 ${plan.border} p-7 flex flex-col ${
              plan.highlight ? 'bg-violet-50 shadow-xl relative' : 'bg-white shadow-md'
            }`}
          >
            {plan.highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-violet-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                  Más Popular
                </span>
              </div>
            )}
            <h2 className="text-xl font-bold text-gray-900 text-center mb-1">{plan.name}</h2>
            <p className="text-center text-3xl font-bold text-violet-700 mb-1">
              ${plan.price}
            </p>
            <p className="text-center text-xs text-gray-400 mb-6">MXN por pieza</p>
            <ul className="space-y-2.5 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-violet-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#contacto"
              className={`block text-center py-2.5 rounded-full font-semibold text-sm transition ${
                plan.highlight
                  ? 'bg-violet-600 text-white hover:bg-violet-700'
                  : 'border-2 border-violet-600 text-violet-600 hover:bg-violet-50'
              }`}
            >
              Solicitar cotización
            </a>
          </div>
        ))}
      </div>

      {/* Contact form */}
      <div id="contacto" className="bg-white rounded-3xl shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Cuéntanos tu idea</h2>
        <p className="text-gray-500 text-sm text-center mb-7">
          Nos pondremos en contacto contigo a la brevedad posible
        </p>

        {submitted ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">¡Solicitud enviada!</h3>
            <p className="text-gray-500 mb-6">Gracias por contactarnos. Te responderemos muy pronto.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-violet-600 font-medium hover:underline"
            >
              Enviar otra solicitud
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Tu nombre completo"
                required
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 w-full"
              />
              <input
                type="tel"
                placeholder="WhatsApp / Teléfono"
                required
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 w-full"
              />
            </div>
            <input
              type="text"
              placeholder="Modelo de tu celular (ej. iPhone 15, Samsung S24)"
              required
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 w-full"
            />
            <select
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-400 w-full"
              defaultValue=""
            >
              <option value="" disabled>Plan de interés</option>
              {plans.map((p) => <option key={p.name} value={p.name}>{p.name} (${p.price} MXN)</option>)}
            </select>
            <textarea
              rows={4}
              placeholder="Describe el diseño que deseas: colores, estilo, imágenes, referencias..."
              required
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 w-full resize-none"
            />
            <button
              type="submit"
              className="w-full bg-violet-600 text-white py-3.5 rounded-full font-bold hover:bg-violet-700 transition text-sm"
            >
              Enviar Solicitud
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
