package com.example.vote.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.Instant;

@Data
@Entity
public class Vote {

    @Id @GeneratedValue
    private Long id;

    private Long voterId;
    private Long candidateId;
    private Instant timestamp = Instant.now();
}
