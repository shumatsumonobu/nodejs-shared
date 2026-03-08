import typescript from 'rollup-plugin-typescript2';
import terser from '@rollup/plugin-terser';
import json from '@rollup/plugin-json';
import commonjs from '@rollup/plugin-commonjs';
import {nodeResolve} from '@rollup/plugin-node-resolve';
import builtins from 'builtin-modules'
import pkg from './package.json' assert {type: "json"};

export default {
  // Exclude Node.js built-ins and sharp (sharp uses native binaries that cannot be bundled).
  external: [
    ...builtins,
    'sharp',
  ],

  input: './src/index.ts',

  plugins: [
    // Compile TypeScript and emit declaration files to the directory specified in tsconfig.
    typescript({
      tsconfigDefaults: {compilerOptions: {}},
      tsconfig: 'tsconfig.json',
      tsconfigOverride: {compilerOptions: {}},
      useTsconfigDeclarationDir: true,
    }),

    // Minify output.
    terser(),

    // Allow importing JSON files.
    json(),

    // Convert CommonJS dependencies to ES modules.
    commonjs(),

    // Resolve node_modules imports.
    nodeResolve({
      mainFields: ['module', 'main'],
    }),
  ],

  // Output both ESM and CJS formats, using paths from package.json.
  output: [
    {
      format: 'esm',
      file: pkg.module,
    }, {
      format: 'cjs',
      file: pkg.main,
    },
  ],
}
