import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeData } from '../employee-data';
import { Employee } from '../employee';

@Component({
  selector: 'app-create-employee',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './create-employee.html',
  styleUrls: ['./create-employee.css']
})
export class CreateEmployee implements OnInit {

  employee: Employee = new Employee(0, '', '', '', '', 'ACTIVE');

  constructor(
    private employeeData: EmployeeData,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {}

  onSubmit(): void {
    this.employeeData.createEmployee(this.employee).subscribe({
      next: (data) => {
        console.log('Employee created:', data);
        this.router.navigate(['/employees']);
      },
      error: (err) => console.error('Error creating employee:', err)
    });
  }
}
