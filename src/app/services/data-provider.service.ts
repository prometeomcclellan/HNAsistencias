import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataProviderService {
  private data: any;
  constructor() { }

  set(value: any) {
    this.data = value;
  }

  get() {
    const temp = this.data;
    this.data = null; // opcional: limpiar después de leer
    return temp;
  }
  
}
