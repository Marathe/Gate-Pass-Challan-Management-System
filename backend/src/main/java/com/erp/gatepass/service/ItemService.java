package com.erp.gatepass.service;

import com.erp.gatepass.dto.ItemDTO;
import com.erp.gatepass.entity.Item;
import com.erp.gatepass.repository.ItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ItemService {

    @Autowired
    private ItemRepository itemRepository;

    public List<ItemDTO> getAllItems() {
        return itemRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    public List<ItemDTO> getActiveItems() {
        return itemRepository.findByActiveTrue().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    public ItemDTO getItemById(Long id) {
        Item item = itemRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Item not found"));
        return convertToDTO(item);
    }

    public ItemDTO createItem(ItemDTO itemDTO) {
        Item item = new Item();
        item.setName(itemDTO.getName());
        item.setHsnCode(itemDTO.getHsnCode());
        item.setUom(itemDTO.getUom());
        item.setCategory(itemDTO.getCategory());
        item.setDefaultRate(itemDTO.getDefaultRate());
        item.setActive(true);

        Item saved = itemRepository.save(item);
        return convertToDTO(saved);
    }

    public ItemDTO updateItem(Long id, ItemDTO itemDTO) {
        Item item = itemRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Item not found"));

        item.setName(itemDTO.getName());
        item.setHsnCode(itemDTO.getHsnCode());
        item.setUom(itemDTO.getUom());
        item.setCategory(itemDTO.getCategory());
        item.setDefaultRate(itemDTO.getDefaultRate());
        item.setUpdatedAt(LocalDateTime.now());

        Item updated = itemRepository.save(item);
        return convertToDTO(updated);
    }

    public void deleteItem(Long id) {
        Item item = itemRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Item not found"));
        item.setActive(false);
        item.setUpdatedAt(LocalDateTime.now());
        itemRepository.save(item);
    }

    private ItemDTO convertToDTO(Item item) {
        ItemDTO dto = new ItemDTO();
        dto.setId(item.getId());
        dto.setName(item.getName());
        dto.setHsnCode(item.getHsnCode());
        dto.setUom(item.getUom());
        dto.setCategory(item.getCategory());
        dto.setDefaultRate(item.getDefaultRate());
        dto.setActive(item.getActive());
        return dto;
    }
}
