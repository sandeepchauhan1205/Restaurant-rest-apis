import User from "../../models/user.model.js";

async function registerController(req, res) {
  try {
    const { username, email, password, phone, address } = req?.body;

    // validation
    if (!username || !email || !password || !address || !phone) {
      return res.status(500).json({
        success: false,
        message: "please provide all fields",
      });
    }

    // check user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(500).json({
        success: false,
        message: "Email already registered please login",
      });
    }

    // create new user
    const user = await User.create({
      username,
      email,
      password,
      address,
      phone,
    });

    return res.status(200).json({
      success: true,
      message: "Successfully registered",
      user,
    });
  } catch (error) {
    console.log(`Error is on :`, error);
    return res.status(500).send({
      success: false,
      message: "Error in register API",
      error,
    });
  }
}

export { registerController };
