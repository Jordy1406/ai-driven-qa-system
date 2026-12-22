import { catalog } from '../../screens/CatalogScreen';
import { login } from '../../screens/LoginScreen';
import { menu } from '../../screens/MenuScreen';

// Khusus iOS: validasi form login tampil sebagai dialog alert (di Android: teks inline).
// Teks "Username is required" diamati langsung di simulator (My Demo App iOS 2.4.0), tanpa mengetik (tanpa keyboard).
describe('Login iOS', () => {
  it('login tanpa username -> dialog "Username is required" @regression', async () => {
    await catalog.waitUntilLoaded();
    await menu.openLogin();
    await login.waitUntilLoaded();
    await login.loginButton.click();
    await expect(login.usernameError).toBeDisplayed();
    await expect(login.usernameError).toHaveText('Username is required');
    await login.alertOk.click();
    await expect(login.usernameError).not.toBeDisplayed();
  });
});
