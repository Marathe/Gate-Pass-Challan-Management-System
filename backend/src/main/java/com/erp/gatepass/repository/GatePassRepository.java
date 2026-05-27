package com.erp.gatepass.repository;

import com.erp.gatepass.entity.GatePass;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface GatePassRepository extends JpaRepository<GatePass, Long> {
    Optional<GatePass> findByGatePassNumber(String gatePassNumber);
    List<GatePass> findBySupplierIdOrderByCreatedAtDesc(Long supplierId);
    List<GatePass> findByGatePassDateBetween(LocalDate startDate, LocalDate endDate);
}
