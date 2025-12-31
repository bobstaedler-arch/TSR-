import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { isPlatform, LoadingController } from '@ionic/angular';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  validations_form: FormGroup;
  validation_messages: any;
  passwordType: string = 'password';
  constructor(
    private formBuilder: FormBuilder,
    private loadingController: LoadingController,
    private authenticationService: AuthenticationService,
    private router: Router,
    private misc: MiscService
  ) { }

  ngOnInit() {
    this.validations_form = this.formBuilder.group({
      email: new FormControl('',
        Validators.compose([
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$'),
        ])
      ),
      password: new FormControl('', Validators.compose([Validators.required])),
    });

    this.validation_messages = {
      email: [
        {
          type: 'required',
          message: 'Email is required.',
        },
        {
          type: 'pattern',
          message: 'Please match the requested format.',
        },
      ],
      password: [
        {
          type: 'required',
          message: 'Password is required.',
        },
      ],
    };
  }

  onSubmit(values) {
    var device_token = localStorage.getItem('device_token');
    if (values.email && values.password) {
      var dataToSend = {
        username: values.email,
        password: values.password,
        device_type: isPlatform("android") ? "android" : (isPlatform("ios") ? "ios" : "web"),
        device_token:
          device_token,
        device_id: localStorage.getItem('device_id') || "123"
      };

      // console.log("here",dataToSend)
      this.misc.presentLoading();
      this.authenticationService
        .login(dataToSend)
        .then((result: any) => {
          if (result.status == 200) {
            this.misc.closePresentLoading();
            this.misc.showToast(1, 'Login Successfully');
            this.router.navigate(['/dashboard']);
          } else {
            this.misc.closePresentLoading();
            this.misc.showToast(0, result.data);
          }
        })
        .catch((error) => {
          this.misc.closePresentLoading();
          this.misc.showToast(0, error);
        });
    } else {
      this.misc.showToast(0, 'Please fill the required fields');
    }
  }
}
