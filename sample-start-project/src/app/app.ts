import { Component, signal } from '@angular/core';
// import { HeaderComponent } from "./header/header.component";
// import { User } from "./user/user";
import { DUMMY_USERS } from './dummy-users';
// import { Tasks } from './tasks/tasks';

@Component({
  selector: 'app-root',
  standalone: false,
  // imports: [HeaderComponent, User, Tasks, ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users = DUMMY_USERS;
  selectedUserId?: string;

  onSelectUser(userId: string) {
    this.selectedUserId = userId;
  }

  get selectedUser() {
    return this.users.find(u => u.id === this.selectedUserId);
  }
}
