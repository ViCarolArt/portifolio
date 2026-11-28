const env = require('./config/env');
const { connectDb } = require('./config/db');
const app = require('./app');

async function main() {
  env.validate();
  await connectDb(env.mongoUri);
  app.listen(env.port, () => console.log(`[servidor] http://localhost:${env.port}`));
}

main().catch((err) => {
  console.error('[falha ao iniciar]', err.message);
  process.exit(1);
});
