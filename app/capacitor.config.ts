import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.readchamp.demo',
  appName: 'ReadChamp',
  webDir: 'dist',
  backgroundColor: '#FBF7F0',
  plugins: {
    SystemBars: {
      // Edge-to-edge webview; inset sizes arrive as --safe-area-inset-* CSS variables.
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
      style: 'LIGHT',
    },
  },
};

export default config;
