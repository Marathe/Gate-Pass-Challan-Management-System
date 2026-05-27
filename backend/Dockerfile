FROM maven:3.8.1-openjdk-17-slim as builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY src ./src
RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim
WORKDIR /app
COPY --from=builder /app/target/gate-pass-system-1.0.0.jar .
EXPOSE 8080
CMD ["java", "-jar", "gate-pass-system-1.0.0.jar"]
