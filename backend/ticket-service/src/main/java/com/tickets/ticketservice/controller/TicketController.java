package com.tickets.ticketservice.controller;

import com.tickets.ticketservice.dto.TicketDTO;
import com.tickets.ticketservice.service.TicketService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "*")
public class TicketController {
    @Autowired
    private TicketService ticketService;

    @PostMapping
    public ResponseEntity<TicketDTO> createTicket(@Valid @RequestBody TicketDTO ticketDTO) {
        try {
            TicketDTO ticket = ticketService.createTicket(ticketDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(ticket);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<TicketDTO> getTicketById(@PathVariable Long id) {
        try {
            TicketDTO ticket = ticketService.getTicketById(id);
            return ResponseEntity.ok(ticket);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping
    public ResponseEntity<List<TicketDTO>> getAllTickets(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        List<TicketDTO> tickets;
        
        if (search != null && !search.isEmpty()) {
            tickets = ticketService.searchTickets(search);
        } else if (category != null && !category.isEmpty()) {
            tickets = ticketService.getTicketsByCategory(category);
        } else {
            tickets = ticketService.getAvailableTickets();
        }
        
        return ResponseEntity.ok(tickets);
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<TicketDTO>> getUpcomingEvents() {
        List<TicketDTO> tickets = ticketService.getUpcomingEvents();
        return ResponseEntity.ok(tickets);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TicketDTO> updateTicket(@PathVariable Long id, @Valid @RequestBody TicketDTO ticketDTO) {
        try {
            TicketDTO ticket = ticketService.updateTicket(id, ticketDTO);
            return ResponseEntity.ok(ticket);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}/decrease")
    public ResponseEntity<Void> decreaseQuantity(@PathVariable Long id, @RequestParam Integer quantity) {
        try {
            ticketService.decreaseTicketQuantity(id, quantity);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}/increase")
    public ResponseEntity<Void> increaseQuantity(@PathVariable Long id, @RequestParam Integer quantity) {
        try {
            ticketService.increaseTicketQuantity(id, quantity);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {
        try {
            ticketService.deleteTicket(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
