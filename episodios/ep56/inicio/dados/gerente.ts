import { readFileSync } from 'node:fs';
import { type FilialId } from './filiais';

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

export const API_DO_GERENTE = 'https://flowdesk-clima.tsvini111.workers.dev/v1/gerente';

// toda observação criada por teste começa com [teste]: o TypeScript não deixa esquecer
export interface NovaObservacao {
  filial: FilialId;
  texto: `[teste] ${string}`;
}

export interface Observacao {
  id: string;
  filial: FilialId;
  texto: string;
  criada_em: string;
}

interface SessaoSalva {
  origins: { origin: string; localStorage: { name: string; value: string }[] }[];
}

// o token que o login guardou no localStorage do /lab, lido do arquivo da sessão
export function tokenDaSessao(): string {
  const sessao: SessaoSalva = JSON.parse(readFileSync(ARQUIVO_DA_SESSAO, 'utf8'));
  const guardado = sessao.origins.flatMap((origem) => origem.localStorage).find((item) => item.name === 'fd:gerente');
  if (!guardado) {
    throw new Error(`O arquivo ${ARQUIVO_DA_SESSAO} não tem a sessão do gerente. Rode o projeto login antes`);
  }
  return JSON.parse(guardado.value).token;
}
