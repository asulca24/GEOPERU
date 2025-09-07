package com.lmase.visor_lotes.service;

import org.springframework.stereotype.Service;
import com.lmase.visor_lotes.repository.LoteRepository;

@Service
public class LoteService {

    private final LoteRepository repository;

    public LoteService(LoteRepository repository) {
        this.repository = repository;
    }

    public String obtenerGeojson() {
        return repository.obtenerGeojson();
    }
}
