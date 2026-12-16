window.PORTFOLIO_PROJECTS = {
  "rate-limiter": {
    id: "rate-limiter",
    title: "Distributed Rate Limiter Service",
    eyebrow: "Backend / Distributed Systems",
    subtitle: "High-throughput distributed rate-limiting service engineered to prevent API abuse and regulate traffic across multiple backend instances with race-free atomic Redis operations.",
    image: "assets/project/distributed-rate-limiter-banner.svg",
    github: "https://github.com/sharmaVishal2/Distributed-Rate-Limiter",
    live: null,
    stack: ["Java", "Spring Boot", "Redis", "PostgreSQL", "Docker", "Spring Data JPA", "JUnit 5", "Mockito", "Swagger/OpenAPI"],
    overview: "A production-oriented distributed rate-limiting service built in Java, Spring Boot, and Redis to protect backend APIs from burst traffic and abuse across horizontally scaled instances. Requests are metered with configurable per-client limits and rejected with HTTP 429 once a quota is exceeded.",
    problem: "In distributed deployments, unmetered client bursts can saturate downstream databases and thread pools, while local in-memory limiters fail across multi-node clusters because rate state is isolated per instance. The challenge was building a limiter whose counters stay consistent under heavy concurrent traffic from many instances at once, without adding meaningful latency on critical API paths.",
    solution: "Designed a centralized coordination layer using Redis atomic operations combined with Spring Boot HTTP interceptors. Request counts are read and incremented atomically so concurrent traffic cannot cause race conditions or over-admission, and limits are configurable per client and endpoint. Rules and client metadata are persisted in PostgreSQL, and every endpoint is documented with Swagger/OpenAPI.",
    tradeoffs: [
      "Token Bucket vs. Sliding Window Log: Sliding Window Log offers strict zero-burst precision but suffers from O(N) memory complexity per user where N is request count. Token Bucket was chosen for high-throughput endpoints because it allows controlled bursts while maintaining steady state with O(1) memory per client.",
      "Atomic Redis Operations vs. Multi-command Read/Write: Separate GET-then-SET calls introduce network roundtrips and race windows between instances. Performing the counter update and TTL refresh as atomic Redis operations eliminated the race condition in a single roundtrip.",
      "Fail-Open vs. Fail-Closed on Store Errors: If Redis becomes unavailable, blocking all traffic would take the whole API down with it. The middleware logs and fails open for non-critical tiers, preserving availability while stricter tiers can be configured to fail closed."
    ],
    architecture: [
      "Client Request via API Gateway / Reverse Proxy",
      "Spring Boot HTTP Request Interceptor & Client Key Extractor",
      "Redis Atomic Counter State Store (INCR / EXPIRE with TTL)",
      "PostgreSQL Rule Repository & Client Tier Metadata",
      "Standardized HTTP Headers (X-RateLimit-Limit, Remaining, Reset)",
      "429 Too Many Requests Handler with Retry-After Header"
    ],
    features: [
      "Token Bucket and Sliding Window throttling algorithms with configurable per-client and per-endpoint limits",
      "Atomic Redis operations that keep request counts race-free across concurrent traffic and multiple backend instances",
      "HTTP 429 responses with retry guidance whenever a configured limit is exceeded",
      "PostgreSQL persistence for rule lifecycle management and audit history",
      "Edge-case and multithreading behavior verified with a JUnit 5 and Mockito test suite",
      "All endpoints documented with Swagger / OpenAPI"
    ],
    challenges: "The hardest part was eliminating race conditions when many concurrent requests from the same client hit the service simultaneously. Naive check-then-set logic caused counter over-admission. Consolidating the count increment and expiry refresh into atomic Redis operations resolved the race while keeping overhead negligible on the request path.",
    future: [
      "Implement multi-region distributed synchronization using Redis CRDTs (Conflict-Free Replicated Data Types)",
      "Add dynamic adaptive rate limiting based on backend CPU and database connection pool saturation metrics",
      "Integrate Prometheus & Grafana dashboard metrics for real-time traffic rejection analytics"
    ]
  },
  "ecommerce": {
    id: "ecommerce",
    title: "E-Commerce Backend System",
    eyebrow: "Backend / Security & Architecture",
    subtitle: "Production-grade commerce platform engineered with Spring Boot, Spring Security, OAuth2, JWT authentication, and a fully normalized PostgreSQL domain model.",
    image: "assets/project/ecommerce-banner.svg",
    github: "https://github.com/sharmaVishal2/E-Commerce-Application-by-Java-Spring-Boot",
    live: "https://e-commerce-application-by-java-spri.vercel.app/",
    stack: ["Java", "Spring Boot", "Spring MVC", "React", "Spring Security", "OAuth 2.0", "JWT", "PostgreSQL", "Hibernate", "Maven"],
    overview: "A robust full-stack store application built with Spring Boot, Spring MVC, React, and PostgreSQL for managing products, carts, and user orders through REST APIs &mdash; secured end to end with stateless JWT and OAuth 2.0 login and role-checked administrative routes.",
    problem: "Many full-stack e-commerce prototypes fail in real-world scenarios due to insecure authentication, missing authorization boundaries on mutating endpoints, and poor perceived performance when hosted on infrastructure that sleeps between requests. The objective was a secure, maintainable store where only authorized admins can add or edit products and where the storefront feels instant even on free-tier hosting.",
    solution: "Architected a layered Spring Boot application with a clean controller-service-repository split, Spring Security filter chains for stateless JWT plus Google/GitHub OAuth 2.0 login, and role checks ensuring only authorized admins can modify products. To fix slow initial page loads caused by Render free-tier cold sleep, product data is cached on the frontend and pre-fetched in the background &mdash; cutting perceived wait time from roughly 50 seconds to under 100ms.",
    tradeoffs: [
      "Stateless JWT vs. Stateful Server Sessions: Stateless JWT was chosen to enable seamless horizontal scaling without sticky sessions; token revocation is handled via short expiration TTLs paired with refresh token validation.",
      "Frontend Product Caching vs. Always-Fetch Fresh Data: Always hitting the API keeps data perfectly fresh but makes every cold-start visit wait on free-tier spin-up. Caching product data on the client and refreshing in the background keeps the UI instantly usable while data converges within moments.",
      "AI-Assisted Development vs. Fully Hand-Written Code: AI coding assistants were used to speed up boilerplate generation, while the architecture, integration decisions, and all generated code were designed, reviewed, and tested manually &mdash; keeping ownership of correctness with the engineer."
    ],
    architecture: [
      "Spring Boot REST Controller Layer with Validation",
      "Spring Security Filter Chain with JWT Authenticator & OAuth 2.0 Login",
      "Role-Based Authorization on Administrative Endpoints",
      "Transactional Service Layer with Business Rule Enforcement",
      "Hibernate / JPA Data Layer over a Normalized PostgreSQL Schema",
      "React Storefront with Client-Side Product Cache & Background Pre-Fetching"
    ],
    features: [
      "Login implemented with Spring Security, JWT, and Google/GitHub OAuth 2.0 integration",
      "Role checks so only authorized admin users can add or edit products",
      "Complete catalog, cart, and user order management through REST APIs",
      "Frontend product caching with background pre-fetching, reducing cold-start wait from ~50s to under 100ms",
      "Normalized PostgreSQL data model with explicit referential integrity",
      "AI-assisted boilerplate generation with engineer-owned architecture, review, and testing"
    ],
    challenges: "The dominant issue was perceived performance: on Render's free tier the backend sleeps between requests, so first visits waited roughly 50 seconds on cold starts. Caching product data on the frontend and pre-fetching fresh data in the background removed that wait for returning visitors while keeping the catalog accurate.",
    future: [
      "Integrate Redis caching for product catalog read-heavy queries and category trees",
      "Integrate asynchronous payment webhook processing (Stripe / Razorpay)",
      "Introduce Kafka event-driven order processing to decouple email notifications and inventory services"
    ]
  },
  "goalflow": {
    id: "goalflow",
    title: "GoalFlow — Enterprise Goal Management",
    eyebrow: "Full-Stack / Spring Boot & AI",
    subtitle: "Enterprise goal tracking platform with role-based team management, progress analytics, and AI-assisted milestone suggestions built on Spring Boot REST APIs.",
    github: "https://github.com/sharmaVishal2/GoalFlow",
    live: null,
    stack: ["Java", "Spring Boot", "PostgreSQL", "Spring Security", "REST APIs", "AI Integration"],
    overview: "An enterprise-grade goal setting and tracking system that enables teams to set hierarchical OKRs/goals, track real-time completion analytics, and receive intelligent milestone decomposition suggestions."
  },
  "algopush": {
    id: "algopush",
    title: "AlgoPush — AI-Powered LeetCode Automation",
    eyebrow: "AI & Productivity / Chrome Extension",
    subtitle: "Chrome extension backed by Spring Boot that automatically commits solved LeetCode solutions to GitHub, with AI-generated explanations, complexity notes, and a README per submission.",
    github: "https://github.com/sharmaVishal2/AlgoPush",
    live: "https://algopush.vercel.app/",
    stack: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "Groq API", "OAuth 2.0", "JWT", "Chrome Extension API"],
    overview: "AlgoPush is a developer productivity tool consisting of a Chrome extension and a Spring Boot backend. It detects solved LeetCode submissions, uses the Groq API to generate solution explanations, time/space complexity notes, and a README for each submission, and commits everything to the user's chosen GitHub repository — fully automated.",
    problem: "Developers who solve LeetCode problems regularly have no easy way to persist, organize, or document their solutions in a searchable GitHub repository. Manual copy-paste is tedious and solutions lack complexity annotations. The challenge was building a seamless, automated pipeline from a solved problem to a well-structured GitHub commit with zero manual effort.",
    solution: "Built a Chrome extension that captures accepted LeetCode solutions and sends them to a Spring Boot backend. The backend authenticates users with GitHub OAuth 2.0 and JWT, lets them pick target repositories, organizes submissions by difficulty and topic, and uses the Groq API to generate explanations, complexity notes, and a Markdown README committed alongside each solution.",
    tradeoffs: [
      "Groq API vs. Local LLM: A local model avoids external API dependency but requires significant compute. Groq's hosted inference delivers fast generation with no infrastructure overhead, which is the right trade-off for a developer tool where speed matters.",
      "Chrome Extension vs. Manual Upload Flow: A manual upload form requires user action for every submission. A Chrome extension can observe the solve event in place and trigger the pipeline automatically, delivering the zero-friction experience the tool is designed for.",
      "Organized Repository Layout vs. Flat Commit Log: Grouping submissions by difficulty and topic makes each repository a structured, revisable study archive rather than an unsorted commit history."
    ],
    architecture: [
      "Chrome extension captures the solved LeetCode submission and its metadata",
      "Extension sends the solution code and metadata to the Spring Boot backend",
      "Backend verifies the JWT session and resolves the GitHub OAuth 2.0 token",
      "Groq API generates the solution explanation, complexity notes, and README",
      "Submissions are organized by difficulty and topic in the target repository",
      "GitHub REST API commits the files to the user's selected repository"
    ],
    features: [
      "Automatic capture and commit of solved LeetCode solutions to GitHub",
      "GitHub OAuth 2.0 and JWT authentication with target repository selection",
      "Submissions organized by difficulty and topic for structured revision",
      "AI-generated solution explanations and time/space complexity notes via the Groq API",
      "Markdown README generated for each committed submission",
      "React frontend dashboard to manage connected repositories"
    ],
    challenges: "The trickiest part was reliably detecting the solve event on LeetCode's dynamically rendered page without a stable DOM hook, so the extension observes the page's network activity to catch the submission result consistently regardless of UI changes.",
    future: [
      "Add support for CodeForces and CodeChef submission auto-sync",
      "Weekly digest email summarizing solved problems and progress trends",
      "Public profile page showing a user's solved problem history from their synced repo"
    ]
  },
  "smarthire": {
    id: "smarthire",
    title: "SmartHire — AI Career Assistant",
    eyebrow: "Hackathon Project / AI & Spring Boot",
    subtitle: "AI-powered career assistant built with Spring Boot, React, and Groq LLaMA 3 API for real-time resume optimization and tailored cover letter generation.",
    github: "https://github.com/sharmaVishal2/SmartHire",
    live: null,
    stack: ["Spring Boot", "React", "Groq API", "LLaMA 3", "REST APIs", "Tailwind CSS"],
    overview: "Developed during an MLH Hackathon, SmartHire analyzes job descriptions and candidate profiles to generate context-aware resume bullet suggestions and customized cover letters in sub-second inference times using Groq's high-speed LLaMA 3 engine."
  }
};
