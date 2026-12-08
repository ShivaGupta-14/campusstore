SELECT * FROM public.category ORDER BY id;
SELECT * FROM public.products ORDER BY id;

SELECT * FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Stationery');

SELECT * FROM public.products WHERE name ILIKE '%bottle%';

SELECT * FROM public.products WHERE price < 100;

SELECT name, price FROM public.products ORDER BY price ASC;

SELECT p.name, p.price, c.name AS category_name
FROM public.products AS p
JOIN public.category AS c ON p.category_id = c.id
ORDER BY c.name, p.name;

SELECT c.name, COUNT(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400'
WHERE name = 'Backlit Keyboard'
RETURNING id, name, image;

SELECT id, name, image FROM public.products WHERE name = 'Backlit Keyboard';
