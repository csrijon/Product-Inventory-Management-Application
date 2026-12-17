import { useState, useEffect } from 'react'
import { Button, Chip, Paper } from '@mui/material'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { Label, Photo, Spinner } from '../components/ui'
import '../css/ProductDetails.css'
import { request } from '../services/api'
import { usePage } from '../hooks/usePage'
import { money } from '../utils/helpers'

export default function ProductDetails({ id }) {
  const { products, category, go, remove } = usePage()
  const [result, setResult] = useState(null)
  useEffect(() => {
    let active = true
    request('products/' + id)
      .then((item) => {
        if (active) setResult({ item })
      })
      .catch((e) => {
        if (active) setResult({ error: e.message })
      })
    return () => {
      active = false
    }
  }, [id, products])
  if (!result) return <Spinner />
  if (result.error) return <Label>{result.error}</Label>
  const product = result.item
  const active = product.status === 'ACTIVE'
  return (
    <div className="productDetails">
      <Button startIcon={<ArrowLeft />} onClick={() => go('Products')}>
        Back to products
      </Button>
      <Paper component="article" className="detailsCard">
        <div className="detailsImage">
          <Photo uri={product.image} alt={product.name} large />
        </div>
        <div className="detailsBody">
          <div className="detailsHeading">
            <h1>{product.name}</h1>
            <Chip
              size="small"
              label={active ? 'Active' : 'Inactive'}
              color={active ? 'success' : 'default'}
              variant="outlined"
            />
          </div>
          <dl className="detailsGrid">
            <div>
              <dt>Category</dt>
              <dd>{category(product) || 'Uncategorized'}</dd>
            </div>
            <div>
              <dt>SKU</dt>
              <dd>{product.sku}</dd>
            </div>
            <div>
              <dt>Unit price</dt>
              <dd>{money(product.price)}</dd>
            </div>
            <div>
              <dt>Available stock</dt>
              <dd>
                {product.quantity} {product.quantity === 1 ? 'unit' : 'units'}
              </dd>
              {product.quantity <= 5 && (
                <small>{product.quantity ? 'Low stock' : 'Out of stock'}</small>
              )}
            </div>
          </dl>
          {product.description && (
            <p className="detailsDescription">{product.description}</p>
          )}
          <p className="detailsId">
            Product ID <span>{product.id}</span>
          </p>
          <div className="detailsActions">
            <Button
              variant="contained"
              startIcon={<Pencil />}
              onClick={() => go('Product', id)}
            >
              Edit product
            </Button>
            <Button
              color="error"
              startIcon={<Trash2 />}
              onClick={() => remove('products', product)}
            >
              Delete
            </Button>
          </div>
        </div>
      </Paper>
    </div>
  )
}
