import { Component } from '@angular/core';
import { postsData, products } from './shared/const/post';
import { Ipost, Iposts, Iproduct } from './shared/model/post';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Product Cards';

  postArr : Array<Iposts> = postsData

  productArr : Array<Iproduct> = products
}
