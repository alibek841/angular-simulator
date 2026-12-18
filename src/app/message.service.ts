import { Injectable } from '@angular/core';
import { Message } from './message.interface';
import { MessageType } from '../enums/message-type.enum';
import {BehaviorSubject, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private readonly _messages$: BehaviorSubject<Message[]>= new BehaviorSubject<Message[]>([]);
	public readonly messages$: Observable<Message[]> = this._messages$.asObservable();
	private _nextId: number = 1;


  private addMessage(title: string, text: string, type: MessageType): void {
    const newMessage: Message = {
      id: this._nextId++,
      title,
      text,
      type,
    };

    const current: Message[] =this._messages$.getValue();
		this._messages$.next([newMessage, ...current]);

    setTimeout(() => {
      this.closeMessage(newMessage.id);
    }, 5000);
  }

  showSuccess(text: string): void {
    this.addMessage('Успех', text, MessageType.SUCCESS);
  }

  showInfo(text: string): void {
    this.addMessage('Информация', text, MessageType.INFO);
  }

  showWarn(text: string): void {
    this.addMessage('Внимание', text, MessageType.WARNING);
  }

  showError(text: string): void {
    this.addMessage('Ошибка', text, MessageType.ERROR);
  }

  closeMessage(id: number): void {
    const current: Message[] = this._messages$.getValue();
    this._messages$.next(current.filter(message => message.id !== id));
  }
}