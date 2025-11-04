package com.tickets.bookingservice.client;

import com.tickets.bookingservice.dto.TicketDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "ticket-service")
public interface TicketServiceClient {
    @GetMapping("/api/tickets/{id}")
    TicketDTO getTicketById(@PathVariable Long id);

    @PutMapping("/api/tickets/{id}/decrease")
    void decreaseQuantity(@PathVariable Long id, @RequestParam Integer quantity);

    @PutMapping("/api/tickets/{id}/increase")
    void increaseQuantity(@PathVariable Long id, @RequestParam Integer quantity);
}
