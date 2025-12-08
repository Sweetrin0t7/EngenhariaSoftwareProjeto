import fs from "fs";
import path from "path";
import sqlite3 from "sqlite3";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Caminho do DB lido do .env
const dbPath = path.resolve(__dirname, "../../", process.env.DB_FILE);

// Caminho do arquivo SQL
const schemaPath = path.resolve(__dirname, "schema.sql");

// Conectar ao SQLite
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Erro ao conectar no SQLite:", err.message);
  } else {
    console.log("Conectado ao SQLite:", dbPath);
  }
});

// Ler arquivo schema.sql
const schema = fs.readFileSync(schemaPath, "utf8");

// Executar schema
db.exec(schema, (err) => {
  if (err) {
    console.error("Erro ao rodar migrations:", err.message);
  } else {
    console.log("✔ Banco migrado com sucesso!");
  }
  db.close();
});
