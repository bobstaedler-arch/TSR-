import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { changePasswordByEmail } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { MiscService } from '../services/misc/misc.service';
@Component({
  selector: 'app-otp',
  templateUrl: './otp.page.html',
  styleUrls: ['./otp.page.scss'],
})
export class OtpPage implements OnInit {
  validations_form: FormGroup;
  validation_messages: any;
  otp: any;
  email: any;
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private api: ApiService,
    private misc: MiscService
  ) {}

  ngOnInit() {
    const extraState = this.router.getCurrentNavigation().extras.state;
    if (extraState) {
      console.log(extraState)
      const {email, otp} = extraState;
      this.email = email;
      this.otp = otp;
    }
      
    this.validations_form = this.formBuilder.group({
      otp: new FormControl(
        '',
        Validators.compose([
          Validators.required,
        ])
      ),
      password: new FormControl(
        '',
        Validators.compose([
          Validators.required,
        ])
      ),
      confirmPassword: new FormControl(
        '',
        Validators.compose([
          Validators.required,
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
      password: [
        {
          type: 'required',
          message: 'Password is required.',
        },
      ],
      confirmPassword: [
        {
          type: 'required',
          message: 'Confirm is required.',
        },
      ],
    };
  }

  onSubmit(values) {
    if(values.password !== values.confirmPassword){
      this.misc.showToast(0,"Password and confirm password should be same");
    }else if(values.otp != this.otp){
      this.misc.showToast(0,"Invalid Otp");
    }else{
      var dataToSend = {
        otp: this.otp,
        email: this.email,
        password: values.password,
        confirm_password: values.confirmPassword,
      };
      this.misc.presentLoading();
      this.api.post(changePasswordByEmail + '?email=' + this.email + "&password="+values.password+"&confirm_password="+values.confirmPassword, dataToSend).then((result: any) => {
        if (result?.status === 200) {
          this.router.navigate(['/login']);
          this.misc.showToast(1, result?.data);
        }else{
          this.misc.showToast(0, result?.data);
        }
        this.misc.closePresentLoading();
      });
    }
  }
}
