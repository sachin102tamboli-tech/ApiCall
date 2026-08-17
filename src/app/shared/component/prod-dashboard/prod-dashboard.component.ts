import { Component, Input, OnInit } from '@angular/core';
import { ApiCallService } from '../../services/api-call.service';
import { Iproduct } from '../../model/product';

@Component({
  selector: 'app-prod-dashboard',
  templateUrl: './prod-dashboard.component.html',
  styleUrls: ['./prod-dashboard.component.scss']
})
export class ProdDashboardComponent implements OnInit {
  productsArr: Iproduct[] = [];
  constructor(private _apicall : ApiCallService) {
    
   }

  ngOnInit(): void {
    this._apicall.fetchProduct()
    .subscribe({
      next : res => {
        this.productsArr=res;
      },
      
      error: error=> {
        console.log(error)
      }
    })
  }

   
    
}
