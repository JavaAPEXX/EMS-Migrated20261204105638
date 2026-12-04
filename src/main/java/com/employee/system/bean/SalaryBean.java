package com.employee.system.bean;

import com.employee.system.dto.EmployeeDTO;
import com.employee.system.dto.SalaryDTO;
import com.employee.system.service.EmployeeService;
import com.employee.system.service.SalaryService;
import jakarta.annotation.PostConstruct;
import jakarta.faces.application.FacesMessage;
import jakarta.faces.context.FacesContext;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Component("salaryBean")
@RequestScope
@RequiredArgsConstructor
@Getter
@Setter
public class SalaryBean implements Serializable {

    private static final long serialVersionUID = 1L;

    private final SalaryService salaryService;
    private final EmployeeService employeeService;

    private List<SalaryDTO> salaries;
    private List<EmployeeDTO> employees;
    private SalaryDTO newSalary;
    private String filter = "ALL";

    @PostConstruct
    public void init() {
        loadData();
        prepareNewSalary();
    }

    public void loadData() {
        this.employees = employeeService.getAllEmployees();
        applyFilter();
    }

    public void applyFilter() {
        if ("PENDING".equalsIgnoreCase(filter)) {
            this.salaries = salaryService.getPendingSalaries();
        } else if ("PAID".equalsIgnoreCase(filter)) {
            this.salaries = salaryService.getPaidSalaries();
        } else {
            this.salaries = salaryService.getAllSalaries();
        }
    }

    public void prepareNewSalary() {
        this.newSalary = new SalaryDTO();
        this.newSalary.setSalaryMonth(LocalDate.now().getMonthValue());
        this.newSalary.setSalaryYear(LocalDate.now().getYear());
        this.newSalary.setBaseSalary(new BigDecimal("50000"));
        this.newSalary.setPaymentStatus("PENDING");
    }

    public void saveSalary() {
        try {
            salaryService.addSalary(newSalary);
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_INFO, "Success", "Salary record added successfully."));
            loadData();
            prepareNewSalary();
        } catch (Exception e) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", e.getMessage()));
        }
    }

    public void processPayment(Long id) {
        try {
            salaryService.processPayment(id);
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_INFO, "Payment Processed", "Salary marked as PAID."));
            loadData();
        } catch (Exception e) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", e.getMessage()));
        }
    }
}