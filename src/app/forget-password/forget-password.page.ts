import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { NavigationExtras, Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { forgetPassword } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-forget-password',
  templateUrl: './forget-password.page.html',
  styleUrls: ['./forget-password.page.scss'],
})
export class ForgetPasswordPage implements OnInit {
  validations_form: FormGroup;
  validation_messages: any;
  constructor(
    private formBuilder: FormBuilder,
    private authenticationService: AuthenticationService,
    private loadingController: LoadingController,
    private router: Router,
    private api: ApiService,
    private misc: MiscService
  ) {}

  ngOnInit() {
    this.validations_form = this.formBuilder.group({
      email: new FormControl(
        '',
        Validators.compose([
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$'),
        ])
      ),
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
    };
  }

  onSubmit(values) {
    if (values.email) {
      var dataToSend = {
        email: values.email,
      };
      this.misc.presentLoading();
      this.api.post(forgetPassword + '?email=' + values.email, dataToSend).then((result: any) => {
        if (result?.status === 200) {
          const navigationExtras: NavigationExtras = {
            state: {
              otp: result.data.otp,
              email: values.email
            }
        }
          this.router.navigate(['/otp'], navigationExtras);
        }else{
          this.misc.showToast(0, result?.data);
        }
        this.misc.closePresentLoading();
      });
    }
  }
}
