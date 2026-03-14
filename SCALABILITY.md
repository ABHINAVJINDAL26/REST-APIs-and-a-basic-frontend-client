# Scalability Note

This project is built with a modular monolith structure so each module (auth, products, users, analytics) can be split into microservices later with minimal coupling.

## Horizontal Scaling
- Run multiple backend instances behind a load balancer (Nginx or cloud load balancer).
- Keep APIs stateless by using JWT, enabling easy scaling across instances.
- Move session-like concerns to shared stores if needed (Redis).

## Caching Strategy
- Add Redis caching for read-heavy endpoints such as product listings.
- Apply cache invalidation on create/update/delete operations.
- Use CDN caching for static frontend assets.

## Database Scaling
- Use MongoDB indexes for frequent query fields such as email and owner.
- Introduce read replicas for read-heavy workloads.
- Partition data by tenant or region when data size increases.

## Reliability and Observability
- Add centralized logging (Winston + ELK/Datadog) and request tracing.
- Add health checks and readiness probes for container orchestration.
- Introduce circuit breakers and retry policies for external dependencies.

## Deployment Evolution
- Containerize backend/frontend with Docker.
- Deploy using Kubernetes or managed container platforms.
- Add CI/CD with linting, tests, security scanning, and blue-green deployment.
