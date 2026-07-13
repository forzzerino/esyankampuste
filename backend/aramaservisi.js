const asyncErrorWrapper = require("express-async-handler");
const database = require("./config/services/database");

const searchFunction = asyncErrorWrapper(async (req, res) => {
  let search = req.query.search || ""; // Arama terimini al, yoksa boş dize olarak ayarla

  // SQL sorgusunu çalıştır
  let data = await database.pool.query(
    "SELECT * FROM product_ads WHERE title ILIKE $1",
    [`%${search}%`]
  );

  // Sonuçları JSON formatında döndür
  return res.status(200).json(data.rows);
});

/* search 
app.get("/product-ads", async (req, res) => {
  try {
    let search = req.query.search;
    //req.body
    let data = await database.pool.query(
      "SELECT * FROM product_ads WHERE name ILIKE $1",
      [`%${search}%`]
    );
    return res.status(200).json(data.rows);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});
*/

/* tablo birleştirip almak */
/* app.get("/productbirlestir", async (req, res) => {
  try {
    let data = await database.pool
      .query(`SELECT users.name, users.surname, product_ads.name as item, product_ads.price, product_ads.id as itemID, product_ads.type
	FROM product_ads INNER JOIN users on users.id = product_ads.user_id WHERE type = 'Trade' order by user_id `);
    return res.status(200).json(data.rows);
  } catch (error) {
    return res.status(500).json({ error: err.message });
  }
});
 */

module.exports = {
  searchFunction,
};
