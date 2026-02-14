import express from "express";
const app = express();

// get test
async function testHome(req, res) {
  try {
    return res.status(200).json({
      success: true,
      message: "test user found!!",
    });
  } catch (error) {
    console.log(`Error in Test API`, error);
  }
}

export { testHome };
