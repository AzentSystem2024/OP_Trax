import { Component } from '@angular/core';

@Component({
  selector: 'app-sign-up-form',
  templateUrl: './sign-up-form.component.html',
  styleUrls: ['./sign-up-form.component.scss'],
})
export class AppSignUpComponent {
  defaultLink = '/sign-in-form';

  buttonLink = '/sign-up-form';

  constructor() {}
}
