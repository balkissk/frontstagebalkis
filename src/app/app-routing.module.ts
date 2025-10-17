import { NgModule } from '@angular/core';
import { RouterModule, Routes, PreloadAllModules } from '@angular/router'; // ✅ ajout de PreloadAllModules
import { HeaderfooterComponent } from "./headerfooter/headerfooter.component";
import { HomeComponent } from "./home/home.component";
import { LoginComponent } from "./auth/login/login.component";
import { VoyagesComponent } from "./voyages/voyages.component";
import { PaimentComponent } from "./paiment/paiment.component";
import { ProfilComponent } from "./profil/profil.component";

const routes: Routes = [
  {
    path: 'acceuil',
    component: HeaderfooterComponent,
    children: [
      { path: '', component: HomeComponent }
    ]
  },
  { path: 'login', component: LoginComponent },
  { path: 'voyages', component: VoyagesComponent },
  { path: 'paiment', component: PaimentComponent },
  { path: 'profil', component: ProfilComponent },
  { path: '', redirectTo: 'acceuil', pathMatch: 'full' },
  { path: '**', redirectTo: 'acceuil' }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: PreloadAllModules, // ✅ active le préchargement global
      scrollPositionRestoration: 'enabled',  // ✅ garde la position du scroll quand on revient
      anchorScrolling: 'enabled'             // ✅ permet le scroll fluide vers les ancres (#id)
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
