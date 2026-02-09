package com.courselist.backend.Controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.courselist.backend.config.JwtUtil;
import com.courselist.backend.Service.TeacherServiceImp;
import com.courselist.backend.dbCLasses.TeacherEntity;

@RestController
@RequestMapping("/teacher")
@CrossOrigin(origins = "http://localhost:5173/", allowCredentials = "true")
public class TeacherController {

    @Autowired
    private TeacherServiceImp teacherService;

    @Autowired(required = false) // Mark as false if JwtUtil isn't always needed or configured
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public String createTeacher(@RequestBody TeacherEntity teacher) {
        return teacherService.createTeacher(teacher);
    }

    @PostMapping("/login")
    public Map<String, Object> loginTeacher(@RequestBody Map<String, Object> request) {
        System.out.println(request);
        return teacherService.loginTeacher(request);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, Object>> forgotPassword(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            Map<String, Object> result = teacherService.sendOtp(email);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            e.printStackTrace(); // Log the full stack trace
            Map<String, Object> errres = new HashMap<>();
            errres.put("status", "error");
            errres.put("message", e.getMessage()); // Get string message from exception
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errres); // Use HttpStatus enum
        }
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<Map<String, Object>> verifyOtp(@RequestBody Map<String, Object> entity) {
        try {
            String userEnteredOtp = (String) entity.get("otp");
            String token = (String) entity.get("token");

            if (jwtUtil == null) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("status", "error");
                errorResponse.put("message", "JwtUtil not configured, cannot verify OTP.");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
            }

            Map<String, Object> claims = jwtUtil.validateAndExtractClaims(token);
            String sessionOtp = claims.get("otp").toString();
            String email = claims.get("email").toString();

            Map<String, Object> response = new HashMap<>();
            if (sessionOtp.equals(userEnteredOtp)) {
                response.put("status", "success");
                response.put("message", "OTP verified successfully.");
                response.put("email", email);
                return ResponseEntity.ok(response);
            } else {
                response.put("status", "failure");
                response.put("message", "Invalid OTP.");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            }
        } catch (Exception e) {
            e.printStackTrace(); // Log the full stack trace
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("status", "error");
            errorResponse.put("message", "Error verifying OTP: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    // This endpoint was present in the second code block, but its functionality is similar to '/forgot-password'
    // I've kept the one with the RequestBody for consistency with the overall flow.
    // If you explicitly need a @RequestParam version, please clarify.
    @PostMapping("/send-otp")
    public Map<String, Object> sendOtp(@RequestParam String email) {
        return teacherService.sendOtp(email);
    }

    @PutMapping("/update-password")
    public ResponseEntity<String> updatePassword(@RequestBody Map<String, Object> entity) {
        try {
            String email = (String) entity.get("email");
            String password = (String) entity.get("password");
            String response = teacherService.updatePassword(email, password);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            e.printStackTrace(); // Log the full stack trace
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error updating password: " + e.getMessage());
        }
    }

    // This endpoint was also present as a @RequestParam version. I've kept the @RequestBody version.
    // If you need the @RequestParam version, you can uncomment or adjust.
    // @PostMapping("/update-password")
    // public String updatePassword(@RequestParam String email, @RequestParam String password) {
    //     return teacherService.updatePassword(email, password);
    // }

    @GetMapping("/all") // This maps to http://localhost:8080/teacher/all
    public ResponseEntity<List<TeacherEntity>> getAllTeachers() {
        System.out.println("DEBUG: TeacherController - getAllTeachers method called.");
        try {
            List<TeacherEntity> teachers = teacherService.getAllTeachers(); // Assume a new method in service
            return ResponseEntity.ok(teachers);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/{id}")
    public Map<String, String> getTeacherById(@PathVariable Long id) {
        System.out.println("DEBUG: TeacherController - getTeacherById method called for ID: " + id);
        return teacherService.getTeacherById(id);
    }

    @PutMapping("/update/{id}")
    public TeacherEntity updateTeacher(@PathVariable Long id, @RequestBody TeacherEntity teacher) {
        return teacherService.updateTeacher(id, teacher);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTeacher(@PathVariable Long id) {
        try {
            String result = teacherService.deleteTeacher(id);
            if (result.equals("Teacher deleted successfully")) {
                return ResponseEntity.ok(result);
            } else if (result.equals("Teacher not found")) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(result);
            } else {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(result);
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error deleting teacher: " + e.getMessage());
        }
    }

    // DTO class for login
    public static class LoginRequest {
        public String email;
        public String password;
    }
}