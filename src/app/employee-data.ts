import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeData {
  private baseURL = 'http://localhost:8080/api/v1';

  constructor(private http: HttpClient) {}

  // Get all employees
  getEmployeesList(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseURL}/employees`);
  }

  // Create new employee
  createEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.baseURL}/admin/employees/new`, employee);
  }

  // Get by id
  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.baseURL}/employees/${id}`);
  }

  // Update employee
  updateEmployee(employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.baseURL}/admin/employees/${employee.id}/edit`, employee);
  }

  // Delete employee
  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.baseURL}/admin/employees/${id}/delete`);
  }

  // Search employees by name
  searchEmployees(name: string): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseURL}/employees/search?name=${name}`);
  }

  // Get employees sorted
  getEmployeesSorted(field: string, direction: string): Observable<Employee[]> {
    return this.http.get<Employee[]>(
      `${this.baseURL}/employees/sorted?field=${field}&direction=${direction}`
    );
  }
}
