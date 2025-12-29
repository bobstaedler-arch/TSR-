import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(public http: HttpClient) {}

  async get(url) {
    return new Promise((resolve) => {
      const userToken = localStorage.getItem('USERTOKEN');
      var headers = new HttpHeaders();
      if (userToken && userToken !== '') {
        headers = new HttpHeaders({ 'Authorization': `Bearer ${userToken}` });
      }

      
        // WEB version
        this.http.get(url,{ headers }).subscribe(
          (result: any) => {
            resolve(result);
          },
          (error) => {
            resolve(JSON.parse(error._body));
          }
        );
    });
  }

  async post(url, data) {
    return new Promise((resolve) => {
      const userToken = localStorage.getItem('USERTOKEN');
      var headers = new HttpHeaders();
      if (userToken && userToken !== '') {
        headers = new HttpHeaders({ 'Authorization': `Bearer ${userToken}` });
      }

        this.http
          .post(url, data, {
            headers: headers,
          })
          .subscribe(
            (result: any) => {
              resolve(result);
            },
            (error) => {
              // resolve(JSON.parse(error._body));
              resolve((error.error));
            }
          );
    });
  }
}
