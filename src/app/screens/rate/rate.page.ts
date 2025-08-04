import { NavController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { Keyboard } from '@capacitor/keyboard';
import * as $ from 'jquery';

@Component({
  selector: 'app-rate',
  templateUrl: './rate.page.html',
  styleUrls: ['./rate.page.scss'],
})
export class RatePage implements OnInit {

  constructor(private navCtrl:NavController) { }

  
  ngOnInit() {
    let noTextContainer = document.getElementsByClassName('no-text');
    Keyboard.addListener('keyboardDidShow', info => {
      $('#qualifyButton').fadeOut();

      for (let index = 0; index < noTextContainer.length; index++) {
        const element = noTextContainer[index];
        $('.no-text').eq(index).fadeOut();
        $('#confirmSend').fadeIn();
        
      }

      $('#qualifyText textarea').attr('rows', 20);
    });
    Keyboard.addListener('keyboardDidHide', () => {
      $('#qualifyButton').fadeIn();
      $('#confirmSend').fadeOut();

      for (let index = 0; index < noTextContainer.length; index++) {
        const element = noTextContainer[index];
        $('.no-text').eq(index).fadeIn();
      }

      $('#qualifyText textarea').attr('rows', 6);
    });
  }

  confirmSend(){
    console.log('Confirmado')
  }

  sendQualify(){
    const jsonQualify = {
      eventId: 0,
      status: 0,
      userId: 0
    }
  }

  qualifyButtonControll(){

  }

  goBack() {
    this.navCtrl.back();
  }

}
