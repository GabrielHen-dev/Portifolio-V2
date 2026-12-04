// CLI que cria o administrador: senha sem eco, QR do TOTP e códigos de recuperação.

import { buildContainer } from '../container.js';
import { runMigrations } from '../infrastructure/database/migrator.js';
import { closeDatabase } from '../infrastructure/database/connection.js';
import { DomainError } from '../shared/errors/index.js';
import { askNewPassword, createPrompter, printAccessSetup } from './terminal.js';

async function main(): Promise<void> {
  await runMigrations();

  const prompt = createPrompter();
  const container = buildContainer();

  try {
    console.log('\n=== Criacao do administrador do painel ===\n');

    const email = await prompt.ask('E-mail: ');
    const name = await prompt.ask('Nome de exibicao [Gabriel]: ');
    const password = await askNewPassword(prompt);

    if (password === null) {
      console.error('\nAs senhas nao conferem. Nada foi criado.');
      process.exit(1);
    }

    const result = await container.identity.provisionAdmin.execute({
      email: email.trim(),
      name: name.trim() || 'Gabriel',
      password,
    });

    console.log('\nAdministrador criado.\n');
    await printAccessSetup(result);
  } finally {
    prompt.close();
  }
}

main()
  .then(async () => {
    await closeDatabase();
    process.exit(0);
  })
  .catch(async (err) => {
    if (err instanceof DomainError) {
      console.error(`\nErro: ${err.message}\n`);
    } else {
      console.error('\nFalha ao criar o administrador:', err);
    }
    await closeDatabase().catch(() => {});
    process.exit(1);
  });
