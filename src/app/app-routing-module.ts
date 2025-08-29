import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home.component/home.component';
import { FormxContainerComponent } from './Report/formx-container.component/formx-container.component';
import { FormviiiContainerComponent } from './Report/formviii-container/formviii-container';
import { LiquidityReturnComponent } from './Report/liquidity-return.component/liquidity-return.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'report/formx', component: FormxContainerComponent },
  { path: 'report/formviii', component: FormviiiContainerComponent},
  { path: 'report/liquidityReturn', component: LiquidityReturnComponent},

  // { path: 'report/raq', component: RAQComponent },
  // { path: 'report/suspecious', component: SuspiciousComponent }  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
