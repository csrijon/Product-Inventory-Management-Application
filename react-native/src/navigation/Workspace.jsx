import palette from '../../../shared/colors.json';
import { useEffect, useState } from 'react';
import { fonts } from '../theme';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  View,
  Pressable,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Keyboard,
} from 'react-native';
import Package from 'lucide-react-native/icons/package';
import Shapes from 'lucide-react-native/icons/shapes';
import Warehouse from 'lucide-react-native/icons/warehouse';
import LayoutDashboard from 'lucide-react-native/icons/layout-dashboard';
import RefreshCw from 'lucide-react-native/icons/refresh-cw';
import LogOut from 'lucide-react-native/icons/log-out';
import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import { Shop } from '../context/Shop';
import { useShop } from '../hooks/useShop';
import { usePage } from '../hooks/usePage';
import { Spinner, Button, Label } from '../components/ui';
import Dashboard from '../screens/Dashboard';
import Products from '../screens/Products';
import Categories from '../screens/Categories';
import Inventory from '../screens/Inventory';
import Details from '../screens/ProductDetails';
import Product from '../screens/ProductForm';
import Category from '../screens/CategoryForm';

const Stack = createNativeStackNavigator();
const screens = {
  Dashboard,
  Products,
  Categories,
  Inventory,
  Details,
  Product,
  Category,
};
const tabs = {
  Dashboard: LayoutDashboard,
  Products: Package,
  Categories: Shapes,
  Inventory: Warehouse,
};
const parent = {
  Details: 'Products',
  Product: 'Products',
  Category: 'Categories',
};
function Screen({ route, navigation }) {
  const { go, logout, refresh, busy, ready, message } = usePage();
  const [typing, setTyping] = useState(Keyboard.isVisible());
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setTyping(true));
    const hide = Keyboard.addListener('keyboardDidHide', () =>
      setTyping(false),
    );
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  const name = route.name;
  const Page = screens[name];
  const content = <Page id={route.params?.id} />;
  return (
    <View style={s.page}>
      <View style={s.header}>
        {parent[name] && navigation.canGoBack() && (
          <Pressable
            accessibilityLabel="Back"
            onPress={() => navigation.goBack()}
            style={s.action}
          >
            <ArrowLeft color={palette.onPrimary} />
          </Pressable>
        )}
        <Text numberOfLines={2} adjustsFontSizeToFit style={s.brand}>
          Srijon Inventory System
        </Text>
        <Pressable
          accessibilityLabel="Refresh"
          disabled={busy}
          style={s.action}
          onPress={refresh}
        >
          <RefreshCw color={palette.onPrimary} size={20} />
        </Pressable>
        <Pressable
          accessibilityLabel="Sign out"
          style={s.action}
          onPress={logout}
        >
          <LogOut color={palette.onPrimary} size={20} />
        </Pressable>
      </View>
      <View style={s.body}>
        {message ? (
          <Text accessibilityLiveRegion="polite" style={s.notice}>
            {message}
          </Text>
        ) : null}
        {busy && <Spinner />}
        {!ready ? (
          !busy && (
            <View style={s.error}>
              <Label>Inventory unavailable. Check the API connection.</Label>
              <Button title="Retry" onPress={refresh} />
            </View>
          )
        ) : ['Products', 'Categories', 'Inventory'].includes(name) ? (
          content
        ) : (
          <ScrollView
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            refreshControl={
              name === 'Dashboard' ? (
                <RefreshControl refreshing={busy} onRefresh={refresh} />
              ) : undefined
            }
          >
            {content}
          </ScrollView>
        )}
      </View>
      {!typing && (
        <View style={s.tabs}>
          {Object.entries(tabs).map(([tab, Icon]) => {
            const selected = (parent[name] || name) === tab;
            return (
              <Pressable
                key={tab}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                onPress={() => go(tab)}
                style={[s.tab, selected && s.active]}
              >
                <Icon
                  size={21}
                  color={selected ? palette.onPrimary : palette.navText}
                />
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  style={[s.tabText, selected && s.white]}
                >
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}
export default function Workspace({ email, logout }) {
  const shop = useShop();
  const nav = useNavigationContainerRef();
  function go(name, id) {
    if (shop.ready) shop.tell('');
    if (tabs[name]) {
      if (nav.getCurrentRoute()?.name === name) return;
      const routes =
        name === 'Dashboard' ? [{ name }] : [{ name: 'Dashboard' }, { name }];
      nav.resetRoot({ index: routes.length - 1, routes });
    } else nav.navigate(name, { id });
  }
  return (
    <Shop.Provider value={{ ...shop, go, email, logout }}>
      <NavigationContainer ref={nav}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: s.page,
            animation: 'none',
          }}
        >
          {Object.keys(screens).map(name => (
            <Stack.Screen key={name} name={name} component={Screen} />
          ))}
        </Stack.Navigator>
      </NavigationContainer>
    </Shop.Provider>
  );
}
const s = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: palette.background
  },
  header: {
    backgroundColor: palette.navigation,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  brand: {
    color: palette.onPrimary,
    fontSize: 17,
    fontFamily: fonts.bold,
    flex: 1,
    paddingLeft: 6,
  },
  action: {
    padding: 11
  },
  body: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 7
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: palette.navigation
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 5,
    borderTopWidth: 3,
    borderColor: palette.clear,
  },
  active: {
    borderColor: palette.navAccent,
    backgroundColor: palette.navActive,
  },
  tabText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: palette.navText
  },
  white: {
    color: palette.onPrimary,
    fontFamily: fonts.semibold
  },
  notice: {
    fontFamily: fonts.regular,
    backgroundColor: palette.primarySoft,
    color: palette.heading,
    padding: 12,
    borderRadius: 7,
  },
  error: {
    fontFamily: fonts.regular,
    padding: 18,
    gap: 15
  },
});
