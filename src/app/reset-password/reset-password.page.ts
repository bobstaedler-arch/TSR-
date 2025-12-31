import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { resetPassword } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { MiscService } from '../services/misc/misc.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.page.html',
  styleUrls: ['./reset-password.page.scss'],
})
export class ResetPasswordPage implements OnInit {
  validations_form: FormGroup;
  validation_messages: any;
  passwordType: string = 'password';
  passwordTypeConfirm: string = 'password';
  matchPasswordError: any = false;

  constructor(
    private formBuilder: FormBuilder,
    private misc: MiscService,
    private router: Router,
    public authenticationService: AuthenticationService,
    private api: ApiService
  ) {}

  ngOnInit() {
    this.prepareForm();
  }

  prepareForm() {
    this.validations_form = this.formBuilder.group({
      password: new FormControl(
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(16),
          Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#\$%\^&\*])(?=.{8,})/),
        ])
      ),
      confirmPassword: new FormControl(
        '',
        Validators.compose([Validators.required])
      ),
    });

    this.validation_messages = {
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
      confirmPassword: [
        { type: 'required', message: 'Confirm password is required' },
      ],
    };
  }

  checkPassword(event) {
    if (event.detail.value != this.validations_form.controls.password.value) {
      this.matchPasswordError = true;
    } else {
      this.matchPasswordError = false;
    }
  }

  onSubmit(values) {
    // console.log(values);
    if (values.password && values.confirmPassword) {
      var dataToSend = {
        new_password: values.password,
        confirm_password: values.confirmPassword,
        user_id: this.authenticationService.userInfo.id,
      };
      this.misc.presentLoading();
      this.api.post(resetPassword, dataToSend).then((result: any) => {
        this.misc.closePresentLoading();
        if (result.status == 200) {
          this.prepareForm();
          this.misc.showToast(1, 'Change password successfully');
          this.router.navigate(['/settings']);
        } else {
          this.misc.showToast(0, 'Change password failed, please try again later.');
        }
      });
    }
  }
}
