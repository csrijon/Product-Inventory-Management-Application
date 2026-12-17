import { useState } from 'react';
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

export default function Inventory() {
  const { products, history, save, tell, busy } = usePage();
  const [id, choose] = useState(''),
    [amount, setAmount] = useState('');
  const selected = products.find(p => p.id === id);
  function adjust(sign) {
    if (
      !selected ||
      !Number.isSafeInteger(Number(amount)) ||
      Number(amount) <= 0
    )
      return tell('Choose a product and enter a positive whole number');
    if (sign < 0 && Number(amount) > selected.quantity) {
      return tell('Only ' + selected.quantity + ' units available');
    }
    save(
      'inventory/adjust',
      'POST',
      { productId: id, delta: sign * Number(amount) },
      () => setAmount(''),
    );
  }
  return (
    <List
      header={
        <Box>
          <Title>Inventory</Title>
          <Label>
            Low stock (5 or fewer) ·{' '}
            {products
              .filter(p => p.quantity <= 5)
              .map(p => p.name + ' (' + p.quantity + ')')
              .join(', ') || 'None'}
          </Label>
          <Choice
            label="Product"
            options={products.map(p => ({
              ...p,
              name: p.name + ' · ' + p.sku,
            }))}
            value={id}
            onChange={choose}
          />
          {selected && (
            <Label>
              SKU {selected.sku} · {selected.quantity} available
            </Label>
          )}
          <Field numeric label="Units" value={amount} onChange={setAmount} />
          <Row>
            <Button
              disabled={busy}
              title="Add stock"
              onPress={() => adjust(1)}
            />
            <Button
              disabled={busy}
              danger
              title="Reduce stock"
              onPress={() => adjust(-1)}
            />
          </Row>
          <Title>Movement history</Title>
        </Box>
      }
      rows={history}
      render={m => (
        <Box>
          <Label>
            {m.name} · {m.sku} · {m.delta > 0 ? '+' : ''}
            {m.delta} → {m.balance}
          </Label>
          <Label>{new Date(m.date).toLocaleString()}</Label>
        </Box>
      )}
    />
  );
}
