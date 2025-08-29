    import { Component, OnInit, ViewChild } from '@angular/core';
    import { HttpClient, HttpParams } from '@angular/common/http';
    import { ActivatedRoute } from '@angular/router';
    import { formatDate } from '@angular/common';
    import { PageEvent } from '@angular/material/paginator';
    import { MatTabChangeEvent } from '@angular/material/tabs';
    import { Input } from '@angular/core';
    import {MatSelectModule} from '@angular/material/select';
    import {MatFormFieldModule} from '@angular/material/form-field';
    import { environment } from '../../Environment/environment';
    import { MatTableDataSource } from '@angular/material/table';
    import { MatPaginator } from '@angular/material/paginator';
    import { FormsModule } from '@angular/forms';


  @Component({
    selector: 'app-formviii-container',
    standalone: false,
    templateUrl: './formviii-container.html',
    styleUrls: ['./formviii-container.css']
    })

    
  export class FormviiiContainerComponent implements OnInit{
    reportId = '';
    sheetId = '';
    fromDate = '';
    toDate = '';

    selectedReport = '';
    displayedColumns: string[] = [];
    dataSource = new MatTableDataSource<any>([]);
    role: string = '';
    isSaveVisible: boolean = false;
    modifiedRows: any[] = []; 
    isCheckerVisible : boolean = true;
    isEditingDisabled: boolean = false;
    selectedFrequency: string = '';
    selectedVersion: string = '';
    selectedStatus: string = '';


    @ViewChild(MatPaginator) paginator!: MatPaginator;
      // @ViewChild(MatSort) sort!: MatSort;
       @Input() readOnlyMode: boolean = false;


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
    
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
      
  constructor(private http: HttpClient, private route: ActivatedRoute) {}
  private readonly form8Url: string = `${environment.apiUrl}/${environment.form8Url}`; 

  ngOnInit(): void {
    this.role = localStorage.getItem('userRole') || '';
    this.reportId = this.route.snapshot.paramMap.get('id') || 'formviii';
    this.sheetId = this.route.snapshot.paramMap.get('sheetId') || 'annex_I';
    }

    totalRecords = 0;
    pageSize = 50;
    pageIndex = 0;
    
  currentTab = 'GenInfo';
 
  switchTab(tab: string) {
    this.displayedColumns = this.reportColumns[tab] || [];
    this.currentTab = tab;
    this.sheetId = this.sheetMap[tab];
    this.searchReports();
  }
  
  formatDate(date: any): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0]; // format: yyyy-MM-dd
  }
  
  trackByFn(index: number, item: any): any {
    return index;
  }

  
  updateSystemFields() {
    if (Array.isArray(this.dataSource.data)) {
    this.dataSource.data.forEach((row: any) => {
      
      switch (row.code) {
        case '1001': // Return Name
          row.value = 'FORMVIII';
          break;
        case 'ReturnCode':
          row.value = '8';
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
          row.value = this.selectedFrequency;
          break;
        case '1005': // Reporting Version
        case 'ReturnVersion':
          row.value = this.selectedVersion;
          break;
        case 'ReportingStatus':
          row.value = this.selectedStatus;
          break;
        }
      });
    }
  }

  searchReports(): void {
    const formattedFrom = this.fromDate ? formatDate(this.fromDate, 'yyyy-MM-dd', 'en-IN') : '';
    const formattedTo = this.toDate ?  formatDate(this.toDate, 'yyyy-MM-dd', 'en-IN') : '';
    const frequency = this.selectedFrequency;
    const version = this.selectedVersion;
    const status = this.selectedStatus;
    const params = new HttpParams()
      .set('selectedFrequency', frequency)
      .set('selectedVersion', version)
      .set('selectedStatus', status)
      .set('fromDate', formattedFrom)
      .set('toDate', formattedTo)
      .set('page', this.pageIndex)
      .set('size', this.pageSize);
      
      if(this.sheetId){
      this.displayedColumns = this.reportColumns[this.sheetId] || [];
      this.http.get<any>(`${this.form8Url}/${this.sheetId}`, { params }).subscribe({next :(res) => {
      this.totalRecords = res?.totalElements ?? 0;
      this.dataSource.data = Array.isArray(res?.content)
      ? this.mapDataBySheet(this.sheetId,  res.content) : [];
 
      console.log('Calling API with:', params.toString());
      console.log('Received data:', res.content);
      console.log("Tab ID:", this.sheetId);
      console.log("Columns:", this.displayedColumns);
      console.log("Data:", this.dataSource);

      this.updateSystemFields();
       this.isEditingDisabled = this.dataSource.data.some(row =>
          row.code === 'ReportingStatus' &&
          row.value !== null &&
          row.value !== '' &&
          row.value !== 'Rejected'
        );
      },
      error: (err) => {
        console.error('Error loading reports:', err);
        this.dataSource.data = [];
        this.totalRecords = 0;
        }
      });
    }
  }
  
  sheetMap: { [key: string]: string } = {
  FormVIII_Main: 'FormVIII_Main',
  AnnexI: 'annex_i',
  AnnexII: 'annex_ii',
  AnnexIII: 'annex_iii'
  };
    
  reportColumns: { [key: string]: string[] } = {
    GenInfo : [
      'DESCRIPTION', 
      'Value', 
      'Code', 
      'Date', 
      'Status'],
    FormVIII_Main : [
      'Particulars', 
      'First Alternate Friday', 
      'Second Alternate Friday', 
      'Third Alternate Friday', 
      'CODE', 
      'RDATE', 
      'Status'],
    annex_i : [
    'SrNo',
    'Daily position',
    'Net demand and time  liabilities as at the end of the second preceding fortnight',
    'SLR required to be maintained',
    'Govt. Securities',
    'Other approved Securities',
    'Average excess cash balance maintained with RBI over statutory requirement',
    'Cash on Hand',
    'Net balance with SBI and notified banks in current accounts',
    'Amount in cash deposited with RBI by Banking Company',
    'Balance maintained by Regional Rural Bank',
    'Gold valued at price not exceeding the current market price',
    'Approved securities deposited with RBI by Banking Company',
    'Total SLR maintained',
    'Excess or Shortfall',
    'CODE',
    'RDATE',
    'Status'],
    annex_ii: ['SrNo','Date of Fortnight','Average cash reserves required to be maintained','Cash Balances Actually maintained with RBI','Col.3 as a % of Col.2', 'Excess(+) or Shortfall(-)', 'CODE', 'RDATE', 'Status'],
    annex_iii: ['Particulars', 'Face Value(1)', 'Book Value(2)', 'Depreciation Held(3)', 'Net Value for SLR Purpose(4)=(2)-(3)', 'CODE', 'Status']
  };
  
  mapDataBySheet(sheetId: string, content: any[]): any[] {
    switch (sheetId) {
      case 'FormVIII_Main':
        return content.map(item => ({
        'Particulars' : item.particulars, 
        'First Alternate Friday' : item.firstAltFriday , 
        'Second Alternate Friday':item.secondAltFriday, 
        'Third Alternate Friday': item.thirdAltFriday, 
        'CODE' : item.code, 
        'RDATE': item.rdate, 
        'Status' : item.status

        }));
      case 'annex_i':
        return content.map(item => ({
          'Daily position': item.daily_Position,
          'Net demand and time  liabilities as at the end of the second preceding fortnight': item.net_Lia_Sec_Frt,
          'SLR required to be maintained': item.slr_Required,
          'Govt. Securities': item.gov_sec,
          'Other approved Securities': item.other_Appr_Sec,
          'Average excess cash balance maintained with RBI over statutory requirement': item.excess_cash_bal_rbi_req,
          'Cash on Hand': item.cash_in_hand,
          'Net balance with SBI and notified banks in current accounts': item.net_bal,
          'Amount in cash deposited with RBI by Banking Company': item.amt_in_cash,
          'Balance maintained by Regional Rural Bank': item.bal_maintain_Rlbank,
          'Gold valued at price not exceeding the current market price': item.gold_val,
          'Approved securities deposited with RBI by Banking Company': item.appr_sec_rbi,
          'Total SLR maintained': item.total_SLR,
          'Excess or Shortfall': item.excell_OR_Shortfall,
          'CODE': item.code,
          'RDATE': item.rdate,
          'SrNo': item.srNo,
          'Status' : item.status
        }));
      case 'annex_ii':
        return content.map(item => ({
          'Date of Fortnight': item.date_OF_FORTNIGHT,
          'Average cash reserves required to be maintained': item.avg_CASH_RES,
          'Cash Balances Actually maintained with RBI': item.cash_BAL_ACT,
          'Col.3 as a % of Col.2': item.percentage,
          'Excess(+) or Shortfall(-)': item.excell_OR_SHORTFALL,
          'CODE': item.code,
          'RDATE' : item.rdate,
          'SrNo' : item.srNo,
          'Status' : item.status
        }));
      case 'annex_iii':
        return content.map(item => ({
          'Particulars': item.particulars,
          'Face Value(1)': item.face_VAL,
          'Book Value(2)': item.book_VAL,
          'Depreciation Held(3)': item.depre_HELD,
          'Net Value for SLR Purpose(4)=(2)-(3)': item.net_VAL_SLR,
          'CODE': item.code,
          'RDATE': item.rdate,
          'Status' : item.status
        }));
      default:
        return [];
    }
  }


   saveChanges() : void{
      const changedData = this.dataSource.data.filter(row => this.isEditable(row) && row.value !== null);
      this.modifiedRows = changedData;
      this.http.post(`${this.form8Url}/${this.sheetId}/update`, this.modifiedRows, 
        { responseType: 'text' }).subscribe({
        next: (res) =>{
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
  
  onValueChange(): void {
      this.isSaveVisible = true;
      this.modifiedRows = this.dataSource.data.filter(row => this.isEditable(row) && row.value !== null);
      this.recalculateDerivedRows();
    }
   
    recalculateDerivedRows(): void {
  this.dataSource.data = this.dataSource.data.map(row => {
      if (!this.isEditable(row) && row.code) {
        row.value = this.getCalculatedValue(row.code);
      }
      return row;
    });
    }
    
    calculationMap: { [key: string]: string[] } = {
    }

    getValueByCode(code: string): number {
      const row = this.dataSource.data.find(r => r.code === code);
      return row?.value || 0;
    }
     getCalculatedValue(code: string | null): number {
      if (!code) return 0;
      if(code ==='308'){
        const numerator =  this.getValueByCode('303');
        const denominator =  this.getValueByCode('307');
        return denominator === 0 ? 0 :(numerator / denominator) * 100;        
      }
       if(code ==='304'){
        const numerator =  this.getValueByCode('302');
        const denominator =  this.getValueByCode('303');
        return denominator === 0 ? 0 :(numerator / denominator) * 100;        
      }
      const dependencies = this.calculationMap[code];
      if (dependencies && dependencies.length >0){
        return dependencies.reduce((sum, depCode) => sum + this.getValueByCode(depCode), 0);
      }
      return this.getValueByCode(code);
    }


  logout() {
      sessionStorage.clear();
      35
      location.href = '/login';
    }
    checker() : void {
    const currentUser = localStorage.getItem('username') || 'maker';
    const now = new Date().toISOString();
    const params = new HttpParams()
      .set('sheetId', this.sheetId)
      .set('makerUsername', currentUser);
    this.modifiedRows.forEach(row => {
    row.status = 'PENDING';
    row.makerUsername = currentUser;
    row.makerTime = now;
    });
    
    this.http.post(`${this.form8Url}/pending`, this.modifiedRows,
        { params, responseType: 'text' }).subscribe({
          next: (res) =>{
            alert('Changes shared to approval');
            this.isCheckerVisible = false;

        this.dataSource.data.forEach(row => {
          if (row.code === 'ReportingStatus') {
            row.value = 'PENDING';
          }
        });
      
          this.isEditingDisabled =  this.dataSource.data.some(row =>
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

    this.dataSource.data.forEach(row => {
    row.status = 'APPROVED';
    row.checkerUsername = currentUser;
    row.checkerTime = now;
    row.checkerRemarks = 'Approved';
  });
  this.http.post(`${this.form8Url}/status`, this.dataSource)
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
    if (this.role !== 'admin') return;

    const currentUser = localStorage.getItem('username') || 'checker';
    const now = new Date().toISOString();

    this.dataSource.data.forEach(row => {
    row.status = 'REJECTED';
    row.checkerUsername = currentUser;
    row.checkerTime = now;
    row.checkerRemarks = 'Rejected';
  });
   const params = {
    sheetId: this.sheetId,
    status: 'REJECTED'
  };
  this.http.post(`${this.form8Url}/status`, this.dataSource, { params })
      .subscribe({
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

    isEditable(row: any): boolean {
       return (row.status === null || row.status === 'REJECTED');
    }

  onPageChange(event: any): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.searchReports();
  }
  
    
  onReportChange(report: string) {
    this.selectedReport = report;
    this.displayedColumns = this.reportColumns[report];
    this.fetchReportData(report);
  }
    
      
  fetchReportData(report: string) {
    this.http.get<any[]>(`/api/reports/${report}`).subscribe((data) => {
    this.dataSource.data = data;
    });
  }
}

