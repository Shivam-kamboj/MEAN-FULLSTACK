import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'p1';
  username='';
  response='';
  url='http://localhost:3000/api/login';
  constructor(private http:HttpClient){}
  callapi(){
    this.http.post<any>(this.url,{
      username:this.username
    }).subscribe((res)=>{
      this.response=`Status:${res.status}
       User:${res.user}`;
    })
  }
    

}
