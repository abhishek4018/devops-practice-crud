package com.devops.practice.repository;

import com.devops.practice.entity.Employee;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    List<Employee> findByDepartmentContainingIgnoreCase(String department);
}
