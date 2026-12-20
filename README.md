# OpenRentKit

A small, dependency-free JavaScript toolkit for shared rentals in India.
[Open the demo](https://adssmd.github.io/OpenRentKit/) or download the repository and open index.html locally. No account, analytics, database or build step. The demo does not send form values to a server. Check print settings before sharing a receipt.

## Use the API

Use Node.js 18+ or load rent.js in a classic browser script and access OpenRentKit.
Amounts go in as rupees (prefer decimal strings) and come out as integer paise.

```js
const kit = require('./rent.js');
kit.rent('15000', 12, 30);             // 600000 paise
kit.electricity(1200, 1330, '8.50', 0); // 110500 paise
kit.deposit('10000', '11000');          // -100000 paise still owed
kit.split('100', 3);                    // [3334, 3333, 3333]
```

Rent uses occupied days divided by calendar month length (28–31), rounded half up. Calculate each month separately. Electricity uses whole meter readings and a flat rate plus a fixed charge. Slabs and meter rollovers are outside scope. Equal splits assign extra paise in order to up to 100 people. Invalid inputs throw RangeError. The receipt uses the browser print dialog and does not verify payment.

## Test and contribute

Run `node --test rent.test.js`. For UI changes, open index.html, check each tab, then print a fictional receipt to PDF. Please report bugs with synthetic values and the expected result. Never post tenant data. Pull requests should include a regression test for calculation changes.

MIT licensed. See LICENSE.
