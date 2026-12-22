/** Bundles the private workspace packages, which only export TypeScript source or JSON. */
export default {
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  target: 'es2022',
  // The relative pattern follows the imports inside those packages.
  dts: { resolve: [/^@samakaka-sdk\//, /^\.{1,2}\//] },
  noExternal: [/^@samakaka-sdk\//],
  clean: true,
};
