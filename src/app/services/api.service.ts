import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { environment, environment_test, helpFilesUrl } from 'src/environments/environment';
import { User } from '../interfaces/user';
import { BehaviorSubject, from, Observable, of } from 'rxjs';
import { tap, switchMap, finalize } from 'rxjs/operators';
import { emptySignature, emptySignatureWhite, firmaDemoAjustador } from '../environments/signatures';
import { ItemsData } from '../environments/predeterminados';
import { appId_Android } from '../interfaces/variables';


const ACCESS_TOKEN_KEY = 'MY_ACCESS_CODE' //this change maybe later
const USER_DATA = 'MY_USER_DATA' // CHANGE LATER TOO
const PUSH_TOKEN = 'MY_PUSH_TOKEN'// the value is generate by onesignal is send when login

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  currentAccessToken:any;
  currentUser: User | undefined;
  urlRequest:string | undefined;
  whiteList=[`${environment.api_url}/LoginFicohsa/Autenticacion`] 
  isAuthenticated: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  //apiUrl = environment.api_url;
  currentAgents: any = [];

  firmaDemoAjustador:any = firmaDemoAjustador
  emptySignature:any= emptySignature
  emptySignatureWhite:any = emptySignatureWhite

//  whiteList=[`${environment_test.api_url}/LoginFicohsa/Autenticacion`]
  apiUrl = environment_test.api_url;  filesUrl = helpFilesUrl.api_url;  filtroAtenciones: any[] | undefined;
  idAtencionInicial: any;  currentRtn: any;  currentSignature: any;  currentCliente: any = [];
  currentUrl: string | undefined;

  constructor(private http: HttpClient, private router: Router){
          localStorage.setItem('apiUrl', this.apiUrl);
          this.loadToken();
      }

      async request(urlRequest:string, data:any){
        const options ={
          url: this.apiUrl+urlRequest,
          headers:{'X-Fake-Header':'Fake-Value'},
          params: data
        }
        console.log(options);
        const response: HttpResponse = await CapacitorHttp.post(options);
      }
  
      async loadToken(){
          const token=  await Preferences.get({key: ACCESS_TOKEN_KEY}); // maybe need use JSON.parse
          const user = await Preferences.get({key: USER_DATA});// this is the local variable user
          if(token && token.value && user && user.value){
            this.currentAccessToken= token.value;
            this.currentUser = JSON.parse(user.value);

            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

            this.isAuthenticated.next(true);
            this.router.navigateByUrl('/home', { replaceUrl: true });
          }else{
            this.isAuthenticated.next(false);
            this.router.navigateByUrl('/', { replaceUrl: true });
          }
        }
  
        login(credentials:any): Observable<any> {
          localStorage.setItem('apiUrl', this.apiUrl+'/LoginFicohsa/Autenticacion');
          this.currentUrl = this.apiUrl+'/LoginFicohsa/Autenticacion';
          return this.http.post(`${this.apiUrl}/LoginFicohsa/Autenticacion`, credentials).pipe(
              switchMap(( Data:any) => {
                console.log('Desde el login ');
                console.dir(Data);
                const storeAccess = Preferences.set({key: ACCESS_TOKEN_KEY, value: Data[0].Token});
                const userData = Preferences.set({key: USER_DATA, value: JSON.stringify(Data[0])});
                this.currentUser = Data[0];
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

                return from(Promise.all([storeAccess, userData]));
            }),
            tap(_ => {
              this.isAuthenticated.next(true);
            })
          )
        }


  // /api/ClienteFicohsa/CRUDdirecciones
  CRUDdirecciones(dataDirecciones:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let direccionData = {
      usuarioId: 0,
      direccion: "string",
      referencia: "string",
      predeterminada: 0,
      latitud: "string",
      longitud: "string",
      fechaCreacion: "2025-05-07T07:50:27.686Z",
      estado: 0,
      parametro: 0,
      idDirecciones: 0,
      RefDireccionesId: 0
    }
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/CRUDdirecciones`,direccionData).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

  // /api/ClienteFicohsa/CRUDAutomoviles
  CRUDAutomoviles(dataAutomoviles:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let autosData = {
      usuarioId: 0,
      marca: "string",
      modelo: "string",
      anio: 0,
      color: "string",
      placa: "string",
      chasis: "string",
      predeterminado: 0,
      refAutomovilId: 0,
      refPlanId: 0,
      estado: 0,
      parametro: 0,
      idAuto_Usuario: 0
    }
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/CRUDAutomoviles`,autosData).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   // /api/ClienteFicohsa/CRUDPolizas
  CRUDPolizas(dataPolizas:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let polizaData = {
      refPlanId: 0,
      refPolizaId: 0,
      refPAPId: 0,
      plan: "string",
      certificado: "string",
      polizaInterna: "string",
      polizaExterna: "string",
      estado: 0,
      lbEstado: "string",
      userId: 0,
      parametro: 0,
      idPoliza_Usuario: 0
    }
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/CRUDPolizas`,polizaData).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   // /api/ClienteFicohsa/ObtenerCategoriasPorServicios
  ObtenerCategoriasPorServicios(dataCategoriaServicio:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let categoriasData = {
      IdCategoria: dataCategoriaServicio.IdCategoria,
      IdPlan: dataCategoriaServicio.IdPlan
    }
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/ObtenerCategoriasPorServicios`,categoriasData).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   // /api/ClienteFicohsa/AgregarAutomovilParaCreate
  AgregarAutomovilParaCreate(dataAutomovil:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let autoData = {
      Atencion: 0,
      Automovil: 0
    }
    
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/AgregarAutomovilParaCreate`,autoData).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }


  async notificarCliente(clientePlayerId:any, nombreProveedor:any) {
 
  const response = await fetch("https://onesignal.com/api/v1/notifications", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Basic z4xjkxhtjuw6m75zypmr6jirj",
  },
  body: JSON.stringify({
    app_id: appId_Android,
    include_player_ids: [clientePlayerId],
    headings: { en: "ASISTENCIAS HN Notificaciones" },
    contents: { en: "Prueba de sistemas desde el app en una notificacidn automática" },
    small_icon: "ic_stat_onesignal_default",
    large_icon: "../../../assets/logos/logo_iso.svg" // opcional
  }),
});

const data = await response.json();
console.log(data);
}


enviarNotificacionX(playerId: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Basic z4xjkxhtjuw6m75zypmr6jirj'
    });

    const body = {
      app_id: appId_Android,
      include_player_ids: [playerId],
      headings: { en: '¡Servicio confirmado!' },
      contents: { en: 'Un proveedor ha aceptado tu solicitud.' },
      small_icon: "ic_stat_onesignal_default",
      large_icon: "../../../assets/logos/logo_iso.svg" // opcional
    };

    return this.http.post('https://onesignal.com/api/v1/notifications', body, { headers }).pipe(
       switchMap(( res: any  ) => {
        //alert('Voy a enviar una notificacion')
        console.log('respuesta de notificacion')
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

// /api/OneSignal/EnviarNotificacion
EnviarNotificacion(subscriptionID: string, titulo:any, mensaje:any, URL:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
   
  let notificacionData = {
      PlayerIds: [
        subscriptionID
      ],
      Titulo: titulo,
      Mensaje: mensaje,
       Url: URL
    }
    

    //alert('Estoy enviando una notificación a '+subscriptionID)
    return this.http.post(`${this.apiUrl}/OneSignalFicohsa/EnviarNotificacion`,notificacionData, {}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
    })
  )
}

   // /api/LoginFicohsa/ActualizarIngresaPasswordOrCorreo
  ActualizarIngresaPasswordOrCorreo(mailpassData:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const mailpassJson = {
      IdUsuario: mailpassData.IdUsuario,
      Password: mailpassData.Password,
      Correo: mailpassData.Correo,
    }
    
    return this.http.post(`${this.apiUrl}/LoginFicohsa/ActualizarIngresaPasswordOrCorreo`,mailpassJson, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }


    // /api/LoginFicohsa/DatosDeChofer
   DatosDeChofer(driverData:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const driverJson = {
      IdUsuario: driverData.IdUsuario,
      EsChofer: driverData.EsChofer,
      IdEmpresaChofer: parseInt(driverData.IdEmpresaChofer),
      TokenEmpresa: driverData.TokenEmpresa,
      NumeroDeUnidad: driverData.NumeroDeUnidad
    }
    
    return this.http.post(`${this.apiUrl}/LoginFicohsa/DatosDeChofer`,driverJson, {}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }
   

   // /api/LoginFicohsa/ActualizarTokenPush
   ActualizarTokenPush(pushData:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const pushJson = {
      IdUsuario: pushData.IdUsuario,
      TokenPush: pushData.TokenPush
    }
    
    //alert('Mi suscripcion desde api '+pushData.TokenPush)
    return this.http.post(`${this.apiUrl}/LoginFicohsa/ActualizarTokenPush`,pushJson, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   // /api/ClienteFicohsa/InsertarCoordenadasAtencionCliente
   InsertarCoordenadasAtencionCliente(coordenadasData:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const coordenadasJson = {
      Latitud: coordenadasData.Latitud,
      Longitud: coordenadasData.Longitud,
      RefAtencionId: coordenadasData.RefAtencionId,
      RefUsuarioId: coordenadasData.RefUsuarioId,
      Tipo: coordenadasData.Tipo,
      Contador: coordenadasData.Contador
    }
    
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/InsertarCoordenadasAtencionCliente`,coordenadasJson, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   // /api/ClienteFicohsa/CancelarAtencion
   CancelarAtencion(cancelacionData:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const cancelacionJson = {
      IdAtencion: cancelacionData.IdAtencion,
      TiempoEspera: cancelacionData.TiempoEspera,
      MotivoCancelacion: cancelacionData.MotivoCancelacion
    }
    
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/CancelarAtencion`,cancelacionJson, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   // /api/ClienteFicohsa/VectorGpsAtencion
   VectorGpsAtencion(coordenadasData:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const coordenadasJson = {
      IdAtencion: coordenadasData.IdAtencion,
      Tipo: coordenadasData.Tipo
    }
    
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/VectorGpsAtencion`,coordenadasJson, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

  // /api/ClienteFicohsa/AgregarViviendaParaCreate
  AgregarViviendaParaCreate(dataVivienda:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let viviendaData = {
      Atencion: 0,
      Vivienda: 0
    }
    
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/AgregarViviendaParaCreate`,viviendaData).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  // /api/ClienteFicohsa/ServiciosPrincipalesFicohsa
  ServiciosPrincipalesFicohsa(idPlan:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/ServiciosPrincipalesFicohsa?IdPlan=${idPlan}`, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }


   // post /api/ClienteFicohsa/ServiciosConCostoFicohsa
   ServiciosConCostoFicohsa(idPlan:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/ServiciosConCostoFicohsa?IdPlan=${idPlan}`, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // /api/ClienteFicohsa/ObtenerCategorias
  ObtenerCategorias(idPlan:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/ObtenerCategorias?IdPlan=${idPlan}`, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // /api/LoginFicohsa/ObtenerTokenPushCliente
   ObtenerTokenPushCliente(IdUsuario:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/LoginFicohsa/ObtenerTokenPushCliente?IdUsuario=${IdUsuario}`, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // /api/ClienteFicohsa/ListadoPais
   ListadoPais(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});

    return this.http.get(`${this.apiUrl}/ClienteFicohsa/ListadoPais`, {headers}).pipe(
       switchMap(( res: any  ) => {
        localStorage.setItem('paisesHelpInit', JSON.stringify(res));

       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // /api/ClienteFicohsa/ListadoDepartamentos
   ListadoDepartamentos(IdPais:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/ListadoDepartamentos?IdPais=${IdPais}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        localStorage.setItem('departamentosHelpInit', JSON.stringify(res));
        console.log("Datos del caché del departamentos : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // /api/ClienteFicohsa/ListadoCiudades
  ListadoCiudades(IdDepartamento:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/ListadoCiudades?IdDepartamento=${IdDepartamento}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        localStorage.setItem('ciudadesHelpInit', JSON.stringify(res));
        console.log("Datos del caché del departamentos : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // /api/ClienteFicohsa/ListadoColonia
  ListadoColonia(IdCiudad:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/ListadoColonia?IdCiudad=${IdCiudad}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        localStorage.setItem('coloniasHelpInit', JSON.stringify(res));
        console.log("Datos del caché del colonias : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }


   // /api/ClienteFicohsa/GetDatosCliente
   GetDatosCliente(UsuarioId:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/GetDatosCliente?UsuarioId=${UsuarioId}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // /api/ClienteFicohsa/SinestralidadCliente
  SinestralidadCliente(Identidad:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/SinestralidadCliente?Identidad=${Identidad}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // api/ClienteFicohsa/ObtenerSeguimientoAtencion
  ObtenerSeguimientoAtencion(IdAtencion:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/ObtenerSeguimientoAtencion?IdAtencion=${IdAtencion}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        localStorage.setItem('losSeguimientos-'+IdAtencion, JSON.stringify(res));
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }
  
  // /api/ClienteFicohsa/ValidaAtencionEstado
  ValidaAtencionEstado(IdAtencion:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/ValidaAtencionEstado?IdAtencion=${IdAtencion}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }
   // /api/ClienteFicohsa/CrearExpediente
  CrearExpediente(dataExpediente:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const expedienteData = {
      Poliza: dataExpediente.Poliza,
      Certificado: dataExpediente.Certificado,
      RefIdentificacionTipo: dataExpediente.RefIdentificacionTipo,
      Identificacion: dataExpediente.Identificacion,
      TelefonoOrigen: dataExpediente.TelefonoOrigen,
      Cliente: dataExpediente.Cliente,
      RefTipoServicioId: dataExpediente.RefTipoServicioId,
      FechaInicio: dataExpediente.FechaInicio,
      RefAgenteId: dataExpediente.RefAgenteId,
      RefClienteId: dataExpediente.RefClienteId,
      RefCiudadId: dataExpediente.RefCiudadId,
      RefColoniaId: dataExpediente.RefColoniaId,
      IdPoliza: dataExpediente.IdPoliza,
      Direccion: dataExpediente.Direccion,
      Observaciones: dataExpediente.Observaciones,
      LatitudCliente: dataExpediente.LatitudCliente,
      LongitudCliente: dataExpediente.LongitudCliente,
      TelefonoReportante: dataExpediente.TelefonoReportante,
      PersonaReporta: dataExpediente.PersonaReporta,
      IdConvenio: dataExpediente.IdConvenio,
      NombreConvenio: dataExpediente.NombreConvenio,
      RefPaisId: dataExpediente.RefPaisId,
      DireccionDestino: dataExpediente.DireccionDestino,
      NombreCorredor: dataExpediente.NombreCorredor,
      PolizaExterna: dataExpediente.PolizaExterna,
      NombreConductor: dataExpediente.NombreConductor,
      Plan: dataExpediente.Plan,
      TelefonoAdicional: dataExpediente.TelefonoAdicional,
      NombreAdicional: dataExpediente.NombreAdicional,
      RefPlanId: dataExpediente.RefPlanId,
      Empresa: dataExpediente.Empresa,
      SubEmpresa: dataExpediente.SubEmpresa,
      TiempoRegistro: dataExpediente.TiempoRegistro,
      FechaDeAccidente: dataExpediente.FechaDeAccidente,
      Taller: dataExpediente.Taller,
      HoraDeAccidente: dataExpediente.HoraDeAccidente,
      RefDepartamentoId: dataExpediente.RefDepartamentoId,
      RefMunicipioId: dataExpediente.RefMunicipioId,
      Deducible: dataExpediente.Deducible,
      Moneda: dataExpediente.Moneda,
      CorreoCliente: dataExpediente.CorreoCliente,
      RefPaisIdDestino: dataExpediente.RefPaisIdDestino,
      RefCiudadIdDestino: dataExpediente.RefCiudadIdDestino,
      RefDepartamentoIdDestino: dataExpediente.RefDepartamentoIdDestino,
      RefMunicipioIdDestino: dataExpediente.RefMunicipioIdDestino,
      RefColoniaIdDestino: dataExpediente.RefColoniaIdDestino,
      LatitudDestino: dataExpediente.LatitudDestino,
      LongitudDestino: dataExpediente.LongitudDestino,
      FechaInicio2: dataExpediente.FechaInicio2,
      IdAutomovil: dataExpediente.IdAutomovil,
      IdVivienda: dataExpediente.IdVivienda,
      IdPaciente: dataExpediente.IdPaciente,
      ControlSinestralidad: dataExpediente.ControlSinestralidad,
      LatitudRefKm: dataExpediente.LatitudRefKm,
      LongitudRefKm: dataExpediente.LongitudRefKm,
      UsuarioIdVerifico: dataExpediente.UsuarioIdVerifico,
      ObservacionUsuarioVerifico: dataExpediente.ObservacionUsuarioVerifico,
      FechaVerfico: dataExpediente.FechaVerfico,
      EstadoVerifco: dataExpediente.EstadoVerifco,
      TelefonoTitularPoliza: dataExpediente.TelefonoTitularPoliza,
      PlacaReportada: dataExpediente.PlacaReportada,
      CreaVehiculoSimilar: dataExpediente.CreaVehiculoSimilar,
    }
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/CrearExpediente`,expedienteData, {headers}).pipe(
       switchMap(( res: any  ) => {
        localStorage.setItem('nAtencionId', res);
        //alert('Estoy guardando '+res);
        localStorage.setItem('nuevaAtencionCreada', 'true');
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }
  
        // post /api/ClienteFicohsa/Autenticacion
  loginCliente(credentials:any): Observable<any> {
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/Autenticacion`, credentials).pipe(
      //switchMap((tokens: {accessToken, refreshToken }) => {
        switchMap(( Data:any) => {
        console.log(Data[0], 'los datos del cliente');

        

        this.currentAccessToken = Data[0].Token;
        this.currentUser = Data[0];
        this.currentSignature = Data[0].Firma;
        localStorage.setItem('currentSignature', this.currentSignature);
        localStorage.setItem('currentToken', Data[0].Token);
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        //this.getAtencionesActivas();
       // this.userData.next(Data[0].Data[0]);
        //this.user = Data.Data;
        const storeAccess = Preferences.set({key: ACCESS_TOKEN_KEY, value: Data[0].Token});
        const userData = Preferences.set({key: USER_DATA, value: JSON.stringify(Data[0])});
        return from(Promise.all([storeAccess, userData]));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

        logout() {
          this.currentAccessToken = null;
         this.currentUser = undefined;
          // Remove all stored tokens
          localStorage.setItem('previous', this.router.url);
          const deleteAccess = Preferences.remove({ key: ACCESS_TOKEN_KEY });
          const deleteUserData = Preferences.remove({ key: USER_DATA });
          this.isAuthenticated.next(false);
          this.router.navigateByUrl('login', { replaceUrl: true });
          return from(Promise.all([deleteAccess,deleteUserData]))//, deleteRefresh]));
    
      //  }),
      //  tap(_ => {
          // this.isAuthenticated.next(false);
          // this.router.navigateByUrl('/', { replaceUrl: true });
       // })
     // ).subscribe();
    }
  
        loginNO(): Observable<any> {
          let jsonAuth = {
              "User": "edwyn.mcclellan@porsalud.net",
              "Password": "12345"
            }
          return this.http.post(`${this.apiUrl}/LoginFicohsa/Autenticacion`, jsonAuth).pipe(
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


        // /api/Proveedor/Usuarios/
        Usuarios(): Observable<any> {
          const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
      
          return this.http.get(`${this.apiUrl}/Proveedor/UsuariosFicohsa`, {headers}).pipe(
             switchMap(( res: any  ) => {
             return from(Promise.all(res));
           }),
           tap(_ => {
             this.isAuthenticated.next(true);
           })
         )
         }

         // /api/Proveedor/Usuario/
        Usuario(tipo:number, usuario:string, pass:string): Observable<any> {
          const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
      
          const userData = {
            tipo : tipo,
            usuario : usuario,
            pass: pass
          }
          return this.http.post(`${this.apiUrl}/Proveedor/UsuarioFicohsa`, userData,{headers}).pipe(
             switchMap(( res: any  ) => {
             return from(Promise.all(res));
           }),
           tap(_ => {
             this.isAuthenticated.next(true);
           })
         )
         }

         RegistrarUsuario(datosUsuario:any): Observable<any> {
          const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
          const jsonUsuario = {
            userName: datosUsuario.userName,
            userPhoneNumber: datosUsuario.userPhoneNumber,
            userEmail: datosUsuario.userEmail,
            userPassword: datosUsuario.userPassword,
            userTikTok: datosUsuario.userTikTok,
            userPicture: datosUsuario.userPicture,
            userUsuario: datosUsuario.userUsuario,
            userLastName: datosUsuario.userLastName
          }
          
          return this.http.post(`${this.apiUrl}/Proveedor/RegistrarUsuarioFicohsa`, jsonUsuario, {headers}).pipe(
          switchMap(( res: any  ) => {
            console.log('Respuesta de ingresar usuario ');
            console.dir(res);
          return from(Promise.all(res));
          }),
          tap(_ => {
            this.isAuthenticated.next(true);
          })
        )
      }

      // POST /api/Proveedor/GetAppVersion

   GetAppVersion(plataforma:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let versionData = {
      plataforma:plataforma
    }
    return this.http.post(`${this.apiUrl}/LoginFicohsa/GetAppVersion?plataforma=${plataforma}`,versionData).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   // post /api/LoginFicohsa/EnviarNotificacionAccidente
   EnviarNotificacionAccidente(IdAtencion:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let versionData = {
      IdAtencion:IdAtencion
    }
    return this.http.post(`${this.apiUrl}/LoginFicohsa/EnviarNotificacionAccidente?IdAtencion=${IdAtencion}`,versionData).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   ////////////////////////////////////////////////////////////////////////////////////////////////////////////
   // post /api/Proveedor/GuardarTerceroProveedor
  GuardarTerceroProveedor(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body = {
      Nombre: credentials.Nombre,
        Telefono: credentials.Telefono,
        Direccion: credentials.Direccion,
        TipoTerceroId: credentials.TipoTerceroId,
        IdAtencion: credentials.IdAtencion,
        IdAgente: credentials.IdAgente
    }

    return this.http.post(`${this.apiUrl}/Proveedor/GuardarTerceroProveedorFicohsa`,body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   //post /api/Proveedor/GuardarReinspeccionProveedor
   GuardarReinspeccionProveedor(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body = {
      ValorRecupera: credentials.ValorRecupera,
        Detalle: credentials.Detalle,
        IdAtencion: credentials.IdAtencion,
        IdAgente: credentials.IdAgente
    }

    return this.http.post(`${this.apiUrl}/Proveedor/GuardarReinspeccionProveedorFicohsa`,body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

  
  //Guardar Tercero
  GuardarTerceros(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body = {
      RefAjustadorAudienciaId: credentials.RefAjustadorAudienciaId,
        NombreCompleto: credentials.NombreCompleto,
        Identificacion: credentials.Identificacion,
        DPI_Pasaporte: credentials.DPI_Pasaporte,
        Telefono: credentials.Telefono,
        Celular: credentials.Telefono,
        Vigencia: credentials.Vigencia,
        TipoLicencia: credentials.TipoLicencia,
        Licencia: credentials.Licencia,
        Edad: credentials.Edad,
        Sexo: credentials.Sexo,
        Culpalble: credentials.Culpalble,
        Afectado: credentials.Afectado,
        Marca: credentials.Marca,
        Modelo: credentials.Modelo,
        TipoVehiculo: credentials.TipoVehiculo,
        Anio: credentials.Anio,
        Placa: credentials.Placa,
        Color: credentials.Color,
        Chasis: credentials.Chasis,
        Motor: credentials.Motor,
        RefAgenteProveedorId: credentials.RefAgenteProveedorId,
        TipoTercero: credentials.TipoTercero
    }

    
    return this.http.post(`${this.apiUrl}/Proveedor/GuardarTercerosReclamoFicohsa`,body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }
  //Guardar Propiedad 
  GuardarPropiedadTercero(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/GuardarPropiedadDaniadaSiniestro_HNFicohsa`,credentials, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

  //Guardar Firmas
  GuardarFirmaAsegurado(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/SubirFirmasFicohsa`,credentials, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // /api/LoginFicohsa/Enrolamiento
   Enrolamiento(identidad:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let Identidad:any = {
      Identidad:identidad
    }
    return this.http.post(`${this.apiUrl}/LoginFicohsa/Enrolamiento?Identidad=${identidad}`, {}).pipe(
      switchMap(( res: any  ) => {
        this.currentCliente = res[0];
        this.currentAccessToken = this.currentCliente.Token;
        localStorage.setItem('currentCliente', JSON.stringify(this.currentCliente))
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }


  // /api/ClienteFicohsa/ObtenerVehiculosPorPoliza
  ObtenerVehiculosPorPoliza(datosPoliza:any): Observable<any> {
      const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
      const arregloPoliza = {
        Identidad: datosPoliza.Identidad,
        IdPoliza: datosPoliza.IdPoliza
      }
      return this.http.post(`${this.apiUrl}/ClienteFicohsa/ObtenerVehiculosPorPoliza`, arregloPoliza, {headers}).pipe(
        switchMap(( res: any  ) => {
          console.log("Datos del caché del póliza : "+ res.length);
          localStorage.setItem('vehiculosArray', JSON.stringify(res));
          
        return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
    }

    // /api/ClienteFicohsa/ObternerVehiculosClienteFicohsa
    ObternerVehiculosClienteFicohsa(datosVehiculo:any): Observable<any> {
      const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
      const arregloPoliza = {
        IdUsuario: datosVehiculo.IdUsuario,
        IdServicio: datosVehiculo.IdServicio
      }
      return this.http.post(`${this.apiUrl}/ClienteFicohsa/ObternerVehiculosClienteFicohsa`, arregloPoliza, {headers}).pipe(
        switchMap(( res: any  ) => {
          console.log("Datos del caché del póliza : "+ res.length);
          localStorage.setItem('vehiculosArray', JSON.stringify(res));
          
        return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
    }

  // post /api/LoginFicohsa/EnvioOTP
  EnvioOTP(datosOTP:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const arregloOTP = {
      RefPerdonaId: datosOTP.RefPerdonaId,
      UsuarioId: datosOTP.UsuarioId,
      TelefonoCeluldar: datosOTP.TelefonoCeluldar,
      MensajeTxtCelular: datosOTP.MensajeTxtCelular,
    }
    return this.http.post(`${this.apiUrl}/LoginFicohsa/EnvioOTP`, arregloOTP, {headers}).pipe(
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // post /api/LoginFicohsa/ValidarOTP
  ValidarOTP(datosOTP:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const arregloOTP = {
      UsuarioId: datosOTP.UsuarioId,
      OTPToken: datosOTP.OTPToken
    }
    return this.http.post(`${this.apiUrl}/LoginFicohsa/ValidarOTP`, arregloOTP, {headers}).pipe(
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

   //post /api/ClienteFicohsa/FirmaFotoCliente
  FirmaFotoCliente(identidad:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let identidadArray:any = {
      Identificacion:identidad
    }
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/FirmaFotoCliente?Identificacion=${identidad}`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

   // post /api/Proveedor/ActualizaEstadoNotificacion
   ObtenerNotificacionesAgenteProveedor(atencionId:number): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const body = {
      IdAtencion: atencionId
    }
    return this.http.post(`${this.apiUrl}/Proveedor/ObtenerNotificacionesAgenteProveedor?IdAtencion=${atencionId}`, body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

   // post /api/Proveedor/ObtenerNotificacionesAgenteProveedor
   ActualizarEstadoNotificacion(atencionId:number, estado:number): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const body = {
      IdAtencion: atencionId,
      estado: estado
    }
    return this.http.post(`${this.apiUrl}/Proveedor/ActualizaEstadoNotificacion?IdAtencion=${atencionId}&estado=${estado}`, body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // post /api/Proveedor/ObtenerAgenteProveedor
  ObtenerAgenteProveedor(agenteId:number): Observable<any> {
    
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let finiquitoData = {
      
      IdAgente: agenteId
    }
   return this.http.post(`${this.apiUrl}/Proveedor/ObtenerAgenteProveedor?IdAgente=${agenteId}`,finiquitoData, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        console.log('res');
        console.dir(res)
        if (res=== null){
          res = "yes"
        }
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }

   //GET /api/Proveedor/ObtenerCacheCliente
  ObtenercacheCliente(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerCacheCliente?IdAtencion=${credentials}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

   // post /api/Proveedor/ObtenerChatProveedor
   ObtenerChatProveedor(IdAtencion:number): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/ObtenerChatProveedor?RefAtencionId=${IdAtencion}`, {}, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // get /api/Proveedor/ObtenerLogChatsAtencion
  ObtenerChatsAtencionProveedor(IdAtencion:number): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerLogChatsAtencion?IdAtencion=${IdAtencion}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // get /api/Proveedor/ObtenerLogChats
  ObtenerChatsProveedor(IdAgente:number): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerLogChats?IdAgente=${IdAgente}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del caché del cliente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // post /api/Proveedor/ObtenerArriboProveedor
  ObtenerArriboProveedor(IdAtencion:number): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/ObtenerArriboProveedor?RefAtencionId=${IdAtencion}`, {}, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Datos del arribo del agente : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // MisAtencionesActivasCliente get /api/ClienteFicohsa/ObtenerMisAtencionesActivas

  MisAtencionesActivasCliente(IdCliente:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log(IdCliente);

    // 3912
   return this.http.get(`${this.apiUrl}/ClienteFicohsa/ObtenerMisAtencionesActivas?IdCliente=${IdCliente}`, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
  }

   MisAtencionesActivas(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log(credentials);

    // 3912
   return this.http.get(`${this.apiUrl}/Proveedor/ObtenerMisAtencionesActivas?IdProveedorAgente=${credentials}`, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
  }
  
  MisAtenciones(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log(credentials);

    // 3912
   return this.http.get(`${this.apiUrl}/Proveedor/ObtenerMisAtenciones?IdProveedorAgente=${credentials}`, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
  }

   // post /api/Proveedor/ActualizarEstadoNotificacionProveedorAgente
  ActualizarEstadoNotificacionProveedorAgente(notificacionId:number): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
   return this.http.post(`${this.apiUrl}/Proveedor/ActualizarEstadoNotificacionProveedorAgente?notificacionId=${notificacionId}`,{}, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        console.log(res)
        if (res=== null){
          res = "yes"
        }
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }

  


  // POST /api/Proveedor/ActualizaLogAtencion
  ActualizaLogAtencion(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log('Para actualizar el estado de '+credentials)
    console.log(credentials);
   return this.http.post(`${this.apiUrl}/Proveedor/ActualizaLogAtencion?IdAtencion=${credentials}`,{}, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        console.log(res)
        if (res=== null){
          res = "yes"
        }
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }

   //POST /api/Proveedor/SubirFirmaAjustador
   GuardarFirmaAjustador(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body = {
      FotoFirma: credentials.Firma,
      IdAgente: credentials.IdAgente
    }
    return this.http.post(`${this.apiUrl}/Proveedor/SubirFirmaAjustador`,body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   //POST /api/Proveedor/GuardarFirmaAgenteProveedor
   GuardarFirmaAgenteProveedor(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body = {
      FotoFirma: credentials.Firma,
      IdAgente: credentials.IdAgente
    }
    return this.http.post(`${this.apiUrl}/Proveedor/GuardarFirmaAgenteProveedor`,body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // POST /api/FicohsaHN/Subir_Archivos_WSFH
   GuardarArchivoSiniestro(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body = {
      filetxt: credentials.filetxt,
      CodigoSolicitud_BPM: credentials.CodigoSolicitud_BPM,
      NombreTipoExtensionFile: credentials.NombreTipoExtensionFile
    }
    return this.http.post(`${this.apiUrl}/FicohsaHN/Subir_Archivos_WSFH`,body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

  //Guardar fotos
  GuardarFotos(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/ClienteFicohsa/SubirFotosServicio`,credentials, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // POST /api/Proveedor/SubirFotografiaAjustador
   GuardarFotoAjustador(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body = {
      Fotografia: credentials[0].Fotografia,
      IdAgente: credentials[0].IdAgente
    }
    console.log("body en el envio de la fotografia del ajustador ");
    console.dir(credentials)
    return this.http.post(`${this.apiUrl}/Proveedor/SubirFotografiaAjustador`,body, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   //Envio de token push
  SendToken(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/TokenPushOneSignal?IdProveedorAgente=${credentials.IdProveedorAgente}&TokenPush=${credentials.TokenPush}`,{}, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }
  //Guardar Siniestros
  GuardarSiniestro(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/GuardarInformeSiniestros`,credentials, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        return of(res);
      }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   GuardarSiniestroHN(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log('Siniestro en api');
    console.dir(credentials)
    let siniestroData:any = {}
    for (let index = 0; index < ItemsData.length; index++) {
      const element = ItemsData[index];
      console.log(element.nombre)
      for (let indexc = 0; indexc < credentials.length; indexc++) {
        const elementc = credentials[indexc];

        if (element.nombre==elementc.nombre) {
          console.log(elementc.valor)
          let valor = elementc.valor;
          
          if (valor != null && valor != undefined) {
            siniestroData[element.nombre] =valor;
          }else{
            siniestroData[element.nombre] =null;
          }
        }
        
      }

      if (index == (ItemsData.length-1)) {
        console.dir(siniestroData)
        siniestroData['FechaHora'] = localStorage.getItem('FechaHora');
      }
    }
    return this.http.post(`${this.apiUrl}/Proveedor/GuardarInformeSiniestros_HN`,siniestroData, {headers}).pipe(
      switchMap(( res: any  ) => {
        return of(res);
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

   // POST /api/Proveedor/GuardaInformerAjustador_HN
   GuardarInforme(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log('Informe en api');
    console.dir(credentials)
    let siniestroData:any = {}
    for (let index = 0; index < ItemsData.length; index++) {
      const element = ItemsData[index];
      console.log(element.nombre)
      console.log(credentials[element.nombre])
      let valor = credentials[element.nombre];
      if (valor != null || valor != undefined) {
        siniestroData[element.nombre] =valor
      }

      if (index == (ItemsData.length-1)) {
        console.dir(siniestroData)
      }
    }
    return this.http.post(`${this.apiUrl}/Proveedor/GuardaInformerAjustador_HN`,siniestroData, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        return of(res);
      }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

  //Datos tipos de siniestros
  tipoDeSiniestros(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
   return this.http.post(`${this.apiUrl}/Proveedor/TiposDeSiniestroFicohsa`,{}, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }
  //Cambio de estado de expediente
  cambiarEstadoOrden(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log(credentials);
   return this.http.post(`${this.apiUrl}/Proveedor/TomarORCancelarAtencion?IdAtencion=${credentials.id}&Estado=${credentials.estado}`,{}, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        console.log(res)
        if (res=== null){
          res = "yes"
        }
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }
  // Retomar lista de ajutadores para reasignar 
  Ajustadores(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ListadoAjustadores?IdPais=${credentials}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // Retomar lista de proveedores para reasignar 
   Proveedores(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body:any = {
      IdPais:credentials.IdPais,
      IdCiudad:credentials.IdCiudad
    }
    return this.http.get(`${this.apiUrl}/Proveedor/ListadoProveedores?IdPais=${credentials.IdPais}&IdCiudad=${credentials.IdCiudad}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }


  // Hacer cambio de asignacion asignar a otro.
  Reasignar(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/ReAsignarExpediente?IdAtencion=${credentials.IdAtencion}&IdAgenteProveedor=${credentials.IdAgenteProveedor}`,{}, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

  // get /api/ClienteFicohsa/ObtenerDatosExpediente
  Expediente(IdAtencion:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
   return this.http.get(`${this.apiUrl}/ClienteFicohsa/ObtenerDatosExpediente?IdAtencion=${IdAtencion}`, {headers}).pipe(
      switchMap(( res: any  ) => {
        localStorage.setItem('elExpediente', res);
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
  }

  //Datos de unidades
  UnidadesPorProveedor(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerUnidadesPorProveedor?IdProveedor=${credentials}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // /api/Proveedor/ObtenerUnidadesPorProveedor
   ObtenerUnidadesPorProveedor(IdProveedor:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerUnidadesPorProveedor?IdProveedor=${IdProveedor}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   
   ObtenerUnidadProveedorAgente(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/ObtenerUnidadProveedorAgente?IdProveedor=${credentials.IdProveedor}&IdAgente=${credentials.IdAgente}`, credentials, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // /api/Proveedor/ObtenerUnidadPorConductor
   ObtenerUnidadPorConductor(IdAgente:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body = {
      IdAgente: IdAgente
    }
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerUnidadPorConductor?IdAgente=${IdAgente}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   ObtenerRazonesAsignacion(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/ClienteFicohsa/ObtenerRazonesAsignacion`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   ObtenerLogAsignacionProveedorUnidadAgente(idAtencion:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const jsonAsignacion = {
      IdAtencion:idAtencion
    }
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerLogAsignacionProveedorUnidadAgente?IdAtencion=${idAtencion}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('log asignación', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   InsertarAsignacionProveedorUnidadAgente(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/InsertarAsignacionProveedorUnidadAgente?RefAtencionId=${credentials.RefAtencionId}&RefProveedorId=${credentials.RefProveedorId}&RefIdServicio=${credentials.RefIdServicio}
    &FechaSiniestro=${credentials.FechaSiniestro}&FechaRegistro=${credentials.FechaRegistro}&RefAgenteId=${credentials.RefAgenteId}&RefEstadoId=${credentials.RefEstadoId}
    &razonId=${credentials.razonId}&Observaciones=${credentials.Observaciones}`, credentials, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }


   // post /api/Proveedor/InsertarLogConfirmacionEvento
   InsertarLogConfirmacionEvento(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/InsertarLogConfirmacionEvento?eventId=${credentials.eventId}&status=${credentials.status}&userId=${credentials.userId}`, credentials, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // /api/Proveedor/ObtenerLogsEstados
   ObtenerLogsEstados(atencionData:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerLogsEstados?idAtencion=${atencionData}`, {headers}).pipe(
        switchMap(( res: any  ) => {
          localStorage.setItem('elExpediente', res);
        return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

   // /api/Proveedor/InsertLogEstadoServicio
   InsertLogEstadoServicio(estadoData:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const jsonEstado = {
      atencionId: estadoData.atencionId,
      fechaRegistro: estadoData.fechaRegistro,
      estadoId: estadoData.estadoId
    }
    return this.http.post(`${this.apiUrl}/Proveedor/InsertLogEstadoServicio`, jsonEstado, {headers}
      ).pipe(
        //switchMap((tokens: {accessToken, refreshToken }) => {
          switchMap(( res: any  ) => {
            console.log(res)
          return from(Promise.all(res));
        }),
        tap(_ => {
          this.isAuthenticated.next(true);
        })
       )
    }
   
// post /api/Proveedor/ObtenerEstadoAtencion
ObtenerEstadoAtencion(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  //alert('called from')
  return this.http.post(`${this.apiUrl}/Proveedor/ObtenerEstadoAtencion?idAtencion=${credentials.idAtencion}`, credentials, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        localStorage.setItem('elExpediente', res);
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}

//ActualizaEstadoLogAtencion
ActualizaEstadoLogAtencion(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  //alert('called from')
  return this.http.post(`${this.apiUrl}/Proveedor/ActualizaEstadoLogAtencion?idAtencion=${credentials.idAtencion}&estado=${credentials.estado}&observacion=${credentials.observacion}`, credentials, {headers}).pipe(
   //switchMap((tokens: {accessToken, refreshToken }) => {
     switchMap(( res: any  ) => {
       localStorage.setItem('elExpediente', res);
     return from(Promise.all(res));
   }),
   tap(_ => {
     this.isAuthenticated.next(true);
   })
  )
 }

   ActualizarEstadoUnidadProveedorAgente(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    //alert('called from')
    return this.http.post(`${this.apiUrl}/Proveedor/ActualizarEstadoUnidadProveedorAgente?IdProveedor=${credentials.IdProveedor}&IdAgente=${credentials.IdAgente}&estado=${credentials.estado}`, credentials, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
    )
   }

   ActualizarEstadoProveedorAgente(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.post(`${this.apiUrl}/Proveedor/ActualizarEstadoProveedorAgente?IdProveedor=${credentials.IdProveedor}&IdAgente=${credentials.IdAgente}&estado=${credentials.estado}`, credentials, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   //Datos de servicios
  ServiciosPorProveedor(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerServiciosProveedor?IdProveedor=${credentials}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('elExpediente', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

  //get /api/Proveedor/ObtenerDatosDeAtencion 
  DatosDeAtencion(IdAtencion:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerDatosDeAtencion?IdAtencion=${IdAtencion}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.log("Hasta este punto, todo bien : "+ res.length);
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }

   // POST /api/LoginFicohsa/GetAppVersionProveedores
   GetAppVersionProveedores(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let versionData = {
      plataforma:credentials
    }
    return this.http.post(`${this.apiUrl}/LoginFicohsa/GetAppVersionProveedores?plataforma=${credentials}`,versionData, {headers}).pipe(
       switchMap(( res: any  ) => {
       return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
   }

  //Recuperar Contraseña
  recuperarContrasena(usuario:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log(usuario);
    const jsonUsuario = {
      usuario: usuario
    }
    this.whiteList.push(`${this.apiUrl}/LoginFicohsa/RecuperarPassword?user=${usuario}`)
   return this.http.post(`${this.apiUrl}/LoginFicohsa/RecuperarPassword?user=${usuario}`, {headers}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        console.log(res)
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }

  // /api/LoginFicohsa/RecuperarPassword
  RecuperarPassword(Correo:any, Celular:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    /*
    console.log(usuario);
    const jsonUsuario = {
      usuario: usuario
    }
    */
    this.whiteList.push(`${this.apiUrl}/LoginFicohsa/RecuperarPassword?Correo=${Correo}&Celular=${Celular}`)
   return this.http.post(`${this.apiUrl}/LoginFicohsa/RecuperarPassword?Correo=${Correo}&Celular=${Celular}`, {}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        console.log(res)
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }

  // /api/LoginFicohsa/ValidarClave
  ValidarClave(Correo:any, clave:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    /*
    console.log(usuario);
    const jsonUsuario = {
      usuario: usuario
    }
    */
    this.whiteList.push(`${this.apiUrl}/LoginFicohsa/ValidarClave?clave=${clave}&Correo=${Correo}`)
   return this.http.post(`${this.apiUrl}/LoginFicohsa/ValidarClave?clave=${clave}&Correo=${Correo}`, {}).pipe(
    //switchMap((tokens: {accessToken, refreshToken }) => {
      switchMap(( res: any  ) => {
        console.log(res)
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }

  // /api/LoginFicohsa/ActualizarPassword
  ActualizarPassword(user:any, password:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    this.whiteList.push(`${this.apiUrl}/LoginFicohsa/ActualizarPassword?user=${user}&password=${password}`)
   return this.http.post(`${this.apiUrl}/LoginFicohsa/ActualizarPassword?user=${user}&password=${password}`, {}).pipe(
      switchMap(( res: any  ) => {
        console.log(res)
      return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
   )
  }


  //cambiar password
  cambiarPassword(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    console.log(credentials);
    this.whiteList.push(`${this.apiUrl}/LoginFicohsa/ActualizarPassword?user=${credentials.user}&password=${credentials.password}`);
   return this.http.post(`${this.apiUrl}/LoginFicohsa/ActualizarPassword?user=${credentials.user}&password=${credentials.password}`,null, {headers});
  }
    //Validar OTP
    
    validarOtpNo(credentials:any): Observable<any> {
      const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
      console.log(credentials);
      const options = {

      }
      const jsonClave = {
        clave: credentials.clave,
        user: credentials.user
      }

      //this.whiteList.push(`${this.apiUrl}/LoginFicohsa/ValidarClave?clave=${credentials.clave}&user=${credentials.user}`)
     return this.http.post(`${this.apiUrl}/Proveedor/ValidarClave?clave=${credentials.clave}&user=${credentials.user}`, jsonClave, {headers}
      ).pipe(
        //switchMap((tokens: {accessToken, refreshToken }) => {
          switchMap(( res: any  ) => {
            console.log(res)
          return from(Promise.all(res));
        }),
        tap(_ => {
          this.isAuthenticated.next(true);
        })
       )
    }
  
    // /api/Proveedor/Usuario/
    validarOtp(clave:string, usuario:string): Observable<any> {
      const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  
      const userData = {
        clave : clave,
        user : usuario
      }
      return this.http.post(`${this.apiUrl}/Proveedor/ValidarClave?clave=${clave}&user=${usuario}`, userData,{headers}).pipe(
         switchMap(( res: any  ) => {
         return from(Promise.all(res));
       }),
       tap(_ => {
         this.isAuthenticated.next(true);
       })
     )
     }


  //POST /api/LoginFicohsa/SubirVideo
  GuardarVideo(file: File, idAtencion: number): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    this.currentAccessToken = null;
    const formData: FormData = new FormData();
    formData.append('File', file, file.name);
    formData.append('IdAtencion', idAtencion.toString());

    if (this.currentUser) {
      formData.append('IdProveedor', this.currentUser.ProveedorAgenteId);
    }
    

    return this.http.post(helpFilesUrl.api_url, formData)
    .pipe(
      )
    
  }

  /*
  //POST /api/LoginFicohsa/SubirVideo
  GuardarVideo(file: File, idAtencion: number): Observable<any> {
    this.currentAccessToken = null;
    const formData: FormData = new FormData();
    formData.append('File', file, file.name);
    formData.append('IdAtencion', idAtencion.toString());
    //formData.append('IdProveedor', this.currentUser.ProveedorAgenteId);

    return this.http.post(helpFilesUrl.api_url, formData).pipe(
        switchMap(( res: any  ) => {
          localStorage.setItem('Video enviado', res);
        return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
*/


  // get /api/LoginFicohsa/ListadoEmpresaFicohsa
  ListadoEmpresaFicohsa(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/LoginFicohsa/ListadoEmpresaFicohsa`, {}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
        console.dir(res.Empresas);
        //console.log("Datos de empresas Ficohsa : "+ res.length);
        
        localStorage.setItem('empresasFicohsa', JSON.stringify(res.Empresas));
        //console.dir(res[0]);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
  }

  // POST /api/LoginFicohsa/EnviarNotificacionAccidente
  EnviarNotificacionEmail(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/LoginFicohsa/EnviarNotificacionAccidente?IdAtencion=${credentials}`, {headers}).pipe(
     //switchMap((tokens: {accessToken, refreshToken }) => {
       switchMap(( res: any  ) => {
         localStorage.setItem('Email enviado', res);
       return from(Promise.all(res));
     }),
     tap(_ => {
       this.isAuthenticated.next(true);
     })
   )
   }



// GET ALL LIST
  ListTiposDeFotografia(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeFotografia`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListTipoSiniestroFicohsa(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TiposDeSiniestroFicohsa`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListTipoConductor(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
//    console.log("Aqui llamo a los tipos de conductor");
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeConductor`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListTipoGenero(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeGenero`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  //GET /api/SeleccionMultiple/TiposDeParentescoFicohsa
  ListTipoParentesco(idPais:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TiposDeParentescoFicohsa?IdPais=${idPais}`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  //GET /api/SeleccionMultiple/TiposDeSiniestroFicohsa
  ListTipoSiniestro(idPais:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TiposDeSiniestroFicohsa?IdPais=${idPais}`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListTipoDeAudiencia(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeAudiencia`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListTipoCombustible(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeCombustible`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListTipoFoto(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get<any>(`${this.apiUrl}/SeleccionMultiple/TipoDeFotografia`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  //Omar McClellan, 11 de Septiembre de 2023
  //Tipo licencia cambia a un solo endpoint llamado TipoDeLicencia y recibe id de pais 3 para Honduras, 4 para Guatemala
  TipoDeLicencia(paisId:any) : Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeLicencia?IdPais=${paisId}`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  TipoDeVehiculo(paisId:any) : Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TiposDeVehiculosFicohsa?IdPais=${paisId}`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  // Lista de los 100 daños más comunes
  //GET /api/SeleccionMultiple/ListadoDanioAlVehiculoFicohsa
  listDanios(): Observable<any>{
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/ListadoDanioAlVehiculoFicohsa`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  // GET /api/SeleccionMultiple/ListadoTalleresFicohsa
  ListTalleres() : Observable<any>{
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/ListadoTalleresFicohsa`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  // GET /api/Proveedor/ListaTipoAcuerdos
  ListarTiposAcuerdo(): Observable<any>{
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ListaTipoAcuerdos`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  //GET /api/Proveedor/ListaFotografiasFirmasAtencion
//  obtenerFirmaPorAtencion(atencionId:any, TipoFotoFirma:any) : Observable<any> {
    obtenerFotoPorAtencion(atencionId:any, TipoFotoFirma:any) : Observable<any> {
      const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body:any = {
      IdAtencion:atencionId,
      TipoFotoFirma:TipoFotoFirma
    }
    // ?IdAtencion=${atencionId}&TipoFotoFirma=${TipoFotoFirma}
    return this.http.post(`${this.apiUrl}/Proveedor/ListaFotografiasFirmasAtencion`, body, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  // GET /api/Proveedor/VectorGpsAtencion
  obtenerCoordenadasPorAtencion(atencionId:any, Tipo:any) : Observable<any> {
  
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    let body:any = {
      IdAtencion:atencionId,
      Tipo:Tipo
    }
    // ?IdAtencion=${atencionId}&TipoFotoFirma=${TipoFotoFirma}
    return this.http.get(`${this.apiUrl}/Proveedor/VectorGpsAtencion?IdAtencion=${atencionId}&Tipo=${Tipo}`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  // /api/ClienteFicohsa/CancelarAtencion

  // post /api/Proveedor/ObtenerFirmaAgenteProveedor
  obtenerFirmaProveedor(idAgente:any) : Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/Proveedor/ObtenerFirmaAgenteProveedor?IdAgente=${idAgente}`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  // POST /api/Proveedor/ActualizarCordenadasAjustador
  // ?IdTablaAjustador=${credentials.IdTablaAjustador}&CodigoBPMFicohsa=${credentials.CodigoBPMFicohsa}&CodigoReclamoFicohsa=${credentials.CodigoReclamoFicohsa}
  setAjuPosition(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const jsonPosition = {
      Latitud: credentials.Latitud,
      Longitud: credentials.Longitud,
      RefUsuarioId: credentials.RefUsuarioId
    }
    //alert(credentials.RefUsuarioId+' setAjuPosition ')
    return this.http.post(`${this.apiUrl}/Proveedor/ActualizarCordenadasAjustador?Longitud=${credentials.Longitud}&Latitud=${credentials.Latitud}&IdProveedorAgente=${credentials.RefUsuarioId}`, {}, {headers}).pipe(
      switchMap(( res: any  ) => {
        console.log('Respuesta de insertar coordenadas del ajustador inicialmente');
        console.dir(res);
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )

  }

  // post /api/Proveedor/InsertarLogContraparteProveedor
  InsertarLogContraparteProveedor(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const jsonContraparte = {
      conductorNombre: credentials.conductorNombre,
      placa: credentials.placa,
      marca: credentials.marca,
      modelo: credentials.modelo,
      color: credentials.color,
      anio: credentials.anio,
      tipoVehiculo: credentials.tipoVehiculo,
      chasis: credentials.chasis,
      motor: credentials.motor,
      uso: credentials.uso,
      IdAtencion: credentials.IdAtencion
    }

    return this.http.post(`${this.apiUrl}/Proveedor/InsertarLogContraparteProveedor`, jsonContraparte, {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('Respuesta de insertar contraparte ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}

  // post /api/Proveedor/InsertarLogChatProveedor
  InsertarLogChatProveedor(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const jsonChat = {
      chatUserId: credentials.chatUserId,
      chatMessage: credentials.chatMessage,
      chatStamp: credentials.chatStamp,
      chatAtencionId: credentials.chatAtencionId,
      chatFecha: credentials.chatFecha,
      chatHora: credentials.chatHora,
      chatRefTipoServicioId: credentials.chatRefTipoServicioId,
      chatStatus: credentials.chatStatus
    }

    return this.http.post(`${this.apiUrl}/Proveedor/InsertLogChatProveedor`, jsonChat, {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('Respuesta de insertar chat ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
  /**/
}

// post /api/Proveedor/InsertarLogArriboProveedor
InsertarLogArriboProveedor(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  const jsonArribo = {
    IdAtencion: credentials.IdAtencion,
    fechaHora: credentials.fechaHora
  }

  return this.http.post(`${this.apiUrl}/Proveedor/InsertarLogArriboProveedor`, jsonArribo, {headers}).pipe(
  switchMap(( res: any  ) => {
    console.log('Respuesta de insertar arribo ');
    console.dir(res);
  return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}

// post /api/Proveedor/InsertarLogTrabajoProveedor
InsertarLogTrabajoProveedor(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  const jsonTrabajo = {
    IdAtencion: credentials.IdAtencion,
    trabajoTipo: credentials.trabajoTipo,
    trabajoDescripcion: credentials.trabajoDescripcion,
    trabajoSolucion: credentials.trabajoSolucion
  }

  return this.http.post(`${this.apiUrl}/Proveedor/InsertarLogTrabajoProveedor`, jsonTrabajo, {headers}).pipe(
  switchMap(( res: any  ) => {
    console.log('Respuesta de insertar trabajo');
    console.dir(res);
  return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}


// post /api/Proveedor/InsertarLogMaterialProveedor
InsertarLogMaterialProveedor(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  const jsonMaterial = {
    IdAtencion: credentials.IdAtencion,
    Material: credentials.Material,
    Cantidad: credentials.Cantidad
  }

  return this.http.post(`${this.apiUrl}/Proveedor/InsertarLogMaterialProveedor`, jsonMaterial, {headers}).pipe(
  switchMap(( res: any  ) => {
    console.log('Respuesta de insertar material');
    console.dir(res);
  return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}

  // POST /api/Proveedor/InsertarCoordenadasAtencionAgenteProveedor
  setPositionNRoute(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const jsonPosition = {
      Latitud: credentials.Latitud,
      Longitud: credentials.Longitud,
      RefAtencionId: credentials.RefAtencionId,
      RefUsuarioId: credentials.RefUsuarioId,
      Tipo: credentials.Tipo,
      FechaRegistro: new Date().toISOString()
    }
    //alert(credentials.RefUsuarioId+' setPositionNRoute ')
    return this.http.post(`${this.apiUrl}/Proveedor/InsertarCoordenadasAtencionAgenteProveedor`, jsonPosition, {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('Respuesta de insertar coordenadas ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
  /**/
}

// /api/Proveedor/GuardaMarcaArribo
GuardaMarcaArribo(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  const marcadorData = {
    code: credentials.code,
    idAtencion: credentials.idAtencion,
    tipo: credentials.tipo
  }
  
  return this.http.post(`${this.apiUrl}/Proveedor/GuardaMarcaArribo`, marcadorData, {headers}).pipe(
  switchMap(( res: any  ) => {
    console.log('Respuesta de ingresar marcador ');
    console.dir(res);
  return from(Promise.all(res));
  }),
  tap(_ => {
    this.isAuthenticated.next(true);
  })
)
/**/
}

  // POST /api/Proveedor/GuardarTiempoEstimadoConductor
  GuardarTiempoEstimadoConductor(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const jsonRepara = {
      FechaRegistro: credentials.FechaRegistro,
      hours: credentials.hours,
      Fotografia: credentials.fotografia,
      minutes: credentials.minutes,
      IdAtencion: credentials.IdAtencion
    }
    
    return this.http.post(`${this.apiUrl}/Proveedor/GuardarTiempoEstimadoConductor`, jsonRepara, {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('Respuesta de ingresar tiempo estimado ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
  /**/
}

  // POST /api/Proveedor/InsertarConvenioReparacionTaller
  insertarConvenioReparacion(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
      const jsonRepara = {
        CodigoDanioVehiculo: credentials.codigoDanio,
        Descripcion: credentials.descripcionDanio,
        Fotografia: credentials.fotografia,
        IdAtencion: credentials.idAtencion,
        RefTipoFotoId: credentials.refTipofotoId
      }
      
      return this.http.post(`${this.apiUrl}/Proveedor/InsertarConvenioReparacionTaller`, jsonRepara, {headers}).pipe(
      switchMap(( res: any  ) => {
        console.log('Respuesta de ingresar la Convenio Taller ');
        console.dir(res);
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
    /**/
  }

  //POST /api/Proveedor/InsertarFiniquitoManual
  /*
  {
  "NumeroReclamo": "string",
  "FechaDesde": "2023-11-15T17:24:18.116Z",
  "FechaHasta": "2023-11-15T17:24:18.116Z",
  "NombreCliente": "string",
  "TipoCoberturaFicohsa": "string",
  "FechaFirma": "2023-11-15T17:24:18.116Z",
  "FirmaCliente": "string",
  "NombreQuienRecibe": "string",
  "IdentidadQuienRecibe": "string",
  "NumeroCheque": "string",
  "FechaDelCheque": "2023-11-15T17:24:18.116Z",
  "ValorDelCheque": 0,
  "NombreAFavor": "string",
  "Poliza": "string",
  "RefAtencionId": 0,
  "Marca": "string",
  "Modelo": "string",
  "Anio": 0,
  "Placa": "string",
  "Chasis": "string",
  "Motor": "string"
}

    {
  "NumeroReclamo": "string", // despues de crear el reclamo
  "FechaDesde": "2023-11-14T19:55:55.849Z", // Input directo
  "FechaHasta": "2023-11-14T19:55:55.849Z", // Input directo
  "NombreCliente": "string", // de la info del asegurado
  "TipoCoberturaFicohsa": "string", // Input directo
  "FechaFirma": "2023-11-14T19:55:55.849Z", // Input directo
  "FirmaCliente": "string", // Desde el canvas
  "NombreQuienRecibe": "string", // Input directo
  "IdentidadQuienRecibe": "string", // Input directo
  "NumeroCheque": "string", // Input directo
  "FechaDelCheque": "2023-11-14T19:55:55.849Z", // Input directo
  "ValorDelCheque": 0, // Input directo
  "NombreAFavor": "string", // Input directo
  "Poliza": "string", // de la info del asegurado
  "RefAtencionId": 0, // de la info del asegurado
  "Marca": "string", // de la info del asegurado
  "Modelo": "string", // de la info del asegurado
  "Anio": 0, // de la info del asegurado
  "Placa": "string", // de la info del asegurado
  "Chasis": "string", // de la info del asegurado
  "Motor": "string" // de la info del asegurado
}
    */
  insertarFiniquitoManual(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    const jsonFiniquito = {
      NumeroReclamo: credentials.NumeroReclamo,
      FechaDesde: credentials.FechaDesde,
      FechaHasta: credentials.FechaHasta,
      RefAtencionId: credentials.RefAtencionId,
      NombreCliente: credentials.NombreCliente,
      TipoCoberturaFicohsa: credentials.TipoCoberturaFicohsa,
      FechaFirma: credentials.FechaFirma,
      FirmaCliente: credentials.FirmaCliente,
      NombreQuienRecibe: credentials.NombreQuienRecibe,
      IdentidadQuienRecibe: credentials.IdentidadQuienRecibe,
      NumeroCheque: credentials.NumeroCheque,
      FechaDelCheque: credentials.FechaDelCheque,
      ValorDelCheque: credentials.ValorDelCheque,
      NombreAFavor: credentials.NombreAFavor,
      Poliza: credentials.Poliza,
      Marca: credentials.Marca,
      Modelo: credentials.Modelo,
      Anio: credentials.Anio,
      Placa: credentials.Placa,
      Chasis: credentials.Chasis,
      Motor: credentials.Motor
    }
    
    return this.http.post(`${this.apiUrl}/Proveedor/InsertarFiniquitoManual`, jsonFiniquito, {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('Respuesta de ingresar el finiquito ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
  /**/
}


  // POST /api/Proveedor/InsertarReconocimientoDeDeuda
  insertarReconocimientoDeuda(credentials:any): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
      const jsonDeuda = {
        Id: 0,
        NombreDeudor: credentials.NombreDeudor,
        IdentidadDeudor: credentials.IdentidadDeudor,
        Celular: credentials.Celular,
        Domicilio: credentials.Domicilio,
        CorreoElectronico: credentials.CorreoElectronico,
        LugarDeTrabajo: credentials.LugarDeTrabajo,
        NombreContacto: credentials.NombreContacto,
        CelularContacto: credentials.CelularContacto,
        FechaRegistroDocumento: credentials.FechaRegistroDocumento,
        Marca: credentials.Marca,
        Modelo: credentials.Modelo,
        Anio: credentials.Anio,
        Placa: credentials.Placa,
        NombreAsegurado: credentials.NombreAsegurado,
        MarcaImplicado: credentials.MarcaImplicado,
        ModeloImplicado: credentials.ModeloImplicado,
        AnioImplicado: credentials.AnioImplicado,
        PlacaImplicado: credentials.PlacaImplicado,
        NombrePersonaPropiedadImplicada: credentials.NombrePersonaPropiedadImplicada,
        DanioCausadoObservacion: credentials.DanioCausadoObservacion,
        RefAtencionId: credentials.RefAtencionId,
        FechaRegistro: credentials.FechaRegistro,
        FirmaDeudor: credentials.FirmaDeudor,//this.firmaDemoAjustador.split(',')[1]// credentials.FirmaDeudor,
        Ciudad: credentials.Ciudad
      }
      return this.http.post(`${this.apiUrl}/Proveedor/InsertarReconocimientoDeDeuda`, jsonDeuda, {headers}).pipe(
//      return this.http.post(`${this.apiUrl}/Proveedor/InsertarReconocimientoDeDeuda?IdTablaAjustador=${credentials.IdTablaAjustador}&CodigoBPMFicohsa=${credentials.CodigoBPMFicohsa}&CodigoReclamoFicohsa=${credentials.CodigoReclamoFicohsa}`, {}).pipe(
      switchMap(( res: any  ) => {
        console.log('Respuesta de ingresar la deuda ');
        console.dir(res);
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  /*
  ListLicenciaHn(): Observable<any> {
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeLicenciaHN`).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  
  ListLicenciaHn(): Observable<any> {
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeLicenciaHN`).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListLicenciaGT(): Observable<any> {
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeLicenciaGT`).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  */
  ListTipoDeEntidadComunicativa(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeEntidadComunicativa`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListTipoDeSolicitanteInformeAjuste(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDeSolicitanteInformeAjuste`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }
  ListTipoDePersonaSiniestro(): Observable<any> {
    const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
    return this.http.get(`${this.apiUrl}/SeleccionMultiple/TipoDePersonaSiniestro`, {headers}).pipe(
      switchMap(( res: any  ) => {
      return from(Promise.all(res));
      }),
      tap(_ => {
        this.isAuthenticated.next(true);
      })
    )
  }

  

//End list
listarMarcasVehiculos(): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  return this.http.get('https://gist.github.com/AnndresRodriguez/a4216e3f82f45fc4514dc954f967fe9a#file-models-json', {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('las marcas y modelos son ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      //this.isAuthenticated.next(true);
    })
  )
}

// /api/Proveedor/ListaEstadosAgenteProveedor
ListaEstadosAgenteProveedor(): Observable<any>{
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  return this.http.get(`${this.apiUrl}/Proveedor/ListaEstadosAgenteProveedor`, {headers}).pipe(
    switchMap(( res: any  ) => {
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}

// get /api/Proveedor/ListaEstadosUnidad
ListaEstadosUnidad(): Observable<any>{
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  return this.http.get(`${this.apiUrl}/Proveedor/ListaEstadosUnidad`, {headers}).pipe(
    switchMap(( res: any  ) => {
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}


// get /api/Proveedor/ObtenerEstadosAceptacionAtenciones
ObtenerEstadosAceptacionAtenciones(): Observable<any>{
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  return this.http.get(`${this.apiUrl}/Proveedor/ObtenerEstadosAceptacionAtenciones`, {headers}).pipe(
    switchMap(( res: any  ) => {
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}



  //https://gist.github.com/AnndresRodriguez/a4216e3f82f45fc4514dc954f967fe9a#file-models-json

//POST /api/FicohsaHN/Carga_Reclamo_Sinau_BPM_Fico
GuardarBPM(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  console.log("Las credenciales que me envias son :");
  console.table(credentials); // hasta aqui funciona
 
    return this.http.post(`${this.apiUrl}/FicohsaHN/Carga_Reclamo_Sinau_BPM_Fico`, credentials, {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('Respuesta de ingresar la nueva atencion ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}

//POST /api/Proveedor/ActualizarCodigoBPMAjustador
ActualizarBPM(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  console.log("Las credenciales para actualizar son :");
  console.table(credentials); // hasta aqui funciona
    const jsonUpdate = {
      IdTablaAjustador: credentials.IdTablaAjustador,
      CodigoBPMFicohsa: credentials.CodigoBPMFicohsa,
      CodigoReclamoFicohsa: credentials.CodigoReclamoFicohsa
    }
    return this.http.post(`${this.apiUrl}/Proveedor/ActualizarCodigoBPMAjustador?IdTablaAjustador=${credentials.IdTablaAjustador}&CodigoBPMFicohsa=${credentials.CodigoBPMFicohsa}&CodigoReclamoFicohsa=${credentials.CodigoReclamoFicohsa}`, {jsonUpdate}, {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('Respuesta de ingresar la nueva atencion ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}

setPushToken(push: string){
  //this.currentPushToken = push;
  const storePushToken = Preferences.set({key:PUSH_TOKEN, value: push })
}

//POST /api/Proveedor/InsertarLesionesHospitalizacion
insertarHospitalizacion(credentials:any): Observable<any> {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  console.log("Las credenciales para actualizar son :");
  console.table(credentials); // hasta aqui funciona
    const jsonUpdate = {
      IdAjustadorAudiencia: credentials.IdAjustadorAudiencia,
      TipoLesionesTercerosAfectados: credentials.TipoLesionesTercerosAfectados,
      NombreHospital: credentials.NombreHospital
    }
    return this.http.post(`${this.apiUrl}/Proveedor/InsertarLesionesHospitalizacion?IdAjustadorAudiencia=${credentials.IdAjustadorAudiencia}&TipoLesionesTercerosAfectados=${credentials.TipoLesionesTercerosAfectados}&NombreHospital=${credentials.NombreHospital}`, {}, {headers}).pipe(
    switchMap(( res: any  ) => {
      console.log('Respuesta de ingresar la nueva atencion ');
      console.dir(res);
    return from(Promise.all(res));
    }),
    tap(_ => {
      this.isAuthenticated.next(true);
    })
  )
}





async getAtencionesActivas() {
  const headers = new HttpHeaders({Authorization: `Bearer ${this.currentAccessToken}`});
  let atencionesCount = 0;
  this.filtroAtenciones = [];
  //alert('Alla van!')
  if (this.currentUser) {
    this.MisAtencionesActivas(this.currentUser.ProveedorAgenteId).pipe(
      finalize(async () => {
      })
    ).subscribe(
      (res) => {
        this.filtroAtenciones = res;
        if (this.filtroAtenciones) {
          this.filtroAtenciones.sort((a,b)=> b.IdAtencion-a.IdAtencion);
        atencionesCount = this.filtroAtenciones.length;
  
        for (let indexFilter = 0; indexFilter < this.filtroAtenciones.length; indexFilter++) {
          const element = this.filtroAtenciones[indexFilter];
          if (indexFilter == 0) {
            this.idAtencionInicial = element.IdAtencion;
            this.verExpediente(this.idAtencionInicial);
  //            alert('idAtencion en Login es '+ this.idAtencionInicial)
          }
        }
    
        localStorage.setItem('atencionesCount', atencionesCount.toString());
        }
        
      }
    )
  }
  
}

verExpediente(idAtencion: number) {
  this.router.navigate(['./expediente'], { queryParams: { Id: idAtencion } });
}
}
