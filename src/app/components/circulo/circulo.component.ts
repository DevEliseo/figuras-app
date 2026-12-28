import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Circulo } from '../../modelo/figuras';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [CommonModule, FormsModule],
})
export class CirculoComponent {
  radioStr: string = '';
  resultado: string = '';

  calcularPerimetro():void {
    const radio = parseFloat(this.radioStr);
    if (!isNaN(radio) && radio > 0) {
      const circulo = new Circulo(radio);
      const perimetro = circulo.calcularPerimetro();
      this.resultado = `El perímetro es ${perimetro.toFixed(2)} cm`;
    } else {
      this.resultado = 'Por favor, ingrese un valor válido mayor a 0.';
    }
  }
}
