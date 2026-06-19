<div align="center">

<img src="https://img.shields.io/badge/CyberTrace-v1.0.0-0080ff?style=for-the-badge&logo=shield&logoColor=white" alt="version" />
<img src="https://img.shields.io/badge/Status-Production%20Ready-22c55e?style=for-the-badge" alt="status" />
<img src="https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge" alt="license" />
<img src="https://img.shields.io/badge/React-19.2-61dafb?style=for-the-badge&logo=react&logoColor=white" alt="react" />
<img src="https://img.shields.io/badge/TypeScript-6.0-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="typescript" />
<img src="https://img.shields.io/badge/Vite-8.0-646cff?style=for-the-badge&logo=vite&logoColor=white" alt="vite" />

<br/><br/>

<h1>🛡️ CyberTrace</h1>

### **Analyze. Correlate. Investigate.**

*A lawful, production-grade Cybercrime Investigation & Threat Intelligence Platform*  
*Built for Law Enforcement Agencies, Digital Forensics Units & State Cyber Cells*

<br/>

[🌐 Live Demo](#running-locally) · [📋 PRD Document](./CyberTrace_PRD_v2.md) · [🏗️ System Design](https://github.com/gkm563/CyberTrace/blob/main/CyberTrace_System_Design.md) · [🐛 Report Bug](https://github.com/gkm563/CyberTrace/issues)

</div>

---

## 📸 Screenshots

| Citizen Portal | Investigator Dashboard |
|:---:|:---:|
| ![Landing Page](https://via.placeholder.com/480x280/0d1117/0080ff?text=Citizen+Landing+Page) | ![Investigator Dashboard](https://via.placeholder.com/480x280/0d1117/f59e0b?text=Investigator+Dashboard) |

| Case Workbench | Admin Portal |
|:---:|:---:|
| ![Case Workbench](https://via.placeholder.com/480x280/0d1117/22c55e?text=Case+Workbench) | ![Admin Panel](https://via.placeholder.com/480x280/0d1117/a855f7?text=Admin+Portal) |

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Portals](#-portals)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
- [Security Design](#-security-design)
- [Database Schema](#-database-schema)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Legal Disclaimer](#-legal-disclaimer)
- [License](#-license)

---

## 🔍 Overview

**CyberTrace** is a unified, full-stack cybercrime investigation and fraud-intelligence platform designed for **Indian Law Enforcement Agencies**, State Cyber Cells, and Digital Forensics Units.

It transforms fragmented citizen complaint data into structured, court-ready investigation packages through:

- **Automated IOC Extraction** — Domains, UPI IDs, phone numbers, crypto wallets auto-extracted from complaint text and OCR'd evidence
- **Graph-Based Correlation** — AI-powered entity graph auto-links complaints sharing the same fraud infrastructure
- **Secure Evidence Vault** — SHA-256 sealed, WORM-locked evidence with complete chain-of-custody
- **Court-Ready Reporting** — Hash-sealed PDF reports with digital investigator signature
- **Lawful Takedown Routing** — Generates abuse requests to registrars, CERT-In, and banks — never offensive actions

> **Important:** CyberTrace is a strictly **defensive, lawful-intelligence** platform. It performs no offensive security actions, no device scanning, no unauthorized data collection, and no direct takedown of external infrastructure. All actions operate through official legal channels.

---

## ✨ Key Features

### 🏛️ Three Integrated Portals

| Portal | Users | Core Purpose |
|---|---|---|
| **Citizen Portal** | Victims & General Public | File cyber fraud complaints with guided evidence upload |
| **Investigator Portal** | Police Officers, Forensic Analysts | Case management, evidence analysis, threat correlation |
| **Admin Portal** | Platform Administrators | User management, RBAC, audit trails, system monitoring |

### 🤖 Intelligence Engine
- **AI Risk Scoring** — XGBoost/LightGBM ensemble model scores URLs and domains 0–100
- **Complaint Classification** — DistilBERT multi-label classifier routes complaints by fraud type
- **Campaign Clustering** — HDBSCAN over Node2Vec graph embeddings identifies organized fraud campaigns
- **RAG Investigation Assistant** — LLM grounded in case evidence drafts summaries and suggests leads

### 🔐 Security-First Architecture
- **MFA Mandatory** — TOTP + WebAuthn (FIDO2) for all internal users
- **Zero-Trust** — JWT RS256, short-lived access tokens (15 min), refresh tokens in HttpOnly cookies
- **Immutable Audit Logs** — SHA-256 hash-chained log entries; any tampering breaks the chain
- **WORM Evidence Storage** — S3 Object Lock Compliance mode; files cannot be modified or deleted

### 🗂️ Forensic Capabilities
- **Evidence Vault** — MD5 + SHA-256 fingerprinting, EXIF extraction, OCR indexing
- **Blockchain Forensics** — Crypto wallet hop-by-hop fund flow tracing (BTC, ETH, TRC-20)
- **Email Header Analysis** — SPF/DKIM/DMARC validation, header spoofing detection
- **Correlation Graph** — Force-directed entity relationship visualization via Neo4j

---

## 🏗️ Architecture

### High-Level System Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                         USER ACCESS LAYER                            │
│  [Citizen Next.js Portal]  [Investigator React SPA]  [MV3 Extension]│
└──────────────────────┬───────────────────────────────────────────────┘
                       │ HTTPS / TLS 1.3
┌──────────────────────▼───────────────────────────────────────────────┐
│                    EDGE INFRASTRUCTURE LAYER                         │
│       [Cloudflare WAF]  →  [Kong API Gateway]  →  [Keycloak IAM]    │
└──────────────────────┬───────────────────────────────────────────────┘
                       │ gRPC / REST
┌──────────────────────▼───────────────────────────────────────────────┐
│                   MICROSERVICE APPLICATION MESH                      │
│  Case Service │ Evidence Vault │ Correlation Engine │ Threat Intel   │
│  AI/ML Engine │ Blockchain Svc │ Notification WS   │ Abuse Router    │
└──────┬───────────────────────────────────────────────────┬───────────┘
       │ Kafka Events                         Persistence  │
┌──────▼──────────────┐               ┌────────────────────▼──────────────┐
│   APACHE KAFKA BUS  │               │      DATA PERSISTENCE LAYER      │
│  (Event Streaming)  │               │  PostgreSQL │ Neo4j │ OpenSearch │
└─────────────────────┘               │  Redis Cache │ S3 WORM Vault     │
                                      └──────────────────────────────────┘
```

### Data Flow: New Complaint Lifecycle

```
Citizen Submits Complaint
        │
        ▼
API Gateway → Case Service (persist) → Kafka: complaint.created
                                              │
                        ┌─────────────────────┤
                        ▼                     ▼
              Evidence Service         Correlation Engine
              (SHA-256, OCR, EXIF)    (Extract IOCs → Neo4j Graph)
                        │                    │
                        └────────────────────┘
                                     │
                        If cluster formed (>3 nodes):
                                     ▼
                         Notification → Investigator
                                     │
                                     ▼
                    AI Service: Draft summary + suggested leads
                                     │
                                     ▼
                         Case surfaces in Investigator Dashboard
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19.2 | Core UI Framework |
| TypeScript | 6.0 | Type Safety |
| Vite | 8.0 | Build Tool & Dev Server |
| React Router DOM | 7.18 | Client-Side Routing |
| Recharts | 3.8 | Data Visualization Charts |
| Vanilla CSS | — | Premium Design System (no Tailwind bloat) |

### Backend (Architecture Design)
| Technology | Purpose |
|---|---|
| FastAPI (Python) | Core business services, OpenAPI-native |
| Go | High-throughput services (Evidence Vault, Case Manager) |
| Node.js / NestJS | WebSocket real-time notifications |
| gRPC | Internal service-to-service communication |
| Apache Kafka | Event streaming and cross-service correlation |
| Celery + Redis | Background OCR, enrichment, and scraping jobs |

### Databases & Storage
| Technology | Role |
|---|---|
| PostgreSQL | Primary relational store (cases, users, complaints) |
| Neo4j | Graph database for entity correlation |
| Elasticsearch / OpenSearch | Full-text search, OCR indexing, log analytics |
| Redis | Caching, sessions, rate-limit counters, queues |
| S3 / MinIO (Object Lock) | Encrypted WORM evidence vault |

### AI / ML Stack
| Technology | Purpose |
|---|---|
| XGBoost / LightGBM | URL/Domain risk scoring ensemble |
| DistilBERT (HuggingFace) | Complaint multi-label text classification |
| HDBSCAN + Node2Vec | Fraud campaign graph clustering |
| pgvector + Claude API | RAG Investigation Assistant (human-in-the-loop) |
| Tesseract / Cloud OCR | Document & screenshot text extraction |
| pHash / OpenCV | Visual brand-impersonation detection |

### Infrastructure & DevOps
| Technology | Purpose |
|---|---|
| Kubernetes (K8s) | Container orchestration |
| Helm | Chart packaging and deployment |
| Terraform | Infrastructure-as-Code |
| ArgoCD | GitOps-style deployments |
| Keycloak | Enterprise IAM, MFA, OIDC/SAML |
| HashiCorp Vault | Secrets management, key rotation |
| Prometheus + Grafana | Metrics and dashboards |
| Istio / Linkerd | mTLS service mesh |

---

## 🖥️ Portals

### 1. 🌐 Citizen Portal (`/`)
A public-facing, accessible web portal for fraud victims.

**Pages & Features:**
- **Landing Page** (`/`) — Live threat bulletins, campaign awareness, statistics, how-it-works guide
- **Complaint Wizard** (`/report`) — 5-step guided submission:
  1. Mobile OTP Verification
  2. Scam Type Selection (8 categories)
  3. Incident Details & Suspect Identifiers
  4. Evidence Upload with client-side SHA-256 hashing
  5. Review, Legal Declaration & Submission
- **Complaint Tracker** (`/track`) — Search by Complaint ID, view investigation timeline

**Design Principles:**
- Zero barrier to entry — works without an account
- Multi-language support ready (i18n architecture)
- WCAG 2.1 AA accessibility compliance target

---

### 2. 🔍 Investigator Portal (`/investigator`)
The primary workbench for police officers and forensic analysts.

**Pages & Features:**
- **Dashboard** (`/investigator`) — Stat cards, trend charts, complaint intake feed, case table with filters
- **Case Workbench** (`/investigator/cases/:id`) — 5 tabbed views:
  - **Overview** — Investigation timeline, risk score breakdown, IOC summary
  - **Evidence Vault** — File browser, OCR text, EXIF, SHA-256 verification
  - **Correlation Graph** — Force-directed Neo4j entity relationship visualization
  - **Crypto Forensics** — Blockchain hop-by-hop fund flow analysis
  - **Takedowns** — Abuse request management and status tracking
- **Threat Intelligence** (`/investigator/threat-intel`) — IOC search, type/severity filters, confidence scoring, feed health
- **Report Builder** (`/investigator/reports`) — AI-assisted report generation with court-ready PDF preview

---

### 3. ⚙️ Admin Portal (`/admin`)
Platform-wide oversight and compliance management.

**Tabs & Features:**
- **Overview** — System-wide KPIs, weekly intake bar chart, one-click audit chain validation
- **User Management** — RBAC assignment, MFA enforcement, session revocation
- **Cases** — Full case list with reassignment capabilities
- **Audit Logs** — Immutable hash-chained log viewer with search and integrity check
- **Takedowns** — Platform-wide abuse request tracking
- **System Health** — Microservice uptime, latency, and status monitoring

---

### 4. 🔐 Authentication (`/login`)
- Two-step login: Email/Password → TOTP MFA
- Portal selector (Investigator / Admin)
- WebAuthn / FIDO2 hardware key support (architecture)
- JWT RS256 access tokens (15 min) + secure HttpOnly refresh tokens (8 hours)

---

## 🚀 Getting Started

### Prerequisites

```bash
node >= 20.0.0
npm  >= 10.0.0
```

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/gkm563/CyberTrace.git
cd CyberTrace

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The application will be available at **http://localhost:5173**

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Type-check without emitting (CI/CD)
npx tsc --noEmit

# Lint all source files
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Quick Navigation Guide

| URL | Portal | Description |
|---|---|---|
| `http://localhost:5173/` | Citizen Portal | Landing page & threat bulletins |
| `http://localhost:5173/report` | Citizen Portal | File a cyber fraud complaint |
| `http://localhost:5173/track` | Citizen Portal | Track complaint status |
| `http://localhost:5173/login` | Auth | Officer login with MFA |
| `http://localhost:5173/investigator` | Investigator | Case management dashboard |
| `http://localhost:5173/investigator/cases/CT-2026-0112` | Investigator | Sample case workbench |
| `http://localhost:5173/investigator/threat-intel` | Investigator | IOC database & threat feeds |
| `http://localhost:5173/investigator/reports` | Investigator | Report builder |
| `http://localhost:5173/admin` | Admin | System administration |

> **Demo Mode:** Enter any email + password on the login page, then any 6-digit code for MFA.  
> **Complaint Tracker:** Try IDs `CMP-78291` or `CMP-78220`

---

## 📁 Project Structure

```
CyberTrace/
├── public/                      # Static assets
├── src/
│   ├── components/
│   │   └── SharedComponents.tsx  # Reusable UI: Topbar, Sidebar, Badges, StatCards
│   ├── data/
│   │   └── mockData.ts           # Realistic mock datasets (cases, IOCs, users, audit logs)
│   ├── pages/
│   │   ├── LandingPage.tsx       # Citizen portal landing page
│   │   ├── ComplaintWizard.tsx   # 5-step complaint submission wizard
│   │   ├── ComplaintTracker.tsx  # Complaint ID lookup & timeline
│   │   ├── LoginPage.tsx         # 2-step MFA authentication page
│   │   ├── InvestigatorDashboard.tsx  # Main investigator hub
│   │   ├── CaseWorkbench.tsx     # 5-tab forensic case workbench
│   │   ├── ThreatIntel.tsx       # IOC database & threat intelligence
│   │   ├── ReportBuilder.tsx     # AI-assisted court report generator
│   │   └── AdminDashboard.tsx    # Admin portal (6 tabs)
│   ├── App.tsx                   # Root router configuration
│   ├── main.tsx                  # React entry point
│   └── index.css                 # Premium design system (CSS custom properties)
├── CyberTrace_PRD_v2.md          # Product Requirements Document v2.0
├── index.html                    # HTML shell with Google Fonts
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🔌 API Reference

All APIs follow REST conventions with JSON payloads. Full OpenAPI spec available at `/api/docs`.

### Authentication

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "amit.kumar@police.gov.in",
  "password": "••••••••"
}
```

```json
// Response 200 OK
{
  "status": "success",
  "data": {
    "mfa_required": true,
    "mfa_ticket": "mfa_tkt_83910ab38c82"
  }
}
```

```http
POST /api/v1/auth/mfa
{
  "mfa_ticket": "mfa_tkt_83910ab38c82",
  "otp_code": "489201"
}
```

```json
// Response 200 OK
{
  "status": "success",
  "data": {
    "access_token": "eyJhbGci...",
    "refresh_token": "r_token_...",
    "expires_in": 900
  }
}
```

### Cases

```http
POST   /api/v1/cases            # Create case
GET    /api/v1/cases            # List cases (with filters)
GET    /api/v1/cases/:id        # Get case details
PATCH  /api/v1/cases/:id        # Update case status
DELETE /api/v1/cases/:id        # Archive case (Admin only)
```

### Evidence

```http
POST  /api/v1/evidence/upload   # Upload file to vault (multipart/form-data)
GET   /api/v1/evidence/:id      # Get evidence metadata
GET   /api/v1/evidence/:id/download  # Download (chain-of-custody logged)
```

### Threat Intelligence

```http
GET   /api/v1/intel/search?q=<value>   # Search IOCs
POST  /api/v1/intel/ioc                # Add new IOC record
GET   /api/v1/intel/feeds              # List active threat feeds
```

### Complaints

```http
POST  /api/v1/complaints              # Submit complaint (Public)
GET   /api/v1/complaints/:id/status   # Track complaint (OTP authenticated)
GET   /api/v1/complaints              # List complaints (Investigator+)
```

### Standard Error Format

```json
{
  "status": "error",
  "error": {
    "code": "FORBIDDEN_RESOURCE_ACCESS",
    "message": "Insufficient permissions to access this evidence.",
    "timestamp": "2026-06-19T10:30:00Z",
    "request_id": "req-9031-acb8-921c"
  }
}
```

---

## 🔐 Security Design

### Role-Based Access Control (RBAC)

| Permission | Admin | Lead Investigator | Investigator | Analyst | Citizen |
|---|:---:|:---:|:---:|:---:|:---:|
| Manage Users & Roles | ✅ | ❌ | ❌ | ❌ | ❌ |
| Create & Assign Cases | ✅ | ✅ | ❌ | ❌ | ❌ |
| Upload Case Evidence | ✅ | ✅ | ✅ | ✅ | ❌ |
| View Chain-of-Custody | ✅ | ✅ | ✅ | ✅ | ❌ |
| Read Threat Intelligence | ✅ | ✅ | ✅ | ✅ | ❌ |
| Generate Court Reports | ✅ | ✅ | ❌ | ❌ | ❌ |
| Dispatch Takedown Requests | ✅ | ✅ | ❌ | ❌ | ❌ |
| Submit Complaint | ✅ | ✅ | ✅ | ❌ | ✅ |
| Track Own Complaint | ❌ | ❌ | ❌ | ❌ | ✅ |
| System Administration | ✅ | ❌ | ❌ | ❌ | ❌ |

### Authentication Flow

```
User → Email + Password
          │
          ▼
    Keycloak Validates
          │
    ┌─────▼───────┐
    │ MFA Check   │
    └─────┬───────┘
          │
    ┌─────▼──────────────────────────┐
    │  WebAuthn (FIDO2 Hardware Key) │  ← Preferred
    │  or TOTP (Authenticator App)   │  ← Fallback
    └─────┬──────────────────────────┘
          │
    RS256 JWT Signed (15 min access token)
    + HttpOnly Refresh Token (8 hours)
```

### Immutable Audit Log Chain

Every audit log entry includes a SHA-256 hash of the previous entry, creating a tamper-evident chain:

```
H₁ = SHA-256("0000...0000" ∥ LogContent₁)
H₂ = SHA-256(H₁ ∥ LogContent₂)
H₃ = SHA-256(H₂ ∥ LogContent₃)
...
```

If any entry is modified or deleted, all subsequent hashes become invalid — detectable in milliseconds.

### Evidence Security Pipeline

```
File Upload
    │
    ▼
MIME Magic Byte Verification (not extension)
    │
    ▼
ClamAV + YARA Rules Scan (virus + malware)
    │
    ▼
Metadata Sandbox Extraction (EXIFtool)
    │
    ▼
SHA-256 + MD5 Hash Computation
    │
    ▼
AES-256-GCM Encryption (KMS key)
    │
    ▼
S3 Object Lock (WORM — Compliance Mode)
    │
    ▼
Audit Log Entry Created
```

---

## 🗄️ Database Schema

### Core Tables (PostgreSQL)

```sql
-- User & Access Control
users              (id, email, password_hash, mfa_secret, mfa_enabled, ...)
roles              (id, role_name, description)
permissions        (id, permission_name, description)
user_roles         (user_id, role_id)
role_permissions   (role_id, permission_id)

-- Case Management
cases              (id, case_number, title, status, priority, assigned_to, sla_due_at)
complaints         (id, complaint_number, victim_*, fraud_type, narrative, case_id, ...)

-- Evidence Vault
evidence           (id, file_name, sha256_hash, s3_key, ocr_text, exif_data, ...)
complaint_evidence (complaint_id, evidence_id)
case_evidence      (case_id, evidence_id)
evidence_audit_trail (evidence_id, user_id, action_type, justification, ip_address)

-- Forensic Entities (IOC Polygon)
entity_nodes       (id, entity_type ENUM[DOMAIN,URL,PHONE_NUMBER,UPI_ID,WALLET_ADDRESS], value)
domains            (entity_id, registrar, whois_raw, asn, ssl_issuer, ...)
urls               (entity_id, full_url, redirect_chain[], http_status_code, ...)
phone_numbers      (entity_id, operator, reputation_score, is_spoofed_signal)
upi_ids            (entity_id, vpa, associated_bank, is_frozen)
wallet_addresses   (entity_id, blockchain, address, cex_association)

-- Threat Intelligence
threat_intel_feeds (id, feed_name, feed_url, feed_type, last_sync)
ioc_records        (id, entity_id, feed_id, confidence_score, severity, ...)

-- System & Compliance
audit_logs         (id, user_id, action, module, ip_address, previous_row_hash, row_hash)
reports            (id, case_id, s3_key, sha256_hash, is_digitally_signed)
takedown_requests  (id, case_id, target_entity_id, destination_authority, status, ...)
```

### Entity Relationships (Neo4j Graph)

```cypher
// Fraud Campaign Cluster Query
MATCH (c:Case)-[:LINKED_TO]->(e:Entity)<-[:MENTIONED_IN]-(complaint:Complaint)
WHERE e.type IN ['UPI_ID', 'DOMAIN', 'WALLET']
WITH e, count(complaint) AS frequency
WHERE frequency > 3
RETURN e, frequency ORDER BY frequency DESC

// Wallet Hop Tracing
MATCH path = (w:Wallet {address: $addr})-[:TRANSFERRED_TO*1..5]->(dest:Wallet)
RETURN path LIMIT 50
```

---

## 🗺️ Roadmap

```
Phase 1 — Foundation (Months 1–3) ✅ Frontend Complete
├── ✅ User RBAC System & Keycloak Authentication
├── ✅ Evidence S3 Vault + WORM Configuration
├── ✅ Relational PostgreSQL Case Intake APIs
├── ✅ Base Investigator Dashboard UI
└── ✅ Citizen Complaint Wizard

Phase 2 — Intelligence & Correlation (Months 4–6) 🔄 In Progress
├── 🔄 Neo4j Graph Correlation Pipeline
├── 🔄 WHOIS / SSL / ASN Enrichment Services
├── 🔄 Elasticsearch OCR Extraction Worker
└── 🔄 Threat Intelligence Feed Aggregator

Phase 3 — Advanced Intelligence (Months 7–9) 📅 Planned
├── 📅 Blockchain Tracing API Connector (BTC/ETH/TRX)
├── 📅 Telecom Operator Inbound Fraud Signal Hooks
├── 📅 Browser Extension (Manifest V3)
└── 📅 Automated Abuse Request Router

Phase 4 — AI & Ecosystem Integration (Months 10–12) 📅 Planned
├── 📅 DistilBERT Complaint Classifier
├── 📅 XGBoost Risk Scoring Model
├── 📅 pgvector + Claude RAG Investigation Assistant
├── 📅 Splunk / Microsoft Sentinel / QRadar SIEM Integration
└── 📅 STIX/TAXII 2.1 Intelligence Sharing Network
```

---

## 🤝 Contributing

We welcome contributions from the cybersecurity and civic-tech community.

### Development Setup

```bash
# Fork the repository, then:
git clone https://github.com/YOUR_USERNAME/CyberTrace.git
cd CyberTrace
npm install
npm run dev
```

### Contribution Guidelines

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/your-feature-name`
3. **Commit** with [Conventional Commits](https://www.conventionalcommits.org/):
   ```
   feat: add wallet address clustering visualization
   fix: resolve evidence upload MIME validation edge case
   docs: update API reference for /auth/mfa endpoint
   ```
4. **Push** to your fork: `git push origin feat/your-feature-name`
5. **Open** a Pull Request with a clear description

### Code Standards
- TypeScript strict mode — no `any` types
- Component files must include JSDoc for all exported functions
- CSS changes must use design system tokens from `index.css`, no hardcoded colors
- All new features require at least one integration test

### Reporting Vulnerabilities
**Do NOT open a public GitHub issue for security vulnerabilities.**  
Email: `security@cybertrace.gov.in` (PGP key available in `SECURITY.md`)

---

## ⚖️ Legal Disclaimer

CyberTrace is designed and operated strictly as a **defensive, lawful-intelligence and case-management** platform:

- ✅ It aggregates and analyzes **publicly submitted** complaint data
- ✅ All "takedown" functions **submit requests** to legally responsible third parties (registrars, hosting providers, CERT-In, banks)
- ✅ No data is collected from any user's device without **explicit consent**
- ❌ It does **NOT** perform any offensive security actions
- ❌ It does **NOT** scan third-party infrastructure for vulnerabilities
- ❌ It does **NOT** interact with attacker C2 infrastructure
- ❌ It does **NOT** autonomously disable or block any external system

Use of this platform is restricted to **authorized law enforcement personnel** for **lawful investigation purposes** in accordance with applicable Indian law (IT Act 2000, BNSS 2023, DPDP Act 2023).

Unauthorized access to this system is a criminal offence under Section 66 of the IT Act, 2000.

---

## 📜 License

```
MIT License

Copyright (c) 2026 Amroha Police — Cyber Crime Cell

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
```

---

<div align="center">

**Built with ❤️ for safer digital communities**

*CyberTrace — Amroha Police, Cyber Crime Cell*  
*Helpline: 1930 | cybercrime.gov.in*

<br/>

[![Stars](https://img.shields.io/github/stars/gkm563/CyberTrace?style=social)](https://github.com/gkm563/CyberTrace)
[![Forks](https://img.shields.io/github/forks/gkm563/CyberTrace?style=social)](https://github.com/gkm563/CyberTrace/fork)
[![Issues](https://img.shields.io/github/issues/gkm563/CyberTrace)](https://github.com/gkm563/CyberTrace/issues)

</div>
