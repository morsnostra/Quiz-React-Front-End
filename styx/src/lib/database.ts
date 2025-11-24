import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const database_directory = path.join(process.cwd(), "data");
if (!fs.existsSync(database_directory)) fs.mkdirSync(database_directory);

const database = new Database(path.join(database_directory, "items.database"));

database.exec(`
    CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
    );
`);

export default database;