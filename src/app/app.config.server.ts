import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    // serverRoutes was previously provided here but
    // `provideServerRouting` no longer exists in current
    // Angular. Routing is handled automatically during SSR.
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
