
package com.manarride.manarride.DTO;

import java.time.LocalDateTime;

public record NotificationDTO(
        Integer idNotification,
        String contenu,
        String type,
        LocalDateTime dateCreation,
        Boolean lue,
        Integer expediteurId,
        Integer idMessage
) {}
