import { HttpClient, HttpParams  } from '@angular/common/http';
import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { environment } from '../Environment/environment';
import { ActivatedRoute } from '@angular/router';



@Component({
  selector: 'app-home.component',
  standalone: false,
  templateUrl:'./home.component.html',
  styleUrls: ['./home.component.css'] 
})

export class HomeComponent  implements AfterViewInit {  
  // displayedColumns: string[] = ['DESCRIPTION', 'VALUE', 'CODE', 'RDATE' ];
  dataSource = new MatTableDataSource<any>([]);
  reportType: string = 'formx'; 
  fromDate: Date | null = null;
  toDate: Date | null = null;
  

  @ViewChild(MatPaginator) paginator!: MatPaginator;
   constructor(private http: HttpClient, private route: ActivatedRoute) {}

   private readonly formxUrl : string = `${environment.apiUrl}/${environment.formxUrl}`;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.loadPage(0, 100);
  }

  search(): void {
    this.loadPage(0, 100);
  }

  loadPage(pageIndex: number, pageSize : number): void{
     let params = new HttpParams()
      .set('page', pageIndex)
      .set('size', pageSize);

    if (this.fromDate) {
      params = params.set('fromDate', this.fromDate.toISOString().split('T')[0]);
    }

    if (this.toDate) {
      params = params.set('toDate', this.toDate.toISOString().split('T')[0]);
    }
    this.http.get<any>(`${this.formxUrl}?page=${pageIndex}&size=${pageSize}`).subscribe(response => {
      this.dataSource.data = response.content;
      if (this.paginator) {
      this.paginator.length = response.totalElements;
    }
    });
  }

  onPageChange(event: PageEvent) {
    this.loadPage(event.pageIndex, event.pageSize);
  }
    
  onDelete() {
    console.log('Delete clicked');
  }
    
  onEdit() {
    console.log("Edit button clicked");
  }
    
  formX(){
    console.log("FromX Clicked");
    this.loadPage(0, 100);
  }

} 
