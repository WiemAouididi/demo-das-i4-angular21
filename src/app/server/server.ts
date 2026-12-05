import { Component } from '@angular/core';

@Component({
  selector: 'app-server',
  templateUrl: './server.html',
  styleUrl: './server.css',
})
export class Server {
  serverID = 10;
  serverStatus = 'offline';
  allowServerCreation = true;

  getServerStatus() {
    return this.serverStatus;
  }
}
