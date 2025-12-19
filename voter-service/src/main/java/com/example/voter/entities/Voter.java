package com.example.voter.entities;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Voter {
    @Id @GeneratedValue
    private Long id;

    private String name;
    private String cin;
    private String email;
    private boolean hasVoted = false;
}
