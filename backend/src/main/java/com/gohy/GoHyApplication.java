package com.gohy;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * GoHyApplication — Entry Point for the Spring Boot Backend
 *
 * Beginner Java Full-Stack Concepts:
 * 1. @SpringBootApplication:
 *    - Combines three essential Spring annotations:
 *      a) @Configuration: Declares this class as a source of bean definitions for the application context.
 *      b) @EnableAutoConfiguration: Instructs Spring Boot to automatically configure beans based on classpath
 *         dependencies (e.g. configuring Tomcat, Hibernate DataSource, Jackson JSON mapper).
 *      c) @ComponentScan: Tells Spring to scan the current package (`com.gohy`) and all its subpackages
 *         (`controller`, `service`, `repository`, `entity`, `dto`) for Spring-managed components
 *         (@RestController, @Service, @Repository, @Component).
 *
 * 2. main() Method:
 *    - The standard Java entry point method.
 *    - SpringApplication.run() boots up the application, starts the embedded Tomcat web server (port 8080),
 *      and initializes the application context.
 */
@SpringBootApplication
public class GoHyApplication {

    public static void main(String[] args) {
        SpringApplication.run(GoHyApplication.class, args);
    }
}
