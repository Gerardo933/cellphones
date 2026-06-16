import Image from 'next/image'
import Link from 'next/link'

const products = [
  {
    id: 1,
    name: 'Funda Personalizada Alpha',
    price: 180,
    image: '/images/a.jpg',
    category: 'Fundas',
    desc: 'Diseño floral pintado a mano, compatible con iPhone y Samsung',
  },
  {
    id: 2,
    name: 'Funda Arte Abstracto',
    price: 200,
    image: '/images/b.jpeg',
    category: 'Fundas',
    desc: 'Colores vibrantes con diseño abstracto único e irrepetible',
  },
  {
    id: 3,
    name: 'Carcasa Vintage Floral',
    price: 220,
    image: '/images/c.jpg',
    category: 'Carcasas',
    desc: 'Estilo vintage con detalles florales pintados a mano',
  },
  {
    id: 4,
    name: 'Estuche Premium Degradado',
    price: 250,
    image: '/images/d.jpg',
    category: 'Estuches',
    desc: 'Acabado premium con degradado de colores exclusivos',
  },
  {
    id: 5,
    name: 'Funda Cristal Personalizada',
    price: 190,
    image: '/images/e.jpg',
    category: 'Fundas',
    desc: 'Base cristal transparente con diseño personalizado aplicado',
  },
]

const categoryColors: Record<string, string> = {
  Fundas: 'bg-violet-100 text-violet-700',
  Carcasas: 'bg-pink-100 text-pink-700',
  Estuches: 'bg-indigo-100 text-indigo-700',
}

export default function Tienda() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">Tienda en Línea</h1>
        <p className="text-gray-500 mt-2 text-lg">Accesorios únicos hechos a mano con amor</p>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
          >
            <div className="relative h-60 w-full overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[product.category]}`}>
                {product.category}
              </span>
              <h3 className="text-lg font-bold text-gray-800 mt-2">{product.name}</h3>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">{product.desc}</p>
              <div className="flex items-center justify-between mt-5">
                <span className="text-2xl font-bold text-violet-700">
                  ${product.price}
                  <span className="text-sm font-normal text-gray-400"> MXN</span>
                </span>
                <Link
                  href="/propuesta"
                  className="bg-violet-600 text-white text-sm px-5 py-2 rounded-full hover:bg-violet-700 transition font-medium"
                >
                  Solicitar
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 bg-violet-50 border border-violet-200 rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-2">¿Quieres un diseño exclusivo?</h2>
        <p className="text-gray-500 mb-5">Crea tu accesorio 100% personalizado con tu foto o diseño favorito</p>
        <Link
          href="/propuesta"
          className="inline-block bg-violet-600 text-white font-bold px-8 py-3 rounded-full hover:bg-violet-700 transition"
        >
          Pedir Diseño Personalizado
        </Link>
      </div>
    </div>
  )
}
