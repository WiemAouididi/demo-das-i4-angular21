import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LowerCasePipe } from '@angular/common';

@Component({
  selector: 'app-server',
  templateUrl: './server.html',
  styleUrl: './server.css',
  imports: [FormsModule, LowerCasePipe],
})
export class Server {
  serverID = signal(10);
  serverStatus = signal('offline');
  allowServerCreation = signal(false);
  serverCreation = signal('not created');
  serverName = signal('Server 1');
  serverCreated = signal(false);
  servers = signal(['Server 1', 'Server 2']);

  isActive = signal(true);
  isDisabled = signal(false);

  fontSize = signal(21);
  textColor = signal('blue');

  toggleActive() {
    this.isActive.set(false);
  }

  toggleDisable() {
    this.isDisabled.set(true);
  }

  getServerStatus() {
    return this.serverStatus();
  }

  onServerCreation() {
    this.serverCreation.set('created');
    this.serverCreated.set(true);
    this.servers.update((list) => [...list, this.serverName()]);
  }
}
