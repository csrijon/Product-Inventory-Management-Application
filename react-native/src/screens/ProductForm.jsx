import { View, StyleSheet } from 'react-native';
import { Label, Field, Choice } from '../components/ui';
import { usePage } from '../hooks/usePage';
import RecordForm from '../components/RecordForm';
export default function ProductForm({ id }) {
  const { categories } = usePage();
  return (
    <RecordForm id={id} group="products" back="Products" title="product">
      {bind => (
        <>
          <Field label="SKU" {...bind('sku')} />
          <Choice
            label="Category"
            options={categories}
            {...bind('categoryId')}
          />
          {!categories.length && <Label>Create a category first.</Label>}
          <View style={s.pair}>
            <View style={s.field}>
              <Field label="Price (₹)" numeric {...bind('price')} />
            </View>
            <View style={s.field}>
              <Field label="Quantity" numeric {...bind('quantity')} />
            </View>
          </View>
          <Field label="Image URL (HTTPS)" {...bind('image')} />
        </>
      )}
    </RecordForm>
  );
}

const s = StyleSheet.create({
  pair: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap'
  },
  field: {
    flexGrow: 1,
    flexBasis: 115
  },
});
