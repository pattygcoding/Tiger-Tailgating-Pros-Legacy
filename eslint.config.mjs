import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextVitals,
  {
    ignores: ['.next/**', 'out/**', 'node_modules/**'],
  },
  {
    rules: {
      // Relaxed: keep lint useful without failing on legacy unused identifiers.
      'no-unused-vars': 'warn',
      // This app intentionally uses plain <img> (external CDN) and Google Fonts <link> tags.
      '@next/next/no-img-element': 'off',
      '@next/next/no-page-custom-font': 'off',
    },
  },
];

export default config;

