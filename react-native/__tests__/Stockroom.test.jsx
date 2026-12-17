import { afterEach, expect, jest, test } from '@jest/globals';
import { act, create } from 'react-test-renderer';
import { Shop } from '../src/context/Shop';
import { Button, Choice, Field, List } from '../src/components/ui';
import Products from '../src/screens/Products';
import Inventory from '../src/screens/Inventory';
import ProductForm from '../src/screens/ProductForm';
import Dashboard from '../src/screens/Dashboard';

const pen = {
  id: 'p1',
  name: 'Pen',
  sku: 'B1',
  categoryId: 'c1',
  quantity: 3,
  price: 10,
  status: 'ACTIVE',
};
const shop = {
  email: 'test@example.com',
  products: [pen],
  categories: [{ id: 'c1', name: 'Pens' }],
  history: [],
  save: jest.fn(),
  tell: jest.fn(),
  go: jest.fn(),
};
let tree;
async function render(screen) {
  await act(async () => {
    tree = create(<Shop.Provider value={shop}>{screen}</Shop.Provider>);
  });
  return tree.root;
}
afterEach(async () => {
  await act(async () => tree.unmount());
  jest.clearAllMocks();
});
test('dashboard renders current inventory', async () => {
  await render(<Dashboard />);
  expect(JSON.stringify(tree.toJSON())).toContain('Inventory breakdown');
});
test('filters products by name without case sensitivity', async () => {
  const root = await render(<Products />);
  const search = root.findByType(Field);
  await act(async () => search.props.onChange('BOOK'));
  expect(root.findByType(List).props.rows).toHaveLength(0);
  await act(async () => search.props.onChange('pEN'));
  expect(root.findByType(List).props.rows).toEqual([pen]);
});
test('edit retains stock snapshot and saves to the existing product', async () => {
  const root = await render(<ProductForm id="p1" />);
  const category = root
    .findAllByType(Choice)
    .find(c => c.props.label === 'Category');
  expect(category.props.value).toBe('c1');
  await act(async () => root.findByProps({ title: 'Save' }).props.onPress());
  expect(shop.save).toHaveBeenCalledWith(
    'products/p1',
    'PUT',
    expect.objectContaining({ previousQuantity: 3, sku: 'B1' }),
    expect.any(Function),
  );
});
test('rejects overselling and submits signed adjustments', async () => {
  const root = await render(<Inventory />);
  await act(async () => root.findByType(Choice).props.onChange('p1'));
  const reduce = () =>
    root
      .findAllByType(Button)
      .find(b => b.props.title === 'Reduce stock')
      .props.onPress();
  await act(async () => root.findByType(Field).props.onChange('4'));
  await act(async () => reduce());
  expect(shop.save).not.toHaveBeenCalled();
  expect(shop.tell).toHaveBeenCalledWith('Only 3 units available');
  await act(async () => root.findByType(Field).props.onChange('2'));
  await act(async () => reduce());
  expect(shop.save).toHaveBeenCalledWith(
    'inventory/adjust',
    'POST',
    { productId: 'p1', delta: -2 },
    expect.any(Function),
  );
});
