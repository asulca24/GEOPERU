package com.lmase.visor_lotes.repository;

import com.lmase.visor_lotes.model.Lote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface LoteRepository extends JpaRepository<Lote, Long> {

    @Query(value = "SELECT json_build_object(" +
                   "'type', 'FeatureCollection', " +
                   "'features', json_agg(lote.geojson)) " +
                   "FROM v_lotes_geojson_4326_fc lote", nativeQuery = true)
    String obtenerGeojson();
}