import { Boxes } from 'lucide-react'
import '../css/Brand.css'
export default function Brand() {
  return (
    <strong className="brand">
      <i>
        <Boxes size={24} />
      </i>
      <span>Srijon Inventory System</span>
    </strong>
  )
}
