import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BokkingService {
  private baseurl = 'http://localhost:8080';
  constructor(private http: HttpClient) {}

  public getNmaes(): Observable<any> {
    return this.http.get<any>(this.baseurl);
  }
  createDetails(obj: any): Observable<any> {
    return this.http.post<any>(this.baseurl, obj);
  }
}
