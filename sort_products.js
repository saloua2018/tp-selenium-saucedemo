import {By, until, Key} from 'selenium-webdriver';
import {buildDriver, login, DEFAULT_TIMEOUT_MS} from './utils.js';

const creds = { username: 'standard_user', password: 'secret_sauce' };

(async () => {
  const driver = await buildDriver();
  try {
    await login(driver, creds);

    // Appliquer le tri Price (low to high)
    const select = await driver.findElement(By.css('select.product_sort_container'));
    await select.click();
    // La valeur pour "Price (low to high)" est "lohi"
    await select.findElement(By.css('option[value="lohi"]')).click();

    // Attendre que l'ordre se mette à jour (petite attente sur le DOM)
    await driver.sleep(500);

    // Récupérer les 3 produits les moins chers dans l'ordre actuel
    const items = await driver.findElements(By.css('.inventory_list .inventory_item'));
    const top3 = items.slice(0, 3);

    const result = [];
    for (const item of top3) {
      const name = await item.findElement(By.css('.inventory_item_name')).getText();
      const priceText = await item.findElement(By.css('.inventory_item_price')).getText(); // ex: $7.99
      result.push({ name, price: priceText });
    }

    console.log('3 produits les moins chers (après tri Price low to high):');
    for (const {name, price} of result) {
      console.log(`- ${name} — ${price}`);
    }
  } catch (e) {
    console.error('Erreur:', e);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
