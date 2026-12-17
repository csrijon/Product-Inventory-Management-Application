import { Routes, Route, useParams } from 'react-router-dom'
import '../css/Shop.css'
import Products from './Products'
import Categories from './Categories'
import ProductDetails from './ProductDetails'
import ProductForm from './ProductForm'
import CategoryForm from './CategoryForm'
import Inventory from './Inventory'
import Dashboard from './Dashboard'

function RecordPage({ page: Page }) {
  const { id } = useParams()
  return <Page key={id} id={id} />
}
export default function Pages() {
  return (
    <Routes>
      <Route path="Products" element={<Products />} />
      <Route path="Categories" element={<Categories />} />
      <Route
        path="Details/:id"
        element={<RecordPage page={ProductDetails} />}
      />
      <Route path="Product/:id?" element={<RecordPage page={ProductForm} />} />
      <Route
        path="Category/:id?"
        element={<RecordPage page={CategoryForm} />}
      />
      <Route path="Inventory" element={<Inventory />} />
      <Route path="*" element={<Dashboard />} />
    </Routes>
  )
}
