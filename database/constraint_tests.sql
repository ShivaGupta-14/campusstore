INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('Test Item', (SELECT id FROM public.category LIMIT 1), '1 piece', -10, 'https://placehold.co/300x300/png?text=Test');

INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('Test Item', 99999, '1 piece', 10, 'https://placehold.co/300x300/png?text=Test');

INSERT INTO public.category (name, image)
VALUES (NULL, 'https://placehold.co/300x300/png?text=Test');
