import { alert } from 'ionicons/icons';
import { ApiService } from 'src/app/services/api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent, NavController, Platform } from '@ionic/angular';
import { finalize } from 'rxjs';
import * as $ from 'jquery';
import { initMessage, responses } from 'src/app/interfaces/variables';

@Component({
  selector: 'app-message',
  templateUrl: './message.page.html',
  styleUrls: ['./message.page.scss'],
})
export class MessagePage implements OnInit {
  @ViewChild('textArea') textArea: any;
  @ViewChild(IonContent) content: IonContent | undefined;
  newMsg = ''; idAtencion:any; isLoading:boolean=false; currentUserPhoto:any= this.api.currentUser?.Foto;
  platform: any; currentUser:any = []; miChat:any=[];

  messagesList = [
    {
      id: '1',
      message: 'Hello',
      time: '9:35 AM',
      isSender: false,
    },
    {
      id: '2',
      message: 'Hi',
      time: '9:36 AM',
      isSender: true,
      isSeen: true,
    },
    {
      id: '3',
      message: 'How are you? Tell me more about your issue and I may help',
      time: '9:38 AM',
      isSender: false,
    },
    {
      id: '4',
      message: 'I\'m fine.How are you?',
      time: '9:38 AM',
      isSender: true,
      isSeen: false,
    },
  ]
  origen: any;

  constructor(private navCtrl: NavController, private plt: Platform, private api:ApiService) {
    this.platform = plt; this.idAtencion = localStorage.getItem('chatIdAtencion');
    let usuarioActual:any = localStorage.getItem('currentUser');
    this.currentUser = JSON.parse(usuarioActual);
    this.currentUserPhoto =  this.currentUser.Foto;//this.api.currentUser?.Foto;
    console.log('Mi foto '+ this.currentUserPhoto);
  }

  ngOnInit() {
    this.getChat(this.idAtencion);
  }

  goBack() {
    this.navCtrl.back()
  }

  getChat(idAtencion:any){
    this.api.ObtenerChatsAtencionProveedor(idAtencion).pipe(
      finalize(async () => {
        this.isLoading = false;
      })
    ).subscribe(
      (res) => {
        console.log('Los chats de la atención '+idAtencion);
        console.dir(res);
        this.miChat = res;
        setTimeout(() => {
          //this.scrollToElement();
        }, 1300);
      },
      (error) => {
        console.log('Por acá hubo un error con la atención '+idAtencion);
        this.chatNow(0, initMessage+this.idAtencion+'?', 5);
      }
    )
  }

  sendMessage(textMessage: any, tipo:number){
    console.log(textMessage)
    let now = new Date().toLocaleString();
    //let ahora = now.split(', ')[1];

    let dMoment = new Date().toISOString();
    let ahora = new Date().toLocaleString();

    this.miChat.push(
      {
        chatUserId : this.currentUser.ProveedorAgenteId,
        chatMessage: textMessage,
        chatStamp: dMoment,
        chatAtencionId: this.idAtencion,
        chatFecha: ahora.split(', ')[0],
        chatHora: ahora.split(', ')[1],
        chatRefTipoServicioId: 5,
        chatStatus: 0
      }
    )

    this.chatNow(this.currentUser.ProveedorAgenteId, textMessage, 5);
  }


  chatNow(userId: number, textMessage: any, tipo: number | undefined){
    let dMoment = new Date().toISOString();
    let ahora = new Date().toLocaleString();
    let usuarioId:any;

    if (userId == 0) {}else{userId = this.currentUser.ProveedorAgenteId;}
    let jsonChat = {
      chatUserId : userId,
      chatMessage: textMessage,
      chatStamp: dMoment,
      chatAtencionId: this.idAtencion,
      chatFecha: ahora.split(', ')[0],
      chatHora: ahora.split(', ')[1],
      chatRefTipoServicioId: 5,
      chatStatus: 0
    }

    //this.scrollToElement();

    console.log('Insertar ');
    console.dir(jsonChat)
    
    this.api.InsertarLogChatProveedor(jsonChat).pipe(
      finalize(async () => {console.log('un chat')})
    ).subscribe(
      async (res) => {
        console.log('chats');
        console.dir(res);
        if (userId != 0) {
          let respuesta = responses[this.randomIntFromInterval(0, (responses.length-1))].text;
          setTimeout(() => {
            this.miChat.push(
              {
                chatUserId : 0,
                chatMessage: respuesta,
                chatStamp: dMoment,
                chatAtencionId: this.idAtencion,
                chatFecha: ahora.split(', ')[0],
                chatHora: ahora.split(', ')[1],
                chatRefTipoServicioId: 5,
                chatStatus: 0
              }
            )
            
            this.chatNow(0, respuesta, 5);   
            ////this.scrollToElement();         
          }, this.randomTimer(1,3));
          

        }
      }
    )
    
  }

  scrollToElement() {
    console.log('Im gonna scroll')
    $('#ele').animate({scrollTop:6000}, 3000);
  }

  randomIntFromInterval(min: number, max: number) { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min)
  }

  randomTimer(min: number, max: number) { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min) * 1000
  }

  renderMessage(){
    //this.icono = emojis[0].emojiUrl;
    //this.elMensaje = '<ion-icon style="font-size: 2rem;" [src]="'+this.icono+'"></ion-icon>'
  }
  

  addMessage() {
    if (this.newMsg) {
      let date = Date();
      let hour = (new Date(date)).getHours();
      let minute = (new Date(date)).getMinutes();
      let AmPm = hour >= 12 ? 'PM' : 'AM';
      let finalhour = hour > 12 ? (hour - 12) : hour;

      const newMessage = {
        id: (this.messagesList.length + 1).toString(),
        message: this.newMsg,
        time: `${finalhour}:${minute} ${AmPm}`,
        isSender: true,
        isSeen: false,
      }

      this.messagesList.push(newMessage);
      this.newMsg = '';
      setTimeout(() => {
        this.content?.scrollToBottom(500)
      });
      this.textArea.setFocus();
    }
  }

}
