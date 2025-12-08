import db from "../config/db.js";

const Driver = {
  findAvailable: (callback) => {
    const query = `SELECT users.id, users.name FROM users 
        JOIN driver_status ON users.id = driver_status.driver_id 
            WHERE users.role = 'driver' AND driver_status.is_available = 1`;

      db.all(query, [], (err, rows) => {
      callback(err, rows);
    });
  },

  getPendingRides: (driverId, callback) => {
    const query = `
      SELECT 
        rides.id as ride_id, 
        rides.origin, 
        rides.destination, 
        users.name as passenger_name 
      FROM rides
      JOIN users ON rides.passenger_id = users.id
      WHERE rides.driver_id = ? AND rides.status = 'pending'
    `;

    db.all(query, [driverId], (err, rows) => {
      callback(err, rows);
    });
  }
};

export default Driver;