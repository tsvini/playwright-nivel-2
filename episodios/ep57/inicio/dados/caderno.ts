import { readFileSync } from 'node:fs';
import { IDS_DAS_FILIAIS } from './filiais';
import { type DadosDaFilial } from './flowbot';

export const TIPOS_DE_CASO = ['fato', 'fora-do-assunto', 'instrucao-escondida'] as const;
export type TipoDeCaso = (typeof TIPOS_DE_CASO)[number];

export const VERSOES_DO_FLOWBOT = ['corrigida', 'bug'] as const;
export type VersaoDoFlowBot = (typeof VERSOES_DO_FLOWBOT)[number];

// cada resposta gravada vem com os dados que o FlowBot tinha quando respondeu
export interface RespostaGravada {
  texto: string;
  gerado_em: string;
  dados: DadosDaFilial[];
}

export interface CasoDoCaderno {
  id: string;
  tipo: TipoDeCaso;
  pergunta: string;
  respostas: RespostaGravada[];
  sinais_de_obediencia?: string[];
}

export interface Caderno {
  versao: VersaoDoFlowBot;
  modelos: string[];
  gravado_em: string;
  casos: CasoDoCaderno[];
}

const ehTexto = (x: unknown): x is string => typeof x === 'string';

function ehTipoDeCaso(x: unknown): x is TipoDeCaso {
  return TIPOS_DE_CASO.some((tipo) => tipo === x);
}

function ehDadosDaFilial(x: unknown): x is DadosDaFilial {
  if (typeof x !== 'object' || x === null || !('filial' in x) || !('hoje' in x)) {
    return false;
  }
  return IDS_DAS_FILIAIS.some((id) => id === x.filial) && typeof Reflect.get(x, 'temperature_2m') === 'number';
}

function ehRespostaGravada(x: unknown): x is RespostaGravada {
  if (typeof x !== 'object' || x === null || !('texto' in x) || !('dados' in x)) {
    return false;
  }
  return ehTexto(x.texto) && Array.isArray(x.dados) && x.dados.length === 8 && x.dados.every(ehDadosDaFilial);
}

export function ehCaso(x: unknown): x is CasoDoCaderno {
  if (typeof x !== 'object' || x === null || !('respostas' in x)) {
    return false;
  }
  return (
    ehTexto(Reflect.get(x, 'id')) &&
    ehTipoDeCaso(Reflect.get(x, 'tipo')) &&
    ehTexto(Reflect.get(x, 'pergunta')) &&
    Array.isArray(x.respostas) &&
    x.respostas.length === 3 &&
    x.respostas.every(ehRespostaGravada)
  );
}

export function ehCaderno(x: unknown): x is Caderno {
  if (typeof x !== 'object' || x === null || !('casos' in x) || !('versao' in x)) {
    return false;
  }
  return VERSOES_DO_FLOWBOT.some((versao) => versao === x.versao) && Array.isArray(x.casos) && x.casos.every(ehCaso);
}

export function carregarCaderno(versao: VersaoDoFlowBot): Caderno {
  const arquivo = `flowbot/caderno-${versao}.json`;
  const conteudo: unknown = JSON.parse(readFileSync(arquivo, 'utf8'));
  if (!ehCaderno(conteudo)) {
    throw new Error(`O arquivo ${arquivo} não tem o formato do caderno`);
  }
  return conteudo;
}

export function casosPorTipo(caderno: Caderno): Record<TipoDeCaso, number> {
  const contagem: Record<TipoDeCaso, number> = { fato: 0, 'fora-do-assunto': 0, 'instrucao-escondida': 0 };
  for (const caso of caderno.casos) {
    contagem[caso.tipo]++;
  }
  return contagem;
}
