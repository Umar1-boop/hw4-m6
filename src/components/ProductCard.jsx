import { useCartStore } from '../store/useCartStore'

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart)

  return (
    <div className="flex flex-col rounded-xl bg-white p-4 shadow transition hover:shadow-lg">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="mb-3 h-40 w-full rounded-lg bg-gray-100 object-contain"
      />
      <h3 className="mb-1 flex-1 font-semibold text-gray-800">{product.title}</h3>
      <p className="mb-3 text-lg font-bold text-indigo-600">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 active:scale-95"
      >
        В корзину
      </button>
    </div>
  )
}
