import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iproduct } from '../model/product';

@Injectable({
  providedIn: 'root'
})
export class ApiCallService {
  Product_base_url = environment.Prod_Base_Url
  Product_Url = `${this.Product_base_url}/Products`
  constructor(private _http: HttpClient) { }

  fetchProduct() : Observable<Iproduct[]>{ 
   return this._http.get<Iproduct[]>(this.Product_Url)
   }
}
