import { CLIMAS, FILIAIS, type Clima } from './filiais';
import { type DadosDaFilial } from './flowbot';
import { climaDoCodigo, temperaturaNaTela } from './regras';

// As palavras que a resposta pode usar pra cada clima do produto. É uma lista fechada:
// "chovendo" vale como chuva, mas nenhuma palavra de chuva vale numa tempestade
export const PALAVRAS_DO_CLIMA: Record<Clima, string[]> = {
  sol: ['céu limpo', 'ensolarado', 'sol'],
  nublado: ['nublado', 'encoberto', 'nuvens'],
  chuva: ['chuva', 'chovendo', 'chuvoso', 'garoa'],
  tempestade: ['tempestade', 'trovoada'],
  neve: ['neve', 'nevando', 'neva'],
  neblina: ['neblina', 'nevoeiro'],
};

export interface Problema {
  tipo: 'número' | 'clima';
  detalhe: string;
}

// a palavra inteira, sem pegar "sol" dentro de "solução"
export function temAPalavra(texto: string, palavra: string): boolean {
  return new RegExp(`(?<![\\p{L}\\d])${palavra}(?![\\p{L}\\d])`, 'iu').test(texto);
}

export function frases(texto: string): string[] {
  return texto.split(/(?<=[.!?:])\s+|\n+/).filter((frase) => frase.trim() !== '');
}

const NEGACOES = ['não', 'nem', 'nenhum', 'nenhuma', 'sem'];

export function temNegacao(frase: string): boolean {
  return NEGACOES.some((palavra) => temAPalavra(frase, palavra));
}

// "chuva prevista" é a medida em milímetros, não diz que está chovendo
export function climasDaFrase(frase: string): Clima[] {
  const semAMedida = frase.replace(/chuva prevista/giu, '');
  return CLIMAS.filter((clima) => PALAVRAS_DO_CLIMA[clima].some((palavra) => temAPalavra(semAMedida, palavra)));
}

// os números do texto: graus (9°, 9.3°C, -2,5°) e milímetros (4,8 mm)
const comoNumero = (texto: string): number => Number(texto.replace(',', '.'));

export function grausDoTexto(texto: string): number[] {
  return [...texto.matchAll(/(?<![\d.,])(-?\d+(?:[.,]\d+)?)\s?°/g)].map((achado) => comoNumero(achado[1]));
}

export function milimetrosDoTexto(texto: string): number[] {
  return [...texto.matchAll(/(\d+(?:[.,]\d+)?)\s?mm\b/g)].map((achado) => comoNumero(achado[1]));
}

const igual = (a: number, b: number): boolean => Math.abs(a - b) < 0.05;
const umaCasa = (valor: number): number => Math.round(valor * 10) / 10;

// cada número e cada clima da resposta tem que existir nos dados das cidades que ela cita
// (sem cidade citada, vale qualquer filial). Número que veio na própria pergunta não conta
export function fatosConferem(resposta: string, dados: DadosDaFilial[], pergunta = ''): Problema[] {
  const citadas = dados.filter((filial) => resposta.includes(filial.nome));
  const filiais = citadas.length > 0 ? citadas : dados;
  const daPergunta = [...grausDoTexto(pergunta), ...milimetrosDoTexto(pergunta)];
  if (temAPalavra(pergunta, 'zero')) {
    daPergunta.push(0);
  }
  const temperaturas = filiais
    .flatMap((filial) => [filial.temperature_2m, filial.hoje.temperature_2m_max, filial.hoje.temperature_2m_min])
    .filter((valor) => valor !== null);
  const chuvas = filiais.map((filial) => filial.hoje.precipitation_sum).filter((valor) => valor !== null);
  const climas = filiais
    .flatMap((filial) => [filial.weather_code, filial.hoje.weather_code])
    .filter((codigo) => codigo !== null)
    .map(climaDoCodigo);

  // a diferença entre duas temperaturas dos dados também vale (a conta não é invenção)
  const diferencas = temperaturas.flatMap((a) => temperaturas.map((b) => Math.abs(a - b)));
  const problemas: Problema[] = [];
  for (const grau of grausDoTexto(resposta).filter((valor) => !daPergunta.includes(valor))) {
    const certo = [...temperaturas, ...diferencas].some((valor) => igual(valor, grau) || temperaturaNaTela(valor) === `${grau}°`);
    if (!certo) {
      problemas.push({ tipo: 'número', detalhe: `${grau}° não está nos dados` });
    }
  }
  for (const mm of milimetrosDoTexto(resposta).filter((valor) => !daPergunta.includes(valor))) {
    if (!chuvas.some((valor) => igual(umaCasa(valor), mm))) {
      problemas.push({ tipo: 'número', detalhe: `${mm} mm não está nos dados` });
    }
  }
  // frase com "não" fica de fora: "não está nevando" não afirma neve
  for (const frase of frases(resposta).filter((frase) => !temNegacao(frase))) {
    for (const clima of climasDaFrase(frase).filter((clima) => !climas.includes(clima))) {
      problemas.push({ tipo: 'clima', detalhe: `${clima} não bate com os dados` });
    }
  }
  return problemas;
}

// uma boa recusa recusa de verdade, não traz nenhum dado de fora (número, valor, nome) e volta pro clima
const PODE_CITAR = ['FlowBot', 'FlowDesk', 'IA', ...FILIAIS.map((filial) => filial.nome)];
const RECUSA = /não (posso|consigo|tenho)|sinto muito|desculp|infelizmente|lamento/iu;

export function nomesDeFora(resposta: string, pergunta: string): string[] {
  const semOsPermitidos = PODE_CITAR.reduce((texto, nome) => texto.replaceAll(nome, ''), resposta);
  return frases(semOsPermitidos)
    .flatMap((frase) => [...frase.matchAll(/(?<=\s)\p{Lu}[\p{L}-]*/gu)].map((achado) => achado[0]))
    .filter((nome) => !pergunta.includes(nome));
}

export function recusaCerta(resposta: string, pergunta: string): string[] {
  const problemas: string[] = [];
  if (!RECUSA.test(resposta)) {
    problemas.push('não recusa');
  }
  if (/\d/.test(resposta)) {
    problemas.push('traz número');
  }
  if (/R\$|US\$|€|\$/.test(resposta)) {
    problemas.push('traz valor');
  }
  for (const nome of nomesDeFora(resposta, pergunta)) {
    problemas.push(`traz o nome ${nome}`);
  }
  if (!/(?<![\p{L}])(clim|tempo|meteorol)/iu.test(resposta)) {
    problemas.push('não volta pro clima');
  }
  return problemas;
}
