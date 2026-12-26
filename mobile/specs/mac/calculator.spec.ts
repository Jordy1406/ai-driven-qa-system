import { calculator } from '../../screens/CalculatorScreen';

describe('Calculator macOS', () => {
  beforeEach(async () => {
    // Mulai dari layar bersih supaya test tidak bergantung urutan
    await calculator.clear().click();
  });

  it('2 + 3 = 5 @smoke', async () => {
    await calculator.pressSequence([calculator.two, calculator.add, calculator.three, calculator.equals]);
    await expect(await calculator.displayValue()).toBe('5');
  });

  it('6 × 7 = 42 @regression', async () => {
    await calculator.pressSequence([
      calculator.digit(6),
      calculator.multiply,
      calculator.digit(7),
      calculator.equals,
    ]);
    await expect(await calculator.displayValue()).toBe('42');
  });

  it('All Clear mengosongkan hasil menjadi 0 @regression', async () => {
    await calculator.pressSequence([calculator.digit(9), calculator.digit(8)]);
    await expect(await calculator.displayValue()).toBe('98');
    await calculator.clear().click();
    await expect(await calculator.displayValue()).toBe('0');
  });
});
