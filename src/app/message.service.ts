import { Injectable } from '@angular/core';
import { Message } from './message.interface';
import { MessageType } from '../enums/message-type.enum';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private _messages: Message[] = [];
  private _nextId: number = 1;

  get messages(): ReadonlyArray<Message> {
    return this._messages;
  }

  private addMessage(title: string, text: string, type: MessageType): void {
    const newMessage: Message = {
      id: this._nextId++,
      title,
      text,
      type,
    };

    this._messages = [newMessage, ...this._messages];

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
    this._messages = this._messages.filter((m: Message) => m.id !== id);
  }
}