# TP - Selenium (SauceDemo)

Trois scripts Node.js (Selenium WebDriver) pour automatiser un parcours d'achat sur https://www.saucedemo.com

## Pré-requis
- **Node.js** 18+ (recommandé)
- **Google Chrome** installé localement
- Internet ouvert vers saucedemo.com

> À partir de Selenium 4.6+, **Selenium Manager** gère automatiquement le bon ChromeDriver.
> Pas besoin d'installer chromedriver séparément si Chrome est présent.

## Installation
```bash
cd tp-selenium-saucedemo
npm install
```

*(Optionnel)* Exécuter en mode **headless** (sans ouvrir la fenêtre du navigateur) : ajouter la variable d'environnement `HEADLESS=1` avant la commande.

## Identifiants de test
- Username : `standard_user`
- Password : `secret_sauce`

---

## Scripts

### 1) login_and_list_products.js
- Ouvre le site, se connecte et affiche les **6 noms de produits** dans le terminal.

**Lancer :**
```bash
npm run login
# ou
node login_and_list_products.js
```

### 2) add_to_cart_and_checkout.js
- Se connecte, ajoute **2 produits** au panier, effectue le checkout avec :
  - First Name : `Test`
  - Last Name : `User`
  - Postal Code : `75001`
- Termine la commande et **vérifie** que le message `THANK YOU FOR YOUR ORDER` est affiché.

**Lancer :**
```bash
npm run checkout
# ou
node add_to_cart_and_checkout.js
```

### 3) sort_products.js
- Se connecte, applique le tri **Price (low to high)**, récupère et affiche **les 3 produits les moins chers** (nom + prix).

**Lancer :**
```bash
npm run sort
# ou
node sort_products.js
```

---

## Paramètres & trucs utiles
- **HEADLESS=1** pour exécuter sans interface graphique :
  ```bash
  HEADLESS=1 node login_and_list_products.js
  ```
- Les scripts utilisent des **attentes explicites** (WebDriver `until`) pour fiabiliser la synchro.
- Les sélecteurs ciblent les classes/data-test de SauceDemo et ont été choisis pour être stables.

## Ce qui a été difficile / partiellement fait
- **Gestion des drivers** : selon les environnements, Selenium Manager peut nécessiter un Chrome installé et accessible. En cas d'erreur, vérifier la version de Chrome, ou lancer avec un autre navigateur si besoin.
- **Stabilité réseau** : des lenteurs réseau peuvent nécessiter d’augmenter les timeouts (`DEFAULT_TIMEOUT_MS` dans les scripts).
- **Tri/DOM** : l’ordre après tri est récupéré à partir du DOM `.inventory_item`. Si le site évolue, adapter les sélecteurs (`.inventory_item_name`, `.inventory_item_price`, etc.).

---

## Dépannage
- Erreur « Unable to obtain driver for chrome » : assurez-vous que **Google Chrome** est installé. Sinon, installez Chrome ou configurez un autre navigateur (Edge/Firefox) en modifiant la création du driver.
- Test en **headless** dans des CI : veillez à exporter `HEADLESS=1`.

---

© 2025 – TP Selenium SauceDemo
