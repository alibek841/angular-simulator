import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { User } from '../../user.interface';
import { UserService } from '../../user.service';


@Component({
  selector: 'app-users',
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent implements OnInit {
  private readonly userService: UserService = inject(UserService);

  public readonly users$: Observable<User[]> = this.userService.getUsers();

  public ngOnInit(): void {
    this.userService.loadUsers().subscribe();
  }
}