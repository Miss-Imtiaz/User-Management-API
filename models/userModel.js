// In-memory "database" of users.
// Using a plain array keeps this assignment runnable instantly with
// no external database setup -- swap this file out for a real
// Mongoose/Sequelize model if a database is required later.

let users = [
  { id: 1, name: "Ali Khan", email: "ali.khan@example.com", age: 24 },
  { id: 2, name: "Sara Ahmed", email: "sara.ahmed@example.com", age: 29 },
  { id: 3, name: "Bilal Hussain", email: "bilal.hussain@example.com", age: 31 },
];

let nextId = 4;

module.exports = {
  getAll: () => users,
  getById: (id) => users.find((user) => user.id === id),
  create: (data) => {
    const newUser = { id: nextId++, ...data };
    users.push(newUser);
    return newUser;
  },
  update: (id, data) => {
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) return null;
    users[index] = { ...users[index], ...data };
    return users[index];
  },
  remove: (id) => {
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) return null;
    const [deleted] = users.splice(index, 1);
    return deleted;
  },
};
