import { Component, OnInit, Input } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { formatDate } from '@angular/common';
import { PageEvent } from '@angular/material/paginator';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { environment } from '../../Environment/environment';



@Component({
  selector: 'app-formx-container',
  standalone: false,
  templateUrl: './formx-container.component.html',
  styleUrls: ['./formx-container.component.css']
})
export class FormxContainerComponent implements OnInit {
  reportId = '';
  sheetId = '';
  fromDate = '';
  toDate = '';

  dataSource: any[] = [];
  displayedColumns: string[] = ['description', 'value', 'code', 'rdate', 'status'];
  isSaveVisible: boolean = false;
  modifiedRows: any[] = [];
  isCheckerVisible: boolean = true;
  isEditingDisabled: boolean = false;
  role: string = '';
  Frequency: string = '';
  Version: string = '';
  selectedStatus: string = '';


  @Input() readOnlyMode: boolean = false;

  constructor(private http: HttpClient, private route: ActivatedRoute) { }

  private readonly formxUrl: string = `${environment.apiUrl}/${environment.formxUrl}`;

  // private readonly homeUrl: string = '${environment.apiUrl}${environment.homeUrl}'; 
  // private readonly formxUrl: string = '${environment.apiUrl}${environment.formxUrl}'; 


  ngOnInit(): void {
    this.role = localStorage.getItem('userRole') || '';
    this.reportId = this.route.snapshot.paramMap.get('id') || 'formx';
    this.sheetId = this.route.snapshot.paramMap.get('sheetId') || 'PART_I';
    // this.searchReports(); 
  }

  totalRecords = 0;
  pageSize = 100;
  pageIndex = 0;
  noDataForDate = false;

  currentTab = 'GenInfo';
  
  switchTab(tab: string) {
    this.sheetId = tab;
    this.currentTab = tab;
    this.searchReports();
  }

  formatDate(date: any): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0]; // format: yyyy-MM-dd
  }

  goBack() {
    window.history.back()
  }

  updateSystemFields() {
    this.dataSource.forEach((row: any) => {
      switch (row.code) {
        case '1000': // Return Name
          row.value = 'FORM X';
          break;
        case 'ReturnCode':
          row.value = '123';
          break;
        case '1002': // Reporting Institution
          row.value = 'UCO BANK';
          break;
        case 'BankCode':
          row.value = '780';
          break;
        case '1003': // Reporting Start Date
        case 'ReportingStartDate':
          row.value = formatDate(this.fromDate, 'yyyy-MM-dd', 'en-IN');
          break;
        case 'ReportingDate':
        case 'ReportingEndDate':
          // row.value = this.formatDate(this.toDate);
          row.value = formatDate(this.toDate, 'yyyy-MM-dd', 'en-IN');
          break;
        case '1004': // Reporting Frequency
        case 'ReportingFrequency':
          row.value = this.Frequency;
          break;
        case '1005': // Reporting Version
        case 'ReturnVersion':
          row.value = this.Version;
          break;
        case 'ReportingStatus':
          row.value = this.selectedStatus;
          break;
      }
    });
  }

  searchReports(): void {
    const formattedFrom = this.fromDate ? formatDate(this.fromDate, 'yyyy-MM-dd', 'en-IN') : '';
    const formattedTo = this.toDate ? formatDate(this.toDate, 'yyyy-MM-dd', 'en-IN') : '';
    const frequency = this.Frequency;
    const version = this.Version;
    const status = this.selectedStatus;
    const params = new HttpParams()
      .set('Frequency', frequency)
      .set('Version', version)
      .set('selectedStatus', status)
      .set('fromDate', formattedFrom)
      .set('toDate', formattedTo)
      .set('page', this.pageIndex)
      .set('size', this.pageSize);

    if (this.sheetId) {
      this.http.get<any>(`${this.formxUrl}/${this.reportId}/${this.sheetId}`, { params }).subscribe(res => {
        this.dataSource = res.content;
        this.totalRecords = res.totalElements;
        this.noDataForDate = (!this.dataSource || this.dataSource.length === 0);

        console.log('Calling API with:', params.toString());
        this.updateSystemFields();
      });
      this.isEditingDisabled = this.dataSource.some(row =>
        row.code === 'ReportingStatus' &&
        row.value !== null &&
        row.value !== '' &&
        row.value !== 'Rejected'
      );
    }
  }

  DataForDate(): void {
    debugger
   const rdate = prompt("Enter Report Date (yyyy-mm-dd)");
    if (!rdate) return;
    debugger
    const payload = {
      rdate: rdate,
      version: this.Version,
      frequency: this.Frequency
    };
    this.http.post(`${this.formxUrl}/${this.reportId}/create`, payload)
      .subscribe(() => {
        alert('Report created successfully!');
        this.searchReports(); // refresh table
      });
  }

    isEditable(row: any): boolean {
    return (row.status === null || row.status === 'REJECTED');
  }
  
  saveChanges(): void {
    debugger
    const changedData = this.dataSource.filter(row => this.isEditable(row) && row.value !== null);
    this.modifiedRows = changedData;
    this.http.post(`${this.formxUrl}/${this.reportId}/${this.sheetId}/update`, this.modifiedRows,
      { responseType: 'text' }).subscribe({
        next: (res) => {
          console.log('Saved:', res);
          alert('Changes saved successfully!');
          this.isSaveVisible = false;
          this.modifiedRows = [];
        },
        error: (err) => {
          console.error('Save failed:', err);
          alert('Failed to save changes.');
        }
      });
  }

  onPageChange(event: any): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.searchReports();
  }

  onValueChange(): void {
    this.isSaveVisible = true;
    this.modifiedRows = this.dataSource.filter(row => this.isEditable(row) && row.value !== null);
    this.recalculateDerivedRows();
  }


  calculationMap: { [key: string]: string[] } = {
    '102': ['103', '104', '105'],
    '106': ['107', '108', '109', '110', '111', '112', '113'],
    '107': ['108', '109'],
    '111': ['112', '113'],
    '114': ['115', '116', '117', '118', '119', '120', '121', '122', '123', '124', '125', '126', '127'],
    '115': ['116', '117', '118', '119', '120'],
    '122': ['123', '124', '125', '126', '127'],
    '128': ['129', '130', '131', '132', '133', '134'],
    '129': ['130', '131'],
    '135': ['136', '137'],
    '138': ['106', '114', '128'],
    '141': [],
    '203': ['204', '205', '206', '207'],
    '208': ['209', '210', '211'],
    '212': ['213', '214', '215', '216', '217', '218', '219'],
    '220': ['221', '222', '223', '224', '225', '226', '227'],
    '222': ['223', '224'],
    '225': ['226', '227'],
    '228': ['229', '230', '231', '232', '233'],
    '230': ['231', '232', '233'],
    '235': ['236', '237',],
    '241': [],
    '303': ['220', '228'],
    '307': ['106'],
    '308': [], //percentage!



  };

  getCalculatedValue(code: string | null): number {
    if (!code) return 0;
    if (code === '308') {
      const numerator = this.getValueByCode('303');
      const denominator = this.getValueByCode('307');
      return denominator === 0 ? 0 : (numerator / denominator) * 100;
    }
    if (code === '304') {
      const numerator = this.getValueByCode('302');
      const denominator = this.getValueByCode('303');
      return denominator === 0 ? 0 : (numerator / denominator) * 100;
    }
    const dependencies = this.calculationMap[code];
    if (dependencies && dependencies.length > 0) {
      return dependencies.reduce((sum, depCode) => sum + this.getValueByCode(depCode), 0);
    }
    return this.getValueByCode(code);
  }

  getValueByCode(code: string): number {
    const row = this.dataSource.find(r => r.code === code);
    return row?.value || 0;
  }

  recalculateDerivedRows(): void {
    this.dataSource = this.dataSource.map(row => {
      if (!this.isEditable(row) && row.code) {
        row.value = this.getCalculatedValue(row.code);
      }
      return row;
    });
  }


  logout() {
    sessionStorage.clear();
    35
    location.href = '/login';
  }

  checker(): void {
    const currentUser = localStorage.getItem('username') || 'maker';
    const now = new Date().toISOString();
    const params = new HttpParams()
      .set('sheetId', this.sheetId)
      .set('Maker', currentUser);
    this.modifiedRows.forEach(row => {
      row.status = 'PENDING';
      row.makerUsername = currentUser;
      row.makerTime = now;
    });

    this.http.post(`${this.formxUrl}/maker`, this.modifiedRows,
      { params, responseType: 'text' }).subscribe({
        next: (res) => {
          alert('Changes shared to approval');
          this.isCheckerVisible = false;

          this.dataSource.forEach(row => {
            if (row.code === 'ReportingStatus') {
              row.value = 'PENDING';
            }
          });

          this.isEditingDisabled = this.dataSource.some(row =>
            row.code === 'ReportingStatus' &&
            row.value !== null &&
            row.value !== '' &&
            row.value !== 'Rejected'
          );
        },
        error: (err) => {
          console.error('Error in checker():', err);
          alert('Failed to submit for approval.');
        }
      });
  }

  approve(): void {
    if (this.role !== 'admin') return;

    const currentUser = localStorage.getItem('username') || 'checker';
    const now = new Date().toISOString();
    const formattedFrom = this.fromDate ? this.formatDate(this.fromDate) : '';
    const formattedTo = this.toDate ? this.formatDate(this.toDate) : '';

    this.dataSource.forEach(row => {
      if (row.rdate) {
        row.rdate = new Date(row.rdate).toISOString().split('T')[0];
      }

      row.status = 'APPROVED';
      row.checkerUsername = currentUser;
      row.checkerTime = now;
      row.checkerRemarks = 'Approved';
      // row.fromDate = formattedFrom;
      // row.toDate = formattedTo;
    });


    this.http.post(`${this.formxUrl}/${this.reportId}/${this.sheetId}/checker`, this.dataSource,
      {
        params: {
          // sheetId: this.sheetId, 
          status: 'APPROVED',
          checker_username: currentUser,
          fromDate: formattedFrom,
          toDate: formattedTo
        }
      })
      .subscribe({
        next: () => {
          alert('Report approved successfully!');
          this.searchReports();
        },
        error: (err) => {
          console.error('Approval failed:', err);
          alert('Failed to approve the report.');
        }
      });
  }

  reject(): void {
    debugger
    if (this.role !== 'admin') return;

    const currentUser = localStorage.getItem('username') || 'checker';
    const now = new Date().toISOString();
    const formattedFrom = this.fromDate ? this.formatDate(this.fromDate) : '';
    const formattedTo = this.toDate ? this.formatDate(this.toDate) : '';

    this.dataSource.forEach(row => {

      if (row.rdate) {
        row.rdate = new Date(row.rdate).toISOString().split('T')[0];
      }
      row.status = 'REJECTED';
      row.checkerUsername = currentUser;
      row.checkerTime = now;
      row.checkerRemarks = 'Rejected';
      // row.fromDate = formattedFrom;
      // row.toDate = formattedTo;
    });


    this.http.post(`${this.formxUrl}/${this.reportId}/${this.sheetId}/checker`,
      this.dataSource,
      {
        params: {
          sheetId: this.sheetId,
          status: 'REJECTED',
          checker_username: currentUser,
          fromDate: formattedFrom,
          toDate: formattedTo
        }
      }
    ).subscribe({
      next: () => {
        alert('Report rejected.');
        this.searchReports();
      },
      error: (err) => {
        console.error('Rejection failed:', err);
        alert('Failed to reject the report.');
      }
    });
  }
}
