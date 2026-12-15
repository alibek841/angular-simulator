import { Component, inject } from '@angular/core';
import { MessageService } from '../../message.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [NgClass],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  messageService: MessageService = inject(MessageService);
}