import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeData } from '../employee-data';
import { Employee } from '../employee';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-details.html',
  styleUrls: ['./employee-details.css']
})
export class EmployeeDetails implements OnInit {

  employee: Employee = new Employee(0, '', '', '', '', '');

  constructor(
    private route: ActivatedRoute,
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
}
