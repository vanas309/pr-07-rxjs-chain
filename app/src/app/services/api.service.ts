import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private URL = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.URL}/users`);
  }

  getPostsByUserId(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.URL}/posts?userId=${id}`);
  }
}
