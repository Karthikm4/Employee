import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../employee';
import { EmployeeData } from '../employee-data';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeList implements OnInit {
  employees: Employee[] = [];
  searchText: string = '';
  sortField: string = 'firstName';
  sortDirection: string = 'asc';

  constructor(
    private employeeData: EmployeeData,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getEmployees();
  }

  getEmployees(): void {
    this.employeeData.getEmployeesList().subscribe({
      next: (data) => {
        this.employees = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error fetching employees:', err)
    });
  }

  onSearch(): void {
    if (this.searchText.trim() !== '') {
      this.employeeData.searchEmployees(this.searchText).subscribe({
        next: (data) => {
          this.employees = data;
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Search error:', err)
      });
    }
  }

  onSort(): void {
    this.employeeData.getEmployeesSorted(this.sortField, this.sortDirection).subscribe({
      next: (data) => {
        this.employees = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Sort error:', err)
    });
  }

  employeeDetails(id: number) {
    this.router.navigate(['employee-details', id]);
  }

  updateEmployee(id: number) {
    this.router.navigate(['update-employee', id]);
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeData.deleteEmployee(id).subscribe({
        next: () => {
          this.employees = this.employees.filter((emp) => emp.id !== id);
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error deleting employee:', err)
      });
    }
  }
}
