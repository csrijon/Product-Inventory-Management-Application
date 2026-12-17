import { Button, FormControlLabel, Checkbox, IconButton } from '@mui/material'
import { Pencil, Plus } from 'lucide-react'
import { Field, Choice, Photo } from '../components/ui'
import { usePage } from '../hooks/usePage'
import { useCatalog } from '../hooks/useCatalog'
import { money } from '../utils/helpers'
import '../css/Products.css'

export default function Products() {
  const { products, categories, go, category } = usePage()
  const {
    rows,
    query,
    setQuery,
    categoryId,
    setCategory,
    lowOnly,
    setLowOnly,
    clear,
  } = useCatalog(products)
  return (
    <div className="catalog">
      <div className="heading">
        <h1>Products</h1>
        <Button
          variant="contained"
          startIcon={<Plus />}
          onClick={() => go('Product')}
        >
          Add product
        </Button>
      </div>
      <section>
        <div className="filters">
          <Field
            label="Search by name or SKU"
            value={query}
            onChange={setQuery}
          />
          <Choice
            label="Category"
            options={[{ id: '', name: 'All categories' }, ...categories]}
            value={categoryId}
            onChange={setCategory}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={lowOnly}
                onChange={(e) => setLowOnly(e.target.checked)}
              />
            }
            label="Low stock"
          />
        </div>
        <div className="resultCount">
          {rows.length} of {products.length} products
          {(query || categoryId || lowOnly) && (
            <Button onClick={clear}>Clear filters</Button>
          )}
        </div>
        {rows.length ? (
          <table aria-label="Products">
            <thead>
              <tr>
                <th>Product / SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.map((item) => (
                <tr key={item.id}>
                  <td>
                    <button
                      className="productName"
                      onClick={() => go('Details', item.id)}
                    >
                      <Photo uri={item.image} />
                      <span>
                        {item.name}
                        <small>{item.sku}</small>
                      </span>
                    </button>
                  </td>
                  <td>{category(item)}</td>
                  <td>{money(item.price)}</td>
                  <td className={item.quantity <= 5 ? 'warning' : ''}>
                    {item.quantity === 0
                      ? 'Out of stock'
                      : item.quantity +
                        (item.quantity <= 5 ? ' · Low' : ' units')}
                  </td>
                  <td>{item.status === 'ACTIVE' ? 'Active' : 'Inactive'}</td>
                  <td>
                    <IconButton
                      aria-label={'Edit ' + item.name}
                      onClick={() => go('Product', item.id)}
                    >
                      <Pencil size={17} />
                    </IconButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>
            {products.length
              ? 'No products match these filters.'
              : 'Add your first product to start tracking stock.'}
          </p>
        )}
      </section>
    </div>
  )
}
