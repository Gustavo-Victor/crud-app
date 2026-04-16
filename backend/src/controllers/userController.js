import { db } from "../config/db.js";

export async function getAllUsers(_, res) {
  const sql = "SELECT * FROM users;";
  try {
    const result = await db.query(sql);

    if (result.rows.length == 0) {
      res.status(404).json({ message: "No users found" });
      return;
    }
    res.status(200).json(result.rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching users" });
  }
}

export async function getUserById(req, res) {
  const { id } = req.params;
  const sql = "SELECT * FROM users WHERE id = $1";

  try {
    const result = await db.query(sql, [id]);
    if (result.rows.length == 0) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching user" });
  }
}

export async function createUser(req, res) {
  let { firstname, lastname, email, birthdate } = req.body;
  const sql =
    "INSERT INTO users (firstname, lastname, email, birthdate) VALUES ($1, $2, $3, $4) RETURNING *;";

  if (!firstname || !lastname || !email || !birthdate) {
    res.status(400).json({ message: "All fields are required" });
    return;
  }

  const sql2 = "SELECT * FROM users WHERE email = $1";
  const emailAlreadyExists = await db.query(sql2, [email.trim()]);

  if (emailAlreadyExists.rows.length > 0) {
    res.status(400).json({ message: "Email already exists" });
    return;
  }
  firstname = firstname.trim();
  lastname = lastname.trim();
  email = email.trim();
  birthdate = birthdate.trim();

  try {
    const result = await db.query(sql, [firstname, lastname, email, birthdate]);
    console.log(result.rows[0]);
    res.status(201).json({ message: "User created successfully", data: result.rows[0] });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error creating user" });
  }
}

export async function updateUser(req, res) {
  const { id } = req.params;
  let { firstname, lastname, email, birthdate } = req.body;

  try {
    const sql = "SELECT * FROM users WHERE id = $1";
    const userExists = await db.query(sql, [id]);

    if (userExists.rows.length == 0) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const sql2 =
      "UPDATE users SET firstname = $1, lastname = $2, email = $3, birthdate = $4 WHERE id = $5 RETURNING *";
    if (!firstname || !lastname || !email || !birthdate) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const emailAlreadyInUse = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email.trim()],
    );

    if (
      emailAlreadyInUse.rows.length > 0 &&
      emailAlreadyInUse.rows[0].id != id
    ) {
      res.status(400).json({ message: "Email already exists" });
      return;
    }

    firstname = firstname.trim();
    lastname = lastname.trim();
    email = email.trim();
    birthdate = birthdate.trim();

    const result = await db.query(sql2, [
      firstname,
      lastname,
      email,
      birthdate,
      id,
    ]);
    console.log(result.rows[0]);
    res.status(200).json({ message: "User updated successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error updating user" });
  }
}

export async function deleteUser(req, res) {
  const { id } = req.params;
  const sql = "DELETE FROM users WHERE id = $1 RETURNING *";
  try {
    const userExists = await db.query("SELECT * FROM users WHERE id = $1", [
      id,
    ]);
    if (userExists.rows.length == 0) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const result = await db.query(sql, [id]);
    console.log(result.rows[0]);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error deleting user" });
  }
}
