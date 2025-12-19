package com.example.voter.controllers;

import com.example.voter.entities.Voter;
import com.example.voter.repositories.VoterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/voters")
@RequiredArgsConstructor
public class VoterController {

    private final VoterRepository repository;

    // ➕ Ajouter un électeur : POST /voters
    @PostMapping
    public ResponseEntity<Voter> addVoter(@RequestBody Voter voter) {
        return ResponseEntity.ok(repository.save(voter));
    }

    // 🔍 Récupérer un électeur par ID : GET /voters/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Voter> getVoter(@PathVariable Long id) {
        Voter voter = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Voter not found"));
        return ResponseEntity.ok(voter);
    }

    // 🗳️ Marquer l'électeur comme ayant voté : POST /voters/{id}/vote
    @PostMapping("/{id}/vote")
    public ResponseEntity<Voter> markAsVoted(@PathVariable Long id) {
        Voter voter = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Voter not found"));

        if (voter.isHasVoted()) {
            throw new RuntimeException("Voter has already voted");
        }

        voter.setHasVoted(true);
        return ResponseEntity.ok(repository.save(voter));
    }

    // 📄 Lister tous les électeurs : GET /voters
    @GetMapping
    public ResponseEntity<Iterable<Voter>> getAllVoters() {
        return ResponseEntity.ok(repository.findAll());
    }
}
