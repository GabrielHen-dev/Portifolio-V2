import { buildContainer } from '../container.js';
import { closeDatabase } from '../infrastructure/database/connection.js';
import { DomainError } from '../shared/errors/index.js';
import { askNewPassword, createPrompter, printAccessSetup } from './terminal.js';

async function main(): Promise<void> {
  const prompt = createPrompter();
  const container = buildContainer();

  try {
    console.log('\n=== Troca de senha e 2FA do painel ===\n');

    const email = await prompt.ask('E-mail cadastrado: ');
    const password = await askNewPassword(prompt);

    if (password === null) {
      console.error('\nAs senhas nao conferem. Nada foi alterado.');
      process.exit(1);
    }

    const result = await container.identity.resetAdminAccess.execute({ email: email.trim(), password });

    await container.auditLogger.record({
      userId: result.userId,
      action: 'auth.access_reset',
      detail: 'Senha, 2FA e codigos de recuperacao trocados pelo CLI.',
    });

    console.log('\nSenha e 2FA trocados. As sessoes abertas e os codigos antigos deixaram de valer.');
    console.log('Apague o cadastro antigo do aplicativo autenticador antes de escanear o novo.\n');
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
      console.error(`\nErro: ${err.message} Nada foi alterado.\n`);
    } else {
      console.error('\nFalha ao trocar o acesso do administrador:', err);
    }
    await closeDatabase().catch(() => {});
    process.exit(1);
  });
