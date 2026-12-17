import { useState } from 'react';
import {
  Box,
  Row,
  Title,
  Label,
  Button,
  Field,
  Choice,
} from '../components/ui';
import { usePage } from '../hooks/usePage';

export default function RecordForm({ id, group, back, title, children }) {
  const { products, categories, go, save, busy } = usePage();
  const existing = (group === 'products' ? products : categories).find(
    item => item.id === id,
  );
  const [draft, setDraft] = useState(() =>
    existing
      ? { ...existing, previousQuantity: existing.quantity }
      : { status: 'ACTIVE', quantity: '0' },
  );
  function bind(key) {
    return {
      value: String(draft[key] ?? ''),
      onChange: value => setDraft(old => ({ ...old, [key]: value })),
    };
  }
  if (id && !existing) return <Label>Record unavailable</Label>;
  return (
    <Box>
      <Title>
        {id ? 'Edit' : 'Add'} {title}
      </Title>
      <Field label="Name" {...bind('name')} />
      {children?.(bind)}
      <Field label="Description" {...bind('description')} />
      <Choice
        label="Status"
        options={['ACTIVE', 'INACTIVE'].map(name => ({ name, id: name }))}
        {...bind('status')}
      />

      <Row>
        <Button
          disabled={busy}
          title="Save"
          onPress={() =>
            save(group + (id ? '/' + id : ''), id ? 'PUT' : 'POST', draft, () =>
              go(back),
            )
          }
        />
        <Button title="Cancel" onPress={() => go(back)} />
      </Row>
    </Box>
  );
}
