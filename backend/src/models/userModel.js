import db from "../config/db.js";

const User = {

  create: (name, email, password, role, callback) => {

    const query = `INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)`;
    
    db.run(query, [name, email, password, role], function (err) {
      callback(err, this ? this.lastID : null);
    });
  },

};

export default User;
