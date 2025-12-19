package com.example.vote.controllers;

import com.example.vote.entities.Vote;
import com.example.vote.feign.VoterClient;
import com.example.vote.repositories.VoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/votes")
@RequiredArgsConstructor
public class VoteController {

    private final VoteRepository voteRepository;
    private final VoterClient voterClient;

    @PostMapping
    public Vote castVote(@RequestBody Vote vote) {
        // Check voter exists
        voterClient.getVoter(vote.getVoterId());

        // Save the vote
        Vote savedVote = voteRepository.save(vote);

        // Mark voter as voted
        voterClient.markAsVoted(vote.getVoterId());

        return savedVote;
    }

    // 🔥 Add this endpoint
    @GetMapping
    public List<Vote> getAllVotes() {
        return voteRepository.findAll();
    }

}
