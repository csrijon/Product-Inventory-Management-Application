import palette from '../../../shared/colors.json';
import { fonts } from '../theme';
import { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import Boxes from 'lucide-react-native/icons/boxes';
import { Field, Button, Label, Title } from '../components/ui';
export default function Login({ enter }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  function submit() {
    if (!/^[^@ ]+@[^@ ]+\.[^@ ]+$/.test(email.trim()) || !password.trim())
      return setError('Enter a valid email and a password.');
    enter(email.trim());
  }
  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <View style={s.hero}>
        <View style={s.logo}>
          <Boxes color={palette.onPrimary} size={28} />
        </View>
        <Text style={s.brand}>Srijon Inventory System</Text>
      </View>
      <View style={s.form}>
        <Title>Sign in</Title>
        <Field label="Email" value={email} onChange={setEmail} />
        <Field
          label="Password"
          secret
          value={password}
          onChange={setPassword}
        />
        {error ? (
          <Text accessibilityRole="alert" style={s.error}>
            {error}
          </Text>
        ) : null}
        <Button title="Sign in" onPress={submit} />
        <Button
          secondary
          title="Open demo"
          onPress={() => enter('srijon@example.com')}
        />
        <Label>
          Use sample credentials only. This demo does not authenticate accounts.
        </Label>
      </View>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  hero: {
    backgroundColor: palette.loginPanel,
    padding: 24,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    alignSelf: 'flex-start',
    padding: 10,
    backgroundColor: palette.primary,
  },
  brand: {
    flex: 1,
    fontSize: 21,
    fontFamily: fonts.bold,
    color: palette.onPrimary,
  },
  form: {
    padding: 24,
    gap: 19
  },
  error: {
    fontFamily: fonts.regular,
    color: palette.error
  },
});
