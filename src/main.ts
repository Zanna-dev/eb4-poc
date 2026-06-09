// import { platformBrowser } from '@angular/platform-browser';
// import { AppModule } from './app/app-module';

// platformBrowser().bootstrapModule(AppModule, {
//   ngZoneEventCoalescing: true,
// })
//   .catch(err => console.error(err));
import { platformBrowser } from '@angular/platform-browser';
import config from 'devextreme/core/config';
import { licenseKey } from './devextreme-license';
import { AppModule } from './app/app-module';


// Configure DevExtreme globally
config({
  rtlEnabled: false,
  forceIsoDateParsing: false,
  licenseKey
});

platformBrowser()
  .bootstrapModule(AppModule, { ngZoneEventCoalescing: true })
  .catch(err => console.error(err));