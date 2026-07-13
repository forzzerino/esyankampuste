const database = require("../../config/services/database");
const bcrypt = require("bcrypt");
const asyncErrorWrapper = require("express-async-handler");
const CustomError = require("../../config/helpers/error/CustomError");
const jwt = require("jsonwebtoken");
const {
  sendJWTtoClient,
  getResetPasswordTokenFromUser,
} = require("../../config/helpers/authorization/tokenHelpers");
const generateJwtFromUser = require("../../config/helpers/authorization/generateJwtFromUser");
const sendEmail = require("../../config/helpers/libraries/sendEmail");

const signup = asyncErrorWrapper(async (req, res, next) => {
  if (!req.body.name) {
    return res.status(422).json({ error: "Isim doldurulması zorunludur." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(req.body.email)) {
    return res
      .status(422)
      .json({ error: "E-Postanız 'ornek@ornek.com' şeklinde olmalı." });
  }

  const emailControl = await database.pool.query(
    `SELECT email FROM users WHERE email = $1`,
    [req.body.email]
  );

  if (
    emailControl.rows.length > 0 &&
    emailControl.rows[0].email === req.body.email
  ) {
    return res.status(422).json({ error: "E-Posta sistemde kayıtlı." });
  }
  const uninocontrol = await database.pool.query(
    `SELECT email FROM users WHERE university_number = $1`,
    [req.body.university_number]
  );
  if (
    uninocontrol.rows.length > 0 &&
    uninocontrol.rows[0].email === req.body.university_number
  ) {
    return res
      .status(422)
      .json({ error: "Universite numarası sistemde kayıtlı." });
  }

  /*  Şifre en az 8 karakter, 
      bir büyük harf, 
      bir küçük harf, 
      bir sayı ve 
      bir özel karakter içermelidir. */

  /* const errors = [];
  if (req.body.password.length < 8) {
    errors.push("Your password must be at least 8 characters");
  }
  if (req.body.password.length > 32) {
    errors.push("Your password must be at max 32 characters");
  }
  if (req.body.password.search(/[a-z]/) < 0) {
    errors.push("Your password must contain at least one lower case letter.");
  }
  if (req.body.password.search(/[A-Z]/) < 0) {
    errors.push("Your password must contain at least one upper case letter.");
  }

  if (req.body.password.search(/[0-9]/) < 0) {
    errors.push("Your password must contain at least one digit.");
  }
  if (req.body.password.search(/[!@#\$%\^&\*_]/) < 0) {
    errors.push(
      "Your password must contain at least special char from -[ ! @ # $ % ^ & * _ ]"
    );
  }
  if (errors.length > 0) {
    console.log(errors.join("\n"));
    return false;
  } */
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!passwordRegex.test(req.body.password)) {
    return res.status(422).json({
      error:
        "Şifre en az 8 karakter, bir büyük harf, bir küçük harf, bir sayı ve bir özel karakter içermelidir.",
    });
  }

  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  const newuser = await database.pool.query({
    text: "INSERT INTO users (name,surname,email,password,university_number,phone) VALUES ($1,$2,$3,$4,$5,$6) RETURNING * ",
    values: [
      req.body.name,
      req.body.surname,
      req.body.email,
      hashedPassword,
      req.body.university_number,
      req.body.phone,
    ],
  });

  //user modeli
  // console.log(newuser.rows[0]);

  sendJWTtoClient(newuser, res);
  // return res.status(201).json(newuser.rows[0]);
});
//
//
//
//
//
const login = asyncErrorWrapper(async (req, res, next) => {
  console.log(req.body);
  const { email, password } = req.body;
  if (email === undefined || password === undefined) {
    return next(new CustomError("Email veya Şifre Boş Olamaz"));
  };

  //email kayıtlı mı?
  //inputlar boş mu


  const  user = await database.pool.query(
      `SELECT * FROM users WHERE email = $1`,
      [email]
    );
  
  /*  console.log("ifi geçti");
  console.log("sendjwt"); */
  // console.log(user.rows[0]);

  /* if (user.rows[0].email < 0) {
    return next(new CustomError("Email Kayıtlı Değil", 400));
  }  */

    
  const comparePasswords = bcrypt.compare(password, user.rows[0].password);
  if (!comparePasswords) {
    return next(new CustomError("Şifreyi Kontrol Edin", 400));
  }

  // console.log(email, password);
  sendJWTtoClient(user, res);
});
//
//
//
//
//
const profile = async (req, res, next) => {
  console.log(req.user);

  const user = await database.pool.query(`SELECT * FROM users where id = $1`, [
    req.user.id,
  ]);

  /*   console.log(user.rows[0]); */

  res.json({
    success: true,
    data: {
      id: user.rows[0].id,
      name: user.rows[0].name,
      surname: user.rows[0].surname,
      university_number: user.rows[0].university_number,
      phone: user.rows[0].phone,
      email: user.rows[0].email,
      profile_img: user.rows[0].profile_img,
      generate_date: user.rows[0].generate_date,
    },
  });
};
//
//
//
//
//
const logout = asyncErrorWrapper(async (req, res, next) => {
  const { NODE_ENV } = process.env;
  console.log(res);

  return res
    .status(200)
    .cookie({
      httpOnly: true,
      expires: new Date(Date.now()),
      secure: NODE_ENV === "development" ? false : true,
    })
    .json({ success: true, message: "Çıkış yapıldı." });
});
//
//
//
//
//
const ProfileImageUpload = asyncErrorWrapper(async (req, res, next) => {
  //veritabanına ekleme işlemi

  const photoSet = await database.pool.query(
    `UPDATE users SET profile_img= $1 WHERE id = $2`,
    [req.file.path, req.user.id]
  );

  // console.log(req.file.path);

  res.status(200).json({
    success: true,
    message: "profile photo is set",
    data: {
      id: req.user.id,
      name: req.user.name,
    },
  });
});
//
//
//
//
//
const forgotpassword = asyncErrorWrapper(async (req, res, next) => {
  const resetEmail = req.body.email;

  const emailControl = await database.pool.query(
    `SELECT email,name FROM users WHERE email = $1`,
    [resetEmail]
  );

  if (!emailControl.rows.length > 0) {
    return next(new CustomError("E-Posta sistemde kayitli degil", 400));
  }
  const { RESET_PASSWORD_EXPIRE } = process.env;
  const resetPasswordToken = getResetPasswordTokenFromUser();
  // const resetPasswordExpire = Date.now() + parseInt(RESET_PASSWORD_EXPIRE);

  const resetPasswordExpire = new Date(
    Date.now() + parseInt(RESET_PASSWORD_EXPIRE)
  ).toISOString();
  const passwordExpireSet = await database.pool.query(
    `UPDATE users SET reset_password_expire = $1 WHERE email = $2`,
    [resetPasswordExpire, resetEmail]
  );

  const passwordTokenSet = await database.pool.query(
    `UPDATE users SET reset_password_token = $1 where email = $2`,
    [resetPasswordToken, resetEmail]
  );
  // console.log(resetPasswordExpire);
  //database'e eklerken kullan
  //db.resetpasswordexpire = date.now + parseint
  // this.resetPasswordToken = resetPasswordToken;

  const resetPasswordUrl = `http://localhost:3000/resetpassword?resetPasswordToken=${resetPasswordToken}`;
  const emailTemplate = `
  <h3>Merhaba ${emailControl.rows[0].name}, Şifrenizi Sıfırlayın</h3>
  <p>Şifre sıfırlama linkiniz:</p><br>
  <p> Bu link <a href="${resetPasswordUrl}" target='_blank'>link</a> 1 saat içinde geçersiz olacaktır. </p>`;

  try {
    await sendEmail({
      from: process.env.SMTP_USER,
      to: resetEmail,
      subject: "Şifrenizi Sıfırlayın.",
      html: emailTemplate,
    });
    return res.status(200).json({
      success: true,
      message: "Şifre sıfırlama kodu E-Posta adresinize gönderildi.",
    });
  } catch (error) {
    console.error("Nodemailer Error: ", error); // Hata detaylarını yazdır
    //token ve expire sıfırla
    const passwordExpireSet = await database.pool.query(
      `UPDATE users SET reset_password_expire = $1 WHERE email = $2`,
      [null, resetEmail]
    );

    const passwordTokenSet = await database.pool.query(
      `UPDATE users SET reset_password_token = $1 where email = $2`,
      [null, resetEmail]
    );

    return next(new CustomError("E-Posta Gönderilemiyor.", 500));
  }
});
//
//
//
//
//
const resetpassword = asyncErrorWrapper(async (req, res, next) => {
  //
  //
  //SET PASSWORD KULLANIMI REGEX FALAN YAP
  //
  //
  //
  //

  const resetPasswordToken = req.query.resetPasswordToken;
  const newpassword = req.body.password;
  console.log(newpassword);
  console.log(resetPasswordToken);

  if (!resetPasswordToken) {
    return next(new CustomError("Geçersiz link.", 400));
  }
  // resetpasswordtokeni bul db'den
  const user = await database.pool.query(
    `SELECT password,reset_password_token,reset_password_expire 
    FROM users 
    WHERE reset_password_token = $1`,
    [resetPasswordToken]
  );

  if (user.rows.length === 0) {
    return next(new CustomError("Geçersiz Link, token bulunamadı", 404));
  }

  const { reset_password_expire } = user.rows[0];
  const currentDate = new Date();

  //tarihleri kıyaslıyoruz. şimdiki zaman resspassexpire tarihinden büyükse geçersiz.
  //respassexpire: 1 saat geçti  resspasexpire< date.now
  if (currentDate - reset_password_expire > 60 * 60 * 1000) {
    // 1 saat = 60 * 60 * 1000 ms
    return next(
      new CustomError("Linkin süresi doldu. Başka linkle tekrar deneyin.", 400)
    );
  }

  // Token geçerli
  //user.password = newpassword
  //user.respasstoken = null
  //user.respassexpire= null

  //yeni şifreyi hashle

  const hashedPassword = await bcrypt.hash(newpassword, 10);
  const updatePassAndToken = await database.pool.query(
    `
    UPDATE users 
    SET  password = $1, reset_password_token = NULL, reset_password_expire = NULL
    WHERE reset_password_token = $2`,
    [hashedPassword, resetPasswordToken]
  );

  return res.status(200).json({
    success: true,
    message: "Şifeniz Sıfırlandı.",
  });
});
//
//
//
//
//
const editDetails = asyncErrorWrapper(async (req, res, next) => {
  const editedInformation = req.body;
  console.log(editedInformation);

  const userdetails = await database.pool.query(
    `SELECT id,name,surname,phone,email,university_number FROM users where id = $1`,
    [req.user.id]
  );

  const currentUserInfo = userdetails.rows[0];

  console.log(currentUserInfo);

  //güncelleme işlemi
  const name = editedInformation.name || currentUserInfo.name;
  const surname = editedInformation.surname || currentUserInfo.surname;
  const phone = editedInformation.phone || currentUserInfo.phone;
  const email = editedInformation.email || currentUserInfo.email;
  const university_number =
    editedInformation.university_number || currentUserInfo.university_number;

  const replaceInformation = await database.pool.query(
    `UPDATE users SET name = $1, surname = $2, phone = $3, email = $4, university_number = $5
    WHERE id = $6`,
    [name, surname, phone, email, university_number, req.user.id]
  );
  res.status(200).json({
    message: "Bilgiler güncellendi.",
  });
});

//
//
//
//
//

module.exports = {
  editDetails,
  resetpassword,
  ProfileImageUpload,
  login,
  logout,
  signup,
  profile,
  forgotpassword,
};
