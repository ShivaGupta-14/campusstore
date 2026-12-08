export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// categoryId here should match the id in categories.ts
export const products: Product[] = [
  {
    id: 'p1',
    categoryId: '2',
    name: 'Colour Pencils Set',
    price: 120,
    quantity: '12 pencils',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400',
  },
  {
    id: 'p2',
    categoryId: '2',
    name: 'Spiral Notebook A4 Ruled',
    price: 85,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',
  },
  {
    id: 'p3',
    categoryId: '3',
    name: 'Chocolate Bars Combo',
    price: 150,
    quantity: 'Pack of 5',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400',
  },
  {
    id: 'p4',
    categoryId: '3',
    name: 'Baked Masala Chips',
    price: 40,
    quantity: '90 g',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400',
  },
  {
    id: 'p5',
    categoryId: '4',
    name: 'Wired Headphones for Online Lectures',
    price: 699,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400',
  },
  {
    id: 'p6',
    categoryId: '4',
    name: 'Backlit Keyboard',
    price: 1199,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400',
  },
  {
    id: 'p7',
    categoryId: '5',
    name: 'Steel Insulated Bottle',
    price: 449,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'p8',
    categoryId: '5',
    name: 'Mineral Water Bottle',
    price: 20,
    quantity: '1 litre',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400',
  },
  {
    id: 'p9',
    categoryId: '6',
    name: 'Study Table Lamp',
    price: 549,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: 'p10',
    categoryId: '6',
    name: 'Soft Hostel Pillow',
    price: 299,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400',
  },
];
