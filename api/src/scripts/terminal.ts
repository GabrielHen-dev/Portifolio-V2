import { stdin, stdout } from 'node:process';
import qrcode from 'qrcode';

const KEY_CTRL_C = 3;
const KEY_CTRL_D = 4;
const KEY_BACKSPACE = 8;
const KEY_DELETE = 127;
const FIRST_PRINTABLE = 32;

export function createPrompter() {
  const isTty = stdin.isTTY === true;

  let lineBuffer = '';
  let lastWasCarriageReturn = false;
  let masked = false;

  const readyLines: string[] = [];
  let waiting: ((line: string) => void) | null = null;

  const finishLine = (): void => {
    const line = lineBuffer;
    lineBuffer = '';
    stdout.write('\n');

    if (waiting) {
      const resolve = waiting;
      waiting = null;
      resolve(line);
    } else {
      readyLines.push(line);
    }
  };

  const onData = (chunk: string): void => {
    for (const char of chunk) {
      const code = char.charCodeAt(0);

      if (code === KEY_CTRL_C) {
        stdout.write('\n');
        process.exit(130);
      }

      if (char === '\n' && lastWasCarriageReturn) {
        lastWasCarriageReturn = false;
        continue;
      }
      lastWasCarriageReturn = char === '\r';

      if (char === '\n' || char === '\r' || code === KEY_CTRL_D) {
        finishLine();
        continue;
      }

      if (code === KEY_BACKSPACE || code === KEY_DELETE) {
        if (lineBuffer.length > 0) {
          lineBuffer = lineBuffer.slice(0, -1);
          if (isTty && !masked) stdout.write('\b \b');
        }
        continue;
      }

      if (code < FIRST_PRINTABLE) continue;

      lineBuffer += char;

      if (isTty && !masked) stdout.write(char);
    }
  };

  if (isTty) stdin.setRawMode(true);
  stdin.setEncoding('utf8');
  stdin.on('data', onData);
  stdin.resume();

  return {
    ask(label: string, options: { mask?: boolean } = {}): Promise<string> {
      masked = options.mask === true;
      stdout.write(label);

      const buffered = readyLines.shift();
      if (buffered !== undefined) {
        return Promise.resolve(buffered);
      }

      return new Promise<string>((resolve) => {
        waiting = resolve;
      });
    },

    close(): void {
      stdin.off('data', onData);
      if (isTty) stdin.setRawMode(false);
      stdin.pause();
    },
  };
}

export type Prompter = ReturnType<typeof createPrompter>;

export async function askNewPassword(prompt: Prompter): Promise<string | null> {
  const password = await prompt.ask('Senha (min. 12 caracteres, com maiuscula, minuscula e numero): ', {
    mask: true,
  });
  const confirmation = await prompt.ask('Confirme a senha: ', { mask: true });

  return password === confirmation ? password : null;
}

export async function printAccessSetup(access: { enrollmentUrl: string; recoveryCodes: string[] }): Promise<void> {
  const qr = await qrcode.toString(access.enrollmentUrl, { type: 'terminal', small: true });

  console.log('1) Escaneie o QR code abaixo no Google Authenticator, Authy ou 1Password:\n');
  console.log(qr);
  console.log(`Se o QR nao renderizar, cadastre manualmente por esta URL:\n   ${access.enrollmentUrl}\n`);
  console.log('2) Guarde os codigos de recuperacao. Eles NAO serao exibidos de novo:\n');

  for (const code of access.recoveryCodes) {
    console.log(`   ${code}`);
  }

  console.log('\nCada codigo funciona uma unica vez, no lugar do codigo de 6 digitos.');
  console.log('Guarde fora do computador — num gerenciador de senhas ou no papel.\n');
}
