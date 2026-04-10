package com.devops.practice.controller;

import com.devops.practice.entity.Employee;
import com.devops.practice.service.EmployeeService;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(EmployeeController.class)
class EmployeeControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private EmployeeService employeeService;

    @Test
    void shouldReturnEmployees() throws Exception {
        Employee employee = new Employee();
        employee.setId(1L);
        employee.setFirstName("Abhishek");
        employee.setLastName("Kumar");
        employee.setEmail("abhishek@example.com");
        employee.setDepartment("DevOps");
        employee.setSalary(BigDecimal.valueOf(85000));

        Mockito.when(employeeService.getAllEmployees(null)).thenReturn(List.of(employee));

        mockMvc.perform(get("/api/employees").contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].firstName").value("Abhishek"));
    }
}
