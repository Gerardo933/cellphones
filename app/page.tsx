import Link from 'next/link'
import Image from 'next/image'

const sections = [
  {
    href: '/tienda',
    title: 'Tienda en Línea',
    desc: 'Explora nuestra colección de fundas y accesorios exclusivos',
    icon: '🛍️',
    bg: 'bg-violet-50 hover:bg-violet-100 border-violet-200',
  },
  {
    href: '/disenador',
    title: 'Diseñador',
    desc: 'Conoce a la artista detrás de cada pieza única',
    icon: '🎨',
    bg: 'bg-pink-50 hover:bg-pink-100 border-pink-200',
  },
  {
    href: '/productos',
    title: 'Productos',
    desc: 'Galería completa de nuestros diseños más populares',
    icon: '📸',
    bg: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
  },
  {
    href: '/videos',
    title: 'Videos',
    desc: 'Mira el proceso de creación de nuestros accesorios',
    icon: '🎬',
    bg: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200',
  },
  {
    href: '/propuesta',
    title: 'Propuesta',
    desc: 'Solicita un presupuesto personalizado para tu pedido',
    icon: '💼',
    bg: 'bg-fuchsia-50 hover:bg-fuchsia-100 border-fuchsia-200',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-900 via-purple-800 to-fuchsia-800 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold mb-5 leading-tight">
            Accesorios Móviles<br />
            <span className="text-violet-300">Únicos y Personalizados</span>
          </h1>
          <p className="text-lg text-violet-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Fundas y accesorios para celular hechos a mano con amor, creatividad y materiales de alta calidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tienda"
              className="inline-block bg-white text-violet-900 font-bold px-8 py-3 rounded-full hover:bg-violet-100 transition shadow-lg"
            >
              Ver Tienda
            </Link>
            <Link
              href="/propuesta"
              className="inline-block border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white/10 transition"
            >
              Pedir Cotización
            </Link>
          </div>
        </div>
      </section>

      {/* Preview strip */}
      <section className="py-10 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {['/images/a.jpg', '/images/b.jpeg', '/images/c.jpg', '/images/d.jpg', '/images/e.jpg'].map((src, i) => (
              <div key={i} className="relative flex-shrink-0 w-40 h-40 rounded-2xl overflow-hidden shadow-md">
                <Image src={src} alt={`Producto ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section cards */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-10">¿Qué encontrarás aquí?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map(({ href, title, desc, icon, bg }) => (
            <Link
              key={href}
              href={href}
              className={`${bg} border rounded-2xl p-6 transition-colors group`}
            >
              <div className="text-4xl mb-3">{icon}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-violet-700 transition-colors">
                {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
