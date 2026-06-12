import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';
import { ApiModule, Configuration } from './openapi-client';
import { provideToastr } from 'ngx-toastr';

import { authInterceptor } from './interceptors/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideHttpClient(
      withInterceptors([authInterceptor])
    ),

    provideAnimations(),

    provideToastr({
      positionClass: 'toast-bottom-right',
    }),

    importProvidersFrom(
      ApiModule.forRoot(() => {
        return new Configuration({
          basePath: 'https://294.cyrotech.ch'
        });
      })
    )
  ]
};
