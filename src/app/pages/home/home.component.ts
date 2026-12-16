import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from '../../message.service';
import { MessageType } from './../../../enums/message-type.enum';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly messageService: MessageService = inject(MessageService);

  readonly MessageType: typeof MessageType = MessageType; // <-- ВОТ СЮДА

  selectedLocation: string = '';
  selectedDate: string = '';
  selectedParticipants: string = '';

  features: Feature[] = [
    {
      icon: 'guide-icon',
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      icon: 'safety-icon',
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      icon: 'price-icon',
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    }
  ];

  showMessage(type: MessageType, text: string): void {
    switch (type) {
      case MessageType.INFO:
        this.messageService.showInfo(text);
        break;
      case MessageType.WARNING:
        this.messageService.showWarn(text);
        break;
      case MessageType.SUCCESS:
        this.messageService.showSuccess(text);
        break;
      case MessageType.ERROR:
        this.messageService.showError(text);
        break;
    }
  }
}