/**
 * Screen Object untuk Calculator bawaan macOS (Appium Mac2).
 * TODO(Fase 4): cek identifier tombol di Appium Inspector (session Mac2), lalu sesuaikan.
 * Mac2 mendukung predicate string iOS-style: -ios predicate string:...
 */
const button = (label: string) =>
  $(`-ios predicate string:elementType == 12 AND (identifier == "${label}" OR title == "${label}")`);

export class CalculatorScreen {
  // Kandidat identifier; nama sebenarnya bisa beda per versi macOS
  two = () => button('Two');
  three = () => button('Three');
  add = () => button('Add');
  equals = () => button('Equals');
  clear = () => button('All Clear');

  get display() {
    // Hasil perhitungan biasanya StaticText terakhir di jendela
    return $('-ios class chain:**/XCUIElementTypeStaticText[-1]');
  }

  async pressSequence(steps: Array<() => ReturnType<typeof $>>) {
    for (const step of steps) await step().click();
  }
}

export const calculator = new CalculatorScreen();
