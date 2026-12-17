import { useContext } from 'react'
import { Shop } from '../context/Shop'

export function usePage() {
  const shop = useContext(Shop)
  function category(item) {
    return shop.categories.find((c) => c.id === item.categoryId)?.name
  }
  function remove(group, item) {
    confirmDelete(item.name, () =>
      shop.save(group + '/' + item.id, 'DELETE', undefined, () =>
        shop.go(group === 'products' ? 'Products' : 'Categories')
      )
    )
  }
  return { ...shop, category, remove }
}
function confirmDelete(name, done) {
  if (window.confirm('Delete ' + name + '?')) done()
}
