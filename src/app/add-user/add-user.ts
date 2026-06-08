import { Component } from '@angular/core';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-add-user',
  template: `
    <div class="add-user">
      <h2>Add User</h2>
      <form (ngSubmit)="saveUser()">
        <label>
          Name:
          <input type="text" [(ngModel) ]="user.name" name="name" />
        </label>
        <br />
        <label>
          Email:
          <input type="email" [(ngModel) ]="user.email" name="email" />
        </label>
        <br />
        <label>
          Phone:
          <input type="text" [(ngModel) ]="user.phone" name="phone" />
        </label>
        <br />
        <button type="button" (click)="saveUser()">Save</button>
      </form>
    </div>
  `,
  styleUrls: ['./add-user.css']
})
export class AddUserComponent {

  user = {
    name: '',
    email: '',
    phone: ''
  };

  constructor(private userService: UserService) {}

  saveUser() {


    this.user = {
      name: '',
      email: '',
      phone: ''
    };

    alert('User Added Successfully');
  }
}