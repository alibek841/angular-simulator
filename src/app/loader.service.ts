import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  private readonly _isLoadingSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  readonly isLoading$: Observable<boolean> = this._isLoadingSubject.asObservable();

  showLoader(): void {
    this._isLoadingSubject.next(true);
  }

  hideLoader(): void {
    this._isLoadingSubject.next(false);
  }
}