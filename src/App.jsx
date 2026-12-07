import Header from './components/Header'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[1fr_320px]">
        <ProductList />
        <Cart />
      </main>
    </div>
  )
}
