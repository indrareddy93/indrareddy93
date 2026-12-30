<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/hero-narrow-dark.svg">
  <source media="(max-width: 600px)" srcset="assets/hero-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <img src="assets/hero-light.svg" width="100%" alt="Indra Sena Reddy, senior software engineer, Bengaluru. Python backends and AWS pipelines, built so that failure is boring. 4+ live products owned on AWS; about 8M records a month ingested; 500+ concurrent users; queries about 40% faster on 20M+ row tables.">
</picture>

**[Portfolio](https://indrasenareddy.vercel.app/)** · **[LinkedIn](https://www.linkedin.com/in/balapanuru-indrasena/)** · **[Writing](https://indrasenareddy1.substack.com/)** · **[Email](mailto:indrasenareddy279@gmail.com)**

I'm a Python full stack developer at Sujanix, working on software for electricity utilities. I own the architecture and delivery of live products: the schema, the APIs, the AWS infrastructure and the React frontend. I joined as an intern in August 2024 and have been a senior engineer since November 2025. Right now I'm building the backend and data platform of a private RAG system.

## Selected work

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/pipeline-narrow-dark.svg">
  <source media="(max-width: 600px)" srcset="assets/pipeline-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/pipeline-dark.svg">
  <img src="assets/pipeline-light.svg" width="100%" alt="TrueRead ingestion pipeline. Field devices upload meter readings to Amazon S3, which puts an event on an SQS queue. A Lambda validator writes each payload to PostgreSQL in one transaction and archives it to a results bucket. Payloads that fail validation go to a failed bucket with the reason, and messages that keep failing go to a dead-letter queue for replay.">
</picture>

**[TrueRead Analytics](https://www.trueread.net/)** is a meter-reading platform for electricity boards in Bihar and West Bengal. I led the redesign of its database, backend and frontend, and moved it onto the live system in phases.

- **Ingestion:** replaced a synchronous flow with S3, SQS and Lambda, so any record can be retried or replayed.
- **Data model:** a normalised schema with real constraints, which ended the duplicate and inconsistent writes of the old design.
- **Performance:** materialized views and indexing cut query times by about 40% on tables of 20M+ rows.
- **Operations:** CloudWatch alarms on queue depth, Lambda errors and dead-letter growth, so we hear about failures before users do.

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="assets/utinix-narrow-dark.svg">
  <source media="(max-width: 600px)" srcset="assets/utinix-narrow-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/utinix-dark.svg">
  <img src="assets/utinix-light.svg" width="100%" alt="Utinix AI, a RAG platform in progress. Documents go onto a job queue in PostgreSQL, and workers process them into PostgreSQL with pgvector. When an AI assistant asks a question, the FastAPI service searches through row-level security, using vector search and full-text search together, and rank fusion merges the results into one ranked list.">
</picture>

**Utinix AI** is a private enterprise knowledge platform, built on retrieval-augmented generation (RAG). It gives internal AI assistants the right company documents to answer from, and only the ones the person asking is allowed to see. I'm building its backend and data platform.

- **Hybrid retrieval:** vector search finds passages by meaning and full-text search catches exact terms. Reciprocal Rank Fusion merges both into one ranked list.
- **Permission-aware:** PostgreSQL row-level security filters what each search can return, so access rules live in the database and not only in application code.
- **Async ingestion:** documents are processed in the background. Workers claim jobs with `FOR UPDATE SKIP LOCKED`, so two workers never hold the same one at once.
- **Built to recover:** workers send heartbeats, failed jobs are retried, and jobs left behind by a stopped worker are picked up again.
- **One database:** PostgreSQL holds the data, the vectors and the job queue, so there is no separate vector database or message broker to run.

<sub>Stack: FastAPI, PostgreSQL, pgvector. Related article: <a href="https://indrasenareddy1.substack.com/p/you-dont-need-a-vector-database">You Don't Need a Vector Database</a>.</sub>

| Also at work | What I built |
| :-- | :-- |
| **Image review tools** | Five-plus React dashboards that have processed 5M+ meter images, with prefetching, cached pre-signed URLs and a full audit trail. |
| **[Crux UEM](https://dev.cruxuem.com/)** | Policy management for 1,000+ Chrome OS devices. Setup went from about 10 minutes a device to under 2. |
| **Teamxel** | Agile boards, task assignment and performance tracking for internal engineering teams. |

<sub>Work code belongs to my employer, so it isn't on this profile. The <a href="https://indrasenareddy.vercel.app/">portfolio</a> has longer write-ups of the production systems.</sub>

## Open source

| Repository | What it is | Stack |
| :-- | :-- | :-- |
| [nexus_framework](https://github.com/indrareddy93/nexus_framework) | An async web framework with routing, dependency injection, ORM, background tasks and WebSockets | Python, ASGI |
| [ai-crm-hcp-module](https://github.com/indrareddy93/ai-crm-hcp-module) | Log meetings with healthcare professionals through a form or by chatting with a tool-using agent | FastAPI, LangGraph, React, PostgreSQL |
| [doc_memory_service](https://github.com/indrareddy93/doc_memory_service) | Document store with PII redaction, semantic search and an append-only audit log | FastAPI, pgvector, Docker |
| [ai_resume_analyzer](https://github.com/indrareddy93/ai_resume_analyzer) | Compares a résumé with a job description and shows the fit and the skill gaps | FastAPI, React, Groq |

## Toolbox

| Area | Tools |
| :-- | :-- |
| **Backend** | Python, Django, Django REST Framework, FastAPI, Flask, Celery, Pydantic |
| **Data** | PostgreSQL, pgvector, Redis, PgBouncer, schema design, query tuning |
| **AI & retrieval** | RAG, hybrid search, Reciprocal Rank Fusion, LangChain, LangGraph |
| **AWS** | Lambda, SQS, S3, API Gateway, RDS / Aurora, EC2, VPC, CloudWatch, SAM |
| **Frontend** | React, JavaScript, Material UI, WebSockets |
| **Delivery** | Docker, GitHub Actions, Nginx, Pytest, Prometheus, Grafana, Keycloak |

## How I work

1. **Understand it before rewriting it.** Most of what I work on already has real users.
2. **Make failure boring.** Fail loudly and recoverably, never quietly.
3. **Measure, then fix.** Read the query plan before reaching for a bigger instance.

Open to full-time roles and freelance work: [indrasenareddy279@gmail.com](mailto:indrasenareddy279@gmail.com)
