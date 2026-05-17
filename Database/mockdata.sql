-- Danh mục mẫu
INSERT INTO categories (name, slug) VALUES
                                        ('Ao thun', 'ao-thun'),
                                        ('Quan jean', 'quan-jean'),
                                        ('Vay nu', 'vay-nu');

-- San pham mau (quan ao)
INSERT INTO products (name, slug, description, category_id, images, is_promoted) VALUES
                                                                                     ('Ao thun cotton basic', 'ao-thun-cotton-basic', 'Ao thun chat lieu cotton, thich hop hang ngay', 1, '["/img/shirt1.svg", "/img/shirt2.svg"]', true),
                                                                                     ('Quan jean slim fit', 'quan-jean-slim-fit', 'Quan jean dang om, co do gian nhe', 2, '["/img/jean1.svg", "/img/jean2.svg"]', true),
                                                                                     ('Vay midi hoa tiet', 'vay-midi-hoa-tiet', 'Vay midi dang xoe, de phoi do', 3, '["/img/dress1.svg", "/img/dress2.svg"]', false),
                                                                                     ('Ao khoac bomber', 'ao-khoac-bomber', 'Ao khoac form rong, phong cach tre', 1, '["/img/jacket1.svg"]', false);

-- Variants mau
INSERT INTO product_variants (product_id, sku, color, size, price, sale_price, stock, sold) VALUES
                                                                                                (1, 'TSHIRT-BASIC-WHT-S', 'Trang', 'S', 199000, 159000, 30, 120),
                                                                                                (1, 'TSHIRT-BASIC-WHT-M', 'Trang', 'M', 199000, 159000, 20, 95),
                                                                                                (1, 'TSHIRT-BASIC-BLK-L', 'Den', 'L', 209000, 169000, 15, 80),
                                                                                                (2, 'JEAN-SLIM-BLU-29', 'Xanh', '29', 399000, 349000, 18, 64),
                                                                                                (2, 'JEAN-SLIM-BLU-30', 'Xanh', '30', 399000, 349000, 10, 52),
                                                                                                (3, 'DRESS-MIDI-PNK-S', 'Hong', 'S', 459000, NULL, 12, 31),
                                                                                                (3, 'DRESS-MIDI-PNK-M', 'Hong', 'M', 459000, NULL, 8, 22),
                                                                                                (4, 'JACKET-BOMBER-GRY-F', 'Xam', 'Free', 529000, 489000, 9, 18);

-- Bai viet mau
INSERT INTO articles (title, slug, content, thumbnail, status) VALUES
                                                                    ('Xu huong thoi trang he 2026', 'xu-huong-thoi-trang-he-2026', 'Goi y phoi do he voi ao thun, quan jean va vay midi.', '/img/article1.svg', 'published'),
                                                                    ('Chon size quan ao dung chuan', 'chon-size-quan-ao-dung-chuan', 'Meo do so do co the va chon size phu hop.', '/img/article2.svg', 'published'),
                                                                    ('Phong cach toi gian thanh lich', 'phong-cach-toi-gian-thanh-lich', 'Toi gian nhung van noi bat voi gam mau trung tinh.', '/img/article3.svg', 'published');
