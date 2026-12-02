import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../interface/task';


@Injectable({
providedIn: 'root'
})


export class TaskService {
    private http = inject (HttpClient)
    private obtenerHeaders(): HttpHeaders{
 const token= sessionStorage.getItem('token')
    
    return new HttpHeaders({
        Authorization: `Bearer ${ token }`
    })
}
obtenerTareas (): Observable<Task[]>{
    return this.http.get<Task[]>(
        `http://localhost:3000/api/task`,
        {
            headers:this.obtenerHeaders()
        }
    )
}
 obtenerTareasPorId(id:string): Observable<Task> {
    return this.http.get<Task>(
         `http://localhost:3000/api/task/${ id }`,
         {
            headers:this.obtenerHeaders()
        }
    ) 
 }
  crearTarea(task: any): Observable<Task> {
    return this.http.post<Task>(
         `http://localhost:3000/api/task`,
         task, 
          {
            headers:this.obtenerHeaders()
        }
    ) 
 }

 actualizarTarea(id:string, task:any): Observable<Task> {
    return this.http.put<Task>(
         `http://localhost:3000/api/task/${ id }`,
         task, 
          {
            headers:this.obtenerHeaders()
        }
    ) 
 }


  elimiarTarea(id:string): Observable<any> {
    return this.http.delete<Task>(
         `http://localhost:3000/api/task/${ id }`, 
          {
            headers:this.obtenerHeaders()
        }
    ) 
 }
}
