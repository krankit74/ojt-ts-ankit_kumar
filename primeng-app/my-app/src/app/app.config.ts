import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};

import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

// Inside your providers array:
providePrimeNG({
    theme: { preset: Aura }
})

import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'button-demo',
    templateUrl: './app.component.html',

    imports: [ButtonModule]
})
export class ButtonDemo {}