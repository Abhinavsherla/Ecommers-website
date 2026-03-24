package com.example.ecommerce;

import com.example.ecommerce.entity.Product;
import com.example.ecommerce.entity.Role;
import com.example.ecommerce.entity.User;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.Arrays;

@SpringBootApplication
public class EcommerceApplication {

    public static void main(String[] args) {
        SpringApplication.run(EcommerceApplication.class, args);
    }

    /**
     * Seeds predefined admin and user accounts on first run.
     */
    @Bean
    CommandLineRunner seedData(UserRepository userRepository, ProductRepository productRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            System.out.println("🚀 SEEDER: Running startup data seeder...");

            // ─── Seed Users ───────────────────
            if (userRepository.findByUsername("admin").isEmpty()) {
                User admin = new User();
                admin.setUsername("admin");
                admin.setEmail("admin@example.com");
                admin.setPassword(passwordEncoder.encode("password"));
                admin.setRole(Role.ROLE_ADMIN);
                userRepository.save(admin);
                System.out.println("✅ SEEDER: Admin user seeded.");
            }

            if (userRepository.findByUsername("user").isEmpty()) {
                User user = new User();
                user.setUsername("user");
                user.setEmail("user@example.com");
                user.setPassword(passwordEncoder.encode("password"));
                user.setRole(Role.ROLE_USER);
                userRepository.save(user);
                System.out.println("✅ SEEDER: Regular user seeded.");
            }

            // ─── Seed Products ────────────────
            long productCount = productRepository.count();
            System.out.println("📦 SEEDER: Current product count: " + productCount);
            
            if (productCount < 5) {
                System.out.println("🌱 SEEDER: Seeding initial products...");
                Product p1 = new Product(null, "iPhone 13", "High-end smartphone with A15 Bionic chip.", new BigDecimal("799.00"), "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500", "Electronics", 50);
                Product p2 = new Product(null, "Samsung Galaxy S21", "Power-packed Android smartphone.", new BigDecimal("699.00"), "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500", "Electronics", 30);
                Product p3 = new Product(null, "MacBook Pro", "High-performance laptop for professionals.", new BigDecimal("1299.00"), "https://images.unsplash.com/photo-1517336714460-45788a1f4b82?w=500", "Electronics", 15);
                Product p4 = new Product(null, "Sony WH-1000XM4", "Industry-leading noise-canceling headphones.", new BigDecimal("349.00"), "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", "Electronics", 20);
                Product p5 = new Product(null, "Nike Air Max", "Comfortable and stylish sports shoes.", new BigDecimal("120.00"), "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", "Fashion", 40);
                Product p6 = new Product(null, "Levi's 501 Jeans", "Classic straight-fit denim jeans.", new BigDecimal("60.00"), "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", "Fashion", 100);
                Product p7 = new Product(null, "Smart Watch", "Feature-rich smartwatch with fitness tracking.", new BigDecimal("199.00"), "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", "Electronics", 25);
                Product p8 = new Product(null, "Gaming Mouse", "High-precision optical gaming mouse.", new BigDecimal("59.00"), "https://images.unsplash.com/photo-1527698266440-12104e498b76?w=500", "Electronics", 60);
                Product p9 = new Product(null, "Yoga Mat", "Non-slip eco-friendly yoga mat.", new BigDecimal("25.00"), "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500", "Sports", 15);
                Product p10 = new Product(null, "Coffee Maker", "Automatic drip coffee maker with thermal carafe.", new BigDecimal("89.00"), "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500", "Home", 10);

                productRepository.saveAll(Arrays.asList(p1, p2, p3, p4, p5, p6, p7, p8, p9, p10));
                System.out.println("✅ SEEDER: 10 Sample products seeded successfully.");
            } else {
                System.out.println("ℹ️ SEEDER: Minimum products already exist. Skipping.");
            }
        };
    }
}
