function formatAdUrls(data, folderName) {
  return data.rows.map((ad) => {
    if (ad.img_url) {
      // console.log(ad.img_url);
      ad.img_url = `http://localhost:3000/public/${folderName}/${ad.img_url}`;
    }
    return ad;
  });
}

module.exports = formatAdUrls;
