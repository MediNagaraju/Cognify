const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname)); // serves index.html automatically

// Temporary server-side storage
let users = [];

app.post("/submit", (req, res) => {
    const { name, email, age } = req.body;

    // SERVER-SIDE VALIDATION
    if (!name || name.trim() === "") {
        return res.send("❌ Server: Name is required");
    }
    if (!email.includes("@")) {
        return res.send("❌ Server: Invalid email");
    }
    if (Number(age) < 18) {
        return res.send("❌ Server: Age must be 18+");
    }

    // Store validated data
    users.push({ name, email, age });

    res.send(`
        <h2>Form Submitted Successfully!</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Age:</strong> ${age}</p>

        <h3>Current Server Storage:</h3>
        <pre>${JSON.stringify(users, null, 2)}</pre>
    `);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
