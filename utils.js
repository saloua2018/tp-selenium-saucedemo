import {Builder, By, until} from 'selenium-webdriver';
import { Options } from 'selenium-webdriver/chrome.js';

export async function buildDriver() {
  const options = new Options();
  if (process.env.HEADLESS === '1' || process.env.HEADLESS === 'true') {
    options.addArguments('--headless=new');
  }
  // Flags utiles sous Windows headless
  options.addArguments(
    '--window-size=1280,1000',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--no-sandbox',
    '--disable-features=VizDisplayCompositor'
  );
  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();
  return driver;
}

export const DEFAULT_TIMEOUT_MS = 20000;

export async function login(driver, {username, password}) {
  await driver.get('https://www.saucedemo.com/');
  await driver.wait(until.elementLocated(By.css('input[data-test="username"]')), DEFAULT_TIMEOUT_MS);
  await driver.findElement(By.css('input[data-test="username"]')).sendKeys(username);
  await driver.findElement(By.css('input[data-test="password"]')).sendKeys(password);
  await driver.findElement(By.css('input[data-test="login-button"]')).click();
  await driver.wait(until.elementLocated(By.css('.inventory_list')), DEFAULT_TIMEOUT_MS);
}
