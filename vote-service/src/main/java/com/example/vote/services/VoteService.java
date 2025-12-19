package com.example.vote.services;

import com.example.vote.entities.Vote;
import com.example.vote.feign.VoterClient;
import com.example.vote.repositories.VoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class VoteService {

    private final VoteRepository voteRepository;
    private final VoterClient voterClient;

    public Vote submitVote(Long voterId, Long candidateId) {

        // Vérifier électeur
        Map<String, Object> voter = voterClient.getVoter(voterId);
        boolean hasVoted = (boolean) voter.get("hasVoted");

        if (hasVoted)
            throw new RuntimeException("Cet électeur a déjà voté !");

        // Enregistrer vote
        Vote vote = new Vote();
        vote.setVoterId(voterId);
        vote.setCandidateId(candidateId);
        Vote saved = voteRepository.save(vote);

        // Marquer électeur comme ayant voté (nouvel endpoint POST)
        voterClient.markAsVoted(voterId);

        return saved;
    }
}

