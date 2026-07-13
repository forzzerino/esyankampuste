const asyncErrorWrapper = require("express-async-handler");
const database = require("../../config/services/database");
const {
  searchHelper,
  productAdSortHelper,
  paginationHelper,
} = require("./queryMiddlewareHelpers");
const formatAdUrls = require("../../middleware/database/urlConverter");

const productAdQuery = asyncErrorWrapper(async (req, res, next) => {
  let query = "SELECT * FROM product_ads";

  const search = req.query.search;
  query = searchHelper(search, query, req);

  const { islost } = req.query;

  if (islost === "true") {
    query += " WHERE islost = true";
  }
  if (islost === "false") {
    query += " WHERE islost = false";
  }
  query += ` ORDER BY published_date`;

  const { page, limit } = req.query;
  console.log("page:" + page, "limit:" + limit);

  const paginationResult = await paginationHelper(query, req);
  query = paginationResult.query;
  
  // Calculate correct total count based on filters
  let countQuery = "SELECT COUNT(*) FROM product_ads";
  let whereClauses = [];
  if (search) {
    whereClauses.push(`title ILIKE '%${search}%'`);
  }
  if (islost === "true") {
    whereClauses.push("islost = true");
  } else if (islost === "false") {
    whereClauses.push("islost = false");
  }
  if (whereClauses.length > 0) {
    countQuery += " WHERE " + whereClauses.join(" AND ");
  }
  const countResult = await database.pool.query(countQuery);
  const totalCount = parseInt(countResult.rows[0].count, 10);
  const activeLimit = parseInt(limit) || 8; // Match frontend limit
  const totalPages = Math.ceil(totalCount / activeLimit);

  const pagination = {
    ...paginationResult.pagination,
    total: totalCount,
    totalPages: totalPages,
    current: {
      page: parseInt(page) || 1,
      limit: activeLimit,
    }
  };

  console.log("Güncellenmiş Sorgu:", query);
  console.log("Params:", paginationResult.params);

  const queryResult = await database.pool.query(query, paginationResult.params);
  const ads = formatAdUrls(queryResult, "product_ads");

  res.queryResults = {
    success: true,
    count: queryResult.rows.length,
    pagination: pagination,
    data: ads,
  };

  next();
});
module.exports = {
  productAdQuery,
};
