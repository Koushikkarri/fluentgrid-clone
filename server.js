const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();

/* MIDDLEWARE */

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

/* HOME PAGE */

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});

/* CONTACT FORM */

app.post("/contact", (req, res) => {

    const userData = {
        name: req.body.name,
        email: req.body.email,
        message: req.body.message,
        submittedAt: new Date().toLocaleString()
    };

    const filePath = path.join(__dirname, "contacts.json");

    let contacts = [];

    if (fs.existsSync(filePath)) {

        const fileData = fs.readFileSync(filePath, "utf8");

        if (fileData) {
            contacts = JSON.parse(fileData);
        }
    }

    contacts.push(userData);

    fs.writeFileSync(
        filePath,
        JSON.stringify(contacts, null, 4)
    );

    console.log("New Contact Saved:");
    console.log(userData);

    res.send(`
        <h1 style="text-align:center;margin-top:100px;font-family:Arial;">
            Message Sent Successfully 🚀
        </h1>

        <div style="text-align:center;margin-top:30px;">
            <a href="/">
                <button style="
                    padding:15px 30px;
                    border:none;
                    border-radius:8px;
                    background:#00c6ff;
                    color:white;
                    font-size:18px;
                    cursor:pointer;
                ">
                    Back To Home
                </button>
            </a>
        </div>
    `);

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});