package com.tickets.ticketservice.repository;

import com.tickets.ticketservice.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {
    List<Ticket> findByCategory(String category);
    List<Ticket> findByLocationContainingIgnoreCase(String location);
    List<Ticket> findByEventDateAfter(LocalDateTime date);
    
    @Query("SELECT t FROM Ticket t WHERE " +
           "LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(t.location) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Ticket> searchTickets(@Param("keyword") String keyword);
    
    List<Ticket> findByAvailableQuantityGreaterThan(Integer quantity);
}

