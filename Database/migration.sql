-- ==========================================
-- 1. TẠO BẢNG DANH MỤC TRƯỚC (Vì không phụ thuộc ai)
-- ==========================================
CREATE TABLE categories (
                            id bigint primary key auto_increment,
                            name varchar(255) not null,
                            slug varchar(255) unique not null
);

-- ==========================================
-- 2. TẠO BẢNG SẢN PHẨM CHA (Thông tin Marketing)
-- ĐÃ LƯỢC BỎ: price, sale_price, stock, sold (Chuyển sang Variant)
-- ==========================================
CREATE TABLE products (
                          id bigint primary key auto_increment,
                          name varchar(255) not null,
                          slug varchar(255) unique not null,
                          description text,
                          category_id bigint,
                          images JSON, -- Chứa mảng link ảnh chung của sản phẩm (Hiển thị Swiper)

                          is_featured boolean default false,
                          is_promoted boolean default false,
                          status ENUM('active', 'hidden', 'discontinued') default 'active',

                          created_at timestamp default current_timestamp,
                          updated_at timestamp default current_timestamp on update current_timestamp,

                          constraint fk_products_categories foreign key (category_id) references categories(id) on delete set null
);

-- Tối ưu hóa tìm kiếm cho bảng Products
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_status ON products(status);

-- ==========================================
-- 3. TẠO BẢNG BIẾN THỂ SẢN PHẨM (Thông tin Bán hàng & Kho)
-- Nơi lưu trữ Giá tiền, Kho hàng thực tế
-- ==========================================
CREATE TABLE product_variants (
                                  id bigint primary key auto_increment,
                                  product_id bigint not null,
                                  sku varchar(100) unique not null,

    -- Thuộc tính riêng biệt (Nếu sản phẩm không có size/màu, để NULL)
                                  color varchar(50) default null,
                                  size varchar(50) default null,

    -- Dữ liệu bán hàng & Kho
                                  price decimal(12,0) not null,
                                  sale_price decimal(12,0) default null,
                                  stock int unsigned default 0,
                                  sold int unsigned default 0,

                                  image_url varchar(255) default null, -- Ảnh riêng cho biến thể (vd: Áo màu đỏ)

                                  constraint fk_variants_products foreign key (product_id) references products(id) on delete cascade
);

-- Đánh Index cho Variant để tăng tốc độ tìm kiếm khi lọc (vd: Lọc tất cả áo màu Đỏ)
CREATE INDEX idx_variants_product_id ON product_variants(product_id);
CREATE INDEX idx_variants_price ON product_variants(price);

-- ==========================================
-- 4. TẠO BẢNG TIN TỨC / BÀI VIẾT
-- ==========================================
CREATE TABLE articles (
                          id bigint primary key auto_increment,
                          title varchar(255) not null,
                          slug varchar(255) unique not null,
                          content longtext,
                          thumbnail varchar(255),
                          status ENUM('published', 'draft', 'archived') default 'published',

                          created_at timestamp default current_timestamp,
                          updated_at timestamp default current_timestamp on update current_timestamp
);

-- Đánh Index cho bảng Articles để truy vấn danh sách hoặc đọc chi tiết
CREATE INDEX idx_articles_status ON articles(status);
CREATE INDEX idx_articles_slug ON articles(slug);