import { Component, OnInit } from '@angular/core';
import { AccesoServicio } from '../servicios/acceso';
import { NavController } from '@ionic/angular/nav-controller';
import { ModalController } from '@ionic/angular/lazy';
import { CuentaPage } from '../cuenta/cuenta.page';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  txtusuario: string = '';
  txtclave: string = '';

  constructor(
    public servicio: AccesoServicio,
    public navCtrl: NavController,
    public modalCtrl: ModalController
  ) {}

  loggin()
  {
    const datos = {
      accion: 'loggin',
      usuario: this.txtusuario,
      clave: this.txtclave
    }

    this.servicio.postData(datos).subscribe((res: any) => {
      if(res.estado)
      {
        this.servicio.crearSesion('cod_persona', res.codigo)
        this.navCtrl.navigateRoot('/menu')
      }
      else
      {
        this.servicio.mostrarMensaje(res.mensaje)
      }
    })
  }

  async crearCuenta()
  {
    const modal = await this.modalCtrl.create({
      component: CuentaPage
    });

    await modal.present();
  }

}