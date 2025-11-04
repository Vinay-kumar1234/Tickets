package com.tickets.bookingservice.service;

import com.tickets.bookingservice.client.TicketServiceClient;
import com.tickets.bookingservice.dto.BookingDTO;
import com.tickets.bookingservice.dto.BookingRequest;
import com.tickets.bookingservice.dto.TicketDTO;
import com.tickets.bookingservice.model.Booking;
import com.tickets.bookingservice.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class BookingService {
    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private TicketServiceClient ticketServiceClient;

    public BookingDTO createBooking(BookingRequest request) {
        // Fetch ticket from ticket service
        TicketDTO ticket = ticketServiceClient.getTicketById(request.getTicketId());
        
        if (ticket.getAvailableQuantity() < request.getQuantity()) {
            throw new RuntimeException("Insufficient tickets available");
        }

        // Calculate total price
        BigDecimal totalPrice = ticket.getPrice().multiply(
            BigDecimal.valueOf(request.getQuantity())
        );

        // Create booking
        Booking booking = new Booking();
        booking.setUserId(request.getUserId());
        booking.setTicketId(request.getTicketId());
        booking.setQuantity(request.getQuantity());
        booking.setTotalPrice(totalPrice);
        booking.setStatus(Booking.BookingStatus.CONFIRMED);
        booking.setPaymentMethod(request.getPaymentMethod());
        booking.setPaymentStatus("PAID");

        Booking savedBooking = bookingRepository.save(booking);

        // Decrease ticket quantity (call ticket service)
        try {
            ticketServiceClient.decreaseQuantity(request.getTicketId(), request.getQuantity());
        } catch (Exception e) {
            // Rollback booking if ticket service fails
            bookingRepository.delete(savedBooking);
            throw new RuntimeException("Failed to process booking: " + e.getMessage());
        }

        return convertToDTO(savedBooking, ticket);
    }

    public BookingDTO getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        TicketDTO ticket = ticketServiceClient.getTicketById(booking.getTicketId());
        return convertToDTO(booking, ticket);
    }

    public List<BookingDTO> getBookingsByUserId(Long userId) {
        List<Booking> bookings = bookingRepository.findByUserId(userId);
        return bookings.stream()
                .map(booking -> {
                    TicketDTO ticket = ticketServiceClient.getTicketById(booking.getTicketId());
                    return convertToDTO(booking, ticket);
                })
                .collect(Collectors.toList());
    }

    public List<BookingDTO> getAllBookings() {
        List<Booking> bookings = bookingRepository.findAll();
        return bookings.stream()
                .map(booking -> {
                    TicketDTO ticket = ticketServiceClient.getTicketById(booking.getTicketId());
                    return convertToDTO(booking, ticket);
                })
                .collect(Collectors.toList());
    }

    public BookingDTO cancelBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() == Booking.BookingStatus.CANCELLED) {
            throw new RuntimeException("Booking is already cancelled");
        }

        booking.setStatus(Booking.BookingStatus.CANCELLED);
        Booking updatedBooking = bookingRepository.save(booking);

        // Increase ticket quantity back
        try {
            ticketServiceClient.increaseQuantity(booking.getTicketId(), booking.getQuantity());
        } catch (Exception e) {
            // Log error but don't fail the cancellation
            System.err.println("Failed to restore ticket quantity: " + e.getMessage());
        }

        TicketDTO ticket = ticketServiceClient.getTicketById(booking.getTicketId());
        return convertToDTO(updatedBooking, ticket);
    }

    private BookingDTO convertToDTO(Booking booking, TicketDTO ticket) {
        BookingDTO dto = new BookingDTO();
        dto.setId(booking.getId());
        dto.setUserId(booking.getUserId());
        dto.setTicketId(booking.getTicketId());
        dto.setQuantity(booking.getQuantity());
        dto.setTotalPrice(booking.getTotalPrice());
        dto.setStatus(booking.getStatus());
        dto.setPaymentMethod(booking.getPaymentMethod());
        dto.setPaymentStatus(booking.getPaymentStatus());
        dto.setCreatedAt(booking.getCreatedAt());
        
        if (ticket != null) {
            dto.setTicketTitle(ticket.getTitle());
            dto.setTicketLocation(ticket.getLocation());
            dto.setEventDate(ticket.getEventDate());
        }
        
        return dto;
    }
}

