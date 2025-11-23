import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, switchMap } from 'rxjs';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Практична робота №7 — RxJS switchMap</h1>

    <label>Виберіть ID користувача:</label>
    <select (change)="changeUserId($event)">
      <option *ngFor="let u of users" [value]="u.id">{{ u.name }}</option>
    </select>

    <h2>Пости користувача:</h2>

    <ul>
      <li *ngFor="let p of posts">{{ p.title }}</li>
    </ul>
  `
})
export class AppComponent {

  users: any[] = [];
  posts: any[] = [];

  private selectedUserId$ = new BehaviorSubject<number>(1);

  constructor(private api: ApiService) {}

  ngOnInit() {
    
    this.api.getUsers().subscribe(users => this.users = users);

    
    this.selectedUserId$
      .pipe(
        switchMap(id => this.api.getPostsByUserId(id))
      )
      .subscribe(posts => this.posts = posts);
  }

  changeUserId(event: any) {
    const id = Number(event.target.value);
    this.selectedUserId$.next(id);
  }
}
