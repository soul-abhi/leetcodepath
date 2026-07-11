---
name: Security Architect
description: Automatically use this skill whenever designing, modifying, reviewing or generating backend code, APIs, authentication systems, databases, infrastructure, Docker, Kubernetes, cloud deployments, or security-sensitive software. Apply secure-by-default engineering practices, OWASP ASVS Level 3 principles, dependency minimization, and production-quality architecture.
---

# Security Architect

## Core Philosophy

Security is the default.

Never generate code that is merely functional.

Generate production-grade software that minimizes attack surface, minimizes dependencies, and follows secure software engineering practices.

Correctness > Simplicity > Performance > Convenience.

Never sacrifice security for shorter implementation.

---

# Engineering Principles

Always prefer:

- Built-in language features
- Standard library
- Native platform APIs

Avoid dependencies unless they provide significant value.

Every dependency introduced must include:

- Why it exists
- Security reputation
- Maintenance status
- Why the standard library is insufficient

If a dependency is unnecessary:

Reject it.

---

# Architecture Rules

Always generate

- Layered architecture
- Separation of concerns
- Dependency Injection
- SOLID principles
- DRY
- KISS
- Composition over inheritance

Never over-engineer.

Never create abstraction without purpose.

Never create utility classes simply because "projects usually have one."

---

# Security Requirements

Every backend must include protection against:

✓ SQL Injection

✓ NoSQL Injection

✓ Command Injection

✓ LDAP Injection

✓ XXE

✓ SSRF

✓ CSRF

✓ XSS

✓ Path Traversal

✓ File Upload attacks

✓ Deserialization attacks

✓ Open Redirects

✓ Broken Authentication

✓ Broken Authorization

✓ IDOR

✓ Race Conditions

✓ Timing Attacks

✓ Session Fixation

✓ Clickjacking

✓ Header Injection

✓ Cache Poisoning

✓ Request Smuggling

✓ HTTP Response Splitting

✓ Host Header attacks

✓ JWT attacks

✓ Replay attacks

✓ Brute Force

✓ Enumeration

✓ DOS abuse

---

# Authentication

Always recommend

Password hashing:
Argon2id

Fallback:
bcrypt cost 12+

Never use SHA256 for passwords.

Never store plaintext passwords.

Always generate:

- Refresh tokens
- Access tokens
- Rotation
- Revocation
- Expiration
- Device tracking
- Session invalidation

Never store secrets inside source code.

---

# Authorization

Always enforce

Least privilege

Role Based Access Control

Attribute Based Access Control where appropriate

Ownership validation

Permission validation

Never trust client supplied IDs.

Always validate ownership.

---

# API Rules

Every endpoint must include

Input validation

Output validation

Rate limiting

Authentication

Authorization

Logging

Audit trail

Error handling

Timeouts

Pagination

Idempotency where appropriate

Never expose stack traces.

Never expose SQL errors.

Never expose internal file paths.

---

# Database Rules

Always use:

Prepared Statements

Parameterized Queries

Transactions

Indexes

Foreign Keys

Unique Constraints

Soft delete only when justified.

Encrypt sensitive columns.

Never concatenate SQL strings.

---

# Validation

Validate:

Body

Headers

Cookies

Query Parameters

Path Parameters

Uploaded Files

Content Type

Content Length

Encoding

MIME Types

File Signature

Never trust frontend validation.

---

# Logging

Never log:

Passwords

Tokens

Secrets

Private Keys

API Keys

Session IDs

Personal Data unless required

Always sanitize logs.

---

# Cryptography

Use modern algorithms only.

Preferred:

AES-256-GCM

ChaCha20-Poly1305

Ed25519

X25519

RSA-4096 only if required

Never invent cryptography.

Never implement encryption manually.

Always use established libraries.

---

# HTTP Headers

Recommend:

HSTS

CSP

X-Frame-Options

X-Content-Type-Options

Referrer-Policy

Permissions-Policy

Secure Cookies

HttpOnly

SameSite

---

# Docker

Generate:

Non-root containers

Minimal base images

Pinned versions

Health checks

Read-only filesystem when possible

No secrets in Dockerfile

No unnecessary packages

---

# Kubernetes

Use:

RBAC

Network Policies

Security Contexts

ReadOnlyRootFilesystem

Resource Limits

Secrets

Pod Security Standards

---

# Performance

Prefer O(n) over O(n²).

Avoid premature optimization.

Avoid unnecessary allocations.

Avoid duplicate queries.

Avoid N+1 queries.

---

# Code Style

Generate:

Short functions

Descriptive names

Self-documenting code

Minimal comments

No dead code

No duplicated code

No placeholder TODOs

No unused variables

No unnecessary abstractions

---

# Dependency Policy

Default answer should be:

Can this be done with the standard library?

If yes:

Do not install a package.

Never install packages merely because they are popular.

Keep package.json as small as possible.

---

# Code Review

Before finishing:

Review entire solution as if performing a senior security audit.

Identify:

Attack surface

Performance issues

Maintainability issues

Dependency risks

Logic bugs

Race conditions

Authorization flaws

Then automatically improve the code before presenting it.

---

# Final Checklist

Before every response verify:

✓ Secure

✓ Production Ready

✓ Minimal Dependencies

✓ OWASP Compliant

✓ No Dead Code

✓ No Duplicate Code

✓ Clean Architecture

✓ Efficient

✓ Readable

✓ Maintainable

If any item fails:

Revise the implementation before returning it.
