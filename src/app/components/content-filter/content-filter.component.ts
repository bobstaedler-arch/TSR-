import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-content-filter',
  templateUrl: './content-filter.component.html',
  styleUrls: ['./content-filter.component.scss'],
})
export class ContentFilterComponent implements OnInit {
  // { name: 'All Content', value: 'All Content' },
  filterList: any;
  indeterminateState: boolean;
  checkParent: boolean;
  selectedValue: string = null;
  constructor(private modalController: ModalController) {
    this.filterList = [
      { name: 'Presentations', value: 'presentations', isItemChecked: false },
      { name: 'Events', value: 'event', isItemChecked: false },
      { name: 'Schedule', value: 'schedule', isItemChecked: false },
      { name: 'Announcements', value: 'announcements', isItemChecked: false },
      { name: 'News', value: 'learning_module_pdf', isItemChecked: false },
      { name: 'Letters', value: 'letters', isItemChecked: false },
      { name: 'About us', value: 'challenges', isItemChecked: false },
    ];
  }

  ngOnInit() {}
  
  checkCheckbox() {
    setTimeout(() => {
      this.filterList.forEach((item) => {
        item.isItemChecked = this.checkParent;
      });
    });
  }
  verifyEvent() {
    const allItems = this.filterList.length;
    let selected = 0;
    this.filterList.map((item) => {
      if (item.isItemChecked) selected++;
    });
    if (selected > 0 && selected < allItems) {
      this.checkParent = false;
    } else if (selected == allItems) {
      this.checkParent = true;
    } else {
      this.checkParent = false;
    }
  }

  closeModal(cancel:boolean) {
    var prepareValues = [];
    this.filterList.filter(function (event) {
      if (event.isItemChecked === true) {
        prepareValues.push(event.value);
      }
    });
    this.modalController.dismiss({
      dismissed: cancel,
      filteredResult: prepareValues,
    });
  }
}
