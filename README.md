# CampusStore

A simple campus essentials browsing app made with Expo and React Native for my RN assignments.
Students can browse stationery, snacks, study gear, bottles and room essentials. It is only for browsing, there is no cart or checkout.

## How to run

```
npm install
npx expo start
```

Then scan the QR code with Expo Go app.

## Navigation flow

```
Root Stack (src/app/_layout.tsx)
  (tabs)
    Home      -> tap a category card -> /category/[id]
    Explore
  category/[id]  -> shows products of that category, back button goes to Home
```

## Folder tree

```
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript models

```ts
type Category = {
  id: string;
  name: string;
  image: string;
};

type Product = {
  id: string;
  categoryId: string; // same as Category id
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test scenarios

| What I tested | Expected result |
| --- | --- |
| Open app | Home shows header, search box and category grid |
| Type in search | "Searching for: ..." text shows and Clear button comes |
| Press Clear | Input becomes empty, preview and Clear button hide |
| Tap Stationery | Opens Stationery screen with only stationery products |
| Tap ADD on a product | Alert with that product name, cart is coming soon |
| Tap Lab Supplies | Valid category with 0 products, shows "No products yet" |
| Open /category/999 | Shows "Category not found" screen, no crash |
| Press back | Goes back to Home, tabs still there |
| Switch to Explore tab | Explore screen opens |

## Screenshots

Add screenshots in a screenshots folder:

- screenshots/home.png
- screenshots/category.png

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

## Assignment 4

- made src/data/products.ts with Product type and 10 products (2 in each category)
- each product has categoryId which links it to a category
- made ProductCard component with product and onAdd props
- card shows image, name (max 2 lines), quantity, price in ₹ and an ADD button
- category screen uses products.filter to show only that category's products (ScrollView + map)
- ADD shows an alert with the product name saying cart is coming soon, there is no real cart
- unknown category still shows "Category not found"

## Assignment 5

- replaced ScrollView + map with FlatList (data, renderItem, keyExtractor, numColumns 2)
- used columnWrapperStyle so two cards come in one row
- title and item count are in ListHeaderComponent
- added Lab Supplies category with no products to test ListEmptyComponent
- empty category and wrong id now show different screens
- ADD still only shows the alert
- everything from assignment 1 to 4 still works

## Assignment 6

- made my own Supabase project for CampusStore
- schema is in database/schema.sql (tables category and products)
- category: id (identity, primary key), name (unique, not null), image, created_at
- products: id, name, category_id, quantity, price, image, stock, is_available, created_at
- price is numeric and has CHECK (price >= 0), stock also cant be negative
- RLS is turned on for both tables, no write policies
- the app still uses the local arrays for now

### Relationship

One category has many products. Each product has one category_id which points to category.id (foreign key).
So the relation is one to many.

```
category (1) -------- (many) products
   id   <-------------  category_id
```

ON DELETE RESTRICT means I cant delete a category if it still has products, so no product is left without a category.
ON UPDATE CASCADE means if a category id changes, the products also get the new id.

### Constraint tests

The test inserts are in database/constraint_tests.sql. Negative price, wrong category_id and null name all give an error.

Screenshots of the errors: screenshots/sql/constraint-negative-price.png, constraint-wrong-category.png and constraint-null-name.png

## Assignment 7

- seed data is in database/seed.sql (5 categories and 15 products)
- products get their category id from the category name using JOIN, I didnt hardcode ids
- product count per category: Stationery 4, Snacks 3, Study Gear 3, Bottles 2, Room Essentials 3
- Snacks, Study Gear and Room Essentials have odd counts (3) for testing the grid later
- I added Lab Supplies by hand in Table Editor (manual insert), it has 0 products
- some images are placehold.co placeholders for now (Gel Pens, Sticky Notes, Cup Noodles, Calculator)
- practice queries are in database/queries.sql (filter, search, sort, join, count, update)
- the update query changes the image of only Backlit Keyboard using WHERE

### Query results

| Query | Result |
| --- | --- |
| Count categories | 6 (5 from seed + Lab Supplies added by hand) |
| Count products | 15 |
| Products of Stationery | 4 rows |
| Products under ₹100 | 6 rows (Notebook, Gel Pens, Sticky Notes, Chips, Cup Noodles, Water Bottle) |
| Sort by price | Mineral Water Bottle ₹20 first, Backlit Keyboard ₹1199 last |
| Search "bottle" | 2 rows (Steel Insulated Bottle, Mineral Water Bottle) |
| Join with category name | 15 rows with category name |
| Products per category | Stationery 4, Snacks 3, Study Gear 3, Bottles 2, Room Essentials 3, Lab Supplies 0 |
| Update Backlit Keyboard image | 1 row changed (id 12), checked with SELECT after |

My category ids start from 2 and product ids from 4, because the constraint tests that failed still used up some identity numbers. That is why the app never assumes ids.

Screenshots of the query results are in screenshots/sql.

## Assignment 8

- permissions and policies are in database/permissions.sql
- anon and authenticated roles only have SELECT on category and products, no INSERT, UPDATE or DELETE
- RLS is on, categories can be read by anyone, products only if is_available is true
- tested the API in Postman with my publishable key in the apikey header
- Postman collection is in database/campusstore.postman_collection.json, the url and key are left empty

### Which key goes where

- Project URL and publishable key are ok in the app. The publishable key only says which project to talk to, what it can do is decided by grants and RLS.
- The database password and the secret (service role) key should never be in the app, because they skip RLS and can change or delete anything. Anyone can open the app bundle and read the keys inside.

### Exposure vs grants vs RLS

- Table exposure: is the table visible in the Data API at all
- Grants: which operations a role can do on the table (SELECT, INSERT, UPDATE, DELETE)
- RLS policies: which rows the role can see for that operation

So for a guest, the table is exposed, it only has SELECT grant, and RLS shows all categories and only the available products.

### Postman requests

All requests use `{{SUPABASE_URL}}` and header `apikey: {{SUPABASE_PUBLISHABLE_KEY}}`.

| Request | Expected |
| --- | --- |
| GET /rest/v1/category?select=* | 200, all categories |
| GET /rest/v1/products?select=* | 200, all available products |
| GET /rest/v1/products?select=*&category_id=eq.2 | 200, only Stationery products |
| GET /rest/v1/products?select=*&price=lt.100&order=price.asc | 200, cheap products sorted by price |
| PATCH /rest/v1/products?id=eq.4 with body {"price": 120} | denied (401/403), price stays same |

Screenshot of the privilege check (read true, insert/update/delete false) is screenshots/sql/permissions-check.png.

I also set is_available to false for one product in Table Editor, it did not come in the GET products request, then I set it back to true.

Screenshots of the requests are in screenshots/postman:

- get-all-categories.png, get-all-products.png, get-stationery-products.png, get-under-100-sorted.png (all 200 OK)
- patch-price-denied.png (401 Unauthorized, "permission denied for table products")
- table-price-unchanged.png (Colour Pencils is still 120 after the PATCH)
- hidden-product-missing.png and hidden-product-list-end.png (Sticky Notes set to is_available false, id 7 is not in the list)
- product-restored.png (set back to true, id 7 comes back)

Data API exposure: the GET requests return 200 with my rows, so category and products are exposed in the public schema.

## Assignment 9

- installed @supabase/supabase-js
- supabase client is in utils/supabase.ts, it reads EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY
- .env.example has empty values, the real .env is in .gitignore
- if the .env values are missing the app shows an error message and does not crash
- Category type moved to src/types/category.ts
- Home now loads categories from Supabase with useEffect and useState
- category id from the database is a number so I change it to a string for the route
- Home shows loading, error and "no categories" states
- search preview, clear button, tabs and navigation still work

### Setup

1. Copy .env.example to .env
2. Fill in your Supabase project URL and publishable key
3. Run `npx expo start -c`

### Known limitation

The category screen still uses the local arrays in src/data for now. The local ids are the same as the ids in my Supabase table (Stationery 2 to Lab Supplies 7) so navigation still works. This will be changed in assignment 10.
