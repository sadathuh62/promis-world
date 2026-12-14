insert into public.products (name,slug,description,price,compare_at_price,category,image_url,sizes,colors,stock,featured,active)
values
('Essential Oversized Tee','essential-oversized-tee','A heavyweight everyday tee with a relaxed silhouette.',1290,1590,'T-Shirts','https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85',array['S','M','L','XL'],array['Black','White'],24,true,true),
('Urban Utility Jacket','urban-utility-jacket','A versatile layer built for everyday city movement.',3490,null,'Outerwear','https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85',array['M','L','XL'],array['Black','Olive'],8,true,true),
('Everyday Straight Denim','everyday-straight-denim','Easy straight-fit denim with a clean finish.',2590,2990,'Bottoms','https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85',array['28','30','32','34'],array['Blue','Black'],16,true,true),
('Studio Crewneck','studio-crewneck','Soft brushed fleece for effortless off-duty style.',2290,null,'Sweatshirts','https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85',array['S','M','L','XL'],array['Charcoal','Cream'],12,false,true)
on conflict (slug) do nothing;

insert into public.coupons (code,discount_percent,active) values ('WELCOME10',10,true) on conflict (code) do nothing;
