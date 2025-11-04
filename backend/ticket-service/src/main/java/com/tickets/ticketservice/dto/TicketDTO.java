package com.tickets.ticketservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TicketDTO {
    private Long id;
    private String title;
    private String description;
    private String category;
    private BigDecimal price;
    private Integer availableQuantity;
    private Integer totalQuantity;
    private String location;
    private LocalDateTime eventDate;
    private String imageUrl;
    private LocalDateTime createdAt;
}

