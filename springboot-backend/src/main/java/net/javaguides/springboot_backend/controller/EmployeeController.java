package net.javaguides.springboot_backend.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Sort;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import net.javaguides.springboot_backend.exception.ResourceNotFoundException;
import net.javaguides.springboot_backend.model.Employee;
import net.javaguides.springboot_backend.repository.EmployeeRepository;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/v1/")
public class EmployeeController {

@Autowired
private EmployeeRepository employeeRepository;

// get all employees
@GetMapping("/employees")
public List<Employee> getAllEmployees(){
	return employeeRepository.findAll();
}
// create employee rest api
@PostMapping("/admin/employees/new")
 public Employee createEmployee(@RequestBody Employee employee) {
	 return employeeRepository.save(employee);
 }
// get employee by id rest api
@GetMapping("/employees/{id}")
public ResponseEntity<Employee> getEmployeeById(@PathVariable Long id) {
	Employee employee = employeeRepository.findById(id).
	orElseThrow(()->new ResourceNotFoundException("Employee not exist with id:" +id));
	return ResponseEntity.ok(employee);
	
}
// Search employees by name
@GetMapping("/employees/search")
public List<Employee> searchEmployeesByName(@RequestParam String name) {
    return employeeRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(name, name);
}
// Get all employees sorted by first name ascending
@GetMapping("/employees/sorted")
public List<Employee> getAllEmployeesSorted(@RequestParam(defaultValue = "firstName") String field,
                                            @RequestParam(defaultValue = "asc") String direction) {
    Sort sort = direction.equalsIgnoreCase("asc") ? Sort.by(field).ascending() : Sort.by(field).descending();
    return employeeRepository.findAll(sort);
}
//update employee rest api
@PutMapping("/admin/employees/{id}/edit")
public ResponseEntity<Employee> updateEmployee(@PathVariable Long id,@RequestBody Employee employeeDetails) {
	Employee employee = employeeRepository.findById(id).
			orElseThrow(()->new ResourceNotFoundException("Employee not exist with id:" +id));
	employee.setFirstName(employeeDetails.getFirstName());
	employee.setLastName(employeeDetails.getLastName());
	employee.setEmailId(employeeDetails.getEmailId());
	employee.setJoinedOn(employeeDetails.getJoinedOn());
	employee.setStatus(employeeDetails.getStatus());
	
	Employee updatedEmployee = employeeRepository.save(employee);
	return ResponseEntity.ok(updatedEmployee);
	
}

//delete employee rest api
@DeleteMapping("/admin/employees/{id}/delete")
public ResponseEntity<Map<String,Boolean>> deleteEmployee(@PathVariable Long id){
	Employee employee = employeeRepository.findById(id).
			orElseThrow(()->new ResourceNotFoundException("Employee not exist with id:" +id));
	employeeRepository.delete(employee);
	Map<String,Boolean> response = new HashMap<>();
	response.put("deleted", Boolean.TRUE);
	return ResponseEntity.ok(response);
}

}
