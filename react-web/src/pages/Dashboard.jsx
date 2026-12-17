import { Button, CardActionArea } from '@mui/material'
import {
  Package,
  ArrowRight,
  Banknote,
  Layers,
  TriangleAlert,
  Plus,
} from 'lucide-react'
import { usePage } from '../hooks/usePage'
import { money } from '../utils/helpers'
import ProductCard from '../components/ProductCard'
import StockTrend from '../components/StockTrend'
import Breakdown from '../components/Breakdown'
import '../css/Dashboard.css'
export default function Dashboard() {
  const { products, categories, history, go } = usePage()
  const total = products.reduce((n, p) => n + p.quantity, 0)
  const value = products.reduce((n, p) => n + p.quantity * p.price, 0)
  const low = products.filter((p) => p.quantity <= 5)
  const stats = [
    ['Units in stock', total, Layers, 'Across all products', 'Inventory'],
    ['Stock value', money(value), Banknote, 'At current prices', 'Products'],
    [
      'Total products',
      products.length,
      Package,
      categories.length +
        (categories.length === 1 ? ' category' : ' categories'),
      'Products',
    ],
    ['Low stock', low.length, TriangleAlert, '5 units or fewer', 'Inventory'],
  ]
  return (
    <>
      <div className="heading welcome">
        <h1>Inventory overview</h1>
        <Button
          variant="contained"
          onClick={() => go(categories.length ? 'Product' : 'Category')}
        >
          <Plus size={18} />
          {categories.length ? 'Add product' : 'Add category'}
        </Button>
      </div>
      <div className="stats">
        {stats.map(([name, count, Icon, hint, target]) => (
          <CardActionArea key={name} onClick={() => go(target)}>
            <i>
              <Icon />
            </i>
            <span className="metricLabel">{name}</span>
            <strong
              style={{ '--digits': count.toLocaleString('en-IN').length }}
            >
              {count.toLocaleString('en-IN')}
            </strong>
            <small>{hint}</small>
          </CardActionArea>
        ))}
      </div>
      <div className="charts">
        <StockTrend history={history} />
        <Breakdown products={products} categories={categories} total={total} />
      </div>
      <section className="recent">
        <div className="heading">
          <h2>Recent products</h2>
          <button className="link" onClick={() => go('Products')}>
            View all <ArrowRight />
          </button>
        </div>
        {!products.length && (
          <p>Add your first product to track its stock here.</p>
        )}
        {products.slice(0, 5).map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </section>
    </>
  )
}
