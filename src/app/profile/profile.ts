import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  title1 = '';
  constructor(private act: ActivatedRoute) {}

  ngOnInit() {
    this.title1 = this.act.snapshot.data['title'];
  }
}
