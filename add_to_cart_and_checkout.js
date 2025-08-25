import {By, until} from 'selenium-webdriver';
import {buildDriver, login} from './utils.js';

const creds = { username: 'standard_user', password: 'secret_sauce' };
const TIMEOUT = 30000;

async function waitUrlContains(driver, part, timeout = TIMEOUT) {
  await driver.wait(async () => (await driver.getCurrentUrl()).includes(part), timeout, `URL ne contient pas ${part}`);
}

(async () => {
  const driver = await buildDriver();
  try {
    console.log('1) Connexion...');
    await login(driver, creds);
    await waitUrlContains(driver, 'inventory.html');

    console.log('2) Ajout de 2 produits au panier...');
    const addButtons = await driver.findElements(By.css('.inventory_item button.btn_inventory'));
    if (addButtons.length < 2) throw new Error('Moins de 2 boutons Add to cart trouvés');
    await addButtons[0].click();
    await addButtons[1].click();

    console.log('3) Ouverture du panier...');
    const cartBtn = await driver.findElement(By.css('.shopping_cart_link'));
    try { await cartBtn.click(); } catch {}
    try { await waitUrlContains(driver, 'cart.html', 8000); } catch {
      try {
        const el = await driver.findElement(By.css('.shopping_cart_link'));
        await driver.executeScript('arguments[0].click();', el);
        await waitUrlContains(driver, 'cart.html', 8000);
      } catch {
        await driver.get('https://www.saucedemo.com/cart.html');
        await waitUrlContains(driver, 'cart.html', 8000);
      }
    }
    await driver.wait(until.elementLocated(By.css('.cart_list')), TIMEOUT);

    console.log('4) Checkout...');
    await driver.findElement(By.css('button[data-test="checkout"]')).click();
    // Attendre l'URL de l'étape 1 + le premier champ
    await waitUrlContains(driver, 'checkout-step-one', TIMEOUT);
    await driver.wait(until.elementLocated(By.css('input[data-test="firstName"]')), TIMEOUT);

    console.log('5) Remplissage du formulaire...');
    await driver.findElement(By.css('input[data-test="firstName"]')).sendKeys('Test');
    await driver.findElement(By.css('input[data-test="lastName"]')).sendKeys('User');
    await driver.findElement(By.css('input[data-test="postalCode"]')).sendKeys('75001');
    await driver.findElement(By.css('input[data-test="continue"]')).click();

    console.log('6) Page Overview -> Finish...');
    await waitUrlContains(driver, 'checkout-step-two', TIMEOUT);
    await driver.wait(until.elementLocated(By.css('button[data-test="finish"]')), TIMEOUT);
    await driver.findElement(By.css('button[data-test="finish"]')).click();

    console.log('7) Vérification du message final...');
    await waitUrlContains(driver, 'checkout-complete', TIMEOUT);
    const headerEl = await driver.wait(until.elementLocated(By.css('.complete-header')), TIMEOUT);
    const text = (await headerEl.getText()).trim();
    if (text.toUpperCase().includes('THANK YOU FOR YOUR ORDER')) {
      console.log('✅ Message affiché :', text);
    } else {
      console.error('❌ Message inattendu :', text);
      process.exitCode = 2;
    }
  } catch (e) {
    console.error('Erreur:', e);
    process.exitCode = 1;
  } finally {
    await driver.quit();
  }
})();
