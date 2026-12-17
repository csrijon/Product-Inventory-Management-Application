import { useState, useMemo } from 'react';
import { Box, Row, Title, Label, Button, Field, List } from '../components/ui';
import { usePage } from '../hooks/usePage';
import { matches } from '../utils/helpers';

export default function Categories() {
  const { categories, go, remove } = usePage();
  const [query, setQuery] = useState('');
  const rows = useMemo(
    () => categories.filter(item => matches(item.name, query)),
    [categories, query],
  );
  return (
    <List
      header={
        <Box>
          <Title>Categories</Title>
          <Button title="Add category" onPress={() => go('Category')} />
          <Field label="Search by name" value={query} onChange={setQuery} />
        </Box>
      }
      rows={rows}
      render={item => (
        <Box>
          <Title>{item.name}</Title>
          <Label>
            {item.description} · {item.status}
          </Label>
          <Row>
            <Button title="Edit" onPress={() => go('Category', item.id)} />
            <Button
              danger
              title="Delete"
              onPress={() => remove('categories', item)}
            />
          </Row>
        </Box>
      )}
    />
  );
}
