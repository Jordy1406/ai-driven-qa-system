import { calculator } from '../../screens/CalculatorScreen';

describe('Calculator macOS', () => {
  it('2 + 3 = 5 @smoke', async () => {
    await calculator.pressSequence([calculator.two, calculator.add, calculator.three, calculator.equals]);
    await expect(calculator.display).toHaveText(expect.stringContaining('5'));
  });
});
