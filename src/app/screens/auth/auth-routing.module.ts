import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AuthPage } from './auth.page';

const routes: Routes = [
  {
    path: '',
    component: AuthPage
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./register/register.module').then( m => m.RegisterPageModule)
  },
  {
    path: 'verification',
    loadChildren: () => import('./verification/verification.module').then( m => m.VerificationPageModule)
  },  {
    path: 'recovery-in-app',
    loadChildren: () => import('./recovery-in-app/recovery-in-app.module').then( m => m.RecoveryInAppPageModule)
  },
  {
    path: 'recovery',
    loadChildren: () => import('./recovery/recovery.module').then( m => m.RecoveryPageModule)
  },
  {
    path: 'verification-pin-pass',
    loadChildren: () => import('./verification-pin-pass/verification-pin-pass.module').then( m => m.VerificationPinPassPageModule)
  },
  {
    path: 'passwords',
    loadChildren: () => import('./passwords/passwords.module').then( m => m.PasswordsPageModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthPageRoutingModule {}
