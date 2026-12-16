import {Routes} from '@angular/router';
import {MainwindowComponent} from './component/mainwindow/mainwindow.component';

export const routes: Routes = [
  // Old /main/... links still work.
  {path: 'home', redirectTo: '', pathMatch: 'full'},
  {path: 'main', redirectTo: '', pathMatch: 'full'},
  {path: 'main/gpacalculator', redirectTo: '', pathMatch: 'full'},
  {path: 'main/:page', redirectTo: ':page'},
  {
    path: '', component: MainwindowComponent, children: [
      {
        path: '', pathMatch: 'full', title: 'BIT GPA Calculator',
        loadComponent: () => import('./component/home/home.component').then(m => m.HomeComponent),
      },
      {
        path: 'progression', title: 'Progress report · BIT GPA Calculator',
        loadComponent: () => import('./component/progressionpage/progressionpage.component').then(m => m.ProgressionpageComponent),
      },
      {
        path: 'contactus', title: 'Contact us · BIT GPA Calculator',
        loadComponent: () => import('./component/contact-us/contact-us.component').then(m => m.ContactUsComponent),
      },
      {
        path: 'about', title: 'About · BIT GPA Calculator',
        loadComponent: () => import('./component/about/about.component').then(m => m.AboutComponent),
      },
    ],
  },
  {path: '**', redirectTo: ''},
];
