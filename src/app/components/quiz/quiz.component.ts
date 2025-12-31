import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api/api.service';
import { getQuestionslist } from 'src/environments/environment';
import { AuthenticationService } from 'src/app/services/authentication/authentication.service';


@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
})
export class QuizComponent implements OnInit { 
  answerValue: number
  progress: number = 0
  quizResponse: any = []
  quiz: any = []
  index: number = 0
  payloadAnswer: Array<{question_bank_id: number, question_id: number, answer_id: number}> = []
  @Input() post_id;
  user_id: any = null;
  isLoading: any = true;
  alreadySubmitted: any = false;
  constructor(
    private modalController: ModalController,
    private router: Router,
    private authenticationService: AuthenticationService,
    private api: ApiService
     ) { }

  ngOnInit() {
    // this.user_id = this.authenticationService.userInfo ? this.authenticationService.userInfo.user_id : null
    this.getQuizSurvey();
    // console.log("this.user_id = ",this.user_id)
  }

  getQuizSurvey(){
    this.isLoading = true;
    if(this.post_id){
      const url = `${getQuestionslist}/${this.post_id}`;
      this.api.get(url).then((result: any) => {
        if(result.status == "200"){
          this.quizResponse = result.data;
          this.quiz = this.quizResponse.questions;
          this.progressFunc(1);
          this.isLoading = false;
        }else if(result.status =="204"){
          this.alreadySubmitted = true
          this.isLoading = false;
         }
      });
    }
  }

  submitQuiz(){
    if(this.quizResponse.question_bank.id){
      const url = `${getQuestionslist}/${this.quizResponse.question_bank.id}`;
      this.api.post(url, this.payloadAnswer).then((result: any) => {
        if(result.status == "200"){
          var jsonResponse = {
            type: this.quizResponse.question_bank.type,
          }
          if(result.data && 'result' in result.data &&  result.data.result){
            jsonResponse['correct'] = result.data.result.correct;
            jsonResponse['total'] = result.data.result.total;
          }
          this.router.navigate(['/thank-you'], {queryParams: jsonResponse });
        }else{
          this.router.navigate(['/thank-you'], { replaceUrl: true })
        }
      });
    }
  }

  next() {
    if (this.index == this.quiz.length - 1) {
      this.modalController.dismiss()
      this.submitQuiz();
    } else {
      this.index = this.index + 1
      this.progressFunc(this.index+1);
    }
  }

  progressFunc(index: number) {
    this.progress = index / this.quiz.length
  }

  setAnswer() {
    var objIndex = this.payloadAnswer.findIndex((obj => obj.question_id == this.quiz[this.index].id));
    if(objIndex===-1){
      this.payloadAnswer.push({question_bank_id: parseInt(this.quizResponse.question_bank.id), question_id: parseInt(this.quiz[this.index].id), answer_id: this.answerValue})
    }else{
      this.payloadAnswer[this.index].answer_id = this.answerValue;
    }
  }

  modaldismiss(){
    this.modalController.dismiss();
  }
}
