
import { chapterssList, listadoDeSeries } from './../../environments/arrays';
import { Benefits, Planes } from './../../environments/plan';
import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ScreenOrientation } from '@ionic-native/screen-orientation/ngx';
import { Network, ConnectionStatus } from '@capacitor/network';
import { ToastService } from 'src/app/services/toast.service';
import { bannerSliderList, citiesList, foodList, transportList, masList, seriesList } from 'src/app/environments/arrays';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { Prefijos } from 'src/app/environments/prefijos';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import * as $ from 'jquery';
import { IonFab } from '@ionic/angular';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit {
  @ViewChild('profileOptionsButton', { static: false }) fab!: ElementRef<HTMLIonFabElement>;
  
  @ViewChild('swiper') swiperRef: ElementRef | undefined;
  isHome:boolean=true;
isCity:boolean=false;
isevent:boolean=false;
isActivity:boolean=false;
isSport:boolean=false;
isNightlife:boolean=false;
isEntertainment:boolean=false;
hasLoaded:boolean=false;
urlBase = Prefijos[0].urlBase;
urlBaseSeptuple = Prefijos[0].urlBaseSeptuple;
  @ViewChild('modalComments') modalComments: ElementRef | undefined;
  @ViewChildren("horizontalVideo") divs?: QueryList<any>

  @ViewChildren("horizontalVideo") horizontalDivs?: QueryList<any>
  @ViewChild('horizontalSwiper') horizontalSwiperRef: ElementRef | undefined;
  @ViewChild('horizontalVideo') horizontalVideo: HTMLVideoElement | undefined;

  horizontalCurrentIndex = 0;
  bannerSliderList = bannerSliderList
  transportList = transportList
  citiesList = citiesList
  foodList = foodList
  masList = masList
  planes = Planes
  beneficios = Benefits
  series = seriesList
  chapters = chapterssList
  chapterssList = chapterssList
  listadoDeSeries = listadoDeSeries

  public results:any = []; public resultados:any = []; networkStatus:ConnectionStatus | undefined; search = '';
  currentBannerIndex=0; toastMessage:string=""; isResult:boolean=false; isRegistered:boolean=false; isAuthenticated:boolean=false;
  beneficiosX: any = []; isSearch:boolean=false;  series1:any = [];  capitulos: any = [];  selectedIndex: number = 0;  serieNombre: any;
  serieDuracion: any;  serieUrlName: any;  urlPrueba: string = ''; volume: number = 0.5; // Valor inicial del volumen
  
  countInterval: any; timeCount:number = 0; conteoDeTiempo:any;  seguimientos: any = [];  idSeguimiento: any;
  hours: number = 0;  minutes: number = 0;  seconds: number = 0;  timerInterval: number | undefined;
  routePointCount:number=0;  isOutOfLimit: boolean=false;  segundos: number = 0;  limite: number = 0;

  constructor(private so: ScreenOrientation, private toaster:ToastService,
    private router: Router,    private route: ActivatedRoute) { 
      
      

    this.so.lock(this.so.ORIENTATIONS.PORTRAIT_PRIMARY);
    console.log('Here screenlock');

    this.urlBase = Prefijos[0].urlBase;

    console.log('urlBase '+this.urlBase+seriesList[0].videoUrl);

    this.chapters = [];
    //this.results = chapterssList
    

    
    for (let index = 0; index < this.series.length; index++) {
      const element = this.series[index];
      //this.results.push(element);
      //this.resultados.push(element);
    }
    
   /*
    for (let index = 0; index < this.masList.length; index++) {
      const element = this.masList[index];
      this.results.push(element);
      this.resultados.push(element);
    }

    for (let index = 0; index < this.transportList.length; index++) {
      const element = this.transportList[index];
      this.results.push(element);
      this.resultados.push(element);
    }
    */

    console.log('results array');
    console.dir(this.results);

    if(Network){
      Network.getStatus().then((status) =>{
        this.networkStatus = status;
        console.log("Estado de red ");
        console.dir(this.networkStatus);

        if (this.networkStatus.connected==true) {
          this.toastMessage = "Estás conectado =)";
        }else{
          this.toastMessage = "Estás desconectado ='( ";
        }
        //this.toaster.presentToastErrorConexion(this.toastMessage, 'bottom', 'network');
      })
    }
    Network.addListener("networkStatusChange", status=>{
      this.networkStatus=status;
      console.log("Estado de red ");
      console.dir(this.networkStatus);
      if (this.networkStatus.connected==true) {
        this.toastMessage = "Estás conectado =)";
      }else{
        this.toastMessage = "Estás desconectado ='( ";
      }
      //this.toaster.presentToastErrorConexion(this.toastMessage, 'bottom', 'network');
    })
  }

  ngAfterViewInit() {
    this.divs?.map((div: any) => {
      if (div.nativeElement.id == `horizontalVideo0`) {
        div?.nativeElement.play();
        this.series[0].isPlay = true;
      }
    });
  }

  ngOnInit() {

    

    this.handleSeries(1, 0);
    this.getCapitulos();
    
    setTimeout(() => {
      let daVideo = document.getElementsByTagName('video')[0];
      //this.changeVolume(daVideo);

      this.marcarSerieActual(0);

      this.getVideoDuration(daVideo.src);
    }, 1000);

  }

  changeVolume(video: any) {
    video.volume = this.volume;
  }

  handleDownloadNO(index:any){
    alert(index);
    $('.video-download').eq(index) //.click();
  }

  handleDownload(index:any, url:any) {
    const a = document.getElementsByTagName('a')[index]; //.createElement('a')
    a.href = url
    a.download = url.split('/').pop()
    a.click()
  }

  getVideoDuration(videoUrl: string) {
    const fileInputVs = (document.getElementById("fileInputVs0") as HTMLInputElement).files;

    // Aquí puedes obtener la duración del video
    const videoElement = document.createElement('video'); //.createElement('video');
    videoElement.src = videoUrl;
    videoElement.onloadedmetadata = () => {
      const duration = videoElement.duration;
      console.log('Duración del video:', duration);
    };
  }

  marcarSerieActual(position:number){
    this.chapters = [];
    let seriesContainer = document.getElementsByClassName('serie-item');

    for (let index = 0; index < seriesContainer.length; index++) {
      const element = seriesContainer[index];
      $('.serie-item').eq(index).attr('style', 'color: black;');

      if (index == (seriesContainer.length-1)) {
        $('.serie-item').eq(position).attr('style', 'color: #ff9800;');
        this.serieNombre = listadoDeSeries[position].serieNombre;
      }
    }

    for (let index = 0; index < chapterssList.length; index++) {
      const element = chapterssList[index];
      let positionDb = element.serieId;

      if (position == positionDb) {
        this.chapters.push(element);
      }

      if (index == (chapterssList.length-1)) {
        //this.serieDuracion = 30*this.chapters.length;
        let minutos = 30*this.chapters.length;
        let segundos = minutos * 60;
        this.serieDuracion = this.ToTime(segundos);
      }
    }
    
  }

  updateDisplay(): void {
    this.conteoDeTiempo = 
      `${this.hours.toString().padStart(2, '0')}:${this.minutes.toString().padStart(2, '0')}:${this.seconds.toString().padStart(2, '0')}`;
    //console.log('Tiempo transcurrido : '+this.conteoDeTiempo);
  }

  ToTime = (segundos:any) => {
    let resultado:any = '';
    const minutos = Math.floor(segundos / 60)
    const segundos_restantes = segundos - (minutos * 60)
    const horas = Math.floor(minutos / 60)
    const minutos_restantes = minutos - (horas * 60)

    if (minutos_restantes > 0) {
      resultado = horas + ' horas, ' + minutos_restantes + ' minutos ';
    }else{
      resultado = horas + ' horas ';
    }
     
    return (resultado);
  }

  openUrl(){
    window.open(this.urlPrueba)
  }

  getCapitulos(){
    //alert('Voy')
    console.log('getCapitulos');
    //return this.series[index].capitulos[0];
    this.serieUrlName = this.series[0].serieUrl;
    this.series1 = this.series[0].capitulos;

    console.dir(this.series1)

    this.urlPrueba = this.urlBase + this.serieUrlName + this.series1[0].videoUrl;

    console.log(this.urlBase + this.serieUrlName + this.series1[0].videoUrl)
    //return this.series1;
  }

  getCapitulosNo(index: any){
    console.log('getCapitulos');
    return this.series[index].capitulos[0];
    /*
    console.dir(seriesList);
    for (let index = 0; index < seriesList.length; index++) {
      const element = seriesList[index];
      console.dir(element.capitulos);
      return element.capitulos;
    }
    */
  }

  getBenefits(index: number){
    //alert(index)
    //return this.beneficios[index]  || [];
    /*
    for (let indexB = 0; indexB < Benefits.length; indexB++) {
      const elementB = Benefits[indexB];
      if (elementB == index) {
        return elementB;
      }
    }
    */
    
  }

  dataSets = [
    [{ name: 'Benefit A1' }, { name: 'Benefit A2' }],
    [{ name: 'Benefit B1' }, { name: 'Benefit B2' }],
  ];

  getBenefitsNo(index: number) {
    return this.dataSets[index] || [];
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

  verifyUser(){
    let registered : any;
    if (localStorage.getItem('isRegistered')) {
      registered = localStorage.getItem('isRegistered');
       this.isRegistered = (/true/).test(registered);
       //alert(this.isRegisteder+' isRegisteder en search')
    }
    
    
    let authenticated : any;
    if (localStorage.getItem('isAuthenticated')) {
      authenticated = localStorage.getItem('isAuthenticated');
       this.isAuthenticated = (/true/).test(authenticated);
       //alert(this.isAuthenticated)
       if (this.isAuthenticated === false) {
        this.goLogin();
       }else{

       }
       //alert(this.isAuthenticated+' isAuthenticated en search')
    }
  }
  

  slideChangeCall(){
    this.currentBannerIndex = this.swiperRef?.nativeElement.swiper.activeIndex;
  }

  handleInput(event:any) {
    this.results = chapterssList
    const query = event.target.value.toLowerCase();
    //console.log(query)

    this.results = chapterssList.filter((d: { searchTag: string; }) => d.searchTag.toLowerCase().indexOf(query) > -1);

    console.dir(this.results)

    if (this.results.length == 1) {
      setTimeout(() => {
        this.goResults(this.results[0].capituloId, this.results[0].serieId);
      }, 1000);
    }
    /*
    if (query == '' || query == null) {
      $('.result-container').eq(0).fadeOut('slow');
    }else{

      //alert(query=='plan')
      if (query=='plan' || query=='planes') {
        this.goTo('planes', '00');
        //$('.result-container').eq(0).fadeOut('slow');
        //$('.result-container').eq(1).fadeIn('slow');
        //alert(query)  

        setTimeout(() => {
          this.hideSlider();
        }, 1200);
        
      }else{
        this.results = this.resultados.filter((d: { searchTag: string; }) => d.searchTag.toLowerCase().indexOf(query) > -1);
        $('.result-container').eq(1).fadeOut('slow');
        $('.result-container').eq(0).fadeIn('slow');
      }
    }
    */
    
  }

  goTo(screen: any, index:any) {
    //alert(index)
    this.router.navigateByUrl(screen+"?id=00");
  }

  goProfile(screen: any, index:any) {
    //alert(index)
    this.router.navigateByUrl(screen+"?id=00");
  }

  goCity(cityName:any, cityId:any){
    localStorage.setItem('cityName', cityName);
    this.router.navigateByUrl("city?id="+cityId)
  }

  goResults(chapterId:number, seriesId:number){

    this.router.navigateByUrl("search-result?chapterId="+chapterId+'&seriesId='+seriesId);
  }

  goMore(moreName:any, moreId:any){
    localStorage.setItem('moreName', moreName);
    this.router.navigateByUrl("more?id="+moreId)
  }

  goLogin(){
    this.router.navigateByUrl("login")
  }

  goTransportation(transportName:any, transportId:any){
    localStorage.setItem('transportName', transportName);
    this.router.navigateByUrl("transportation?id="+transportId)
  }

  validateSearch(event: any){
    console.log(event.target.value)
  }

  hideSlider(){
    this.isResult = true;
    let masContainer = document.getElementsByClassName('scroll-container');

    $("#bannerSlider").fadeOut('slow');
    this.isSearch = true;
    for (let index = 0; index < masContainer.length; index++) {
      $('.scroll-container').eq(index).fadeOut('slow');
    }

    $('#ele').fadeOut('slow');
    $('#resultado').fadeIn('slow');
  }

  showSlider(){
    
    this.isResult = false;
    let masContainer = document.getElementsByClassName('scroll-container');

    $("#bannerSlider").fadeIn('slow');
    this.isSearch = false;
    for (let index = 0; index < masContainer.length; index++) {
      $('.scroll-container').eq(index).fadeIn('slow');
    }
    $('#ele').fadeIn('slow');
    $('#resultado').fadeOut('slow');
  }

  openProfileOptions() {
    const fabElement = this.fab.nativeElement;
    fabElement.activated = !fabElement.activated;
  }

  handleSeries(action:number, index:number){
    this.capitulos = [];
    let chapterss:any = [];

    console.log('Capitulos nuevo ');
    console.dir(this.chapters)

    this.serieNombre = this.series[index].nombre;
    this.serieDuracion = this.series[index].lapse;
    this.selectedIndex = index;

    chapterss = this.series[index].capitulos;

    for (let index = 0; index < chapterss.length; index++) {
      const element = chapterss[index];
      this.capitulos.push(
        {
          videoUrl: element.videoUrl,
          searchTag: element.searchTag,
          etiqueta: element.etiqueta,
          name: element.name
        }
      )
    }

    setTimeout(() => {
      //this.capitulos = this.series[index].capitulos;
      //console.dir(this.capitulos);  

      
    }, 3000);
    


    

    if (action == 1) {
      //$('#horizontalSwiper').fadeOut('xslow');  
    }else{
      //$('#horizontalSwiper').fadeIn();
    }
    
  }

  scrollToElement() {
    $('#ele').animate({scrollTop:60}, 3000);
  }
}
