const database = require("../../config/services/database");

exports.FilterByPrice = async (req, res) => {
  try {
    const data = await database.pool.query(
      `SELECT title,price,description FROM product_ads WHERE price > 0 ORDER BY price desc `
      //  WHERE type = 'Trade'
    );
    return res.status(200).json(data.rows);
  } catch {
    return res.status(500).json({ error: err.message });
  }
};
