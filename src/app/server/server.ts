import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass, NgStyle } from '@angular/common';
import { isActive } from '@angular/router';

@Component({
  selector: 'app-server',
  templateUrl: './server.html',
  styleUrl: './server.css',
  imports: [FormsModule, NgClass, NgStyle],
})
export class Server {
  serverID = 10;
  serverStatus = 'offline';
  allowServerCreation = false;
  serverCreation = 'not created';
  serverName = 'Server 1';
  serverCreated = false;
  servers = ['Server 1', 'Server 2'];

  isActive = true;
  isDisabled = false;

  fontSize = 21;
  textColor = 'blue';

  toggleActive() {
    this.isActive = false;
  }

  toggleDisable() {
    this.isDisabled = true;
  }

  getServerStatus() {
    return this.serverStatus;
  }

  onServerCreation() {
    this.serverCreation = 'created';
    this.serverCreated = true;
    //alert('Server was created!!');
    this.servers.push(this.serverName);
  }
}
