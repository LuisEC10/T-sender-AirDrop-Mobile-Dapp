export function calculateTotal(input: string): number {
  if (!input) return 0;

  return input
    // 1. Divide el string usando una Expresión Regular
    // [\n,] significa: "corta cuando veas un salto de línea O una coma"
    .split(/[\n,]+/)
    
    // 2. Limpia espacios en blanco alrededor de cada número
    .map((item) => item.trim())
    
    // 3. Filtra strings vacíos (por si alguien pone "100,,200" o saltos extra)
    .filter((item) => item !== "")
    
    // 4. Reduce el array sumando los valores
    .reduce((acc, curr) => {
      const val = Number(curr);
      // Si val es NaN (Not a Number), sumamos 0, si es válido, sumamos val
      return acc + (isNaN(val) ? 0 : val);
    }, 0);
}