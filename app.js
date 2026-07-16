import express from 'express'
const app = express()
import dotenv from 'dotenv'
dotenv.config()
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Home Page"
  });
});

// About API
app.get("/about", (req, res) => {
  res.json({
    message: "This is About Page"
  });
});

// Contact API
app.get("/contact", (req, res) => {
  res.json({
    message: "Contact us at ghulamhassan.dev6@gmail.com"
  });
});

// Services API
app.get("/services", (req, res) => {
  res.json({
    message: "These are our services"
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})