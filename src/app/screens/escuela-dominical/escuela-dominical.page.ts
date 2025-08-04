import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { ToastService } from 'src/app/services/toast.service';
import { sundaySchool, documentosMEG } from 'src/app/environments/arrays';

@Component({
  selector: 'app-escuela-dominical',
  templateUrl: './escuela-dominical.page.html',
  styleUrls: ['./escuela-dominical.page.scss'],
})
export class EscuelaDominicalPage implements OnInit {

  escuelaDominical = sundaySchool
  documentosMEG = documentosMEG
  constructor(private navCtrl: NavController, private route:ActivatedRoute, private router: Router,
    private toaster:ToastService) { 

    }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

}
