import { useCartStore } from '../store/useCartStore'

export default function Header() {
  const count = useCartStore((state) => state.cart.length)

  return (
    <header className="sticky top-0 z-10 bg-indigo-600 text-white shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <h1 className="text-2xl font-bold tracking-tight">Мини-магазин</h1>
        <span className="rounded-full bg-white px-4 py-1 font-semibold text-indigo-700">
          Корзина: {count}
        </span>
      </div>
    </header>
  )
}
