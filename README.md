# CampusStore

A simple campus essentials browsing app made with Expo and React Native for my RN assignments.

## How to run

```
npm install
npx expo start
```

Then scan the QR code with Expo Go app.

## Assignment 1

- made the home screen with header (app name, tagline and location)
- header row uses flexDirection row
- added search input (not working yet, just placeholder)
- added Shop by Category section inside ScrollView
- all styles are in StyleSheet.create
- used SafeAreaView so content does not go under the notch

## Assignment 2

- search input is now controlled using useState (searchQuery)
- clear button shows only when something is typed
- shows "Searching for: ..." text when input is not empty (no filtering yet)
- made src/data/categories.ts with Category type and 5 categories
- made CategoryCard component that takes category and onPress
- home screen uses categories.map to show a 2 column grid with flexWrap
- tapping a card shows an alert with the category name

## Assignment 3

- root layout (src/app/_layout.tsx) is now a Stack
- tabs moved into src/app/(tabs)/_layout.tsx, Home and Explore are still there
- made one dynamic screen src/app/category/[id].tsx for all categories
- home uses router.push with the category id instead of the alert
- category screen reads id with useLocalSearchParams and finds the category
- header title uses category?.name ?? 'Category'
- wrong id like /category/999 shows "Category not found" and does not crash
