package com.solahboutique.backend.service;

/**
 * Optional interface for SMS integration.
 * Not fully implemented per requirements.
 */
public interface SmsService {
    void sendSms(String phone, String message);
}
