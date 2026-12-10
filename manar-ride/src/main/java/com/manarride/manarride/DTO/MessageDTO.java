
package com.manarride.manarride.DTO;

import java.time.LocalDateTime;

public record MessageDTO(
        Integer idMessage,
        Integer expediteurId,
        Integer destinataireId,
        String contenu,
        LocalDateTime dateEnvoi,
        Boolean lu
) {}
