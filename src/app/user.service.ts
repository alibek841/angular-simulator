import { Injectable, inject} from '@angular/core';
import { BehaviorSubject, Observable, catchError, finalize, of, tap} from 'rxjs';
import { User} from './user.interface';
import { UserApiService} from './user-api.service';
import { LoaderService} from './loader.service';
import {MessageService} from './message.service';

@Injectable({
	providedIn: 'root'
})
export class UserService {
  private readonly userApi: UserApiService = inject(UserApiService);
 private readonly loaderService: LoaderService = inject(LoaderService);
  private readonly messageService: MessageService = inject(MessageService);

  private readonly _users$: BehaviorSubject<User[]> = new BehaviorSubject<User[]>([]);
  public readonly users$: Observable<User[]> = this._users$.asObservable();

  public setUsers(users: User[]): void {
    this._users$.next(users);
  }

  public getUsers(): Observable<User[]> {
    return this.users$;
  }

  public loadUsers(): Observable<User[]> {
    this.loaderService.showLoader();

    return this.userApi.getUsers().pipe(
      tap((users: User[]): void => this.setUsers(users)),
      catchError((): Observable<User[]> => {
        this.messageService.showError('Не удалось загрузить пользователей');
        return of([]);
      }),
      finalize((): void => this.loaderService.hideLoader())
    );
  }
}
