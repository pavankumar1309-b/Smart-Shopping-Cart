import express from "express";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Route to generate and email the bill
app.post("/generate-bill", async (req, res) => {
  try {
    const { customerEmail, cart } = req.body;

    if (!customerEmail) {
      return res.status(400).json({ message: "Customer email is required." });
    }

    if (!cart || Object.keys(cart).length === 0) {
      return res.status(400).json({ message: "Cart is empty." });
    }

    // Prepare bill details in table format
    let total = 0;
    let itemsList = "Product           Qty   Price   Subtotal\n";
    itemsList += "--------------------------------------\n";

    for (let key in cart) {
      const item = cart[key];
      const subtotal = item.price * item.qty;
      total += subtotal;

      const name = item.name.padEnd(15, " ");
      const qty = String(item.qty).padEnd(3, " ");
      const price = String(item.price).padEnd(6, " ");
      const sub = String(subtotal).padEnd(7, " ");

      itemsList += `${name} ${qty} ${price} ${sub}\n`;
    }

    const billText = `
🛒 Smart Cart Genie - Shopping Cart

Date: ${new Date().toLocaleString()}
Customer: ${customerEmail}

${itemsList}
--------------------------------------
Total Amount: ₹${total}
--------------------------------------

Thanks for shopping with us! 🧞
`;

    // Configure Nodemailer (replace with your credentials)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "smartcartgenie@gmail.com",   // your Gmail
        pass: "onrn yeso yncy ayrz",          // use Gmail App Password
      },
    });

    // Send email
    await transporter.sendMail({
      from: '"Smart Cart Genie" <smartcartgenie@gmail.com>',
      to: customerEmail,
      subject: "Your Smart Cart Genie Bill",
      text: billText,
    });

    res.json({ message: `Bill sent to ${customerEmail}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send bill." });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
