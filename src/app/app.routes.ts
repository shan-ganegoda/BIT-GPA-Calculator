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
        path: '', pathMatch: 'full', title: 'BIT GPA Calculator for UCSC BIT students (2022 to 2026 intakes) | CodeHelio',
        data: {path: ''},
        loadComponent: () => import('./component/home/home.component').then(m => m.HomeComponent),
      },
      {
        path: 'progression', title: 'Progress report | BIT GPA Calculator',
        // Shows the visitor's own grades, so there is nothing here for search engines.
        data: {path: 'progression', noindex: true},
        loadComponent: () => import('./component/progressionpage/progressionpage.component').then(m => m.ProgressionpageComponent),
      },
      {
        path: 'contactus', title: 'Contact us | BIT GPA Calculator',
        data: {path: 'contactus', description: 'Questions or feedback about the BIT GPA Calculator? Send CodeHelio a message.'},
        loadComponent: () => import('./component/contact-us/contact-us.component').then(m => m.ContactUsComponent),
      },
      {
        path: 'about', title: 'About CodeHelio | BIT GPA Calculator',
        data: {path: 'about', description: 'CodeHelio, the Sri Lankan software team behind the free BIT GPA Calculator, builds custom web apps, mobile apps and business systems.'},
        loadComponent: () => import('./component/about/about.component').then(m => m.AboutComponent),
      },
    ],
  },
  {path: '**', redirectTo: ''},
];
