import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton,
  IonItem, IonSelect, IonSelectOption, IonSpinner, IonCard, IonCardHeader, 
  IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonLabel 
} from '@ionic/angular/standalone';
import { ClimaService } from '../../services/clima.service';
import { Pais, PAISES, ClimaUI } from '../../models/clima.model';

@Component({
  selector: 'app-clima',
  templateUrl: './clima.page.html',
  styleUrls: ['./clima.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton,
    IonItem, IonSelect, IonSelectOption, IonSpinner, IonCard, IonCardHeader, 
    IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonLabel
  ]
})
export class ClimaPage {
  private climaService = inject(ClimaService);

  paises: Pais[] = PAISES;
  paisSeleccionado: Pais | null = null;
  climaData: ClimaUI | null = null;
  cargando: boolean = false;

  onPaisChange(event: any) {
    this.paisSeleccionado = event.detail.value;
    if (this.paisSeleccionado) {
      this.consultarClima(this.paisSeleccionado);
    }
  }

  consultarClima(pais: Pais) {
    this.cargando = true;
    this.climaData = null;

    this.climaService.obtenerClima(pais).subscribe({
      next: (data) => {
        this.climaData = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error consultando el clima:', err);
        this.cargando = false;
      }
    });
  }
}