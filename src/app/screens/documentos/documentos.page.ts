import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { sundaySchool, documentosMEG } from 'src/app/environments/arrays';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-documentos',
  templateUrl: './documentos.page.html',
  styleUrls: ['./documentos.page.scss'],
})
export class DocumentosPage implements OnInit {
  documentosMEG = documentosMEG
  constructor(private navCtrl: NavController, private route:ActivatedRoute, private router: Router,
    private toaster:ToastService) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }
}
