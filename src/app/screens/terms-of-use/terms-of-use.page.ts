import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { terminosDeUso, termsAndConditions } from 'src/app/environments/legal.service';
import * as $ from 'jquery';

@Component({
  selector: 'app-terms-of-use',
  templateUrl: './terms-of-use.page.html',
  styleUrls: ['./terms-of-use.page.scss'],
})
export class TermsOfUsePage implements OnInit {

  terms = termsAndConditions;
  termsOfUseList = terminosDeUso;  results: any = [];  resultados: any = []; isSearch:boolean=false; isFocused:boolean = false;
  termsAndConditions=termsAndConditions[0];  terminosYcondiciones = termsAndConditions[0].law;
  /*
  termsOfUseList=[
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
    'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
  ]

  */

  constructor(private navCtrl: NavController) {
    this.results = this.terms;
    this.resultados = this.terms;
    for (let index = 0; index < this.termsOfUseList.length; index++) {
      const element = this.termsOfUseList[index];
      //this.results.push(element);
      //this.resultados.push(element);
    }
    $('.searchbar-cancel-button').eq(0).attr('style', 'color:#7da1c4');
   }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  handleInput(event:any) {
    let filtrador:any=[];
    const query = event.target.value?.toLowerCase().trim();

  if (!query) {
    this.results = this.terms; // mostrar todo si vacío
      return;
    }

    this.results = this.terms[0].law.filter(law =>
      law.searchTags?.some(tagObj =>
        tagObj.tag.toLowerCase().includes(query)
      )
    );
    
  }



  openSearchbar(){
    $('#lawToolbar').fadeOut('slow');
    $('#searchLaw').fadeIn();
    setTimeout(() => {
      $('#resultsSearchLaw').find("input").focus();
      this.isFocused = true;
    }, 600);
  }

  onCancel(event: any) {
    this.results = [];
    this.resultados = [];

    

    console.log('Botón Cancelar presionado', event);
    $('#lawToolbar').fadeIn();
    $('#searchLaw').fadeOut('slow');
    setTimeout(() => {
      $('#resultsSearchLaw').find("input").focusout();
      this.isFocused = false;

      for (let index = 0; index < this.termsOfUseList.length; index++) {
        const element = this.termsOfUseList[index];
        this.results.push(element);
        this.resultados.push(element);
      }
    }, 600);

    // Realiza las acciones necesarias, como limpiar datos o cerrar el modal.
  }

  hideSlider(){
    
  }

  showSlider(){
    this.isFocused = false;
  }
  
  onFocus() {
    this.isFocused = true;
  }

  validateSearch(event:any){
    //alert('Hey')
    let word = event.detail.value;
    console.log(word);
  }

  some(){
    //alert('voy')
  }

  onInputChange(event: any) {
    const value = event.target.value;
    console.log("Input value:", value+', conteo : '+value.length);

    if (value.length == 0) {
      this.results = [];
      this.resultados = [];
      for (let index = 0; index < this.termsOfUseList.length; index++) {
        const element = this.termsOfUseList[index];
        this.results.push(element);
        this.resultados.push(element);
      }
    }
  }
  

}
