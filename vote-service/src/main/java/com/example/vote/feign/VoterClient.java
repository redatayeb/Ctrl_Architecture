package com.example.vote.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@FeignClient(name = "voter-service")
public interface VoterClient {

    @GetMapping("/voters/{id}")
    Map<String, Object> getVoter(@PathVariable("id") Long id);

    @PostMapping("/voters/{id}/vote")
    void markAsVoted(@PathVariable("id") Long id);
}