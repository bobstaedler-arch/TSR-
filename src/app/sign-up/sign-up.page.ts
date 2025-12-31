import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { isPlatform, LoadingController } from '@ionic/angular';
import { group } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { MiscService } from '../services/misc/misc.service';
interface role {
  id: number;
  name: string;
}
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.page.html',
  styleUrls: ['./sign-up.page.scss'],
})
export class SignUpPage implements OnInit {
  selectedCountries2: string[] = [];
  validations_form: FormGroup;
  validation_messages: any;
  passwordType: string = 'password';

  roles: role[] = [
      ];

  constructor(
    private formBuilder: FormBuilder,
    private loadingController: LoadingController,
    private authenticationService: AuthenticationService,
    private router: Router,
    private misc: MiscService,
    private apiService: ApiService
  ) { }

  async ngOnInit() {
    this.validations_form = this.formBuilder.group({
      first_name: new FormControl(
        '',
        Validators.compose([
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.required,
        ])
      ),
      last_name: new FormControl('', Validators.compose([Validators.required])),
      email: new FormControl(
        '',
        Validators.compose([
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$'),
        ])
      ),
      password: new FormControl(
        '',
        Validators.compose([
          Validators.minLength(8),
          Validators.maxLength(16),
          Validators.required,
          Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#\$%\^&\*])(?=.{8,})/),
        ])
      ),
      role: new FormControl('', Validators.compose([Validators.required])),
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
      first_name: [
        {
          type: 'minlength',
          message: 'First Name must be at least 3 characters long.',
        },
        {
          type: 'maxlength',
          message: 'First Name cannot be more than 50 characters long.',
        },
        {
          type: 'required',
          message: 'First Name is required.',
        },
      ],
      last_name: [
        {
          type: 'minlength',
          message: 'Last Name must be at least 5 characters long.',
        },
        {
          type: 'maxlength',
          message: 'Last Name cannot be more than 50 characters long.',
        },
        {
          type: 'required',
          message: 'Last Name is required.',
        },
      ],
      role: [{ type: 'required', message: 'Select Your Group.' }],
      password: [
        {
          type: 'minlength',
          message: 'Password must be at least 8 characters long.',
        },
        {
          type: 'maxlength',
          message: 'Password cannot be more than 16 characters long.',
        },
        {
          type: 'required',
          message: 'Password is required.',
        },
        {
          type: 'pattern',
          message:
            'Password must be at least one uppercase letter, one lowercase letter, one number and one special character.',
        },
      ],
    };

    var data: any = await this.apiService.get(group);
    this.roles = data.data;
  }

  onSubmit(values) {

    if (
      values.first_name &&
      values.last_name &&
      values.email &&
      values.password &&
      values.role
    ) {
      var device_token = localStorage.getItem('device_token');
      var dataToSend = {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        password: values.password,
        role: "user groups",
        device_type: isPlatform("android") ? "android" : (isPlatform("ios") ? "ios" : "web"),
        device_token:
          device_token,
        device_id: localStorage.getItem('device_id') || 123,
        groups: values.role
      };
      // console.log(device_token)
      // alert(device_token)
      this.misc.presentLoading();
      this.authenticationService
        .signupUp(dataToSend)
        .then((resp) => {
          const result: any = resp;
          if (result.status == 200) {
            this.misc.closePresentLoading();
            this.misc.showToast(1, 'Login Successfully');
            localStorage.setItem('USERTOKEN', result?.data?.token);
            this.router.navigate(['/dashboard']);
          } else {
            this.misc.closePresentLoading();
            this.misc.showToast(0, result?.data);
          }
        })
        .catch((error) => {
          this.misc.closePresentLoading();
          this.misc.showToast(0, error);
        });
    }
  }
}
