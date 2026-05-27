package com.erp.gatepass.repository;

import com.erp.gatepass.entity.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface SupplierRepository extends JpaRepository<Supplier, Long> {
    Optional<Supplier> findByGstNumber(String gstNumber);
    List<Supplier> findByActiveTrue();
}
