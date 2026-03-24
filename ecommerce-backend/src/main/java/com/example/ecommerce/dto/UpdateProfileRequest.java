package com.example.ecommerce.dto;

import lombok.Data;

@Data
public class UpdateProfileRequest {
    private String email;
    private String username;
}
