const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const User = require('../src/models/User');

let mongod;
const PASSWORD = 'senha-de-teste-123';

async function startDb() {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  await Promise.all(Object.values(mongoose.models).map((m) => m.init())); // garante índices únicos
}
async function stopDb() {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
}
async function clearDb() {
  for (const c of Object.values(mongoose.connection.collections)) await c.deleteMany({});
}

async function createUser({ nome = 'Fulana', email, role = 'STUDENT', status = 'active' }) {
  return User.create({ nome, email, role, status, passwordHash: await bcrypt.hash(PASSWORD, 4) });
}

// Retorna um "agente" com cookies de sessão, como um navegador logado.
async function loginAs(email) {
  const agent = request.agent(app);
  const res = await agent.post('/api/auth/login').send({ email, password: PASSWORD });
  if (res.status !== 200) throw new Error(`login falhou (${res.status}): ${JSON.stringify(res.body)}`);
  return agent;
}

module.exports = { app, request, startDb, stopDb, clearDb, createUser, loginAs, PASSWORD };
