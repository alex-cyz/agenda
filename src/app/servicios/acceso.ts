import { Preferences } from '@capacitor/preferences';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import { timeout, catchError, EMPTY } from 'rxjs';

@Injectable ({providedIn: 'root'})
export class AccesoServicio
{
  server="http://localhost/XD/persona.php"

  constructor(private http: HttpClient, public toastCtrl:ToastController){}

  postData(body: any)
  {
    const headers= new HttpHeaders({'Content-Type': 'application/json'})
    return this.http
      .post(this.server, JSON.stringify(body),{headers})
      .pipe(
        timeout(8000),
        catchError(()=>{
          this.mostrarMensaje('No se pudo conectar con el servidor')
          return EMPTY
        })
      )
  }

  async crearSesion(id:string, valor:string)
  {
    await Preferences.set({key: id, value:valor})
  }

  async obtenerSesion(id:string)
  {
    return (await Preferences.get({key:id})).value
  }

  async cerrarSesion()
  {
    await Preferences.clear()
  }

  async mostrarMensaje(texto: string)
  {
    const t= await this.toastCtrl.create({
      message:texto,
      duration:3000,
      position:'top'
    })
    await t.present()
  }
}