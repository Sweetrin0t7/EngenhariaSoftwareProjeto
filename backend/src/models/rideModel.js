import db from "../config/db.js";

const Ride = {
  updateStatus: (id, status, callback) => {
    const query = `UPDATE rides SET status = ? WHERE id = ?`;
    
    db.run(query, [status, id], function (err) {
      callback(err, this.changes);
    });
  },
};

export default Ride;