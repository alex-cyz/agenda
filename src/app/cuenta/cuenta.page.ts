import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular/lazy';

@Component({
  selector: 'app-cuenta',
  templateUrl: './cuenta.page.html',
  styleUrls: ['./cuenta.page.scss'],
  standalone: false,
})
export class CuentaPage implements OnInit {

  txtcedula: string = '';
  txtnombre: string = '';
  txtapellido: string = '';
  txtcorreo: string = '';
  txtclave: string = '';

  constructor(public modalCtrl: ModalController) { }

  ngOnInit() {
  }

  cancelar()
  {
    this.modalCtrl.dismiss();
  }

}
