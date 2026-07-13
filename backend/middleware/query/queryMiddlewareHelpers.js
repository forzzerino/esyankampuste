const asyncErrorWrapper = require("express-async-handler");
const database = require("../../config/services/database");

const searchHelper = (searchKey, query, req) => {
  let search = searchKey;
  if (search) {
    console.log(query);

    console.log("if search");
    query += ` WHERE title ILIKE '%${search}%'`;
    console.log(query);

    return query;
  }
  return query;
};

const productAdSortHelper = (query, req) => {
  const sortkey = req.query.sortby;
  if (sortkey === "priceup") {
    query += ` ORDER BY price ASC`;
    return query;
  }
  if (sortkey === "pricedown") {
    query += ` ORDER BY price DESC`;
    return query;
  }
  if (sortkey === "title") {
    query += ` ORDER BY title`;
    return query;
  }
  return query;
};

const paginationHelper = async (query, req) => {
  const totalQuery = `SELECT COUNT(*) FROM product_ads`;

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const startIndex = (page - 1) * limit;

  // Toplam ilan sayısını al
  const totalResult = await database.pool.query(totalQuery);
  const total = parseInt(totalResult.rows[0].count, 10);

  // Pagination bilgilerini ayarla
  const pagination = {
    current: {
      page: page,
      limit: limit,
    },
  };
  if (page > 1) {
    pagination.previous = {
      page: page - 1,
      limit: limit,
    };
  }
  if (startIndex + limit < total) {
    pagination.next = {
      page: page + 1,
      limit: limit,
    };
  }

  // Sorguyu güncelle
  query += ` OFFSET $1 LIMIT $2`;

  // Parametreleri döndür
  return {
    total: total,
    query: query,
    params: [startIndex, limit],
    pagination: pagination,
  };
};
module.exports = {
  paginationHelper,
  productAdSortHelper,
  searchHelper,
};
