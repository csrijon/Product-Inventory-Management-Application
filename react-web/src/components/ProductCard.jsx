import { ChevronRight } from 'lucide-react'
import { Photo } from '../components/ui'
import { usePage } from '../hooks/usePage'
import { money } from '../utils/helpers'
import '../css/ProductCard.css'
export default function ProductCard({ item }) {
  const { go, category } = usePage()
  return (
    <button className="product" onClick={() => go('Details', item.id)}>
      <Photo uri={item.image} />
      <span>
        <strong>{item.name}</strong>
        <small>
          {item.sku} · {category(item)}
        </small>
      </span>
      <span>{money(item.price)}</span>
      <span>{item.quantity} units</span>
      <em className={item.quantity <= 5 ? 'low' : ''}>
        {item.status === 'INACTIVE'
          ? 'Inactive'
          : item.quantity === 0
          ? 'Out of stock'
          : item.quantity <= 5
          ? 'Low stock'
          : 'In stock'}
      </em>
      <ChevronRight />
    </button>
  )
}
