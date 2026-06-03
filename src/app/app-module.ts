import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FinancialInstitution } from './components/financial-institution/financial-institution';
import { FinancialInstitutionService } from './services/financial-institution-service';

@NgModule({
  declarations: [
    App,
    FinancialInstitution
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    FinancialInstitutionService
  ],
  bootstrap: [App]
})
export class AppModule { }
