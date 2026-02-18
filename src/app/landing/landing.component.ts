import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone:false,
  templateUrl:'./landing.component.html',
  styleUrls:['./landing.component.css']

})
export class LandingComponent {
  constructor(private router: Router) {}

  user() {
    this.router.navigate(['/ticket']);
  }
  admin() {
    this.router.navigate(['/admin']);   
  }


}