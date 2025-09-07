package com.lmase.visor_lotes.model;

import jakarta.persistence.*;

@Entity
@Table(name = "v_lotes_geojson_4326_fc")
public class Lote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long gid;

    @Column(columnDefinition = "jsonb")
    private String geojson;

    // getters y setters
    public Long getGid() {
        return gid;
    }

    public void setGid(Long gid) {
        this.gid = gid;
    }

    public String getGeojson() {
        return geojson;
    }

    public void setGeojson(String geojson) {
        this.geojson = geojson;
    }
}
