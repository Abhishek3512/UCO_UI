import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { LoginComponent } from './login/login.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing-module';
import { RouterModule, Routes} from '@angular/router';
import { provideHttpClient  } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MatSortModule } from '@angular/material/sort';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator'; 
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { HomeComponent } from './home.component/home.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatTabsModule} from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { HeaderComponent } from './header.component/header.component';  
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { FormxContainerComponent } from './Report/formx-container.component/formx-container.component';
import { FormviiiContainerComponent } from './Report/formviii-container/formviii-container';
import { LiquidityReturnComponent } from './Report/liquidity-return.component/liquidity-return.component';



const routes: Routes = [
  { path: '', component: HomeComponent },
  // { path: 'report/:id', component: FormxContainerComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HomeComponent,
    FormxContainerComponent,
    HeaderComponent,
    FormviiiContainerComponent,
    LiquidityReturnComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    MatMenuModule,
    MatIconModule,
    MatTabsModule,
    MatButtonModule,
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatProgressBarModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatIconModule,
    RouterModule,   
    MatTableModule,
    MatPaginatorModule,    
    AppRoutingModule,
    RouterModule.forRoot(routes),
    MatFormFieldModule, 
    MatSortModule,
    FormsModule, 
    MatSelectModule,
    MatCheckboxModule,
    

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
