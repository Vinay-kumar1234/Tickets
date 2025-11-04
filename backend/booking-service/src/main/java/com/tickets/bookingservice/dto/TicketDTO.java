package com.tickets.bookingservice.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class TicketDTO {
    private Long id;
    private String title;
    private String description;
    private String category;
    private BigDecimal price;
    private Integer availableQuantity;
    private String location;
    private LocalDateTime eventDate;
}

