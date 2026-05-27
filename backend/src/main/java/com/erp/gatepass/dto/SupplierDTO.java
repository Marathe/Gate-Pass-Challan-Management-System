package com.erp.gatepass.dto;

import lombok.Data;

@Data
public class SupplierDTO {
    private Long id;
    private String name;
    private String gstNumber;
    private String address;
    private String contactPerson;
    private String phoneNumber;
    private String email;
    private Boolean active;
}
