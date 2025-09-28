import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AiService {
  getReply(message: string): Observable<string> {
    const lowerMsg = message.toLowerCase();

    let reply = "I'm not sure I understand 🤔";

    if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      reply = 'Hello! 👋 How are you today?';
    } else if (lowerMsg.includes('bye')) {
      reply = 'Goodbye! Take care 👋';
    } else if (lowerMsg.includes('help')) {
      reply = 'Sure! What do you need help with? 🛠️';
    } else if (lowerMsg.includes('weather')) {
      reply = 'It looks sunny outside ☀️ (at least in my imagination!)';
    } else {
      // fallback random reply
      const randomReplies = [
        "That's interesting! Tell me more.",
        "Haha, that’s funny! 😂",
        "I’m thinking about that... 🤔",
        "Could you explain a bit more?",
        "Sounds good! 👍",
      ];
      reply = randomReplies[Math.floor(Math.random() * randomReplies.length)];
    }

    // simulate typing delay
    return of(reply).pipe(delay(1000));
  }
}
