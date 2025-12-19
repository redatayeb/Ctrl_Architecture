package com.example.result.controllers;

import com.example.result.feign.VoteClient;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.*;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/results")
@RequiredArgsConstructor
public class ResultController {

    private final VoteClient voteClient;

    @GetMapping
    public List<Map<String, Object>> getResults() {

        List<Map<String, Object>> votes = voteClient.getAllVotes();

        Map<Long, Integer> countMap = new HashMap<>();

        // compter votes
        for (Map<String, Object> v : votes) {
            Long candidateId = ((Number)v.get("candidateId")).longValue();
            countMap.put(candidateId, countMap.getOrDefault(candidateId, 0) + 1);
        }

        int total = votes.size();

        List<Map<String, Object>> results = new ArrayList<>();

        for (Map.Entry<Long, Integer> e : countMap.entrySet()) {
            results.add(Map.of(
                    "candidateId", e.getKey(),
                    "votes", e.getValue(),
                    "percentage", total == 0 ? 0 : (e.getValue() * 100.0 / total)
            ));
        }

        return results;
    }
}
