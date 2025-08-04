import { ApiService } from 'src/app/services/api.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { notificationsList, messagesList } from 'src/app/environments/arrays';
import * as $ from 'jquery';
import { finalize } from 'rxjs';
import { alert } from 'ionicons/icons';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
})
export class NotificationsPage implements OnInit {

  notificationsSelected = true;
  notificationsList = notificationsList
  messagesList = messagesList
  notificaciones:any = [];  origen: any;  misNotificaciones: any = [];
  isLoading: boolean = false; supportAgentIcon:any='../../assets/img/asistencia.svg';
  myChats:any = []; chatsFilter:any = [];
  atenciones: any = [];

  constructor(private router: Router, private navCtrl: NavController, private route:ActivatedRoute,
    private api:ApiService) { 
    this.origen = localStorage.getItem('origen');
    console.log('El origen es '+this.origen);

    let notificaciones:any = localStorage.getItem('misNotificaciones');
    //this.misNotificaciones = JSON.parse(notificaciones);
  }

  ngOnInit() {


    setTimeout(() => {
      this.getNotificaciones();
      this.getChats();

      
      
      if (this.origen == '2') {
        $('.notification-button').eq(1).click();    
      }
    }, 1000);
    
  }

  goTo(screen: any) {
    this.router.navigateByUrl(screen);
  }

  goChatMessage(idAtencion:any, origen: any) {
    console.log(idAtencion);
    localStorage.setItem('chatIdAtencion', idAtencion);
    localStorage.setItem('origen', origen.toString());
    this.router.navigateByUrl('message');
  }

  goChat(idAtencion:any){
    console.log(idAtencion);
    localStorage.setItem('chatIdAtencion', idAtencion);
    this.goTo('message');
  }

  goBack() {
    this.navCtrl.back();
  }

  readNotification(index:any, idAtencion:any){
    console.log(index+', '+idAtencion);
    localStorage.setItem('idAtencion', idAtencion);
    $('.linea-notificacion').eq(index).attr('style', 'color:gray;overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1;');

    //this.api.ActualizarEstadoNotificacion(idAtencion, 2);
  }

  async getNotificaciones() {
    this.isLoading = true;
    if (this.api.currentUser) {
      this.api.MisAtenciones(this.api.currentUser.ProveedorAgenteId).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        (res) => {
          let estasAtenciones: any;
          estasAtenciones = res; 
          
          for (let index = 0; index < estasAtenciones.length; index++) {
            const element = estasAtenciones[index];
            this.api.ObtenerNotificacionesAgenteProveedor(element.IdAtencion).pipe(
              finalize(async () => {
              })
            ).subscribe(
              async (res) => {
                console.log('Esto va a notificaciones ');
                console.dir(res[0]);
                this.misNotificaciones.push(res[0]);
              }
            )

            if (index == (estasAtenciones.length-1)) {
              console.log('El arreglo de notificaciones ');
              console.dir(this.misNotificaciones);
              localStorage.setItem('misNotificaciones', JSON.stringify(this.misNotificaciones));
            }
          }
          
          
        },
        async (res) => {}
      )
    }
    
  }

  async getChats() {
    let lasAtenciones:any = localStorage.getItem('atenciones');
    this.atenciones = JSON.parse(lasAtenciones);
    this.isLoading = true;
    if (this.api.currentUser) {

      console.log('Atenciones para este proveedor');
      console.dir(this.atenciones);

      for (let index = 0; index < this.atenciones.length; index++) {
        const element = this.atenciones[index];
        let atencionId = element.IdAtencion;

        this.api.ObtenerChatsAtencionProveedor(atencionId).pipe(
          finalize(async () => {
            this.isLoading = false;
          })
        ).subscribe(
          (res) => {
            console.log('Los chats de la atención '+atencionId);
            console.dir(res);

            if (res.length>0) {
              this.myChats = res;

              for (let indexChat = 0; indexChat < this.myChats.length; indexChat++) {
                const elementChat = this.myChats[indexChat];
                if (indexChat==(this.myChats.length-1)) {
                  this.chatsFilter.push(elementChat);

                  setTimeout(() => {
                    console.log('chatsFilter');
                    console.dir(this.chatsFilter);
                  }, 1000);
                }
              }
            }
            /*
            this.myChats.push(element);

            if (index == (atenciones.length-1)) {
              this.chatsFilter.push(element);
              
            }
            */
          },
          (error) => [
            console.log('No hay para la atencion '+atencionId)
          ]
        )
      }
      /*
      this.api.ObtenerChatsProveedor(this.api.currentUser.ProveedorAgenteId).pipe(
        finalize(async () => {
          this.isLoading = false;
        })
      ).subscribe(
        (res) => {
          this.myChats = res[0];
          console.log('Mis chats ');
          console.dir(this.myChats);

          for (let index = 0; index < res.length; index++) {
            const element = res[index];
            let diAtencion = element.chatAtencionId;


            //this.chatsFilter.push(element.chatAtencionId)
          }
          
        },
        async (res) => {}
      )

      */
    }
    
  }

  handleNewChat(){
    $('#atencionesSelect').click();
  }

  selectAtencion(event:any){
    let miAtencion = event.detail.value;
    console.log(miAtencion)

    this.goChatMessage(miAtencion, 1);
    /*
    this.api.ObtenerChatsAtencionProveedor(miAtencion).pipe(
      finalize(async () => {
        this.isLoading = false;
      })
    ).subscribe(
      (res) => {
        console.log('Hay chats? ');
        console.dir(res);
      },
      (error) => {
        console.log('No hay mano')
      }
    )
*/


  }

}
