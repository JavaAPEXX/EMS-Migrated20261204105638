package com.employee.system.bean;

import com.employee.system.dto.AttendanceDTO;
import com.employee.system.dto.EmployeeDTO;
import com.employee.system.service.AttendanceService;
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
import java.time.LocalTime;
import java.util.List;

@Component("attendanceBean")
@RequestScope
@RequiredArgsConstructor
@Getter
@Setter
public class AttendanceBean implements Serializable {

    private static final long serialVersionUID = 1L;

    private final AttendanceService attendanceService;
    private final EmployeeService employeeService;

    private List<AttendanceDTO> attendances;
    private List<EmployeeDTO> employees;
    private AttendanceDTO newAttendance;

    @PostConstruct
    public void init() {
        loadData();
        prepareNewAttendance();
    }

    public void loadData() {
        this.attendances = attendanceService.getAllAttendance();
        this.employees = employeeService.getAllEmployees();
    }

    public void prepareNewAttendance() {
        this.newAttendance = new AttendanceDTO();
        this.newAttendance.setAttendanceDate(LocalDate.now());
        this.newAttendance.setStatus("PRESENT");
        this.newAttendance.setCheckInTime(LocalTime.of(9, 0));
        this.newAttendance.setCheckOutTime(LocalTime.of(17, 30));
    }

    public void markAttendance() {
        try {
            attendanceService.markAttendance(newAttendance);
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_INFO, "Success", "Attendance logged successfully."));
            loadData();
            prepareNewAttendance();
        } catch (Exception e) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Error", e.getMessage()));
        }
    }
}