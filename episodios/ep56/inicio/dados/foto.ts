// Troca o Math.random da página por um sorteio que sempre devolve a mesma sequência de números
export function sorteioSempreIgual(): void {
  let semente = 42;
  Math.random = () => {
    semente = (semente * 16807) % 2147483647;
    return (semente - 1) / 2147483646;
  };
}
