import { Component, inject } from '@angular/core';
import { Modal } from '../../components/modal/modal';
import { ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-empresas',
  imports: [Modal, ReactiveFormsModule],
  templateUrl: './empresas.html',
  styleUrl: './empresas.scss'
})
export class Empresas {
  showModal = false;
  fb = inject(UntypedFormBuilder);

  form = this.fb.group({
    razao_social: [],
    cnpj: [],
    municipio: [],
    tributacao: [],
    anexo1: [],
    anexo2: [],
    anexo3: [],
    anexo4: [],
    anexo5: [],
  });

  openModal() {
    this.showModal = true;
  }

  submit() {
    console.log(this.form.value);
    
  }
}
