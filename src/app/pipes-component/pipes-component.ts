import { Component } from '@angular/core';
import { DatePipe,CurrencyPipe,UpperCasePipe,LowerCasePipe,PercentPipe,DecimalPipe, SlicePipe, TitleCasePipe } from '@angular/common';
@Component({
  selector: 'app-pipes-component',
  imports: [DatePipe,CurrencyPipe,UpperCasePipe,LowerCasePipe,DecimalPipe,PercentPipe,SlicePipe,TitleCasePipe],
  templateUrl: './pipes-component.html',
  styleUrl: './pipes-component.css'
})
export class PipesComponent {
  //declaring variables where values needs basic transformation
  todaysDate: Date = new Date();
  productPrice : number = 1250.5;
  welcomeMessage : string = "Hello Angular learners";
  courseName: string = 'introduction to angular pipes';
  productRatings = 4.5678;
  discount : number = 0.25;
  productName : string = 'Angular E book'
}
