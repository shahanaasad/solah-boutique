package com.solahboutique.backend.service;

import com.solahboutique.backend.entity.Order;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendOrderPlacedEmail(String toEmail, Order order) {
        String subject = "Your Solah Boutique Order #" + order.getId() + " is Placed!";
        String htmlBody = buildEmailHtml(
                "Order Placed Successfully",
                "Thank you for shopping with Solah Boutique. Your order has been placed and is currently being processed.",
                order
        );
        sendHtmlEmail(toEmail, subject, htmlBody);
    }

    public void sendOrderShippedEmail(String toEmail, Order order) {
        String subject = "Your Solah Boutique Order #" + order.getId() + " has Shipped!";
        String htmlBody = buildEmailHtml(
                "Your Order is on the Way",
                "Great news! Your elegant selections have been shipped and are en route to your destination.",
                order
        );
        sendHtmlEmail(toEmail, subject, htmlBody);
    }

    public void sendOrderDeliveredEmail(String toEmail, Order order) {
        String subject = "Your Solah Boutique Order #" + order.getId() + " has been Delivered!";
        String htmlBody = buildEmailHtml(
                "Order Delivered",
                "Your package has arrived. We hope you love your new pieces. Thank you for choosing Solah Boutique.",
                order
        );
        sendHtmlEmail(toEmail, subject, htmlBody);
    }

    private void sendHtmlEmail(String to, String subject, String htmlBody) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlBody, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send email to: " + to + " Error: " + e.getMessage());
        }
    }

    private String buildEmailHtml(String header, String message, Order order) {
        return "<div style=\"font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #2C2C2C; background-color: #F8F5F2; padding: 40px; border-radius: 8px; border: 1px solid #E8D8D0;\">"
                + "<div style=\"text-align: center; margin-bottom: 30px;\">"
                + "<h1 style=\"font-size: 28px; margin: 0; color: #2C2C2C; letter-spacing: 2px;\">SOLAH</h1>"
                + "<p style=\"font-size: 12px; letter-spacing: 4px; text-transform: uppercase; color: #7A6F6B; margin-top: 5px;\">Sixteen Shades of Elegance</p>"
                + "</div>"
                + "<h2 style=\"font-size: 22px; margin-bottom: 15px; color: #4B5B4E;\">" + header + "</h2>"
                + "<p style=\"font-family: 'Arial', sans-serif; font-size: 15px; line-height: 1.6; color: #4A4A4A; margin-bottom: 30px;\">" + message + "</p>"
                + "<div style=\"background-color: #ffffff; padding: 20px; border-radius: 4px; border-left: 4px solid #BFA6A0;\">"
                + "<p style=\"margin: 0 0 10px 0; font-family: 'Arial', sans-serif;\"><strong>Order Number:</strong> #" + order.getId() + "</p>"
                + "<p style=\"margin: 0 0 10px 0; font-family: 'Arial', sans-serif;\"><strong>Status:</strong> " + order.getStatus() + "</p>"
                + "<p style=\"margin: 0; font-family: 'Arial', sans-serif;\"><strong>Total Price:</strong> $" + order.getTotalPrice() + "</p>"
                + "</div>"
                + "<div style=\"margin-top: 40px; text-align: center; font-family: 'Arial', sans-serif; font-size: 13px; color: #7A6F6B; border-top: 1px solid #E8D8D0; padding-top: 20px;\">"
                + "<p>If you have any questions, please contact our support team.</p>"
                + "</div>"
                + "</div>";
    }
}
