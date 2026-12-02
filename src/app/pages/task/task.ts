import { Component, inject, OnInit, signal } from '@angular/core'; 
import { TaskService } from '../../services/task.service';
import { Task } from '../../interface/task';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validator, FormsModule, Validators } from '@angular/forms';

@Component({
  imports: [
    CommonModule
  ],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class TaskComponent implements OnInit {
  private TaskService = inject(TaskService);
  private fb = inject(FormBuilder)
  tasks = signal<Task[]>([]); 

  taskForm =this.fb.group({
    titulo: [
      ``, 
      Validators.required,
      Validators.minLength(3)

    ],
    descripcion:[
      ``
    ]
  })
  
  ngOnInit(): void {
    this.obtenerTarea();
  }

  obtenerTarea(): void {
    this.TaskService.obtenerTareas()
      .subscribe({
        next: (response) => {
          this.tasks.set(response);
          console.log(this.tasks().length); 
        },
        error: (error) => {
          console.log(error);
        }
      });
  }

  crearTarea():void{
    if(this.taskForm.invalid){
  this.taskForm.markAllAsTouched()
  return
    }
    this.TaskService.crearTarea(this.taskForm.value)
    .subscribe({
      next:(response) =>{
        console.log(response)},
        error: (error) => {
          console.log(error)
        }
    })
  }
}


