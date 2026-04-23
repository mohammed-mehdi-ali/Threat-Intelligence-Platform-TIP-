package com.threatintel.platform.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @PostMapping("/login")
    public Map<String, String> login() {
        return Map.of("token", "dummy-jwt-token-for-now");
    }
}
