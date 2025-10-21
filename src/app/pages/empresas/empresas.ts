import { Component } from '@angular/core';
import { Modal } from '../../components/modal/modal';

@Component({
  selector: 'app-empresas',
  imports: [Modal],
  templateUrl: './empresas.html',
  styleUrl: './empresas.scss'
})
export class Empresas {
  showModal = false;

  openModal() {
    this.showModal = true;
  }

  confirm() {}
}
