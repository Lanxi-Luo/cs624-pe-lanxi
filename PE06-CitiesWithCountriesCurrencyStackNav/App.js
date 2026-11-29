import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Text, View } from 'react-native';

import AddCity from './src/AddCity/AddCity';
import AddCountry from './src/AddCountry/AddCountry';
import Cities from './src/Cities/Cities';
import Countries from './src/Countries/Countries';
import Country from './src/Country/Country';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();
const CitiesStack = createNativeStackNavigator();
const CountriesStack = createNativeStackNavigator();

// Blue header with white title for both stacks
const stackScreenOptions = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: '#fff',
  headerTitleStyle: { fontSize: 20, fontWeight: '400' },
};

function CityPlaceholder() {
  return (
    <View>
      <Text>City Details Placeholder</Text>
    </View>
  );
}

function CitiesStackScreen({ cities }) {
  return (
    <CitiesStack.Navigator screenOptions={stackScreenOptions}>
      <CitiesStack.Screen name="Cities">
        {(props) => <Cities {...props} cities={cities} />}
      </CitiesStack.Screen>
      <CitiesStack.Screen name="City" component={CityPlaceholder} />
    </CitiesStack.Navigator>
  );
}

function CountriesStackScreen({ countries, addCurrency }) {
  return (
    <CountriesStack.Navigator screenOptions={stackScreenOptions}>
      <CountriesStack.Screen name="Countries">
        {(props) => <Countries {...props} countries={countries} />}
      </CountriesStack.Screen>
      <CountriesStack.Screen name="Country">
        {(props) => (
          <Country {...props} countries={countries} addCurrency={addCurrency} />
        )}
      </CountriesStack.Screen>
    </CountriesStack.Navigator>
  );
}

export default function App() {
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);

  const addCity = (city) => {
    setCities((prevCities) => [...prevCities, city]);
  };

  const addCountry = (country) => {
    setCountries((prevCountries) => [...prevCountries, country]);
  };

  // Add a currency to one country, matched by id
  const addCurrency = (currency, country) => {
    setCountries((prevCountries) =>
      prevCountries.map((c) =>
        c.id === country.id
          ? { ...c, currencies: [...(c.currencies || []), currency] }
          : c
      )
    );
  };

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="CitiesNav">
          {(props) => <CitiesStackScreen {...props} cities={cities} />}
        </Tab.Screen>
        <Tab.Screen name="AddCity">
          {(props) => <AddCity {...props} addCity={addCity} />}
        </Tab.Screen>
        <Tab.Screen name="CountriesNav">
          {(props) => (
            <CountriesStackScreen
              {...props}
              countries={countries}
              addCurrency={addCurrency}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="AddCountry">
          {(props) => <AddCountry {...props} addCountry={addCountry} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}