import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RestoService {
 url="  http://localhost:3002/restaurants";
 roturl="  http://localhost:3002/";

  constructor(private http:HttpClient) { }

  getlist(){
 return this.http.get(this.url);
}

saveresto(data:any){
return this.http.post(this.url,data);
}
deleteresto(id:number){
  return this.http.delete(`${this.url}/${id}`)
}
getById(id: number) {
  return this.http.get(`${this.url}/${id}`);
}

updateResto(id: number, data: any) {
  return this.http.put(`${this.url}/${id}`, data);
}
registeruser(data:any){
  return this.http.post(`${this.roturl}users`,data);
}

}