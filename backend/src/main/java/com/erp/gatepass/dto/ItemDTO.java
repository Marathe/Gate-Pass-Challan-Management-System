package com.erp.gatepass.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class ItemDTO {
    private Long id;
    private String name;
    private String hsnCode;
    private String uom;
    private String category;
    private BigDecimal defaultRate;
    private Boolean active;
}
