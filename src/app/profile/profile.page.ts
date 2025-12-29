import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ActionSheetController, Platform } from '@ionic/angular';
import { groups, imageUrl, myProfile, updateProfile } from 'src/environments/environment';
import { ApiService } from '../services/api/api.service';
import { AuthenticationService } from '../services/authentication/authentication.service';
import { MiscService } from '../services/misc/misc.service';
import {
  Camera,
  CameraResultType,
  CameraSource,
  Photo,
} from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';
export interface UserPhoto {
  filepath: string;
  webviewPath: string;
}
interface role {
  value: string;
  label: string;
}
@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})

export class ProfilePage implements OnInit {
  isIOS: boolean = false;
  selectedCountries2: string[] = [];
  validations_form: FormGroup;
  validation_messages: any;
  passwordType: string = 'password';
  profileData: any = {};
  options: string = 'user';
  base64Image: string;
  userProfilePic: string;
  userCoverPic: string;
  isLoading = false;
  photos: UserPhoto[] = [];
  imageUrl = imageUrl;
  
  constructor(
    private formBuilder: FormBuilder,
    private misc: MiscService,
    private api: ApiService,
    private authenticationService: AuthenticationService,
    private router: Router,
    private actionSheetController: ActionSheetController,
    private platform: Platform
  ) { }

  ngOnInit() {
    this.isIOS = this.platform.is('ios');
    this.getProfile();
    // this.group();
    this.prepareForm();
  }

  prepareForm() {
    var selectGroups = [];
    this.profileData?.groups?.length > 0 &&
      this.profileData?.groups.forEach((element) => {
        selectGroups.push({
          id: element.group_id.toString(),
          name: element.group_name,
        });
      });

    this.validations_form = this.formBuilder.group({
      name: new FormControl(
        this.profileData?.first_name ? this.profileData?.first_name : '',
        Validators.compose([
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.required,
        ])
      ),
      lastname: new FormControl(
        this.profileData?.last_name ? this.profileData?.last_name: '',
        Validators.compose([
          Validators.minLength(3),
          Validators.maxLength(50),
          Validators.required,
        ])
      ),
      email: new FormControl(
        this.authenticationService?.userInfo?.email
          ? this.authenticationService?.userInfo?.email
          : '',
        Validators.compose([])
      ),
     
    });
    this.validation_messages = {
      name: [
        {
          type: 'minlength',
          message: 'Name must be at least 3 characters long.',
        },
        {
          type: 'maxlength',
          message: 'Name cannot be more than 50 characters long.',
        },
        {
          type: 'required',
          message: 'Name is required.',
        },
      ],
      lastname: [
        {
          type: 'minlength',
          message: 'Name must be at least 3 characters long.',
        },
        {
          type: 'maxlength',
          message: 'Name cannot be more than 50 characters long.',
        },
        {
          type: 'required',
          message: 'Name is required.',
        },
      ],
      role: [{ type: 'required', message: 'Select Your Role.' }],
    };
  }

  // group() {
  //   this.api.get(groups).then((result: any) => {
  //     if (result.status == 200) {
  //       this.options = result.data;
  //     } else {
  //       this.misc.showToast(0, result?.data?.message);
  //     }
  //   });
  // }

  getProfile() {
    this.api.get(myProfile).then((result: any) => {
      if (result.status == 200) {
        this.profileData = result.data;
        if(this.profileData.info===null){
          this.profileData.info = {};
        }else{
          this.profileData.info.avatar = imageUrl + this.profileData.info.avatar
        }
        
        // console.log("here", result.data);
        // this.group();
        this.prepareForm();
      } else {
        this.misc.showToast(0, result?.message);
      }
    });
  }

  onSubmit(values) {
    // console.log("onSubmit", values);
    if (values.name && values.lastname) {
      // var roleIds = [];
      // values.role.forEach((role) => {
      //   roleIds.push(role.id);
      // });
      var dataToSend = {
        user_id: parseInt(this.authenticationService.userInfo.id),
        email:(this.authenticationService.userInfo.email),
        first_name: values.name,
        last_name: values.lastname,
        avatar_upload: this.profileData.info.avatar,
      };
      // console.log(JSON.stringify(dataToSend))
      this.misc.presentLoading();
      this.api.post(updateProfile, dataToSend).then((result: any) => {
        // console.log("result",result)
        this.misc.closePresentLoading();
        if (result.status == 200) {
          this.authenticationService.imageState.next(true)
          this.getProfile();
          this.prepareForm();
          this.misc.showToast(1, 'User update successfully');
          this.router.navigate(['/settings']);
        } else {
          this.misc.showToast(0, 'User updata failed, please try again later.');
        }
      });
    }
  }

  async addNewToGallery(source) {
    // Take a photo
    const capturedPhoto = await Camera.getPhoto({
      resultType: CameraResultType.DataUrl,
      source: source,
      quality: 150,
    });
    this.profileData.info.avatar = capturedPhoto.dataUrl;
    // console.log(this.profileData.info.avatar)
    this.base64Image = capturedPhoto.dataUrl

  }
  async addPhotoToGallery() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Select Camera type',
      buttons: [{
        text: 'Camera',
        icon: 'camera',
        handler: () => {

          this.addNewToGallery(CameraSource.Camera);
          console.log('Share clicked');
        }
      }, {
        text: 'Gallery',
        icon: 'images',
        handler: () => {

          this.addNewToGallery(CameraSource.Photos);
          console.log('Share clicked');
        }
      }, {
        text: 'Cancel',
        icon: 'close',
        role: 'cancel',
        handler: () => {
          console.log('Cancel clicked');
        }
      }]
    });
    await actionSheet.present();

    const { role, data } = await actionSheet.onDidDismiss();
    console.log('onDidDismiss resolved with role and data', role, data);
  }
}
