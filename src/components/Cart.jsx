import { useCartStore } from '../store/useCartStore'

export default function Cart() {
  const cart = useCartStore((state) => state.cart)
  const removeFromCart = useCartStore((state) => state.removeFromCart)

  // бонус: общая сумма
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <aside className="h-fit rounded-xl bg-white p-4 shadow lg:sticky lg:top-20">
      <h2 className="mb-3 text-xl font-bold text-gray-800">Корзина</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Корзина пуста</p>
      ) : (
        <>
          <ul className="divide-y divide-gray-200">
            {cart.map((item, index) => (
              <li
                key={`${item.id}-${index}`}
                className="flex items-center justify-between gap-2 py-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-800">{item.title}</p>
                  <p className="text-sm text-gray-500">${item.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="cursor-pointer rounded-md bg-red-100 px-2 py-1 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white"
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-gray-200 pt-3 text-lg font-bold text-gray-800">
            Итого: ${total.toFixed(2)}
          </p>
        </>
      )}
    </aside>
  )
}
