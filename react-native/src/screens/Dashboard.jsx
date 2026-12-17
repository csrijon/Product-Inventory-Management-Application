import palette from '../../../shared/colors.json';
import { fonts } from '../theme';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Layers from 'lucide-react-native/icons/layers';
import Banknote from 'lucide-react-native/icons/banknote';
import Package from 'lucide-react-native/icons/package';
import TriangleAlert from 'lucide-react-native/icons/triangle-alert';
import { usePage } from '../hooks/usePage';
import { money } from '../utils/helpers';
import { Button, Title, Label } from '../components/ui';
import ProductCard from '../components/ProductCard';
import StockCharts from '../components/StockCharts';
export default function Dashboard() {
  const { products, categories, go } = usePage();
  const total = products.reduce((n, p) => n + p.quantity, 0);
  const value = products.reduce((n, p) => n + p.price * p.quantity, 0);
  const stats = [
    ['Units in stock', total, Layers, palette.primary, 'Inventory'],
    ['Stock value', money(value), Banknote, palette.teal, 'Products'],
    ['Total products', products.length, Package, palette.primary, 'Products'],
    [
      'Low stock',
      products.filter(p => p.quantity <= 5).length,
      TriangleAlert,
      palette.warning,
      'Inventory',
    ],
  ];
  return (
    <View style={s.body}>
      <Title>Inventory overview</Title>
      <Label>
        {products.length} products in {categories.length} categories
      </Label>
      <View style={s.grid}>
        {stats.map(([label, count, Icon, color, page]) => (
          <Pressable
            accessibilityRole="button"
            key={label}
            style={s.tile}
            onPress={() => go(page)}
          >
            <View style={s.metric}>
              <Icon color={color} size={17} />
              <Text style={s.caption}>{label}</Text>
            </View>
            <Text adjustsFontSizeToFit numberOfLines={1} style={s.amount}>
              {count}
            </Text>
          </Pressable>
        ))}
      </View>
      <Button
        title={categories.length ? 'Add product' : 'Add category'}
        onPress={() => go(categories.length ? 'Product' : 'Category')}
      />
      <StockCharts total={total} />
      <Title>Recent products</Title>
      {!products.length && (
        <Label>Add a product to start tracking stock.</Label>
      )}
      {products.slice(0, 5).map(item => (
        <ProductCard item={item} key={item.id} />
      ))}
      <Button
        title="View all products"
        secondary
        onPress={() => go('Products')}
      />
    </View>
  );
}
const s = StyleSheet.create({
  body: {
    gap: 9,
    paddingVertical: 12
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginVertical: 5
  },
  tile: {
    flexBasis: '46%',
    flexGrow: 1,
    backgroundColor: palette.surface,
    borderRadius: 10,
    padding: 12,
    gap: 7,
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  caption: {
    flexShrink: 1,
    fontFamily: fonts.medium,
    color: palette.muted,
    fontSize: 13,
  },
  amount: {
    color: palette.text,
    fontFamily: fonts.bold,
    fontSize: 22,
    fontVariant: ['tabular-nums'],
  },
});
