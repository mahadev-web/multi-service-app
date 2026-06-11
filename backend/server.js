const http = require("http");
const { Client } = require("pg");

const client = new Client({
    host: "db",
    user: "postgres",
    password: "postgres",
    database: "mydb",
    port: 5432
});

client.connect()
    .then(() => console.log("Connected to PostgreSQL"))
    .catch(err => console.error("Database connection error:", err));

const server = http.createServer(async (req, res) => {

    // CORS Headers
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    try {
        const result = await client.query("SELECT NOW()");
        res.write(result.rows[0].now.toString());
    } catch (err) {
        console.error(err);
        res.write("Database Error");
    }

    res.end();
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});
