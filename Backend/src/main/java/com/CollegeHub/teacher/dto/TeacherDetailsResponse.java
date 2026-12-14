package com.CollegeHub.teacher.dto;


import com.CollegeHub.teacher.entity.AssignedClass;
import lombok.Data;
import java.util.List;

@Data
public class TeacherDetailsResponse {

    private Long userId;
    private String name;
    private String email;
    private String role;
    private String teacherId;
    private String department;
    private String designation;
    private List<String> assignedSubjects;
    private List<AssignedClass> assignedClasses;
}