# Input

In the AddCountry tab, the user can type a country name and its currency. In the CountriesNav tab, the user can tap a country to open the Country screen. On the same page, the user can type a currency name and some currency info into the two Text Input Boxes at the bottom.

# Process

When the user is adding a new country by pressing "Add Country", it will pass a country object with a unique id and a currencies array (initially empty) to addCountry() in App.js, and then the app goes to CountriesNav. Tapping a country calls navigation.navigate('Country', { country: item }), which then will push the Country screen onto the navigation stack. When the button named 'Add Currency' is pressed, the function addCurrency() in App.js locates the country by its id and adds the new currency to the country's currencies array. On iOS the keyboard covers the form, so a keyboard listener will need to be used inside useEffect to move the form up above the keyboard.

# Output

The Countries screen shows a list of all countries and their respective currencies in grey. The Country screen shows a list of all currencies with the respective information underneath each currency name. If no currency has been added yet, it will show a center message saying so. Both stacks have a blue header with a white title.

## Screenshots

| Figure 1. Initial Screen with four tabs | Figure 2. The AddCountry Tab |
|---|---|
| ![](screenshots/Figure1.png) | ![](screenshots/Figure2.png) |

| Figure 3. The Countries Stack | Figure 4. The Country Stack with Currency info |
|---|---|
| ![](screenshots/Figure3.png) | ![](screenshots/Figure4.png) |
