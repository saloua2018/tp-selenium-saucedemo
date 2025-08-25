import {By} from 'selenium-webdriver';
import {buildDriver, login, DEFAULT_TIMEOUT_MS} from './utils.js';

const creds = { username: 'standard_user', password: 'secret_sauce' };

(async () => {
  const driver = await buildDriver();
  try {
    await login(driver, creds);
    const nameEls = await driver.findElements(By.css('.inventory_item_name'));
    const names = [];
    for (const el of nameEls) {
      const txt = (await el.getText()).trim();
      names.push(txt);
    }
    console.log('Produits disponibles (%d):', names.length);
    names.forEach((n, i) => console.log(`${i+1}. ${n}`));
    if (names.length !== 6) {
      console.warn('⚠️ Attention: attendu 6 produits, récupéré', names.length);
      console.warn('Debug =>', JSON.stringify(names, null, 2));
    }
  } catch (e) {
    console.error('Erreur:', e);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
