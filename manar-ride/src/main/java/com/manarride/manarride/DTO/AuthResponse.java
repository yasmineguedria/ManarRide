
package com.manarride.manarride.DTO;

import com.manarride.manarride.entity.Role;

public class AuthResponse {

    private Integer idEtudiant;
    private String email;
    private String message;
    private Role role;

    public AuthResponse(Integer idEtudiant, String email,
                        String message, Role role) {
        this.idEtudiant = idEtudiant;
        this.email = email;
        this.message = message;
        this.role = role;
    }

    public Integer getIdEtudiant() {
        return idEtudiant;
    }

    public String getEmail() {
        return email;
    }

    public String getMessage() {
        return message;
    }

    public Role getRole() {
        return role;
    }
}
