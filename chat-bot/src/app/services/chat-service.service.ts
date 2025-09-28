import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { of, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ChatService {
  // For mock data we'll just use local in-memory array and simulate observable
  private messages = [
    { id:1, sender: 'Bot', text: 'Welcome to Angular Messenger', timestamp: new Date().toISOString() },
    { id:2, sender: 'You', text: 'Hello!', timestamp: new Date().toISOString() }
  ];

  constructor(private http: HttpClient) {}

  getMessages(): Observable<any[]> {
    // In real app you'd call HTTP. Here we return observable of local array.
    return of(this.messages);
  }

  addMessage(msg: any): Observable<any> {
    const newMsg = { id: this.messages.length + 1, ...msg, timestamp: new Date().toISOString() };
    this.messages.push(newMsg);
    return of(newMsg);
  }
}
