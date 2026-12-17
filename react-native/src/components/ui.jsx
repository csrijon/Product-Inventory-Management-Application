import palette from '../../../shared/colors.json';
import { useState } from 'react';
import {
  Button as PaperButton,
  Surface,
  Text,
  TextInput,
  ActivityIndicator,
  Chip,
} from 'react-native-paper';
import { fonts } from '../theme';
import Package from 'lucide-react-native/icons/package';
import {
  View,
  Image,
  Alert,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
export const Box = ({ children }) => (
  <Surface elevation={0} style={s.card}>
    {children}
  </Surface>
);
export const Row = ({ children }) => <View style={s.row}>{children}</View>;
export const Title = ({ children }) => (
  <Text variant="titleLarge">{children}</Text>
);
export const Label = ({ children }) =>
  children ? (
    <Text variant="bodyMedium" style={s.text}>
      {children}
    </Text>
  ) : null;
export const Spinner = ActivityIndicator;
export const Button = ({ title, onPress, danger, disabled, secondary }) => (
  <PaperButton
    mode={
      danger || title === 'Cancel'
        ? 'outlined'
        : secondary
          ? 'contained-tonal'
          : 'contained'
    }
    textColor={danger ? palette.error : undefined}
    onPress={onPress}
    disabled={disabled}
    contentStyle={s.button}
    labelStyle={s.buttonLabel}
  >
    {title}
  </PaperButton>
);
export const Field = ({ label, value, onChange, secret, numeric }) => (
  <TextInput
    dense
    multiline={label === 'Description'}
    mode="outlined"
    label={label}
    accessibilityLabel={label}
    style={s.input}
    autoCapitalize="none"
    keyboardType={
      numeric ? 'decimal-pad' : label === 'Email' ? 'email-address' : 'default'
    }
    secureTextEntry={!!secret}
    value={value}
    onChangeText={onChange}
  />
);
export const Choice = ({ label, value, onChange, options }) => (
  <View>
    <Label>{label}</Label>
    <ScrollView horizontal keyboardShouldPersistTaps="handled">
      <Row>
        {options.map(o => (
          <Chip
            key={o.id}
            selected={value === o.id}
            showSelectedCheck={false}
            mode={value === o.id ? 'flat' : 'outlined'}
            onPress={() => onChange(o.id)}
            textStyle={s.chip}
          >
            {o.name}
          </Chip>
        ))}
      </Row>
    </ScrollView>
  </View>
);
export function Photo({ uri, large }) {
  const [failed, setFailed] = useState(null);
  return uri && failed !== uri ? (
    <Image
      onError={() => setFailed(uri)}
      accessibilityLabel="Product"
      source={{ uri }}
      style={large ? s.large : s.photo}
    />
  ) : (
    <View style={s.placeholder}>
      <Package color={palette.primary} />
    </View>
  );
}
export const List = ({ header, rows, render }) => (
  <FlatList
    keyboardDismissMode="on-drag"
    keyboardShouldPersistTaps="handled"
    data={rows}
    ListHeaderComponent={header}
    keyExtractor={item => item.id}
    renderItem={({ item }) => render(item)}
    ListEmptyComponent={<Label>No records found</Label>}
  />
);
export function confirmDelete(name, done) {
  Alert.alert('Delete ' + name + '?', 'This cannot be undone.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: done },
  ]);
}
const s = StyleSheet.create({
  placeholder: {
    width: 50,
    height: 50,
    backgroundColor: palette.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
  },
  card: {
    backgroundColor: palette.surface,
    padding: 14,
    borderRadius: 10,
    gap: 15,
    marginVertical: 5,
    flexGrow: 1,
    flexShrink: 1,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 7,
    marginVertical: 5,
  },
  text: {
    color: palette.muted
  },
  input: {
    backgroundColor: palette.surface,
    fontSize: 16
  },
  button: {
    minHeight: 46
  },
  buttonLabel: {
    fontFamily: fonts.semibold,
    fontSize: 15
  },
  chip: {
    fontFamily: fonts.medium,
    fontSize: 14
  },
  photo: {
    width: 50,
    height: 50,
    borderRadius: 9
  },
  large: {
    width: '100%',
    height: 220,
    borderRadius: 12
  },
});

