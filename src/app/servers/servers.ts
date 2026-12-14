import { Component, signal } from '@angular/core';
import { ServerDetail } from '../server-detail/server-detail';

@Component({
  selector: 'app-servers',
  imports: [ServerDetail],
  templateUrl: './servers.html',
  styleUrl: './servers.css',
})
export class Servers {
  serverName = signal('Server 1');
  serverStatus = signal('offline');

  onServerDelete(name: string) {
    console.log('Serveur supprimé:', name);
  }
}
