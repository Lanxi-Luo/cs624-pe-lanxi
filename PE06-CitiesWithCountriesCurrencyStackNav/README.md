# Input

The user types a country name and its currency in the AddCountry tab. After that, the user can tap a country in the CountriesNav tab to open the Country screen. There, a currency name and some currency info are typed into the two TextInputs at the bottom. These values are kept in state with useState.

# Process

When "Add Country" is pressed, a country object with a unique id and an empty currencies array is passed to addCountry() in App.js, and the app goes to CountriesNav. Tapping a country calls navigation.navigate('Country', { country: item }), which pushes the Country screen onto the stack. When "Add Currency" is pressed, addCurrency() in App.js finds the country by its id and adds the new currency to its currencies array. On iOS, a keyboard listener inside useEffect moves the form up above the keyboard.

# Output

The Countries screen lists every country with its currency in grey. The Country screen shows each currency name with its info underneath, or a center message if nothing has been added yet. Both stacks have a blue header with a white title.

## Screenshots

| Figure 1. Initial Screen with four tabs | Figure 2. The AddCountry Tab |
|---|---|
| ![](screenshots/Figure1.png) | ![](screenshots/Figure2.png) |

| Figure 3. The Countries Stack | Figure 4. The Country Stack with Currency info |
|---|---|
| ![](screenshots/Figure3.png) | ![](screenshots/Figure4.png) |
