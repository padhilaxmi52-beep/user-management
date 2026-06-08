import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
// UserListComponent not exported from './user-list/user-list'.
// Temporarily route 'users' to Dashboard until the user-list component is properly exported.
import { AddUserComponent } from './add-user/add-user';

export const routes: Routes = [ 
  { path: '', component: Dashboard },
   
  {
    path: 'users',
    component: Dashboard
  },
{
  path: 'add-user',
  component: AddUserComponent
}
  
];