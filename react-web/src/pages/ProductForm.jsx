import { Label, Field, Choice } from '../components/ui'
import { usePage } from '../hooks/usePage'
import RecordForm from '../components/RecordForm'
export default function ProductForm({ id }) {
  const { categories } = usePage()
  return (
    <RecordForm id={id} group="products" back="Products" title="product">
      {(bind) => (
        <>
          <Field label="SKU" {...bind('sku')} />
          <Choice
            label="Category"
            options={categories}
            {...bind('categoryId')}
          />
          {!categories.length && <Label>Create a category first.</Label>}
          <Field label="Price (₹)" numeric {...bind('price')} />
          <Field label="Quantity" numeric {...bind('quantity')} />
          <Field label="Image URL (HTTPS)" {...bind('image')} />
        </>
      )}
    </RecordForm>
  )
}
