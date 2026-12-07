import { useQuery } from '@tanstack/react-query'
import ProductCard from './ProductCard'

async function fetchProducts() {
  const res = await fetch('https://dummyjson.com/products')
  if (!res.ok) {
    throw new Error('Не удалось загрузить товары')
  }
  const data = await res.json()
  // сервер возвращает объект, массив товаров лежит в поле products
  return data.products
}

export default function ProductList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  })

  if (isLoading) {
    return <p className="py-10 text-center text-gray-500">Загрузка...</p>
  }

  if (isError) {
    return (
      <p className="py-10 text-center font-medium text-red-600">
        Ошибка: не удалось загрузить товары. Попробуйте позже.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
