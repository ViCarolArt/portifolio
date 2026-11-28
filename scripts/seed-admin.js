// Cria (uma única vez) a conta ADMIN usando ADMIN_EMAIL e ADMIN_PASSWORD do .env.
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const env = require('../src/config/env');
const User = require('../src/models/User');

(async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!env.mongoUri) throw new Error('Defina MONGODB_URI no .env');
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Defina ADMIN_EMAIL e ADMIN_PASSWORD no .env');
  if (ADMIN_PASSWORD.length < 12) throw new Error('ADMIN_PASSWORD precisa ter 12 ou mais caracteres');

  await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 10000 });
  if (await User.exists({ role: 'ADMIN' })) {
    console.log('Já existe uma conta ADMIN. Nada foi alterado.');
  } else {
    await User.create({
      nome: ADMIN_NAME || 'Administradora',
      email: ADMIN_EMAIL.toLowerCase(),
      passwordHash: await bcrypt.hash(ADMIN_PASSWORD, env.bcryptRounds),
      role: 'ADMIN',
      status: 'active',
    });
    console.log('Conta ADMIN criada. Agora remova ADMIN_PASSWORD do .env.');
  }
  await mongoose.disconnect();
})().catch((e) => {
  console.error('Erro:', e.message);
  process.exit(1);
});
