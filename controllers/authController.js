// const db = require("../config/db");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// /* =========================
//    REGISTER USER
// ========================= */

// exports.register = async (req, res) => {
//   const { name, email, password } = req.body;

//   try {
//     if (!name || !email || !password) {
//       return res.status(400).json({
//         message: "All fields are required",
//       });
//     }

//     const checkUserQuery = "SELECT * FROM users WHERE email=?";

//     db.query(checkUserQuery, [email], async (err, result) => {
//       if (err) {
//         console.log(err);
//         return res.status(500).json({
//           message: "Database error",
//         });
//       }

//       if (result.length > 0) {
//         return res.status(400).json({
//           message: "User already exists",
//         });
//       }

//       const hashedPassword = await bcrypt.hash(password, 10);

//       const insertQuery =
//         "INSERT INTO users(name,email,password) VALUES (?,?,?)";

//       db.query(insertQuery, [name, email, hashedPassword], (err, data) => {
//         if (err) {
//           console.log(err);
//           return res.status(500).json({
//             message: "Error registering user",
//           });
//         }

//         res.status(201).json({
//           message: "User registered successfully",
//         });
//       });
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({
//       message: "Server error",
//     });
//   }
// };

// /* =========================
//    LOGIN USER
// ========================= */

// exports.login = (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({
//       message: "Email and password required",
//     });
//   }

//   const sql = "SELECT * FROM users WHERE email=?";

//   db.query(sql, [email], async (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         message: "Database error",
//       });
//     }

//     if (result.length === 0) {
//       return res.status(400).json({
//         message: "User not found",
//       });
//     }

//     const user = result[0];

//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(400).json({
//         message: "Invalid password",
//       });
//     }

//     const token = jwt.sign(
//       { id: user.id, email: user.email },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" },
//     );

//     res.json({
//       message: "Login successful",
//       token,
//     });
//   });
// };

// /* =========================
//    GET USER PROFILE
// ========================= */

// exports.profile = (req, res) => {
//   const userId = req.user.id;

//   const sql = "SELECT id,name,email FROM users WHERE id=?";

//   db.query(sql, [userId], (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         message: "Database error",
//       });
//     }

//     res.json({
//       user: result[0],
//     });
//   });
// };

// /* =========================
//    UPDATE PROFILE
// ========================= */

// exports.updateProfile = (req, res) => {
//   const { name } = req.body;
//   const userId = req.user.id;

//   if (!name) {
//     return res.status(400).json({
//       message: "Name is required",
//     });
//   }

//   const sql = "UPDATE users SET name=? WHERE id=?";

//   db.query(sql, [name, userId], (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         message: "Database error",
//       });
//     }

//     res.json({
//       message: "Profile updated successfully",
//     });
//   });
// };

// /* ========================================================
// uploadProfileImage
// ========================================================*/
// exports.uploadProfileImage = (req, res) => {
//   const userId = req.user.id;
//   const imageUrl = req.file.path;

//   const sql = "UPDATE users SET avatar=? WHERE id=?";

//   db.query(sql, [imageUrl, userId], (err, result) => {
//     if (err) {
//       return res.status(500).json({ message: "Database error" });
//     }

//     res.json({
//       message: "Profile image updated",
//       avatar: imageUrl,
//     });
//   });
// };

// // ====================change password =============================================

// exports.changePassword = async (req, res) => {
//   const { oldPassword, newPassword } = req.body;
//   const userId = req.user.id;

//   const sql = "SELECT password FROM users WHERE id=?";

//   db.query(sql, [userId], async (err, result) => {
//     const user = result[0];

//     const match = await bcrypt.compare(oldPassword, user.password);

//     if (!match) {
//       return res.status(400).json({ message: "Old password incorrect" });
//     }

//     const hashed = await bcrypt.hash(newPassword, 10);

//     db.query("UPDATE users SET password=? WHERE id=?", [hashed, userId]);

//     res.json({ message: "Password changed successfully" });
//   });
// };
// // =================================================================
// exports.getAllUsers = (req,res)=>{

// db.query("SELECT id,name,email FROM users",(err,result)=>{

// if(err){
// return res.status(500).json({message:"Database error"});
// }

// res.json(result);

// });

// };
// // ==========================================================================
// exports.deleteUser=(req,res)=>{

// const id = req.params.id;

// db.query("DELETE FROM users WHERE id=?",[id]);

// res.json({message:"User deleted"});

// };
// // ==========================================================================
// exports.dashboardStats=(req,res)=>{

// db.query("SELECT COUNT(*) as totalUsers FROM users",(err,result)=>{

// res.json({
// totalUsers:result[0].totalUsers
// });

// });

// };
// /* =========================
//    LOGOUT
// ========================= */

// exports.logout = (req, res) => {
//   res.json({
//     message: "User logged out successfully",
//   });
// };


const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* =========================
   REGISTER USER
========================= */

exports.register = async (req, res) => {

const { name, email, password } = req.body;

if (!name || !email || !password) {
return res.status(400).json({ message: "All fields are required" });
}

try {

db.query(
"SELECT * FROM users WHERE email=?",
[email],
async (err, result) => {

if (err) {
return res.status(500).json({ message: "Database error" });
}

if (result.length > 0) {
return res.status(400).json({ message: "User already exists" });
}

const hashedPassword = await bcrypt.hash(password, 10);

db.query(
"INSERT INTO users (name,email,password) VALUES (?,?,?)",
[name, email, hashedPassword],
(err) => {

if (err) {
return res.status(500).json({ message: "Error registering user" });
}

res.status(201).json({
message: "User registered successfully"
});

}
);

}
);

} catch (error) {
res.status(500).json({ message: "Server error" });
}

};


/* =========================
   LOGIN USER
========================= */

exports.login = (req, res) => {

const { email, password } = req.body;

if (!email || !password) {
return res.status(400).json({
message: "Email and password required"
});
}

db.query(
"SELECT * FROM users WHERE email=?",
[email],
async (err, result) => {

if (err) {
return res.status(500).json({ message: "Database error" });
}

if (result.length === 0) {
return res.status(400).json({ message: "User not found" });
}

const user = result[0];

const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
return res.status(400).json({ message: "Invalid password" });
}

const token = jwt.sign(
{ id: user.id, email: user.email },
process.env.JWT_SECRET,
{ expiresIn: "1d" }
);

res.json({
message: "Login successful",
token
});

}
);

};


/* =========================
   GET USER PROFILE
========================= */

exports.profile = (req, res) => {

const userId = req.user.id;

db.query(
"SELECT id,name,email,avatar FROM users WHERE id=?",
[userId],
(err, result) => {

if (err) {
return res.status(500).json({ message: "Database error" });
}

res.json({
user: result[0]
});

}
);

};


/* =========================
   UPDATE PROFILE
========================= */

exports.updateProfile = (req, res) => {

const { name } = req.body;
const userId = req.user.id;

if (!name) {
return res.status(400).json({
message: "Name is required"
});
}

db.query(
"UPDATE users SET name=? WHERE id=?",
[name, userId],
(err) => {

if (err) {
return res.status(500).json({
message: "Database error"
});
}

res.json({
message: "Profile updated successfully"
});

}
);

};


/* =========================
   UPLOAD PROFILE IMAGE
========================= */

exports.uploadProfileImage = (req, res) => {

const userId = req.user.id;
const imageUrl = req.file.path;

db.query(
"UPDATE users SET avatar=? WHERE id=?",
[imageUrl, userId],
(err) => {

if (err) {
return res.status(500).json({
message: "Database error"
});
}

res.json({
message: "Profile image updated",
avatar: imageUrl
});

}
);

};


/* =========================
   CHANGE PASSWORD
========================= */

exports.changePassword = async (req, res) => {

const { oldPassword, newPassword } = req.body;
const userId = req.user.id;

if (!oldPassword || !newPassword) {
return res.status(400).json({
message: "Both passwords required"
});
}

db.query(
"SELECT password FROM users WHERE id=?",
[userId],
async (err, result) => {

if (err) {
return res.status(500).json({
message: "Database error"
});
}

const user = result[0];

const match = await bcrypt.compare(oldPassword, user.password);

if (!match) {
return res.status(400).json({
message: "Old password incorrect"
});
}

const hashed = await bcrypt.hash(newPassword, 10);

db.query(
"UPDATE users SET password=? WHERE id=?",
[hashed, userId]
);

res.json({
message: "Password changed successfully"
});

}
);

};


/* =========================
   ADMIN - GET ALL USERS
========================= */

exports.getAllUsers = (req, res) => {

db.query(
"SELECT id,name,email FROM users",
(err, result) => {

if (err) {
return res.status(500).json({
message: "Database error"
});
}

res.json(result);

}
);

};


/* =========================
   ADMIN - DELETE USER
========================= */

exports.deleteUser = (req, res) => {

const id = req.params.id;

db.query(
"DELETE FROM users WHERE id=?",
[id],
(err) => {

if (err) {
return res.status(500).json({
message: "Database error"
});
}

res.json({
message: "User deleted successfully"
});

}
);

};


/* =========================
   DASHBOARD STATS
========================= */

exports.dashboardStats = (req, res) => {

db.query(
"SELECT COUNT(*) AS totalUsers FROM users",
(err, result) => {

if (err) {
return res.status(500).json({
message: "Database error"
});
}

res.json({
totalUsers: result[0].totalUsers
});

}
);

};


/* =========================
   LOGOUT
========================= */

exports.logout = (req, res) => {

res.json({
message: "User logged out successfully"
});

};