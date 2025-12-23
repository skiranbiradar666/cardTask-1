import { Component } from '@angular/core';
import { postsData } from './shared/const/post';
import { Ipost, Iposts } from './shared/model/post';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'cardTask-1';

  postArr : Array<Iposts> = postsData
}
