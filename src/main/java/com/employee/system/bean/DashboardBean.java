package com.employee.system.bean;

import com.employee.system.service.EmployeeService;
import com.employee.system.service.SalaryService;
import jakarta.annotation.PostConstruct;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;

import java.io.Serializable;
import java.math.BigDecimal;

@Component("dashboardBean")
@RequestScope
@RequiredArgsConstructor
@Getter
public class DashboardBean implements Serializable {

    private static final long serialVersionUID = 1L;

    private final EmployeeService employeeService;
    private final SalaryService salaryService;

    private long activeEmployeesCount;
    private BigDecimal totalPaidSalaries;
    private int pendingSalariesCount;

    @PostConstruct
    public void init() {
        this.activeEmployeesCount = employeeService.getActiveEmployeesCount();
        this.totalPaidSalaries = salaryService.getTotalPaidSalaries();
        this.pendingSalariesCount = salaryService.getPendingSalaries().size();
    }
}