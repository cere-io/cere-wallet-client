# Cere wallet client application

- [Release Notes](./CHANGELOG.md)
- [Project structure](./STRUCTURE.md)

## Optional Polygon funding

Set `REACT_APP_POLYGON_USDC_FUNDING=bitpont` at build time to add a separate FAQ on the receive screen. This is off by default. It requires Polygon mainnet and the built-in native USDC contract. The links open Bitpont without an address or amount. Bitpont can earn route fees. The wallet does not start a transaction or change providers.

## Quick start

1. Install dependencies:

```bash
nvm exec npm i
```

2. Copy ENV file:

```bash
cp .env.dev .env
```

3. Run the app:

```bash
nvm exec npm start
```

4. Build the project in prod mode:

```bash
nvm exec npm run build
```

## Auto tests

1. Build the application bundle

```bash
nvm exec npm run build
```

2. Run tests

```bash
nvm exec npm test # headless
nvm exec npm start --workspace @cere-wallet-tests/wdio # in browser
```

3. Generate and open report

```bash
npm run test:report
```

## Simulation

1. Build the application bundle

```bash
nvm exec npm run build
```

2. Run simulation

```bash
nvm exec npm test -- --suite=simulation --maxInstances=5 --multi-run=10 # headless
nvm exec npm start --workspace @cere-wallet-tests/wdio -- --suite=simulation --maxInstances=5 --multi-run=10 # in browser
```

3. Generate and open report

```bash
npm run test:report
```
