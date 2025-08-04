import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { environment } from 'src/environments/environment';
import { User } from '../interfaces/user';
import { BehaviorSubject, from, Observable, of } from 'rxjs';
import { tap, switchMap } from 'rxjs/operators';

const ACCESS_TOKEN_KEY = 'MY_ACCESS_CODE' //this change maybe later
const USER_DATA = 'MY_USER_DATA' // CHANGE LATER TOO
const PUSH_TOKEN = 'MY_PUSH_TOKEN'// the value is generate by onesignal is send when login

@Injectable({
    providedIn: 'root'
  })

export class Api {
    currentAccessToken:any;
    currentUser: User | undefined;
    urlRequest:string | undefined;
    whiteList=[`${environment.api_url}/Login/Autenticacion`] 
    isAuthenticated: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    apiUrl = environment.api_url;

    constructor(private http: HttpClient, private router: Router){
        localStorage.setItem('apiUrl', this.apiUrl);
        this.loadToken();
    }

    async loadToken(){
        const token=  await Preferences.get({key: ACCESS_TOKEN_KEY}); // maybe need use JSON.parse
        const user = await Preferences.get({key: USER_DATA});// this is the local variable user
        if(token && token.value && user && user.value){
          this.currentAccessToken= token.value;
          this.currentUser = JSON.parse(user.value);
          this.isAuthenticated.next(true);
          this.router.navigateByUrl('/home', { replaceUrl: true });
        }else{
          this.isAuthenticated.next(false);
          this.router.navigateByUrl('/', { replaceUrl: true });
        }
      }


      login(): Observable<any> {
        let jsonAuth = {
            "User": "edwyn.mcclellan@porsalud.net",
            "Password": "12345"
          }
        return this.http.post(`${this.apiUrl}/Login/Autenticacion`, jsonAuth).pipe(
            switchMap(( res:any ) => {
            console.log(res[0], 'los datos');
            this.currentAccessToken = res[0].Token;
            this.currentUser = res[0];
            const storeAccess = Preferences.set({key: ACCESS_TOKEN_KEY, value: res[0].Token});
            const userData = Preferences.set({key: USER_DATA, value: JSON.stringify(res[0])});
            return from(Promise.all([storeAccess, userData]));
          }),
          tap((_: any) => {
            this.isAuthenticated.next(true);
          })
        )
      }

}
