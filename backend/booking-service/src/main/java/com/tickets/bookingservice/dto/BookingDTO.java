package com.tickets.bookingservice.dto;

import com.tickets.bookingservice.model.Booking;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingDTO {
    private Long id;
    private Long userId;
    private Long ticketId;
    private Integer quantity;
    private BigDecimal totalPrice;
    private Booking.BookingStatus status;
    private String paymentMethod;
    private String paymentStatus;
    private LocalDateTime createdAt;
    
    // Additional info from other services
    private String ticketTitle;
    private String ticketLocation;
    private LocalDateTime eventDate;
}

