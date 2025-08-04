import { Router, ActivatedRoute, Route } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { NavController, Platform } from '@ionic/angular';
import { Client, profileSettings } from 'src/app/environments/clients';
import { ToastService } from 'src/app/services/toast.service';
import { NativeSettings, AndroidSettings, IOSSettings } from 'capacitor-native-settings';
import { options } from 'ionicons/icons';

@Component({
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.page.html',
  styleUrls: ['./profile-settings.page.scss'],
})
export class ProfileSettingsPage implements OnInit {

  privacySwitch=profileSettings[0].toggleOption;
  messageSwitch=profileSettings[1].toggleOption;
  profileSettings = profileSettings;

  // Variables del arreglo de usuario entrante 
  currentUser:any=[];  idUsuario: any;  id:number | undefined;  videoUrl:any;  profilePicture:any;  postLikes:any;  isLike: boolean=false;
  postComments:any;  postUserName:any;  postDescription:any;  postSongName:any;  postSongImage:any;  isPlay: boolean=true;  clientTikTok:any;
  clientFollowers:any | undefined;  clientFollowing:any | undefined;  clientLocation:any;  clientLatitude:number | undefined;  
  clientlongitude:number | undefined;  store: any; isIOS:boolean=true;  daStore: string;
  constructor(private navCtrl: NavController, private route: ActivatedRoute, private toaster:ToastService,
    private router:Router, private platform:Platform
  ) {
    console.log('Aja')

    this.isIOS = this.platform.is('ios');

    if (this.isIOS == true) {
      this.daStore = 'Appstore';  
    }else{
      this.daStore = 'Playstore';
    }
    

    this.route.queryParams.subscribe(params => {
      this.idUsuario = params["id"];
      for (let index = 0; index < Client.length; index++) {
        const element = Client[index];
        if (element.id = this.idUsuario) {
          this.currentUser = element;
          this.profilePicture = element.profilePicture;
          this.postUserName = element.name;
          this.postLikes = element.postLikes;
          this.clientFollowers = element.clientFollowers.toString();
          this.clientFollowing = element.clientFollowing.toString();
          console.log('Este es el usuario');
          console.dir(this.currentUser)
        }
      }
    });
   }

  ngOnInit() {
    setTimeout(() => {
      this.privacySwitch=profileSettings[0].toggleOption;
      this.messageSwitch=profileSettings[1].toggleOption;

    //alert(this.privacySwitch+', '+this.messageSwitch)  
    }, 600);
    
  }

  ionViewDidEnter(){
  }

  goBack() {
    this.navCtrl.back();
  }

  appUpdate(type:any){
    if (type  == 2) {
      this.store = 'https://testportal.porsalud.net/Outer/AppRepositorio/HELP/Clientes/HELP.apk';  
      window.open(this.store, '_system', 'location=yes');
    }
    if (type  == 1) {
      this.toaster.presentToastNoButtons('Muy pronto disponible en '+this.daStore, 'top', 'primary');
    }
  }

  goPermissions(){

    if (this.platform.is('ios')) {
      NativeSettings.openIOS(
        {
          option: IOSSettings.App,
        }
      );
    }else{
      NativeSettings.openAndroid({
        option: AndroidSettings.ApplicationDetails,
      });
    }
    
    
  }

recoveryPassword(){
  this.router.navigateByUrl('auth/recovery');
  }

}
