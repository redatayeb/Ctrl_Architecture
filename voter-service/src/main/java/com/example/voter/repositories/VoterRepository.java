package com.example.voter.repositories;

import com.example.voter.entities.Voter;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.data.jpa.repository.JpaRepository;

@RepositoryRestResource
public interface VoterRepository extends JpaRepository<Voter, Long> {}
