// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
};
export const version = 2.7;

<<<<<<< HEAD

const serverUrl = 'https://dashboard.svsynergy.com/api';
export const imageUrl = 'https://dashboard.svsynergy.com/upload/item/';

=======
const serverUrl = 'https://dashboard.svsynergy.com/api';
export const imageUrl = 'https://dashboard.svsynergy.com/upload/item/'
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae

export const register = `${serverUrl}/register`;
export const login = `${serverUrl}/login`;
export const validatetoken = `${serverUrl}/login/validate`;
export const forgetPassword = `${serverUrl}/password/email`;
export const changePasswordByEmail = `${serverUrl}/set-password-email`;
export const myProfile = `${serverUrl}/my-profile`;
export const dashboard = `${serverUrl}/dashboard`;
export const news = `${serverUrl}/news`;
export const newsMedia = `${serverUrl}/news?category_name=media`;
export const allChannels = `${serverUrl}/ocean_contents`;
export const allChannel = `${serverUrl}/ocean-channels`;
export const groups = `${serverUrl}/groups`;
export const resetPassword = `${serverUrl}/change-password`;
export const notification = `${serverUrl}/update-notification`;
export const updateProfile = `${serverUrl}/my-profile`;
export const events = `${serverUrl}/event`;
export const content = `${serverUrl}/ocean_contents`;
export const contenttype = `${serverUrl}/content-type`;
export const getQuestionslist = `${serverUrl}/ocean_quiz_survey`;
export const config = `${serverUrl}/config`;
export const group = `${serverUrl}/group`;
export const notifications = `${serverUrl}/notification`;
export const category = `${serverUrl}/category`;
export const community = `${serverUrl}/community`;
export const podcast = `${serverUrl}/podcast`;

<<<<<<< HEAD
=======


>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
// export const firebaseConfig = {
//   apiKey: "AIzaSyBJY7tH4FsoikqF6rQkQvKKxVbcJYhEx60",
//   authDomain: "splusni.firebaseapp.com",
//   databaseURL: "https://splusni-default-rtdb.firebaseio.com",
//   projectId: "splusni",
//   storageBucket: "splusni.appspot.com",
//   messagingSenderId: "1006362968996",
//   appId: "1:1006362968996:web:9b7ed0c3fb341cc0b27731",
//   measurementId: "G-BFJNGNKXP9"
// };

<<<<<<< HEAD
=======

>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
