// import { Component } from '@angular/core';

//   @Component({
//   selector: 'app-form8.component',
//   standalone: false,
//   templateUrl: './form8.component.html',
//   styleUrl: './form8.component.css'
//   })
//   export class Form8Component {
//     reportId = '';
//     sheetId = '';
//     fromDate = '';
//     toDate = '';

//     dataSource : any = [];
//     displayedColumnsGenInfo : string[] = ['description', 'value', 'code', ];
//     displayedColumnsForm8Main : string[] = ['particulars', 'first_alt_friday', 'second_alt_friday', 'third_alt_friday'];
//     displayedColumnsAnnex1 : string[] = ['']
    
//     isSaveVisible: boolean = false;
//     modifiedRows: any[] = []; 
//     isCheckerVisible : boolean = true;
//     isEditingDisabled: boolean = false;
//     role: string = '';
//     selectedFrequency: string = '';
//     selectedVersion: string = '';
//     selectedStatus: string = '';
//     selectedTab : string = '';
// }

// switchTab(tabName: string) {
//   this.currentTab = tabName;
//   this.loadTabData(tabName);
// }

// loadTabData(tab: string) {
//   // Fetch or assign mock data based on tab
//   if (tab === 'GenInfo') {
//     this.dataSource = this.generalInfoData;
//   } else if (tab === 'Form_VIII_Main') {
//     this.dataSource = this.formVIIIData;
//   }else if (tab === 'Annex_1') {
//     this.dataSource = this.formAnnex_1;
//   }else if (tab === 'Annex_2') {
//     this.dataSource = this.formAnnex_2;
//   }else if (tab === 'Annex_3') {
//     this.dataSource = this.formAnnex_3;
//   }
  
// }