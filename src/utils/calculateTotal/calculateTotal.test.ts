import { describe, it, expect } from 'vitest';
import { calculateTotal } from './calculateTotal';

describe('calculateTotal', () => {
  // 1. Caso Básico: Comas
  it('debe sumar números separados por comas', () => {
    const input = "100, 200, 300";
    expect(calculateTotal(input)).toBe(600);
  });

  // 2. Caso Básico: Saltos de línea
  it('debe sumar números separados por saltos de línea (enter)', () => {
    const input = "100\n100\n100";
    expect(calculateTotal(input)).toBe(300);
  });

  // 3. Caso Mezclado: Comas y Saltos de línea
  it('debe manejar una mezcla de comas y saltos de línea', () => {
    const input = "100\n200, 300"; // 100 + 200 + 300
    expect(calculateTotal(input)).toBe(600);
  });

  // 4. Caso Espacios y Formato Sucio
  it('debe ignorar espacios en blanco extra y líneas vacías', () => {
    // Aquí hay espacios extra y una coma al final sin número
    const input = " 100 , 200 \n 300, "; 
    expect(calculateTotal(input)).toBe(600);
  });

  // 5. Caso Vacío
  it('debe retornar 0 si el input está vacío', () => {
    expect(calculateTotal("")).toBe(0);
  });

  // 6. Caso de Resistencia: Letras o basura
  it('debe ignorar valores no numéricos (letras) y sumar solo los números válidos', () => {
    // "abc" se convertirá en NaN y tu lógica lo suma como 0
    const input = "100, abc, 200"; 
    expect(calculateTotal(input)).toBe(300);
  });
});