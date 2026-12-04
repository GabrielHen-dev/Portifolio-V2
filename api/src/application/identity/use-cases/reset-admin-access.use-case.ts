import type { AdminUserRepository } from '../../../domain/identity/repositories/admin-user.repository.js';
import type { RecoveryCodeRepository } from '../../../domain/identity/repositories/recovery-code.repository.js';
import type { SessionRepository } from '../../../domain/identity/repositories/session.repository.js';
import type { PasswordHasher, TotpService } from '../../../domain/identity/services/security-ports.js';
import { Email } from '../../../domain/identity/value-objects/email.js';
import { PlainPassword } from '../../../domain/identity/value-objects/plain-password.js';
import { ValidationError } from '../../../shared/errors/index.js';
import type { CryptoTokenGenerator } from '../../../infrastructure/security/crypto-token-generator.js';
import { RECOVERY_CODE_COUNT } from './provision-admin.use-case.js';

export interface ResetAdminAccessInput {
  email: string;
  password: string;
}

export interface ResetAdminAccessOutput {
  userId: string;

  enrollmentUrl: string;

  recoveryCodes: string[];
}

export class ResetAdminAccessUseCase {
  constructor(
    private readonly users: AdminUserRepository,
    private readonly sessions: SessionRepository,
    private readonly recoveryCodes: RecoveryCodeRepository,
    private readonly hasher: PasswordHasher,
    private readonly totp: TotpService,
    private readonly tokens: CryptoTokenGenerator,
  ) {}

  async execute(input: ResetAdminAccessInput): Promise<ResetAdminAccessOutput> {
    const email = Email.create(input.email);
    const password = PlainPassword.create(input.password);

    const user = await this.users.findByEmail(email);
    if (!user) {
      throw new ValidationError(`Nao existe administrador com o e-mail ${email.value}.`, 'email');
    }

    if (await this.hasher.verify(user.passwordHash, password.value)) {
      throw new ValidationError('A nova senha precisa ser diferente da atual.', 'password');
    }

    const secret = this.totp.generateSecret();
    const codes = Array.from({ length: RECOVERY_CODE_COUNT }, () => this.tokens.generateRecoveryCode());

    user.changePassword(await this.hasher.hash(password.value));
    user.enableTotp(this.totp.encryptSecret(secret));
    user.unlock();

    await this.users.save(user);
    await this.sessions.deleteAllForUser(user.id);
    await this.recoveryCodes.replaceAll(
      user.id,
      codes.map((code) => this.tokens.hash(code)),
    );

    return {
      userId: user.id,
      enrollmentUrl: this.totp.buildEnrollmentUrl(email.value, secret),
      recoveryCodes: codes,
    };
  }
}
