<a href="http://gagneet.com/" target="_blank" rel="noreferrer"><img src="https://user-images.githubusercontent.com/203433/139530832-4c172386-ec46-4ccd-be70-f5e5056d3405.jpg" alt="gagneet banner"></a>

## Hi there 👋 - I'm Gagneet Singh - Technical Product Manager · Cyber Security Professional

Let's Start with the Tech Blog & [Live Long and Prosper](http://gagneet.com/)

I'm a **Technical Product Manager and Cyber Security professional** with 20+ years across **Microsoft, Yahoo!, Macromedia/Adobe and Oracle**. I started in quality, performance and security testing, and that is still how I run products: I decide what to build, write the spec, ship it, then try to break it.

Right now I work across a few **financial and education startups**, owning product and engineering for the next generation of their SaaS platforms. That means roadmaps, compliance-heavy domain modelling (money, children's data, regulated advice), multi-tenant architecture and the security around all of it. I self-host and run my own production platforms, and I'm also a keen photographer 📸 and electronics hobbyist 🎨.

---

## 🚀 How I Work

- **Product:** Every change starts as a written slice with a goal, scope, acceptance criteria and the negative and edge cases it must survive. Owner decisions are logged, not buried in chat. Releases are versioned and tagged, with a changelog written for the people who use the product.
- **Security:** Threat-model first, then build. Tenant isolation is enforced in the database (row-level security), not just in app code. MFA, audit trails, data retention rules and breach registers are part of the first release, not a later phase.
- **Engineering:** Automate anything done twice. Test against real data, measure performance before calling it done, and keep the infrastructure as code.

---

## ✨ Guiding Principles

- **"Security by Design, Not by Chance"**: Security has to be in the architecture from day one. Retrofitting it after an incident costs far more.
- **"Ship the Smallest Thing That Proves the Idea"**: Thin, testable slices beat big-bang releases.
- **"Automation Over Repetition"**: If a process can be automated, it should be. Manual work is technical debt waiting to happen.
- **"People First, Tools Second"**: The best stack means nothing if the team doesn't understand why it was chosen.

---

## 🛠️ Live Products

### 🎓 [AetherLearn](https://aetherlearn.com): Tutoring Centre Operating System
- **What:** The platform our small-group tutoring centres run on, for English and Maths from Foundation to Year 10. Live sessions with a per-student workspace, a skill map, marking with an assessor role, session reports for families, rewards, fees, payroll and governance. Multi-centre, seven roles, and open to other tutoring centres.
- **Technologies:** Next.js 16, React 19, TypeScript, Prisma 7, PostgreSQL 18, Vitest, Playwright, AWS CloudWatch, Xero integration
- **Product & security:** 60+ tagged releases in 2026. Staff two-factor, a Working With Children Check register that gates bookings, safety recording consents, health, pickup and incident registers, data breach register, trial-data retention, feature switches per organisation and centre, and a general ledger kept in whole cents.

### 🏢 StrataOS: Multi-Tenant Strata Management ([East Gate Residences](https://eastgateresidences.com.au))
- **What:** SaaS platform for strata schemes under NSW/ACT law. It covers a double-entry ledger, levy runs and arrears, AI OCR for supplier invoices, work orders, AGM voting, compliance registers and a resident portal.
- **Technologies:** Next.js 16, React 19, FastAPI, PostgreSQL (row-level security), MongoDB, Redis/ARQ, Temporal, k6, Playwright
- **Engineering:** 14,000+ backend tests. Every building is an isolated tenant. Money is stored as integer cents, and records are soft-archived for 7 years. The MongoDB → PostgreSQL move uses a shadow-read cutover checked against live data.

### 🧠 [SkillSapien](https://skillsapien.com), a Sapien Ventures company: Director & CTO
AI career and learning platform: CV parsing, profile building, courses, cohort learning with live sessions, a job board with matching, mentorship and gamified skill tracking. Rebuilt in 2026 as v2 on Next.js 16, Express 5 and PostgreSQL 18. Business-methods patent filed for its skill-matching system.

### 🧵 [Hamees Attire](https://hamees.gagneet.com): Tailoring Inventory & Order Management
- **What:** Automatic fabric reservation, a production workflow from cutting to delivery, GST invoicing, customer measurements, role-based dashboards and WhatsApp notifications. The public site runs in four languages.
- **Technologies:** Next.js 16, TypeScript, Prisma 7, PostgreSQL 16, NextAuth, PM2, Cloudflare Tunnel
- **Engineering:** 900+ Vitest tests. Order-tracking links are signed and expire after 30 minutes. Enquiry forms are rate-limited and use honeypots. The marketing site has no database access.

### 📈 Personal Finance Tools: [Property](https://gagneet.com/property-calculator.html), [Retirement](https://gagneet.com/retirement-calculator.html) & [Home Expenses](https://gagneet.com/home-expenses.html)
- **[Property Calculator](https://mortgage.gagneet.com):** Fill in one sentence and see what an Australian investment property costs each week, with nothing assumed to grow. Covers the loan, strata, land tax, income tax and selling, and checks a real loan against the bank's statement. FastAPI and Next.js, [open source](https://github.com/gagneet/mortgage-calculator).
- **[Retirement Calculator](https://retirement.gagneet.com):** Calculated on your own device. Models super, the Age Pension, property and healthcare across hundreds of simulated futures. 6,000+ automated tests.
- **Home Expenses:** Imports AMEX, CBA, ING and uBank statement PDFs, blocks duplicate uploads, and detects transfers, refunds and subscriptions. Validated against 10,000+ real transactions. Private use.

### 🏥 Healthcare Platform
Next.js patient management and adherence app, deployed with Terraform/Azure IaC, Docker, Kubernetes manifests, blue/green pipelines and automated SSL.

---

## 🛡️ Cyber Security Work

### 🔍 [Repository Lens](https://gagneet.com/repository-lens.html): Static Analysis for Full-Stack Apps
A read-only scanner that shows how a repository connects, from page to endpoint to function to table, without running the target code. It reads JavaScript/TypeScript, HTML, Python, Java, C#, C and C++ with six SQL dialects and the main NoSQL stores. It draws an interactive offline map, names the features to re-test after a change, and flags SQL built from request input and API calls with no matching handler. Outputs SARIF for code-scanning tools, plus Mermaid, Markdown and generated OpenAPI docs.

### 📡 [LanInspector](https://github.com/gagneet/lan-sniffer): Network Inspection & Route Diagnosis
A .NET 8 desktop app and CLI for networks you own. Packet capture with BPF filters, ARP analysis, device discovery, NAT and route diagnosis, Nmap and TShark integration, Tailscale subnet-route checks and a Flipper Zero 2.4 GHz band survey.

### 🔐 Security Engineering Across My Products
- **Identity & access:** TOTP MFA, role checks per dashboard area, signed expiring links, CSRF protection and rate limiting.
- **Data protection:** PostgreSQL row-level security for tenant isolation, append-only audit trails, data retention schedules, child-safety consents and breach registers.
- **Infrastructure:** Self-hosted servers behind Cloudflare Tunnels, an OPNsense firewall lab, a self-hosted Mailu mail server, client-IP hardening, and dependency audits and security scans in CI.

---

## 🧪 Testing & Performance

- **Testing:** 17,000+ automated tests across my products (pytest, Jest, Vitest, Playwright). Tenant-isolation suites, CI guardrails against divergent financial calculations, and reconciliation against production data.
- **Performance:** k6 load benchmarks with Grafana dashboards, background job queues, and tuning of self-hosted nginx, PM2 and systemd services.

---

## 🏢 Enterprise Experience

- **Federal Government:** Subject matter leader. Security and DevOps across multiple projects.
- **SAI Global:** Head of DevOps and QA. Release pipelines to AWS and Azure for three divisions, with a QA team of 14.
- **Suncorp:** Project Manager, Technical. A shared customer data warehouse, and test automation for faster releases.
- **Landis+Gyr:** Technical Architect and Expert. Smart meters, leading more than 14 engineers.
- **Solidcore/McAfee:** Associate Manager. A team of eight full-time staff and four interns.
- **Microsoft:** Lead Software Development Engineer. Test and release automation for enterprise products.
- **Oracle:** Lead Developer. CI/CD, infrastructure automation and release engineering.
- **Yahoo!:** Technical Lead. Load and capacity testing for high-traffic sites.
- **Macromedia and Adobe:** Software Engineer, Quality Engineering. Test automation and release sign-off for creative and web tools.
- **Plutora**

---

## 🧰 My Product, Security & Engineering Toolbox

### ☁️ Cloud Platforms & Infrastructure
![Azure](https://img.shields.io/badge/azure-%230072C6.svg?style=for-the-badge&logo=microsoftazure&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-%23FF9900.svg?style=for-the-badge&logo=amazon-aws&logoColor=white)
![Terraform](https://img.shields.io/badge/terraform-%235835CC.svg?style=for-the-badge&logo=terraform&logoColor=white)

### 🧪 Test Automation & Quality Engineering
![Cypress](https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![Selenium](https://img.shields.io/badge/Selenium-43B02A?style=for-the-badge&logo=selenium&logoColor=white)

### 🐳 Containerization & Orchestration
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/kubernetes-%23326ce5.svg?style=for-the-badge&logo=kubernetes&logoColor=white)

### 🔄 CI/CD & Automation
![GitHub Actions](https://img.shields.io/badge/github%20actions-%232671E5.svg?style=for-the-badge&logo=githubactions&logoColor=white)
![Jenkins](https://img.shields.io/badge/jenkins-%232C5263.svg?style=for-the-badge&logo=jenkins&logoColor=white)
![Azure DevOps](https://img.shields.io/badge/Azure%20DevOps-0078D7?style=for-the-badge&logo=azure-devops&logoColor=white)

### 💻 Programming Languages & Frameworks
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![.NET](https://img.shields.io/badge/.NET-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)

### 🛡️ Security & Performance Testing
![OWASP](https://img.shields.io/badge/OWASP-000000?style=for-the-badge&logo=owasp&logoColor=white)
![Wireshark](https://img.shields.io/badge/Wireshark-1679A7?style=for-the-badge&logo=wireshark&logoColor=white)
![OPNsense](https://img.shields.io/badge/OPNsense-D94F00?style=for-the-badge&logo=opnsense&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![Tailscale](https://img.shields.io/badge/Tailscale-242424?style=for-the-badge&logo=tailscale&logoColor=white)
![JMeter](https://img.shields.io/badge/Apache%20JMeter-D22128?style=for-the-badge&logo=apache-jmeter&logoColor=white)

### 🗄️ Databases & Storage
![PostgreSQL](https://img.shields.io/badge/postgresql-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)
![MySQL](https://img.shields.io/badge/mysql-%2300f.svg?style=for-the-badge&logo=mysql&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/redis-%23DD0031.svg?style=for-the-badge&logo=redis&logoColor=white)

### 🔧 Version Control & Collaboration
![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)

---

## 🎯 What I'm Currently Focusing On

🎓 **Growing AetherLearn** to more tutoring centres, including affiliate centres, with Xero-backed finance.
🏢 **Scaling StrataOS** to more strata schemes and finishing the PostgreSQL cutover.
💼 **Leading product and engineering** for financial and education startups building their next SaaS platforms.
🛡️ **Building security tooling**: static analysis with Repository Lens and network visibility with LanInspector.
🤖 **Using AI agents in the delivery loop**: specs, code review and test generation, with humans owning the decisions.

---

## 🌱 Continuous Learning

📚 **Security and compliance frameworks**: Essential Eight, ISO 27001, SOC 2 and the Australian Privacy Principles.
🔐 **Offensive security and network forensics** in a home lab (OPNsense, Nmap, Wireshark, Flipper Zero).
🎓 **Product leadership** for small cross-functional teams in regulated domains.

---

## 🌟 Professional Highlights

🏢 **Enterprise Experience:** Microsoft, Oracle, Yahoo!, Macromedia/Adobe, McAfee, Landis+Gyr, Suncorp, SAI Global, Plutora and Federal Government.
💼 **Startups:** Product and engineering lead across financial and education startups.
🌏 **Global Leadership:** Tech lead positions across US, Australia, Switzerland, and India.
🚀 **Entrepreneurship:** Co-founder, Director & CTO at SkillSapien, a Sapien Ventures company.
🎓 **Education:** UNSW Business School background.
📄 **Innovation:** Business methods patent filing for unique skill matching systems.

---

## 📝 Recent Blog Posts

<!-- BLOG-POST-LIST:START -->
- [Level Up Your AWS Deployments with Terraform and IaC: A Deep Dive into a Health Startup's Solution](https://thoughtsatwork.wordpress.com)
- [Building Resilient Healthcare Infrastructure with Azure and Terraform](#blog-resilient-healthcare-infra)
- [Modern Test Automation Strategies: From Cypress to Playwright](#blog-modern-test-automation)
- [DevSecOps in Healthcare: Ensuring HIPAA Compliance Through Automation](#blog-devsecops-hipaa)
<!-- BLOG-POST-LIST:END -->

---

## 📊 GitHub Stats & Activity

<div align="center">

![Metrics](https://metrics.lecoq.io/gagneet?template=classic&base=header%2C%20activity%2C%20community%2C%20repositories%2C%20metadata&base.indepth=false&base.hireable=false&base.skip=false&config.timezone=Australia%2FSydney)

![GitHub Streak](https://github-readme-streak-stats.herokuapp.com/?user=gagneet&theme=radical&hide_border=true)

</div>

<!--
The standard GitHub contributions graph will be displayed by GitHub on the profile page below this README.
The Vercel activity graph was removed to reduce clutter and avoid redundancy.
The GitHub Stats (Main Card) and Top Languages card were removed as metrics.lecoq.io provides a comprehensive overview.
-->
<p align="center">
  <!-- Intentionally left blank or can add a different single, high-impact visual later if desired -->
</p>

</p>

---

## 🤝 Connect with me

<p align="center">
  <a href="https://www.linkedin.com/in/gagneet/"><img src="https://img.shields.io/badge/LinkedIn-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
  <a href="https://thoughtsatwork.wordpress.com"><img src="https://img.shields.io/badge/WordPress-21759B?style=for-the-badge&logo=wordpress&logoColor=white" alt="Blog"/></a>
  <a href="http://gagneet.com/"><img src="https://img.shields.io/badge/Website-FF5722?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Website"/></a>
  <a href="https://twitter.com/gagneet"><img src="https://img.shields.io/badge/Twitter-%231DA1F2.svg?style=for-the-badge&logo=Twitter&logoColor=white" alt="Twitter"/></a>
</p>

If you have any question/feedback, please do not hesitate to reach out to me!

---
<p align="center">
  ⭐️ From <a href="https://github.com/gagneet">gagneet</a>
</p>

<!--
Internal Links for Projects (Can be expanded later into separate files or detailed sections)
<a name="project-healthcare-deep-dive"></a>
### Project Deep Dive: Healthcare Platform Infrastructure (Placeholder)
More details about the architecture, challenges, and solutions...

<a name="project-test-framework-docs"></a>
### Framework Docs: Enterprise Test Automation (Placeholder)
Detailed documentation about the framework components...

<a name="project-test-framework-guide"></a>
### Implementation Guide: Enterprise Test Automation (Placeholder)
Steps and best practices for implementing the framework...

<a name="project-devops-case-studies"></a>
### Case Studies: Multi-Enterprise DevOps Transformation (Placeholder)
Examples of DevOps transformation projects...

<a name="project-devops-methodology"></a>
### Methodology: DevOps Transformation (Placeholder)
Our approach to driving DevOps adoption...

Internal Links for Blog Posts (If not external)
<a name="blog-resilient-healthcare-infra"></a>
### Blog: Resilient Healthcare Infrastructure (Placeholder)
Content for this blog post...

<a name="blog-modern-test-automation"></a>
### Blog: Modern Test Automation Strategies (Placeholder)
Content for this blog post...

<a name="blog-devsecops-hipaa"></a>
### Blog: DevSecOps in Healthcare (Placeholder)
Content for this blog post...
-->
