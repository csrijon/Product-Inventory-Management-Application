import palette from '../../../shared/colors.json';
import { fonts } from '../theme';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { Photo } from './ui';
import { usePage } from '../hooks/usePage';
import { money } from '../utils/helpers';

export default function ProductCard({ item }) {
  const { go, category } = usePage();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => go('Details', item.id)}
      style={s.card}
    >
      <Photo uri={item.image} />
      <View style={s.details}>
        <Text style={s.title}>{item.name}</Text>
        <Text style={s.caption}>
          {item.sku} · {category(item)}
          {item.status === 'INACTIVE' ? ' · Inactive' : ''}
        </Text>
        <Text style={s.price}>
          {money(item.price)} ·{' '}
          <Text style={item.quantity <= 5 ? s.low : s.available}>
            {item.quantity === 0
              ? 'Out of stock'
              : item.quantity +
                ' units' +
                (item.quantity <= 5 ? ' · Low stock' : '')}
          </Text>
        </Text>
      </View>
      <ChevronRight color={palette.subtleText} size={17} />
    </Pressable>
  );
}
const s = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: palette.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  details: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: fonts.semibold,
    color: palette.text,
    fontSize: 16,
  },
  caption: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: palette.muted,
  },
  price: {
    fontSize: 15,
    color: palette.text,
    fontFamily: fonts.semibold,
  },
  low: {
    color: palette.warning,
  },
  available: {
    color: palette.success,
  },
});
