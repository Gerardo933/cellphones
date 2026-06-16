import Image from 'next/image'
import Link from 'next/link'

const photos = [
  { src: '/images/a.jpg', alt: 'Funda diseño Alpha', title: 'Modelo Alpha', desc: 'Diseño floral pintado a mano' },
  { src: '/images/b.jpeg', alt: 'Arte Abstracto', title: 'Arte Abstracto', desc: 'Colores vibrantes irrepetibles' },
  { src: '/images/c.jpg', alt: 'Vintage Floral', title: 'Vintage Floral', desc: 'Detalles florales a mano' },
  { src: '/images/d.jpg', alt: 'Premium Degradado', title: 'Premium Degradado', desc: 'Colores exclusivos' },
  { src: '/images/e.jpg', alt: 'Cristal Personalizado', title: 'Cristal Personalizado', desc: 'Base transparente con diseño' },
]

export default function Productos() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">Galería de Productos</h1>
        <p className="text-gray-500 mt-2 text-lg">Cada pieza, un diseño exclusivo e irrepetible</p>
      </div>

      {/* Featured banner */}
      <div className="relative w-full h-80 rounded-3xl overflow-hidden mb-10 shadow-xl">
        <Image
          src="/images/a.jpg"
          alt="Colección principal"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <span className="text-violet-300 text-sm font-semibold uppercase tracking-widest">Colección</span>
          <h2 className="text-white text-3xl font-bold mt-1">Nuestros Diseños</h2>
          <p className="text-gray-300 text-sm mt-1">Accesorios hechos a mano con materiales de calidad</p>
        </div>
      </div>

      {/* Photo grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
        {photos.map(({ src, alt, title, desc }) => (
          <div key={src} className="group relative overflow-hidden rounded-2xl shadow-md bg-white">
            <div className="relative aspect-square">
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-white font-bold text-base">{title}</p>
                  <p className="text-gray-300 text-xs mt-0.5">{desc}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        {[
          { icon: '✋', title: 'Hecho a mano', desc: 'Cada accesorio es creado con dedicación artesanal' },
          { icon: '🎨', title: 'Diseño único', desc: 'No hay dos piezas iguales — cada una es original' },
          { icon: '📦', title: 'Alta calidad', desc: 'Materiales premium que protegen y lucen increíbles' },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
            <div className="text-4xl mb-3">{icon}</div>
            <h3 className="font-bold text-gray-800 mb-1">{title}</h3>
            <p className="text-gray-500 text-sm">{desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link
          href="/tienda"
          className="inline-block bg-violet-600 text-white font-bold px-8 py-3 rounded-full hover:bg-violet-700 transition mr-4"
        >
          Ver Tienda
        </Link>
        <Link
          href="/propuesta"
          className="inline-block border-2 border-violet-600 text-violet-600 font-bold px-8 py-3 rounded-full hover:bg-violet-50 transition"
        >
          Pedir Diseño
        </Link>
      </div>
    </div>
  )
}
