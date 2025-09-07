package com.lmase.visor_lotes.controller;

import org.springframework.web.bind.annotation.*;
import com.lmase.visor_lotes.service.LoteService;

@RestController
@RequestMapping("/api/lotes")
@CrossOrigin(origins = "*") // Permite llamadas desde cualquier frontend
public class LoteController {

    private final LoteService service;

    public LoteController(LoteService service) {
        this.service = service;
    }

    @GetMapping
    public String getLotes() {
        return service.obtenerGeojson();
    }
}
