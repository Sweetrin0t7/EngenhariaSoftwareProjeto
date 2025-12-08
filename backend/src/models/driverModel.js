import db from "../config/db.js";

const Driver = {
  findAvailable: (callback) => {
    // Query adaptada para o schema.sql fornecido:
    // Fazemos um JOIN para pegar o status na tabela driver_status
    // Filtramos por role 'driver' e is_available = 1 (true)
    const query = `SELECT users.id, users.name FROM users 
        JOIN driver_status ON users.id = driver_status.driver_id 
            WHERE users.role = 'driver' AND driver_status.is_available = 1`;

    db.all(query, [], (err, rows) => {
      callback(err, rows);
    });
  },
};

export default Driver;