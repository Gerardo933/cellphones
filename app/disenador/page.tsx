import Image from 'next/image'
import Link from 'next/link'

const skills = [
  'Pintura a mano alzada',
  'Diseño digital personalizado',
  'Impresión UV premium',
  'Customización por encargo',
  'Diseños florales y abstractos',
  'Resina epóxica y acabados',
  'Técnicas mixtas',
  'Viniles decorativos',
]

const stats = [
  { label: 'Diseños creados', value: '200+' },
  { label: 'Clientes satisfechos', value: '150+' },
  { label: 'Años de experiencia', value: '3+' },
]

export default function Disenador() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">La Diseñadora</h1>
        <p className="text-gray-500 mt-2">La artista detrás de cada pieza única</p>
      </div>

      {/* Profile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        {/* Photo */}
        <div className="flex justify-center">
          <div className="relative w-72 h-72 rounded-full overflow-hidden shadow-2xl ring-4 ring-violet-200">
            <Image
              src="/images/designer.jpeg"
              alt="Estefani Guadalupe Meza Romero"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Meza Romero Estefani Guadalupe
          </h2>
          <p className="text-violet-600 font-semibold mb-4 text-lg">Diseñadora de Accesorios Móviles</p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Soy una diseñadora apasionada por los accesorios únicos para celular. Cada pieza que
            creo lleva mi sello personal: combinaciones de colores vibrantes, detalles minuciosos
            y materiales de alta calidad. Mi objetivo es que tu celular refleje tu personalidad.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Me especializo en técnicas artesanales que combinan lo tradicional con lo moderno,
            desde pinturas a mano alzada hasta impresión UV de alta resolución.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map(({ label, value }) => (
              <div key={label} className="text-center bg-violet-50 rounded-2xl p-4 border border-violet-100">
                <div className="text-2xl font-bold text-violet-700">{value}</div>
                <div className="text-xs text-gray-500 mt-1 leading-tight">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-10">
        <h3 className="text-xl font-bold text-gray-800 mb-5 text-center">Especialidades</h3>
        <div className="flex flex-wrap gap-3 justify-center">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-violet-100 text-violet-700 text-sm px-4 py-2 rounded-full font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <p className="text-gray-500 mb-4">¿Quieres un diseño con el toque personal de Estefani?</p>
        <Link
          href="/propuesta"
          className="inline-block bg-violet-600 text-white font-bold px-8 py-3 rounded-full hover:bg-violet-700 transition shadow-md"
        >
          Solicitar Diseño Personalizado
        </Link>
      </div>
    </div>
  )
}
