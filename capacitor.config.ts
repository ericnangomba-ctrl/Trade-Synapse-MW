import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.baaa69fe6df04912bfe242128185b1c2',
  appName: 'Trade Synapse MW',
  webDir: 'dist',
  server: {
    url: 'https://baaa69fe-6df0-4912-bfe2-42128185b1c2.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0
    }
  }
};

export default config;
