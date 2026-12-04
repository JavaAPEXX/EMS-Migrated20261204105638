package com.employee.system.bean;

import com.employee.system.dto.EmployeeDTO;
import com.employee.system.dto.LeaveDTO;
import com.employee.system.service.EmployeeService;
import com.employee.system.service.LeaveService;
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

@Component("leaveBean")
@RequestScope
@RequiredArgsConstructor
@Getter
@Setter
public class LeaveBean implements Serializable {

    private static final long serialVersionUID = 1L;

    private final LeaveService leaveService;
    private final EmployeeService employeeService;

    private List<LeaveDTO> leaves;
    private List<EmployeeDTO> employees;
    private LeaveDTO newLeave;

    @PostConstruct
    public void init() {
        loadData();
        prepareNewLeave();
    }

    public void loadData() {
        this.leaves = leaveService.getAllLeaves();
        this.employees = employeeService.getAllEmployees();
    }

    public void prepareNewLeave() {
        this.newLeave = new LeaveDTO();
        this.newLeave.setStartDate(LocalDate.now());
        this.newLeave.setEndDate(LocalDate.now());
        this.newLeave.setLeaveType("CASUAL");
        this.newLeave.setStatus("PENDING");
    }

    public void applyLeave() {
        try {
            leaveService.applyLeave(newLeave);
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_INFO, "Success", "Leave application submitted."));
            loadData();
            prepareNewLeave();
        } catch (Exception e) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", e.getMessage()));
        }
    }

    public void approveLeave(Long id, boolean approve) {
        try {
            leaveService.approveLeave(id, approve);
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_INFO, "Updated", "Leave " + (approve ? "approved" : "rejected") + "."));
            loadData();
        } catch (Exception e) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", e.getMessage()));
        }
    }
}