import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TrianguloEscaleno } from '../../modelo/figuras';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [CommonModule, FormsModule],
})

export class TrianguloComponent {
  ladoAStr: string = '';
  ladoBStr: string = '';
  ladoCStr: string = '';
  resultado: string = '';

  calcularPerimetro():void {
    const ladoA = parseFloat(this.ladoAStr);
    const ladoB = parseFloat(this.ladoBStr);
    const ladoC = parseFloat(this.ladoCStr);

    if (!isNaN(ladoA) && !isNaN(ladoB) && !isNaN(ladoC) && ladoA > 0 && ladoB > 0 && ladoC > 0) {
      const triangulo = new TrianguloEscaleno( ladoA, ladoB, ladoC);
      const perimetro = triangulo.calcularPerimetro();
      this.resultado = `El perímetro es ${perimetro.toFixed(2)} cm`;
    } else {
      this.resultado = 'Por favor, ingrese tres lados válidos mayores a 0.';
    }
  }
}
