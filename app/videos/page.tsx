import Image from 'next/image'

const videos = [
  {
    id: 1,
    title: 'Proceso de Diseño Inicial',
    desc: 'Cómo conceptualizamos y esbozamos los diseños antes de plasmarlos en las fundas.',
    duration: '3:45',
    thumbnail: '/images/a.jpg',
    category: 'Diseño',
  },
  {
    id: 2,
    title: 'Técnica de Pintura a Mano',
    desc: 'Paso a paso del proceso de pintura artesanal en acrílico sobre fundas de celular.',
    duration: '8:20',
    thumbnail: '/images/b.jpeg',
    category: 'Proceso',
  },
  {
    id: 3,
    title: 'Aplicación de Resina Epóxica',
    desc: 'Cómo aplicamos la resina para proteger y dar acabado brillante a cada accesorio.',
    duration: '5:10',
    thumbnail: '/images/c.jpg',
    category: 'Proceso',
  },
  {
    id: 4,
    title: 'Impresión UV y Detalles',
    desc: 'Proceso de impresión UV de alta resolución para diseños digitales personalizados.',
    duration: '4:55',
    thumbnail: '/images/d.jpg',
    category: 'Técnica',
  },
  {
    id: 5,
    title: 'Empaque y Presentación',
    desc: 'Nuestro cuidadoso proceso de empaque para garantizar que tu producto llegue perfecto.',
    duration: '2:30',
    thumbnail: '/images/e.jpg',
    category: 'Logística',
  },
]

const categoryColors: Record<string, string> = {
  Diseño: 'bg-violet-100 text-violet-700',
  Proceso: 'bg-pink-100 text-pink-700',
  Técnica: 'bg-purple-100 text-purple-700',
  Logística: 'bg-indigo-100 text-indigo-700',
}

function PlayIcon() {
  return (
    <div className="w-14 h-14 rounded-full bg-white/90 shadow-lg flex items-center justify-center">
      <svg className="w-7 h-7 text-violet-700 ml-1" fill="currentColor" viewBox="0 0 24 24">
        <path d="M8 5v14l11-7z" />
      </svg>
    </div>
  )
}

export default function Videos() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">Videos de Procesos</h1>
        <p className="text-gray-500 mt-2 text-lg">Conoce cómo fabricamos cada accesorio con amor</p>
      </div>

      {/* Featured video */}
      <div className="relative w-full h-80 rounded-3xl overflow-hidden mb-10 shadow-xl cursor-pointer group">
        <Image src="/images/b.jpeg" alt="Video destacado" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
          <PlayIcon />
        </div>
        <div className="absolute bottom-6 left-6">
          <span className="bg-pink-100 text-pink-700 text-xs font-semibold px-2.5 py-1 rounded-full">Proceso</span>
          <h2 className="text-white text-2xl font-bold mt-2">Técnica de Pintura a Mano</h2>
          <p className="text-gray-300 text-sm mt-1">8:20 · Más visto</p>
        </div>
      </div>

      {/* Video grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v) => (
          <div
            key={v.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="relative h-44">
              <Image src={v.thumbnail} alt={v.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/45 transition-colors">
                <PlayIcon />
              </div>
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded-md">
                {v.duration}
              </div>
            </div>
            <div className="p-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[v.category]}`}>
                {v.category}
              </span>
              <h3 className="text-base font-bold text-gray-800 mt-2">{v.title}</h3>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">{v.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
