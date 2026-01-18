import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicModule } from '@ionic/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TaskService } from './core/services/task.service';
import { CategoryService } from './core/services/category.service';

import{  FormsModule} from '@angular/forms';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideRemoteConfig, getRemoteConfig } from '@angular/fire/remote-config';
import { environment } from 'src/environments/environment';

// Ensure environment.firebase is a valid FirebaseOptions object
// It should contain: apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId, etc.



@NgModule({
  declarations: [
    AppComponent
  ],
 // entryComponents: [],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
     FormsModule,
    AppRoutingModule,
 
    
  ],
  providers: [
    TaskService,
    CategoryService,
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideRemoteConfig(() => getRemoteConfig())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }