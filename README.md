# Smart-Shopping-Cart
"Smart Cart Genie – A modern shopping cart system with category browsing, QR-based payments, and email-generated bills in table format."
# Smart Cart Genie

🛒 **Smart Cart Genie** is a modern shopping cart system that allows users to browse categories, add products to the cart, generate bills, and receive them directly via email. The system also generates a QR code for payment, making shopping faster and more convenient.

---

## Table of Contents

- [Features](#features)  
- [Project Structure](#project-structure)  
- [Setup & Installation](#setup--installation)  
- [Usage](#usage)  
- [Bill Format](#bill-format)  
- [Future Enhancements](#future-enhancements)  
- [License](#license)  

---

## Features

- Dynamic category browsing with horizontal scrolling  
- Add products via buttons or manual Product ID input  
- Shopping cart with quantity adjustment and removal  
- Generate bill in **table format** and send via email  
- QR code generation for easy payment  
- Responsive and modern UI with animations  
- Email sent **once** — no duplicate prompts  

---

## Project Structure

genie/
│
├─ server.js # Node.js backend for bill generation and email
├─ package.json # Project dependencies
├─ index.html # Frontend UI for Smart Cart Genie
└─ README.md # Project documentation

---

## Setup & Installation

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd genie
Install dependencies

npm install


Configure backend email

Open server.js and update the Nodemailer credentials:

auth: {
  user: "smartcartgenie@gmail.com", // your Gmail
  pass: "YOUR_APP_PASSWORD"         // Gmail App Password
}


Note: Use a Gmail App Password, not your raw password.

Start the backend server

npm start


Server runs at: http://localhost:3000

Open frontend

Open index.html in your browser.

Add products to the cart, enter your email, and click Send Mail.

Usage

Browse product categories and add items to the cart.

Adjust quantities or remove items as needed.

Enter your email in the input field.

Click Send Mail to generate the bill — it will be sent in table format to your email.

QR code for payment is displayed below the cart.

Bill Format
🛒 Smart Cart Genie - Shopping Cart

Date: 22-Sep-2025 20:30
Customer: user@example.com

Product           Qty   Price   Subtotal
--------------------------------------
Apple             2     50      100    
Milk              1     30      30     
Bread             3     25      75     
--------------------------------------
Total Amount: ₹205
--------------------------------------

Thanks for shopping with us! 🧞

Future Enhancements

Add payment gateway integration

Save past orders for users

Real-time cart sync across devices

Multi-language support

AI-based product recommendations
