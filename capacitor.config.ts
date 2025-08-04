import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.asistencias.hn',
  appName: 'Asistencia Ficohsa Seguros',
  webDir: 'www',
  plugins: {
    GoogleAuth: {
      scopes: ['profile', 'email'],
      serverClientId: '711142395581-3t3ctv3f32a1a4s13r8n3tpcpfi31n2r.apps.googleusercontent.com',
      forceCodeForRefreshToken: true,
    },
  },
  server: {
    androidScheme: 'https'
  }
};

export default config;
