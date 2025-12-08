import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, "../../", process.env.DB_FILE);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Erro ao conectar no SQLite:", err.message);
    process.exit(1);
  }
  console.log("🌱 Conectado ao SQLite para semear dados...");
});

// Função auxiliar para transformar db.run em Promise (permite usar await)
const runQuery = (query, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(query, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

const seed = async () => {
  const passwordHash = bcrypt.hashSync("123456", 10);

  const drivers = [
    { name: "Carlos Motorista", email: "carlos@driver.com", role: "driver", available: 1 },
    { name: "Ana Condutora", email: "ana@driver.com", role: "driver", available: 1 },
    { name: "Roberto Ocupado", email: "roberto@driver.com", role: "driver", available: 0 }
  ];

  const passengers = [
    { name: "João Passageiro", email: "joao@passenger.com", role: "passenger" },
    { name: "Maria Viajante", email: "maria@passenger.com", role: "passenger" }
  ];

  try {
    console.log("🗑️  Limpando tabelas...");
    await runQuery("PRAGMA foreign_keys = OFF");
    await runQuery("DELETE FROM rides");
    await runQuery("DELETE FROM rides_requests");
    await runQuery("DELETE FROM driver_status");
    await runQuery("DELETE FROM users");
    await runQuery("DELETE FROM sqlite_sequence WHERE name='users'");
    await runQuery("DELETE FROM sqlite_sequence WHERE name='driver_status'");
    await runQuery("PRAGMA foreign_keys = ON");

    console.log("🚗 Inserindo motoristas e status...");
    
    // Usamos um loop for...of para garantir que o await funcione em cada iteração
    for (const driver of drivers) {
      // 1. Cria o usuário
      const result = await runQuery(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
        [driver.name, driver.email, passwordHash, driver.role]
      );
      
      const driverId = result.lastID;

      // 2. Cria o status usando o ID recém-criado
      await runQuery(
        "INSERT INTO driver_status (driver_id, is_available) VALUES (?, ?)",
        [driverId, driver.available]
      );
      
      console.log(`   + Motorista criado: ${driver.name} (ID: ${driverId}, Disp: ${driver.available})`);
    }

    console.log("🙋 Inserindo passageiros...");
    for (const p of passengers) {
      await runQuery(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
        [p.name, p.email, passwordHash, p.role]
      );
      console.log(`   + Passageiro criado: ${p.name}`);
    }

    console.log("🚖 Criando uma corrida PENDING de teste...");
    await runQuery(
      `INSERT INTO rides (passenger_id, driver_id, origin, destination, price, status) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [4, 1, "Rua A, 100", "Shopping Central", 25.50, "pending"]
    );
    
    console.log("   + Corrida criada para o motorista ID 1");

    console.log("\n✅ Seed finalizado com sucesso!");
    console.log("   Login sugerido: carlos@driver.com | Senha: '123456'");

  } catch (error) {
    console.error("❌ Erro fatal ao rodar seed:", error);
  } finally {
    db.close();
  }
};

seed();