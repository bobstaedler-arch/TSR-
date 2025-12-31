import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from './header/header.component';
import { TabsComponent } from './tabs/tabs.component';
import { CalanderModalComponent } from './calander-modal/calander-modal.component';
import { ContentFilterComponent } from './content-filter/content-filter.component';
import { RouterModule } from '@angular/router';
import { QuizComponent } from './quiz/quiz.component';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule],
  declarations: [
    TabsComponent,
    HeaderComponent,
    CalanderModalComponent,
    ContentFilterComponent,
    QuizComponent
    // RouterModule
  ],
  exports: [
    TabsComponent,
    HeaderComponent,
    CalanderModalComponent,
    ContentFilterComponent,
    RouterModule,
    QuizComponent
  ],
})
export class ComponentsModule {}
