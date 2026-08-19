import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login.component';
import { EmployeeLayoutComponent } from './layout/employee-layout/employee-layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [

  // Login
  {
    path: '',
    component: LoginComponent
  },

  // Employee Layout
  {
    path: 'employee',
    component: EmployeeLayoutComponent,
    children: [

      // Dashboard
      {
        path: 'dashboard',
        component: DashboardComponent
      },

      // /employee → /employee/dashboard
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }

    ]
  }

];