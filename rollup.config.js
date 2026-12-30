import typescript from 'rollup-plugin-typescript2'

import pkg from './package.json'

export default {
    input: 'src/index.tsx',
    output: [
      {
        file: pkg.main,
        format: 'cjs',
        exports: 'named',
        sourcemap: true,
        strict: false
      }
    ],
    plugins: [
      typescript({ include: ['*.ts', '*.tsx', '**/*.ts', '**/*.tsx'] })
    ],
    external: ['react', 'react-dom']
  }