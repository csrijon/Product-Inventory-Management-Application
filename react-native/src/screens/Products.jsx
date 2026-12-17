import { Chip } from 'react-native-paper';
import {
  Box,
  Row,
  Title,
  Label,
  Button,
  Field,
  Choice,
  List,
} from '../components/ui';
import { usePage } from '../hooks/usePage';
import { useCatalog } from '../hooks/useCatalog';
import ProductCard from '../components/ProductCard';
export default function Products() {
  const { products, categories, go } = usePage();
  const {
    rows,
    query,
    setQuery,
    categoryId,
    setCategory,
    lowOnly,
    setLowOnly,
    clear,
  } = useCatalog(products);
  return (
    <List
      header={
        <Box>
          <Row>
            <Title>Products</Title>
            <Button title="Add product" onPress={() => go('Product')} />
          </Row>
          <Field
            label="Search by name or SKU"
            value={query}
            onChange={setQuery}
          />
          <Choice
            label="Category"
            options={[{ id: '', name: 'All' }, ...categories]}
            value={categoryId}
            onChange={setCategory}
          />
          <Row>
            <Chip
              selected={lowOnly}
              showSelectedCheck={false}
              mode={lowOnly ? 'flat' : 'outlined'}
              onPress={() => setLowOnly(!lowOnly)}
            >
              Low stock
            </Chip>
            <Label>
              {rows.length} of {products.length}
            </Label>
            {query || categoryId || lowOnly ? (
              <Chip onPress={clear}>Clear filters</Chip>
            ) : null}
          </Row>
        </Box>
      }
      rows={rows}
      render={item => <ProductCard item={item} />}
    />
  );
}
