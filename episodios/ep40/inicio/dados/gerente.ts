// a conta de teste do gerente: o e-mail pode ficar no código; a senha, nunca
export const EMAIL_DO_GERENTE = 'gerente.londres@flowdesk.test';

// onde o projeto de login guarda a sessão (essa pasta está no .gitignore)
export const ARQUIVO_DA_SESSAO = 'playwright/.auth/gerente.json';

export function senhaDoGerente(): string {
  const senha = process.env.SENHA_GERENTE;
  if (!senha) {
    throw new Error('Defina a variável de ambiente SENHA_GERENTE com a senha da conta de teste do gerente');
  }
  return senha;
}
