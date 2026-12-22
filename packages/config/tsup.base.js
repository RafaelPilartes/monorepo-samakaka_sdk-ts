/** Bundles the private workspace packages, which only export TypeScript source or JSON. */
export default {
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  target: 'es2022',
  dts: { resolve: [/^@samakaka-sdk\//] },
  noExternal: [/^@samakaka-sdk\//],
  clean: true,
};
