import { useState, useEffect } from 'react';
import {
  Box,
  Row,
  Title,
  Label,
  Button,
  Photo,
  Spinner,
} from '../components/ui';
import { request } from '../services/api';
import { usePage } from '../hooks/usePage';
import { money } from '../utils/helpers';

export default function ProductDetails({ id }) {
  const { products, category, go, remove } = usePage();
  const [result, setResult] = useState(null);
  useEffect(() => {
    let active = true;
    request('products/' + id)
      .then(item => {
        if (active) setResult({ item });
      })
      .catch(e => {
        if (active) setResult({ error: e.message });
      });
    return () => {
      active = false;
    };
  }, [id, products]);
  if (!result) return <Spinner />;
  if (result.error) return <Label>{result.error}</Label>;
  const p = result.item;
  return (
    <Box>
      <Photo uri={p.image} large />
      <Title>{p.name}</Title>
      <Label>ID · {p.id}</Label>
      <Label>SKU · {p.sku}</Label>
      <Label>
        {category(p)} · {p.status}
      </Label>
      <Label>{p.description}</Label>
      <Title>{money(p.price)}</Title>
      <Label>{p.quantity} available</Label>
      <Row>
        <Button title="Edit" onPress={() => go('Product', id)} />
        <Button danger title="Delete" onPress={() => remove('products', p)} />
      </Row>
    </Box>
  );
}
