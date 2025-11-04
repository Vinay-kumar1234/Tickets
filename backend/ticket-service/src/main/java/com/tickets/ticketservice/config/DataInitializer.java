package com.tickets.ticketservice.config;

import com.tickets.ticketservice.model.Ticket;
import com.tickets.ticketservice.repository.TicketRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.Month;

@Component
public class DataInitializer implements CommandLineRunner {

    private final TicketRepository ticketRepository;

    public DataInitializer(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (ticketRepository.count() > 0) {
            return; // already seeded
        }

        // Add some sample sports events
        Ticket t1 = new Ticket();
        t1.setTitle("City FC vs United FC");
        t1.setDescription("Exciting local football derby between City FC and United FC.");
        t1.setCategory("Sports");
        t1.setPrice(new BigDecimal("25.00"));
        t1.setTotalQuantity(5000);
        t1.setAvailableQuantity(5000);
        t1.setLocation("National Stadium, Main City");
        t1.setEventDate(LocalDateTime.of(LocalDateTime.now().getYear(), Month.DECEMBER, 5, 19, 0));
        t1.setImageUrl("https://example.com/images/football-derby.jpg");

        Ticket t2 = new Ticket();
        t2.setTitle("City Marathon 10K");
        t2.setDescription("Annual city marathon - 10 kilometer run for all ages.");
        t2.setCategory("Sports");
        t2.setPrice(new BigDecimal("15.00"));
        t2.setTotalQuantity(2000);
        t2.setAvailableQuantity(2000);
        t2.setLocation("City Park");
        t2.setEventDate(LocalDateTime.of(LocalDateTime.now().getYear(), Month.NOVEMBER, 30, 8, 0));
        t2.setImageUrl("https://example.com/images/marathon.jpg");

        Ticket t3 = new Ticket();
        t3.setTitle("International Basketball Cup - Semi Final");
        t3.setDescription("Semi-final match of the International Basketball Cup.");
        t3.setCategory("Sports");
        t3.setPrice(new BigDecimal("35.00"));
        t3.setTotalQuantity(3000);
        t3.setAvailableQuantity(3000);
        t3.setLocation("Arena Center");
        t3.setEventDate(LocalDateTime.of(LocalDateTime.now().getYear(), Month.DECEMBER, 12, 20, 0));
        t3.setImageUrl("https://example.com/images/basketball.jpg");

        Ticket t4 = new Ticket();
        t4.setTitle("Pro Tennis Open - Quarterfinals");
        t4.setDescription("Quarterfinal matches of the Pro Tennis Open.");
        t4.setCategory("Sports");
        t4.setPrice(new BigDecimal("30.00"));
        t4.setTotalQuantity(1500);
        t4.setAvailableQuantity(1500);
        t4.setLocation("Tennis Club Arena");
        t4.setEventDate(LocalDateTime.of(LocalDateTime.now().getYear(), Month.DECEMBER, 20, 18, 0));
        t4.setImageUrl("https://example.com/images/tennis.jpg");

        ticketRepository.save(t1);
        ticketRepository.save(t2);
        ticketRepository.save(t3);
        ticketRepository.save(t4);
    }
}
