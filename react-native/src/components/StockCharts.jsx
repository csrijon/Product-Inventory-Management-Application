import palette from '../../../shared/colors.json';
import { fonts } from '../theme';
import { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Circle, Line, Polyline } from 'react-native-svg';
import { Box, Title, Label, Choice } from './ui';
import { usePage } from '../hooks/usePage';

const chartColors = [
  palette.chartBlue,
  palette.chartSky,
  palette.chartOrange,
  palette.chartGreen,
  palette.chartPurple,
];
export default function StockCharts({ total }) {
  const { history, products, categories } = usePage();
  const [period, setPeriod] = useState(7);
  const days = Array.from({ length: period }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i - period + 1);
    return { date, units: 0 };
  });
  const byDay = new Map(days.map(day => [day.date.toDateString(), day]));
  for (const move of history) {
    const day = byDay.get(new Date(move.date).toDateString());
    if (day) day.units += Math.abs(move.delta);
  }
  const peak = Math.max(1, ...days.map(d => d.units));
  const points = days.map((day, i) => [
    5 + (290 * i) / (period - 1),
    110 - (day.units / peak) * 100,
  ]);
  const quantities = new Map();
  for (const p of products)
    quantities.set(
      p.categoryId,
      (quantities.get(p.categoryId) || 0) + p.quantity,
    );
  const groups = categories
    .map(c => ({ name: c.name, count: quantities.get(c.id) || 0 }))
    .filter(c => c.count)
    .sort((a, b) => b.count - a.count);
  if (groups.length > 5)
    groups.push({
      name: 'Other categories',
      count: groups.splice(4).reduce((n, c) => n + c.count, 0),
    });
  const circumference = 2 * Math.PI * 60;
  return (
    <>
      <Box>
        <Title>Stock movement</Title>
        <Choice
          label="Units added and removed"
          value={period}
          options={[7, 14].map(id => ({ id, name: 'Last ' + id + ' days' }))}
          onChange={setPeriod}
        />
        <Svg width="100%" height={130} viewBox="0 0 300 120">
          {[10, 35, 60, 85, 110].map(y => (
            <Line
              key={y}
              x1={5}
              x2={295}
              y1={y}
              y2={y}
              stroke={palette.chartGrid}
            />
          ))}
          <Polyline
            points={points.map(p => p.join(',')).join(' ')}
            fill="none"
            stroke={palette.chartLine}
            strokeWidth={2}
          />
          {points.map(([x, y], i) => (
            <Circle key={i} cx={x} cy={y} r={3} fill={palette.chartLine} />
          ))}
        </Svg>
        <View style={s.row}>
          {days.map(({ date }) => (
            <Text key={date.toDateString()} style={s.day}>
              {date.getDate()}
            </Text>
          ))}
        </View>
        <Label>
          {days.reduce((sum, d) => sum + d.units, 0)} units moved in {period}{' '}
          days
        </Label>
      </Box>
      <Box>
        <Title>Inventory breakdown</Title>
        <Label>Units by category</Label>
        <View style={s.ring}>
          <Svg height={150} width={150}>
            <Circle
              cx={75}
              cy={75}
              r={60}
              stroke={palette.chartGrid}
              strokeWidth={20}
              fill="none"
            />
            {groups.map(({ count }, i) => {
              const previous = groups
                .slice(0, i)
                .reduce((n, c) => n + c.count, 0);
              return (
                <Circle
                  key={i}
                  cx={75}
                  cy={75}
                  r={60}
                  stroke={chartColors[i]}
                  strokeWidth={20}
                  fill="none"
                  rotation={(previous / total) * 360 - 90}
                  origin="75,75"
                  strokeDasharray={[
                    (circumference * count) / total,
                    circumference,
                  ]}
                />
              );
            })}
          </Svg>
          <Text adjustsFontSizeToFit numberOfLines={1} style={s.total}>
            {total}
          </Text>
        </View>
        {groups.map(({ name, count }, i) => (
          <View key={i} style={s.row}>
            <View style={[s.dot, { backgroundColor: chartColors[i] }]} />
            <Text style={s.name}>{name}</Text>
            <Label>{Number(((100 * count) / total).toFixed(1))}%</Label>
          </View>
        ))}
      </Box>
    </>
  );
}
const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  day: {
    fontFamily: fonts.regular,
    color: palette.muted,
    fontSize: 12
  },
  ring: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  total: {
    position: 'absolute',
    width: 90,
    textAlign: 'center',
    color: palette.heading,
    fontFamily: fonts.bold,
    fontSize: 24,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5
  },
  name: {
    fontFamily: fonts.regular,
    flex: 1,
    marginHorizontal: 10,
    color: palette.muted,
  },
});
