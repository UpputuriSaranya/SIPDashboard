import sqlite3 from 'sqlite3';

const sqlite = sqlite3.verbose();

const db = new sqlite.Database("C:/Users/saran/sip_database", (error: Error | null) => {
    if (error) {
        console.log("Error connecting to DB:", error.message);
    } else {
        console.log("Db connected successfully");
    }
});

export default db;