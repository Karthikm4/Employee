import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeData } from '../employee-data';
import { Employee } from '../employee';

@Component({
  selector: 'app-update-employee',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-employee.html',
  styleUrls: ['./update-employee.css']
})
export class UpdateEmployee implements OnInit {

  employee: Employee = new Employee(0, '', '', '', '', 'ACTIVE');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeData: EmployeeData,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.employeeData.getEmployeeById(id).subscribe({
        next: (data) => {
          this.employee = data;
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error fetching employee:', err)
      });
    }
  }

  onSubmit(): void {
    this.employeeData.updateEmployee(this.employee).subscribe({
      next: (data) => {
        console.log('Employee updated:', data);
        this.router.navigate(['/employees']);
      },
      error: (err) => console.error('Error updating employee:', err)
    });
  }
}
