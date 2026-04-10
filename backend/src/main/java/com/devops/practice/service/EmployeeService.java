package com.devops.practice.service;

import com.devops.practice.entity.Employee;
import java.util.List;

public interface EmployeeService {
    List<Employee> getAllEmployees(String department);
    Employee getEmployeeById(Long id);
    Employee createEmployee(Employee employee);
    Employee updateEmployee(Long id, Employee employee);
    void deleteEmployee(Long id);
}
