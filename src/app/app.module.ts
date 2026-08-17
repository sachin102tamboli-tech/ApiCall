import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { HttpClientModule} from '@angular/common/http';
import { ProductComponent } from './shared/component/product/product.component';
import { ProdDashboardComponent } from './shared/component/prod-dashboard/prod-dashboard.component';
@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    ProdDashboardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
