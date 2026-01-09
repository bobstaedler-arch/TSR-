import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
<<<<<<< HEAD
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./login/login.module').then((m) => m.LoginPageModule),
  },

  {
    path: 'ocean-channels',
    loadChildren: () =>
      import('./channel/channel.module').then((m) => m.ChannelPageModule),
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard.module').then((m) => m.DashboardPageModule),
  },
  {
    path: 'content/:id',
    loadChildren: () =>
      import('./content/content.module').then((m) => m.ContentPageModule),
=======
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },

	{
  path: 'ocean-channels',
  loadChildren: () => import('./channel/channel.module').then(m => m.ChannelPageModule)
},

  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
  {
    path: 'content/:id',
    loadChildren: () => import('./content/content.module').then( m => m.ContentPageModule)
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
  },
  // {
  //   path: 'content-detail/:id/:channelsId',
  //   loadChildren: () => import('./content-detail/content-detail.module').then( m => m.ContentDetailPageModule)
  // },
  {
    path: 'content-detail/:id',
<<<<<<< HEAD
    loadChildren: () =>
      import('./content-detail/content-detail.module').then(
        (m) => m.ContentDetailPageModule
      ),
  },
  {
    path: 'news',
    loadChildren: () =>
      import('./news/news.module').then((m) => m.NewsPageModule),
  },
  {
    path: 'settings',
    loadChildren: () =>
      import('./settings/settings.module').then((m) => m.SettingsPageModule),
  },
  {
    path: 'profile',
    loadChildren: () =>
      import('./profile/profile.module').then((m) => m.ProfilePageModule),
  },
  {
    path: 'reset-password',
    loadChildren: () =>
      import('./reset-password/reset-password.module').then(
        (m) => m.ResetPasswordPageModule
      ),
  },
  {
    path: 'notification',
    loadChildren: () =>
      import('./notification/notification.module').then(
        (m) => m.NotificationPageModule
      ),
  },
  {
    path: 'news-detail/:id',
    loadChildren: () =>
      import('./news-detail/news-detail.module').then(
        (m) => m.NewsDetailPageModule
      ),
  },
  {
    path: 'network',
    loadChildren: () =>
      import('./network/network.module').then((m) => m.NetworkPageModule),
  },
  {
    path: 'forget-password',
    loadChildren: () =>
      import('./forget-password/forget-password.module').then(
        (m) => m.ForgetPasswordPageModule
      ),
  },
  {
    path: 'sign-up',
    loadChildren: () =>
      import('./sign-up/sign-up.module').then((m) => m.SignUpPageModule),
  },
  {
    path: 'explore',
    loadChildren: () =>
      import('./explore/explore.module').then((m) => m.ExplorePageModule),
  },
  {
    path: 'events/:id',
    loadChildren: () =>
      import('./events/events.module').then((m) => m.EventsPageModule),
  },
  {
    path: 'calender-events',
    loadChildren: () =>
      import('./calender-events/calender-events.module').then(
        (m) => m.CalenderEventsPageModule
      ),
  },
  {
    path: 'otp',
    loadChildren: () => import('./otp/otp.module').then((m) => m.OtpPageModule),
  },
  {
    path: 'thank-you',
    loadChildren: () =>
      import('./thank-you/thank-you.module').then((m) => m.ThankYouPageModule),
  },
  {
    path: 'notification-center',
    loadChildren: () =>
      import('./notification-center/notification-center.module').then(
        (m) => m.NotificationCenterPageModule
      ),
  },
  {
    path: 'all-content',
    loadChildren: () =>
      import('./all-content/all-content.module').then(
        (m) => m.AllContentPageModule
      ),
  },
  {
    path: 'community-network/:id',
    loadChildren: () =>
      import('./community-network/community-network.module').then(
        (m) => m.CommunityNetworkPageModule
      ),
=======
    loadChildren: () => import('./content-detail/content-detail.module').then( m => m.ContentDetailPageModule)
  },
  {
    path: 'news',
    loadChildren: () => import('./news/news.module').then( m => m.NewsPageModule)
  },
  {
    path: 'settings',
    loadChildren: () => import('./settings/settings.module').then( m => m.SettingsPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./profile/profile.module').then( m => m.ProfilePageModule)
  },
  {
    path: 'reset-password',
    loadChildren: () => import('./reset-password/reset-password.module').then( m => m.ResetPasswordPageModule)
  },
  {
    path: 'notification',
    loadChildren: () => import('./notification/notification.module').then( m => m.NotificationPageModule)
  },
  {
    path: 'news-detail/:id',
    loadChildren: () => import('./news-detail/news-detail.module').then( m => m.NewsDetailPageModule)
  },
  {
    path: 'network',
    loadChildren: () => import('./network/network.module').then( m => m.NetworkPageModule)
  },
  {
    path: 'forget-password',
    loadChildren: () => import('./forget-password/forget-password.module').then( m => m.ForgetPasswordPageModule)
  },
  {
    path: 'sign-up',
    loadChildren: () => import('./sign-up/sign-up.module').then( m => m.SignUpPageModule)
  },
  {
    path: 'explore',
    loadChildren: () => import('./explore/explore.module').then( m => m.ExplorePageModule)
  },
  {
    path: 'events/:id',
    loadChildren: () => import('./events/events.module').then( m => m.EventsPageModule)
  },
  {
    path: 'calender-events',
    loadChildren: () => import('./calender-events/calender-events.module').then( m => m.CalenderEventsPageModule)
  },
  {
    path: 'otp',
    loadChildren: () => import('./otp/otp.module').then( m => m.OtpPageModule)
  },
  {
    path: 'thank-you',
    loadChildren: () => import('./thank-you/thank-you.module').then( m => m.ThankYouPageModule)
  },
  {
    path: 'notification-center',
    loadChildren: () => import('./notification-center/notification-center.module').then( m => m.NotificationCenterPageModule)
  },
  {
    path: 'all-content',
    loadChildren: () => import('./all-content/all-content.module').then( m => m.AllContentPageModule)
  },
  {
    path: 'community-network/:id',
    loadChildren: () => import('./community-network/community-network.module').then( m => m.CommunityNetworkPageModule)
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
  },
];

@NgModule({
  imports: [
<<<<<<< HEAD
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
=======
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
>>>>>>> 9a95c48b60c8acf2267a35731dda72fdbb7284ae
