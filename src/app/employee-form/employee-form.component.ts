import { Component,OnInit } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { Employee } from '../../models/employee';
import { EmployeeService } from '../employee.service';
import { NgIf } from '@angular/common';
import { response } from 'express';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'employee-form',
  standalone: true,
  imports: [FormsModule, NgIf,CommonModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent implements OnInit {
  successMessage!: true;
  employee: Employee = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    position: '',
    phone: 0
  }

  isEditing:boolean=false;

  errorMessage:string="";

  constructor(private employeeService:EmployeeService, private router:Router, private route:ActivatedRoute){}

  ngOnInit(): void {
    this.route.paramMap.subscribe((result)=>{
      const id=result.get('id');
      
      if(id){
        this.isEditing=true;
        this.employeeService.getEmployeeById(Number(id)).subscribe({
          next:(result)=>this.employee=result,
          error:(err)=>console.error("error loading employee",err)
        })
      }else{
        
      }
    })
  }

  onSubmit():void{

if(this.isEditing){
  this.successMessage=true;
  this.employeeService.editEmployee(this.employee)
  .subscribe({
    next:(response)=>{
      this.router.navigate(['/']);
    },
    error:(err)=>{
      console.log(err);
      this.errorMessage=`Error occured during updateing :${err.status}`;
    }
  });
}else{
this.successMessage=true;
  this.employeeService.createEmployee(this.employee)
  .subscribe({
    next:(response)=>{
      this.router.navigate(['/']);
    },
    error:(err)=>{
      console.log(err);
      this.errorMessage=`Error occured during creating :${err.status}`;
    }
  });
}


}
}
