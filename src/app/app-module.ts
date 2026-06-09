import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FinancialInstitutionComponent } from './components/financial-institution-component/financial-institution-component';
import { FinancialInstitutionService } from './services/financial-institution-service';
// import { FinancialInstitution } from './models/financial-institution';
import { DxButtonModule, DxLoadPanelModule } from 'devextreme-angular';
import { DxDataGridModule } from 'devextreme-angular';
import { CustomStore } from 'devextreme/common/data';
import { BankingInstituteComponent } from './components/banking-institute.component/banking-institute.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    FinancialInstitutionComponent,
    BankingInstituteComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DxButtonModule,
    DxDataGridModule,
    HttpClientModule,
    DxLoadPanelModule

    // FinancialInstitution
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    FinancialInstitutionService
  ],
  bootstrap: [App]
})
export class AppModule { }
