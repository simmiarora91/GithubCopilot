import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { CustomerSearchComponent } from './components/customer-search/customer-search.component';
import { CustomerFormComponent } from './components/customer-form/customer-form.component';
import { EmploymentFormComponent } from './components/employment-form/employment-form.component';
import { LoanApplicationComponent } from './components/loan-application/loan-application.component';
import { LoanHistoryComponent } from './components/loan-history/loan-history.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'customer-search', component: CustomerSearchComponent },
  { path: 'customer-form', component: CustomerFormComponent },
  { path: 'employment-form/:customerId', component: EmploymentFormComponent },
  { path: 'loan-application/:customerId', component: LoanApplicationComponent },
  { path: 'loan-history/:customerId', component: LoanHistoryComponent },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    CustomerSearchComponent,
    CustomerFormComponent,
    EmploymentFormComponent,
    LoanApplicationComponent,
    LoanHistoryComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
