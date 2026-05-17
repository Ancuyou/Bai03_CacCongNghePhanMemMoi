const pool = require("../config/db");

const normalizeImages = (images) => {
  if (!images) return [];
  if (Array.isArray(images)) return images;
  if (typeof images === "string") {
    try {
      return JSON.parse(images);
    } catch (err) {
      return [];
    }
  }
  return [];
};

const normalizeProduct = (product) => ({
  ...product,
  images: normalizeImages(product.images),
});

const buildSearchQuery = (filters) => {
  const where = ["p.status = 'active'"];
  const params = [];

  if (filters.q) {
    where.push("(p.name LIKE ? OR p.description LIKE ?)");
    params.push(`%${filters.q}%`, `%${filters.q}%`);
  }

  if (filters.category) {
    where.push("p.category_id = ?");
    params.push(filters.category);
  }

  if (filters.minPrice) {
    where.push("pv.price >= ?");
    params.push(filters.minPrice);
  }

  if (filters.maxPrice) {
    where.push("pv.price <= ?");
    params.push(filters.maxPrice);
  }

  if (filters.color) {
    where.push("pv.color = ?");
    params.push(filters.color);
  }

  if (filters.size) {
    where.push("pv.size = ?");
    params.push(filters.size);
  }

  return {
    whereSql: `WHERE ${where.join(" AND ")}`,
    params,
  };
};

module.exports = {
  getHomepageProducts: async () => {
    const baseSelect = (extraWhere = "") => `
      SELECT p.*,
             c.name AS category_name,
             c.slug AS category_slug,
             MIN(pv.price) AS min_price,
             MIN(pv.sale_price) AS min_sale_price,
             SUM(pv.stock) AS total_stock,
             SUM(pv.sold) AS total_sold
      FROM products p
      LEFT JOIN product_variants pv ON p.id = pv.product_id
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.status = 'active' ${extraWhere}
      GROUP BY p.id
    `;

    const [promotions] = await pool.query(
      `${baseSelect("AND p.is_promoted = true")} ORDER BY p.created_at DESC LIMIT 10`,
    );

    const [newest] = await pool.query(
      `${baseSelect()} ORDER BY p.created_at DESC LIMIT 10`,
    );

    const [bestSellers] = await pool.query(
      `${baseSelect()} ORDER BY total_sold DESC LIMIT 10`,
    );

    return {
      promotions: promotions.map(normalizeProduct),
      newest: newest.map(normalizeProduct),
      bestSellers: bestSellers.map(normalizeProduct),
    };
  },

  findBySlug: async (slug) => {
    const [products] = await pool.query(
      `
      SELECT p.*,
             c.name AS category_name,
             c.slug AS category_slug,
             MIN(pv.price) AS min_price,
             MIN(pv.sale_price) AS min_sale_price,
             SUM(pv.stock) AS total_stock,
             SUM(pv.sold) AS total_sold
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN product_variants pv ON p.id = pv.product_id
      WHERE p.slug = ? AND p.status = 'active'
      GROUP BY p.id
      `,
      [slug],
    );

    if (!products[0]) return null;

    const [variants] = await pool.query(
      "SELECT * FROM product_variants WHERE product_id = ?",
      [products[0].id],
    );

    return {
      ...normalizeProduct(products[0]),
      variants,
    };
  },

  search: async (filters) => {
    const { whereSql, params } = buildSearchQuery(filters);

    const baseSelect = `
      SELECT p.*,
             c.name AS category_name,
             c.slug AS category_slug,
             MIN(pv.price) AS min_price,
             MIN(pv.sale_price) AS min_sale_price,
             SUM(pv.stock) AS total_stock,
             SUM(pv.sold) AS total_sold
      FROM products p
      LEFT JOIN product_variants pv ON p.id = pv.product_id
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereSql}
      GROUP BY p.id
    `;

    const sortMap = {
      price_asc: "min_price ASC",
      price_desc: "min_price DESC",
      newest: "p.created_at DESC",
      sold: "total_sold DESC",
      name_asc: "p.name ASC",
    };

    const limit = Number(filters.limit) || 20;
    const page = Number(filters.page) || 1;
    const offset = (page - 1) * limit;

    const sortBy = sortMap[filters.sort] || "p.created_at DESC";
    const [products] = await pool.query(
      `${baseSelect} ORDER BY ${sortBy} LIMIT ? OFFSET ?`,
      [...params, limit, offset],
    );

    const [countRows] = await pool.query(
      `
      SELECT COUNT(DISTINCT p.id) AS total
      FROM products p
      LEFT JOIN product_variants pv ON p.id = pv.product_id
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereSql}
      `,
      params,
    );

    const total = countRows[0]?.total || 0;

    return {
      products: products.map(normalizeProduct),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  findSimilar: async (productId, categoryId, limit = 4) => {
    const [products] = await pool.query(
      `
      SELECT p.*,
             MIN(pv.price) AS min_price,
             SUM(pv.sold) AS total_sold
      FROM products p
      LEFT JOIN product_variants pv ON p.id = pv.product_id
      WHERE p.category_id = ? AND p.id != ? AND p.status = 'active'
      GROUP BY p.id
      ORDER BY RAND()
      LIMIT ?
      `,
      [categoryId, productId, limit],
    );

    return products.map(normalizeProduct);
  },
};
