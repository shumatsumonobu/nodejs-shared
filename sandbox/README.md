# sandbox

Directory for verifying the local build.

## Usage

```bash
cd sandbox
npm install

# Run ESM test
node test-esm.mjs

# Run CJS test
node test-cjs.cjs
```

## Expected output

```
ESM import OK
{ platform: 'mobile', osName: 'Android', osVersion: 13, browserName: 'Chrome' }
```

```
CJS require OK
{ platform: 'mobile', osName: 'Android', osVersion: 13, browserName: 'Chrome' }
```
