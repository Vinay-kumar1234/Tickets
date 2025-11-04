package com.tickets.ticketservice.service;

import com.tickets.ticketservice.dto.TicketDTO;
import com.tickets.ticketservice.model.Ticket;
import com.tickets.ticketservice.repository.TicketRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TicketService {
    @Autowired
    private TicketRepository ticketRepository;

    public TicketDTO createTicket(TicketDTO ticketDTO) {
        Ticket ticket = convertToEntity(ticketDTO);
        ticket.setAvailableQuantity(ticket.getTotalQuantity());
        Ticket savedTicket = ticketRepository.save(ticket);
        return convertToDTO(savedTicket);
    }

    public TicketDTO getTicketById(Long id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));
        return convertToDTO(ticket);
    }

    public List<TicketDTO> getAllTickets() {
        return ticketRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<TicketDTO> getAvailableTickets() {
        return ticketRepository.findByAvailableQuantityGreaterThan(0).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<TicketDTO> searchTickets(String keyword) {
        return ticketRepository.searchTickets(keyword).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<TicketDTO> getTicketsByCategory(String category) {
        return ticketRepository.findByCategory(category).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<TicketDTO> getUpcomingEvents() {
        return ticketRepository.findByEventDateAfter(LocalDateTime.now()).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public TicketDTO updateTicket(Long id, TicketDTO ticketDTO) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        ticket.setTitle(ticketDTO.getTitle());
        ticket.setDescription(ticketDTO.getDescription());
        ticket.setCategory(ticketDTO.getCategory());
        ticket.setPrice(ticketDTO.getPrice());
        ticket.setLocation(ticketDTO.getLocation());
        ticket.setEventDate(ticketDTO.getEventDate());
        ticket.setImageUrl(ticketDTO.getImageUrl());

        int newTotal = ticketDTO.getTotalQuantity();
        int currentAvailable = ticket.getAvailableQuantity();
        int booked = ticket.getTotalQuantity() - currentAvailable;
        ticket.setTotalQuantity(newTotal);
        ticket.setAvailableQuantity(Math.max(0, newTotal - booked));

        Ticket updatedTicket = ticketRepository.save(ticket);
        return convertToDTO(updatedTicket);
    }

    public void decreaseTicketQuantity(Long ticketId, Integer quantity) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));
        
        if (ticket.getAvailableQuantity() < quantity) {
            throw new RuntimeException("Insufficient tickets available");
        }
        
        ticket.setAvailableQuantity(ticket.getAvailableQuantity() - quantity);
        ticketRepository.save(ticket);
    }

    public void increaseTicketQuantity(Long ticketId, Integer quantity) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));
        
        ticket.setAvailableQuantity(ticket.getAvailableQuantity() + quantity);
        ticketRepository.save(ticket);
    }

    public void deleteTicket(Long id) {
        ticketRepository.deleteById(id);
    }

    private Ticket convertToEntity(TicketDTO dto) {
        Ticket ticket = new Ticket();
        ticket.setTitle(dto.getTitle());
        ticket.setDescription(dto.getDescription());
        ticket.setCategory(dto.getCategory());
        ticket.setPrice(dto.getPrice());
        ticket.setTotalQuantity(dto.getTotalQuantity());
        ticket.setLocation(dto.getLocation());
        ticket.setEventDate(dto.getEventDate());
        ticket.setImageUrl(dto.getImageUrl());
        return ticket;
    }

    private TicketDTO convertToDTO(Ticket ticket) {
        TicketDTO dto = new TicketDTO();
        dto.setId(ticket.getId());
        dto.setTitle(ticket.getTitle());
        dto.setDescription(ticket.getDescription());
        dto.setCategory(ticket.getCategory());
        dto.setPrice(ticket.getPrice());
        dto.setAvailableQuantity(ticket.getAvailableQuantity());
        dto.setTotalQuantity(ticket.getTotalQuantity());
        dto.setLocation(ticket.getLocation());
        dto.setEventDate(ticket.getEventDate());
        dto.setImageUrl(ticket.getImageUrl());
        dto.setCreatedAt(ticket.getCreatedAt());
        return dto;
    }
}

