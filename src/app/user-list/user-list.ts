import { Component } from '@angular/core';

Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export interface User {
  id?: number;
  name: string;
  email: string;
  phone: string;
}
