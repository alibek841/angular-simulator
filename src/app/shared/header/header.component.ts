import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  id: string;
  path: string;
  label: string;
  isRoute: boolean;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  navItems: NavItem[] = [
    { id: 'nav-home', path: '/', label: 'Главная', isRoute: true },
    { id: 'nav-users', path: '/users', label: 'Пользователи', isRoute: true },
    { id: 'nav-about-guide', path: '#', label: 'Про гида', isRoute: false },
    { id: 'nav-tour-program', path: '#', label: 'Программа тура', isRoute: false },
    { id: 'nav-price', path: '#', label: 'Стоимость', isRoute: false },
    { id: 'nav-blog', path: '#', label: 'Блог', isRoute: false },
    { id: 'nav-contacts', path: '#', label: 'Контакты', isRoute: false }
  ];
}