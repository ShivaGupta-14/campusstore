INSERT INTO public.category (name, image)
VALUES
  ('Stationery', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400'),
  ('Snacks', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400'),
  ('Study Gear', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'),
  ('Bottles', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400')
ON CONFLICT (name) DO NOTHING;

SELECT id, name FROM public.category ORDER BY id;

INSERT INTO public.products (name, category_id, quantity, price, image, stock)
SELECT v.name, c.id, v.quantity, v.price, v.image, v.stock
FROM (VALUES
  ('Stationery', 'Colour Pencils Set', '12 pencils', 120, 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400', 40),
  ('Stationery', 'Spiral Notebook A4 Ruled', '200 pages', 85, 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400', 60),
  ('Stationery', 'Blue Gel Pens', 'Pack of 5', 50, 'https://placehold.co/300x300/png?text=Gel+Pens', 80),
  ('Stationery', 'Sticky Notes', '100 sheets', 35, 'https://placehold.co/300x300/png?text=Sticky+Notes', 50),
  ('Snacks', 'Chocolate Bars Combo', 'Pack of 5', 150, 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400', 25),
  ('Snacks', 'Baked Masala Chips', '90 g', 40, 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400', 70),
  ('Snacks', 'Instant Cup Noodles', '70 g', 45, 'https://placehold.co/300x300/png?text=Cup+Noodles', 90),
  ('Study Gear', 'Wired Headphones for Online Lectures', '1 piece', 699, 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400', 10),
  ('Study Gear', 'Backlit Keyboard', '1 piece', 1199, 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400', 8),
  ('Study Gear', 'Scientific Calculator', '1 piece', 650, 'https://placehold.co/300x300/png?text=Calculator', 15),
  ('Bottles', 'Steel Insulated Bottle', '750 ml', 449, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', 20),
  ('Bottles', 'Mineral Water Bottle', '1 litre', 20, 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400', 120),
  ('Room Essentials', 'Study Table Lamp', '1 piece', 549, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', 12),
  ('Room Essentials', 'Soft Hostel Pillow', '1 piece', 299, 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400', 18),
  ('Room Essentials', 'Plastic Study Chair', '1 piece', 899, 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400', 6)
) AS v(category_name, name, quantity, price, image, stock)
JOIN public.category AS c ON c.name = v.category_name;

SELECT COUNT(*) FROM public.category;
SELECT COUNT(*) FROM public.products;
