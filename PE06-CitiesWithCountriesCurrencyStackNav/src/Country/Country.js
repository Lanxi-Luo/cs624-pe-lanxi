import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useEffect, useState } from 'react';
import {
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CenterMessage from '../components/CenterMessage';
import { colors } from '../theme';

export default function Country({ route, countries, addCurrency }) {
  // Country that was tapped on the Countries screen
  const { country } = route.params;

  // route.params doesn't update, so get it again from countries
  const current = countries.find((c) => c.id === country.id) || country;
  const currencies = current.currencies || [];

  const [name, setName] = useState('');
  const [info, setInfo] = useState('');

  // iOS only: push the form up above the keyboard
  const tabBarHeight = useBottomTabBarHeight();
  const [keyboardPad, setKeyboardPad] = useState(0);

  useEffect(() => {
    if (Platform.OS !== 'ios') return; 
    const showSub = Keyboard.addListener('keyboardWillShow', (e) => {
      setKeyboardPad(Math.max(e.endCoordinates.height - tabBarHeight, 0));
    });
    const hideSub = Keyboard.addListener('keyboardWillHide', () => {
      setKeyboardPad(0);
    });
    // Remove listeners when leaving the page
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [tabBarHeight]);

  const onPress = () => {
    if (name === '' || info === '') return;
    addCurrency({ name, info }, current);
    setName('');
    setInfo('');
  };

  return (
    <View style={{ flex: 1, paddingBottom: keyboardPad }}>
      <ScrollView contentContainerStyle={[!currencies.length && { flex: 1 }]}>
        <View style={[!currencies.length && { flex: 1, justifyContent: 'center' }]}>
          {!currencies.length && <CenterMessage message="No currency info for this country!" />}
          {currencies.map((item, index) => (
            <View key={index} style={styles.currencyContainer}>
              <Text style={styles.currencyName}>{item.name}</Text>
              <Text style={styles.currencyInfo}>{item.info}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <TextInput
        onChangeText={setName}
        placeholder="Currency name"
        value={name}
        style={styles.input}
        placeholderTextColor="white"
      />
      <TextInput
        onChangeText={setInfo}
        placeholder="Currency info"
        value={info}
        style={[styles.input, styles.input2]}
        placeholderTextColor="white"
      />
      <TouchableOpacity onPress={onPress}>
        <View style={styles.button}>
          <Text style={styles.buttonText}>Add Currency</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  currencyContainer: {
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  currencyName: {
    fontSize: 20,
  },
  currencyInfo: {
    color: 'rgba(0, 0, 0, .5)',
  },
  input: {
    height: 50,
    backgroundColor: colors.primary,
    color: 'white',
    paddingHorizontal: 8,
  },
  input2: {
    borderTopWidth: 1,
    borderTopColor: 'white',
  },
  button: {
    height: 50,
    backgroundColor: colors.primary,
    borderTopWidth: 1,
    borderTopColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
  },
});
