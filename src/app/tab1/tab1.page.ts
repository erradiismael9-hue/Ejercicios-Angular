import { Component } from '@angular/core';
// 1. Aquí he incluido todos los componentes de la Home, la lista y el nuevo ProgressBar
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonGrid, IonRow, IonCol, IonButton, IonIcon, 
  IonItem, IonList, IonLabel, IonListHeader, 
  IonProgressBar 
} from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';

// 2. Importamos los iconos necesarios
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  // 3. Registramos todos los componentes en el array de imports
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonGrid, IonRow, IonCol, IonButton, IonIcon, 
    IonItem, IonList, IonLabel, IonListHeader, 
    IonProgressBar,
    ExploreContainerComponent
  ],
})
export class Tab1Page {
  constructor() {
    // 4. Registramos el icono "add" para que se vea en el botón de Nueva Tarea
    addIcons({ add });
  }
}