import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderfooterComponent } from './headerfooter/headerfooter.component';
import { HomeComponent } from './home/home.component';

import { AuthComponent } from './auth/auth.component';
import { LoginComponent } from './auth/login/login.component';
import { VoyagesComponent } from './voyages/voyages.component';
import { VoyageListComponent } from './voyages/voyage-list/voyage-list.component';
import { VoyageCardComponent } from './voyages/voyage-card/voyage-card.component';
import { VoyageDetailComponent } from './voyages/voyage-detail/voyage-detail.component';

import { PaimentComponent } from './paiment/paiment.component';
import { PaimentFormComponent } from './paiment/paiment-form/paiment-form.component';
import { PaimentStatutsComponent } from './paiment/paiment-statuts/paiment-statuts.component';
import { ProfilComponent } from './profil/profil.component';
import {FormsModule} from "@angular/forms";
import { ModelComponent } from './pages/model/model.component';
import { RegionFilterPipe } from './pipes/region-filter.pipe';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HeaderfooterComponent,
    HomeComponent,

    AuthComponent,
    LoginComponent,
    VoyagesComponent,
    VoyageListComponent,
    VoyageCardComponent,
    VoyageDetailComponent,

    PaimentComponent,
    PaimentFormComponent,
    PaimentStatutsComponent,
    ProfilComponent,
    ModelComponent,
    RegionFilterPipe,


  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
