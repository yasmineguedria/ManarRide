
package com.manarride.manarride.DTO;

public record MessageRequest(
        Integer expediteurId,
        Integer destinataireId,
        String contenu
) {}
