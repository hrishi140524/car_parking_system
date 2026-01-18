import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WhyChooseUsService {

  private url = '/data/why-choose-us.json';

  constructor(private http: HttpClient) {}

  getWhyChooseUs(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }
}
