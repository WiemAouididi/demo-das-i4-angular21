import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  id1 = input.required<number>();
  name1 = input.required<string>();

  // user! : {id: number, name:string};
  //
  // constructor(private act: ActivatedRoute) {}
  //
  // ngOnInit() {
  //   this.user = { id: this.act.snapshot.params['id1'],
  //                 name: this.act.snapshot.params['name1']};
  //
  // }
}
