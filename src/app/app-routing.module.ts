import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./screens/home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'splash',
    loadChildren: () => import('./screens/splash/splash.module').then( m => m.SplashPageModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./screens/auth/auth.module').then( m => m.AuthPageModule)
  },
  {
    path: 'bottom-tab-bar',
    loadChildren: () => import('./screens/bottom-tab-bar/bottom-tab-bar.module').then(m => m.BottomTabBarPageModule)
  },
  {
    path: 'post',
    loadChildren: () => import('./screens/post/post.module').then( m => m.PostPageModule)
  },
  {
    path: 'notifications',
    loadChildren: () => import('./screens/notifications/notifications.module').then( m => m.NotificationsPageModule)
  },
  {
    path: 'video-maker-profile',
    loadChildren: () => import('./screens/video-maker-profile/video-maker-profile.module').then( m => m.VideoMakerProfilePageModule)
  },
  {
    path: 'message',
    loadChildren: () => import('./screens/message/message.module').then( m => m.MessagePageModule)
  },
  {
    path: 'edit-profile',
    loadChildren: () => import('./screens/edit-profile/edit-profile.module').then( m => m.EditProfilePageModule)
  },
  {
    path: 'profile-settings',
    loadChildren: () => import('./screens/profile-settings/profile-settings.module').then( m => m.ProfileSettingsPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./screens/profile/profile.module').then( m => m.ProfilePageModule)
  },
  {
    path: 'terms-of-use',
    loadChildren: () => import('./screens/terms-of-use/terms-of-use.module').then( m => m.TermsOfUsePageModule)
  },
  {
    path: 'geo',
    loadChildren: () => import('./screens/geo/geo.module').then( m => m.GeoPageModule)
  },{
    path: 'login',
    loadChildren: () => import('./screens/auth/login/login.module').then( m => m.LoginPageModule)
  },{
    path: 'register',
    loadChildren: () => import('./screens/auth/register/register.module').then( m => m.RegisterPageModule)
  },
  {
    path: 'search',
    loadChildren: () => import('./screens/search/search.module').then( m => m.SearchPageModule)
  },
  {
    path: 'reels',
    loadChildren: () => import('./reels/reels.module').then( m => m.ReelsPageModule)
  },
  {
    path: 'city',
    loadChildren: () => import('./screens/city/city.module').then( m => m.CityPageModule)
  },
  {
    path: 'more',
    loadChildren: () => import('./screens/more/more.module').then( m => m.MorePageModule)
  },
  {
    path: 'transportation',
    loadChildren: () => import('./screens/transportation/transportation.module').then( m => m.TransportationPageModule)
  },
  {
    path: 'comments',
    loadChildren: () => import('./screens/comments/comments.module').then( m => m.CommentsPageModule)
  },
  {
    path: 'planes',
    loadChildren: () => import('./screens/planes/planes.module').then( m => m.PlanesPageModule)
  },
  {
    path: 'eventos',
    loadChildren: () => import('./screens/eventos/eventos.module').then( m => m.EventosPageModule)
  },
  {
    path: 'documentos',
    loadChildren: () => import('./screens/documentos/documentos.module').then( m => m.DocumentosPageModule)
  },
  {
    path: 'cargar-archivos',
    loadChildren: () => import('./screens/cargar-archivos/cargar-archivos.module').then( m => m.CargarArchivosPageModule)
  },
  {
    path: 'escuela-dominical',
    loadChildren: () => import('./screens/escuela-dominical/escuela-dominical.module').then( m => m.EscuelaDominicalPageModule)
  },
  {
    path: 'alabanzas',
    loadChildren: () => import('./screens/alabanzas/alabanzas.module').then( m => m.AlabanzasPageModule)
  },
  {
    path: 'upload-image',
    loadChildren: () => import('./screens/upload-image/upload-image.module').then( m => m.UploadImagePageModule)
  },
  {
    path: 'upload-video',
    loadChildren: () => import('./screens/upload-video/upload-video.module').then( m => m.UploadVideoPageModule)
  },
  {
    path: 'upload-pdf',
    loadChildren: () => import('./screens/upload-pdf/upload-pdf.module').then( m => m.UploadPdfPageModule)
  },
  {
    path: 'upload',
    loadChildren: () => import('./screens/upload/upload.module').then( m => m.UploadPageModule)
  },
  {
    path: 'subir-imagenes',
    loadChildren: () => import('./screens/subir-imagenes/subir-imagenes.module').then( m => m.SubirImagenesPageModule)
  },
  {
    path: 'subir-videos',
    loadChildren: () => import('./screens/subir-videos/subir-videos.module').then( m => m.SubirVideosPageModule)
  },
  {
    path: 'subir-pdfs',
    loadChildren: () => import('./screens/subir-pdfs/subir-pdfs.module').then( m => m.SubirPdfsPageModule)
  },
  {
    path: 'rate',
    loadChildren: () => import('./screens/rate/rate.module').then( m => m.RatePageModule)
  },
  {
    path: 'book-animate',
    loadChildren: () => import('./screens/book-animate/book-animate.module').then( m => m.BookAnimatePageModule)
  },
  {
    path: 'modal-exit-alert',
    loadChildren: () => import('./Modales/modal-exit-alert/modal-exit-alert.module').then( m => m.ModalExitAlertPageModule)
  },
  {
    path: 'gauth',
    loadChildren: () => import('./screens/gauth/gauth.module').then( m => m.GauthPageModule)
  },
  {
    path: 'recovery',
    loadChildren: () => import('./screens/auth/recovery/recovery.module').then( m => m.RecoveryPageModule)
  },
  {
    path: 'register-animate',
    loadChildren: () => import('./screens/register-animate/register-animate.module').then( m => m.RegisterAnimatePageModule)
  },
  {
    path: 'search-result',
    loadChildren: () => import('./screens/search-result/search-result.module').then( m => m.SearchResultPageModule)
  },
  {
    path: 'expediente',
    loadChildren: () => import('./screens/expediente/expediente.module').then( m => m.ExpedientePageModule)
  },
  {
    path: 'modal-loading',
    loadChildren: () => import('./Modales/modal-loading/modal-loading.module').then( m => m.ModalLoadingPageModule)
  },
  {
    path: 'modal-alert-accept',
    loadChildren: () => import('./Modales/modal-alert-accept/modal-alert-accept.module').then( m => m.ModalAlertAcceptPageModule)
  },
  {
    path: 'grafica',
    loadChildren: () => import('./grafica/grafica.module').then( m => m.GraficaPageModule)
  },
  {
    path: 'esignature',
    loadChildren: () => import('./esignature/esignature.module').then( m => m.EsignaturePageModule)
  },
  {
    path: 'profile-agent',
    loadChildren: () => import('./screens/profile-agent/profile-agent.module').then( m => m.ProfileAgentPageModule)
  },
  {
    path: 'notification-detail',
    loadChildren: () => import('./screens/notification-detail/notification-detail.module').then( m => m.NotificationDetailPageModule)
  },
  {
    path: 'info-page',
    loadChildren: () => import('./screens/info-page/info-page.module').then( m => m.InfoPagePageModule)
  },
  {
    path: 'modal-search',
    loadChildren: () => import('./Modales/modal-search/modal-search.module').then( m => m.ModalSearchPageModule)
  },
  {
    path: 'modal-imagen',
    loadChildren: () => import('./Modales/modal-imagen/modal-imagen.module').then( m => m.ModalImagenPageModule)
  },
  {
    path: 'modal-indicadores',
    loadChildren: () => import('./Modales/modal-indicadores/modal-indicadores.module').then( m => m.ModalIndicadoresPageModule)
  },
  {
    path: 'modal-service',
    loadChildren: () => import('./Modales/modal-service/modal-service.module').then( m => m.ModalServicePageModule)
  },
  {
    path: 'modal-firma',
    loadChildren: () => import('./Modales/modal-firma/modal-firma.module').then( m => m.ModalFirmaPageModule)
  },
  {
    path: 'verification',
    loadChildren: () => import('./screens/auth/verification/verification.module').then( m => m.VerificationPageModule)
  },
  {
    path: 'verification-pin-pass',
    loadChildren: () => import('./screens/auth/verification-pin-pass/verification-pin-pass.module').then( m => m.VerificationPinPassPageModule)
  },
  {
    path: 'modal-otp',
    loadChildren: () => import('./Modales/modal-otp/modal-otp.module').then( m => m.ModalOtpPageModule)
  },
  {
    path: 'modal-polizas',
    loadChildren: () => import('./Modales/modal-polizas/modal-polizas.module').then( m => m.ModalPolizasPageModule)
  },
  {
    path: 'poliza-detalle',
    loadChildren: () => import('./screens/poliza-detalle/poliza-detalle.module').then( m => m.PolizaDetallePageModule)
  },
  {
    path: 'modal-vehiculos',
    loadChildren: () => import('./Modales/modal-vehiculos/modal-vehiculos.module').then( m => m.ModalVehiculosPageModule)
  },
  {
    path: 'home-map',
    loadChildren: () => import('./screens/home-map/home-map.module').then( m => m.HomeMapPageModule)
  },
  {
    path: 'modal-gps',
    loadChildren: () => import('./Modales/modal-gps/modal-gps.module').then( m => m.ModalGpsPageModule)
  },
  {
    path: 'modal-popover',
    loadChildren: () => import('./Modales/modal-popover/modal-popover.module').then( m => m.ModalPopoverPageModule)
  },
  {
    path: 'modal-gps-destino',
    loadChildren: () => import('./Modales/modal-gps-destino/modal-gps-destino.module').then( m => m.ModalGpsDestinoPageModule)
  },
  {
    path: 'modal-transicion',
    loadChildren: () => import('./Modales/modal-transicion/modal-transicion.module').then( m => m.ModalTransicionPageModule)
  },
  {
    path: 'expediente-solicitud',
    loadChildren: () => import('./screens/expediente-solicitud/expediente-solicitud.module').then( m => m.ExpedienteSolicitudPageModule)
  },
  {
    path: 'modal-categorias',
    loadChildren: () => import('./Modales/modal-categorias/modal-categorias.module').then( m => m.ModalCategoriasPageModule)
  },
  {
    path: 'modal-direcciones',
    loadChildren: () => import('./Modales/modal-direcciones/modal-direcciones.module').then( m => m.ModalDireccionesPageModule)
  },
  {
    path: 'modal-servicios',
    loadChildren: () => import('./Modales/modal-servicios/modal-servicios.module').then( m => m.ModalServiciosPageModule)
  },
  {
    path: 'modal-fecha',
    loadChildren: () => import('./Modales/modal-fecha/modal-fecha.module').then( m => m.ModalFechaPageModule)
  },
  {
    path: 'modal-resultado',
    loadChildren: () => import('./Modales/modal-resultado/modal-resultado.module').then( m => m.ModalResultadoPageModule)
  },
  {
    path: 'modal-paises',
    loadChildren: () => import('./Modales/modal-paises/modal-paises.module').then( m => m.ModalPaisesPageModule)
  },
  {
    path: 'modal-departamentos',
    loadChildren: () => import('./Modales/modal-departamentos/modal-departamentos.module').then( m => m.ModalDepartamentosPageModule)
  },
  {
    path: 'modal-ciudades',
    loadChildren: () => import('./Modales/modal-ciudades/modal-ciudades.module').then( m => m.ModalCiudadesPageModule)
  },
  {
    path: 'modal-colonias',
    loadChildren: () => import('./Modales/modal-colonias/modal-colonias.module').then( m => m.ModalColoniasPageModule)
  },
  {
    path: 'modal-confirmacion',
    loadChildren: () => import('./Modales/modal-confirmacion/modal-confirmacion.module').then( m => m.ModalConfirmacionPageModule)
  },
  {
    path: 'modal-confirmacion-destino',
    loadChildren: () => import('./Modales/modal-confirmacion-destino/modal-confirmacion-destino.module').then( m => m.ModalConfirmacionDestinoPageModule)
  },
  {
    path: 'expediente-cliente',
    loadChildren: () => import('./screens/expediente-cliente/expediente-cliente.module').then( m => m.ExpedienteClientePageModule)
  },
  {
    path: 'expediente-emergencia',
    loadChildren: () => import('./screens/expediente-emergencia/expediente-emergencia.module').then( m => m.ExpedienteEmergenciaPageModule)
  },
  {
    path: 'modal-lugares',
    loadChildren: () => import('./Modales/modal-lugares/modal-lugares.module').then( m => m.ModalLugaresPageModule)
  },
  {
    path: 'modal-cancelacion',
    loadChildren: () => import('./Modales/modal-cancelacion/modal-cancelacion.module').then( m => m.ModalCancelacionPageModule)
  },
  {
    path: 'modal-tipo-asistencias',
    loadChildren: () => import('./Modales/modal-tipo-asistencias/modal-tipo-asistencias.module').then( m => m.ModalTipoAsistenciasPageModule)
  },
  {
    path: 'modal-loader',
    loadChildren: () => import('./Modales/modal-loader/modal-loader.module').then( m => m.ModalLoaderPageModule)
  },
  {
    path: 'modal-tipo-servicio',
    loadChildren: () => import('./Modales/modal-tipo-servicio/modal-tipo-servicio.module').then( m => m.ModalTipoServicioPageModule)
  },
  {
    path: 'passwords',
    loadChildren: () => import('./screens/auth/passwords/passwords.module').then( m => m.PasswordsPageModule)
  },
  {
    path: 'modal-gps-tactil',
    loadChildren: () => import('./Modales/modal-gps-tactil/modal-gps-tactil.module').then( m => m.ModalGpsTactilPageModule)
  },
  {
    path: 'modal-polizas-emergencia',
    loadChildren: () => import('./Modales/modal-polizas-emergencia/modal-polizas-emergencia.module').then( m => m.ModalPolizasEmergenciaPageModule)
  },  {
    path: 'modal-empresa-conductor',
    loadChildren: () => import('./Modales/modal-empresa-conductor/modal-empresa-conductor.module').then( m => m.ModalEmpresaConductorPageModule)
  }




];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
