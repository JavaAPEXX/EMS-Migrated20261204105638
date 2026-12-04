package com.employee.system.bean;

import com.employee.system.dto.EmployeeDTO;
import com.employee.system.service.EmployeeService;
import jakarta.annotation.PostConstruct;
import jakarta.faces.application.FacesMessage;
import jakarta.faces.context.FacesContext;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;

import java.io.Serializable;
import java.time.LocalDate;
import java.util.List;

@Component("employeeBean")
@RequestScope
@RequiredArgsConstructor
@Getter
@Setter
public class EmployeeBean implements Serializable {

    private static final long serialVersionUID = 1L;

    private final EmployeeService employeeService;

    private List<EmployeeDTO> employees;
    private EmployeeDTO currentEmployee;
    private String searchName;

    @PostConstruct
    public void init() {
        loadEmployees();
        this.currentEmployee = new EmployeeDTO();
    }

    public void loadEmployees() {
        this.employees = employeeService.getAllEmployees();
    }

    public void search() {
        if (searchName != null && !searchName.trim().isEmpty()) {
            this.employees = employeeService.searchEmployeesByName(searchName);
        } else {
            loadEmployees();
        }
    }

    public void prepareNewEmployee() {
        this.currentEmployee = new EmployeeDTO();
        this.currentEmployee.setStatus("ACTIVE");
        this.currentEmployee.setDateOfJoining(LocalDate.now());
    }

    public void prepareEditEmployee(EmployeeDTO employee) {
        this.currentEmployee = employee;
    }

    public void saveEmployee() {
        try {
            if (currentEmployee.getId() == null) {
                if (currentEmployee.getEmployeeId() == null || currentEmployee.getEmployeeId().isEmpty()) {
                    currentEmployee.setEmployeeId("EMP" + System.currentTimeMillis() % 10000);
                }
                employeeService.createEmployee(currentEmployee);
                FacesContext.getCurrentInstance().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_INFO, "Success", "Employee added successfully."));
            } else {
                employeeService.updateEmployee(currentEmployee.getId(), currentEmployee);
                FacesContext.getCurrentInstance().addMessage(null,
                        new FacesMessage(FacesMessage.SEVERITY_INFO, "Success", "Employee updated successfully."));
            }
            loadEmployees();
            prepareNewEmployee();
        } catch (Exception e) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", e.getMessage()));
        }
    }

    public void deleteEmployee(Long id) {
        try {
            employeeService.deleteEmployee(id);
            loadEmployees();
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_INFO, "Deleted", "Employee deleted successfully."));
        } catch (Exception e) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", e.getMessage()));
        }
    }
}