import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MessageInputComponent } from '../message-input/message-input.component';
import { AiService } from '../../services/ai-chat.service';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [CommonModule, DatePipe, MessageInputComponent],
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.css']
})
export class ChatWindowComponent {
  messages: { sender: string, text: string, time: Date }[] = [
    { sender: 'them', text: 'Hey! I am your AI assistant 🤖', time: new Date() }
  ];

  private aiService = inject(AiService);

  handleSendMessage(message: string) {
    if (!message.trim()) return;

    // Push user message
    this.messages.push({ sender: 'me', text: message, time: new Date() });

    // Get AI reply
    this.aiService.getReply(message).subscribe((reply: string) => {
      this.messages.push({ sender: 'them', text: reply as string, time: new Date() });
    });
  }
}
