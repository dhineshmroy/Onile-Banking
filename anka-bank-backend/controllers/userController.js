const db = require("../config/db");

// Helper to generate account number
const generateAccountNumber = () => {
  return "LB" + Math.floor(10000000 + Math.random() * 90000000);
};

// Helper to generate ATM PIN
const generatePin = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

exports.registerUser = async (req, res) => {
  try {
    const {
      firstName, lastName, idType, idNumber, dob, gender, nationality,
      address, phone, email, employmentStatus, monthlyIncome, tinNumber, signature
    } = req.body;

    // Make sure signature is a single value
    const [result] = await db.query(
      `INSERT INTO users 
        (first_name, last_name, id_type, id_number, dob, gender, nationality, address, phone, email, employment_status, monthly_income, tin_number)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?j)`,
      [firstName, lastName, idType, idNumber, dob, gender, nationality, address, phone, email, employmentStatus, monthlyIncome, tinNumber]
    );

    // Success response
    res.status(201).json({ message: 'User registered successfully', userId: result.insertId });

  } catch (err) {
    console.error('Register User Error:', err);

    // Send a single error response
    res.status(400).json({ message: 'Failed to register user', error: err.sqlMessage || err.message });
  }
};