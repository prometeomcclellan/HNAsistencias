import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { alabanzasList } from 'src/app/environments/arrays';
import { ToastService } from 'src/app/services/toast.service';
import { Prefijos } from 'src/app/environments/prefijos';


@Component({
  selector: 'app-alabanzas',
  templateUrl: './alabanzas.page.html',
  styleUrls: ['./alabanzas.page.scss'],
})
export class AlabanzasPage implements OnInit {
  alabanzasList = alabanzasList

  @ViewChildren("horizontalVideo") horizontalDivs?: QueryList<any>
  @ViewChild('horizontalSwiper') horizontalSwiperRef: ElementRef | undefined;
  horizontalCurrentIndex = 0;  alabanzas: any = [];  serieNombre: any;  series: any;
  serieDuracion: any;  selectedIndex: number = 0; prefijoAlabanzas = Prefijos[0].prefijoAlabanzas;
  listaAlabanzas: any = []; urlBase = Prefijos[0].urlBase;
  
  constructor(private navCtrl: NavController, private route:ActivatedRoute, private router: Router,
    private toaster:ToastService) { }

  ngOnInit() {
    console.log('Alabanzas '+alabanzasList[0].artistName);
    console.dir(alabanzasList[0].artistMaterials)
    this.listaAlabanzas = alabanzasList[0].artistMaterials
  }

  goBack() {
    this.navCtrl.back();
  }

  horizontalSlideChangeCall() {
    const prevIndex = this.horizontalSwiperRef?.nativeElement.swiper.previousIndex;
    const newIndex = this.horizontalSwiperRef?.nativeElement.swiper.activeIndex;
    this.horizontalCurrentIndex = this.horizontalSwiperRef?.nativeElement.swiper.activeIndex;
    this.horizontalDivs?.map((div: any) => {
      if (div.nativeElement.id == `horizontalVideo${prevIndex}`) {
        div?.nativeElement.pause();
      }
      if (div.nativeElement.id == `horizontalVideo${newIndex}`) {
        div?.nativeElement.play();
      }
    });
  }

  openYoutube(){
    window.open('https://youtu.be/qnUPYwdho8Y?si=ULv-K15D1x-GFWl_');
  }

  handleSeries(action:number, index:number){
    this.alabanzas = [];
    let chapters:any = [];

    /*
    this.serieNombre = this.series[index].nombre;
    this.serieDuracion = this.series[index].lapse;
    this.selectedIndex = index;

    chapters = this.series[index].artistMaterials;

    for (let index = 0; index < chapters.length; index++) {
      const element = chapters[index];
      this.alabanzas.push(
        {
          videoUrl: element.videoUrl,
          searchTag: element.searchTag,
          etiqueta: element.etiqueta,
          name: element.name
        }
      )
    }
    */
  }

}
