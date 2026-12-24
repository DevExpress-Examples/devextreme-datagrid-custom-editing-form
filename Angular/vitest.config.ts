import { defineConfig } from 'vitest/config';

export default defineConfig({
  logLevel: 'error',
  test: {
    server: {
      deps: {
        inline: [/devextreme/],
      },
    },
  },
});
