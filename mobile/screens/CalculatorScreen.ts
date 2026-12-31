/**
 * Screen Object untuk Calculator bawaan macOS (Appium Mac2).
 * Locator diverifikasi 2026-12-25 dari page source (macOS 26.6): setiap tombol punya
 * accessibility identifier bahasa Inggris (One, Two, Add, Equals, AllClear, ...),
 * dan hasil tampil di satu-satunya StaticText di dalam ScrollView `StandardInputView`.
 */
const button = (identifier: string) => $(`~${identifier}`);

const DIGIT_IDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'] as const;

export class CalculatorScreen {
  digit = (n: number) => () => button(DIGIT_IDS[n]);
  two = () => button('Two');
  three = () => button('Three');
  add = () => button('Add');
  subtract = () => button('Subtract');
  multiply = () => button('Multiply');
  equals = () => button('Equals');
  // Tombol AC berubah jadi "C" (identifier `Clear`) begitu ada angka di layar
  clear = () => $('-ios predicate string:elementType == 9 AND identifier IN {"AllClear", "Clear"}');

  get display() {
    return $('~StandardInputView').$('-ios class chain:**/XCUIElementTypeStaticText');
  }

  /** Nilai layar tanpa karakter arah teks (U+200E) yang disisipkan Calculator. */
  async displayValue(): Promise<string> {
    const raw = await this.display.getAttribute('value');
    return (raw ?? '').replace(/[\u200e\u200f]/g, '').trim();
  }

  async pressSequence(steps: Array<() => ReturnType<typeof $>>) {
    for (const step of steps) await step().click();
  }
}

export const calculator = new CalculatorScreen();
