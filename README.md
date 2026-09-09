# 🚀 NEXORA

### Real-Time Collaborative Engineering & Learning Platform

> **Build. Collaborate. Learn. In Real Time. ⚡**

NEXORA is a production-oriented **real-time collaboration and engineering platform** built to explore and implement real-world software engineering concepts using **Laravel + React + TypeScript**.

The goal of NEXORA is not just to build CRUD features.
It is designed as a single large-scale learning project where concepts such as **WebSockets, Redis, queues, background jobs, WebRTC, collaborative editing, DSA, database optimization, testing, Docker, CI/CD, and AWS deployment** are implemented together in one coherent system.

---

## 🎯 Project Goal

NEXORA is being developed as a **Senior-Level Laravel / Backend / Full-Stack Developer preparation project**.

The project focuses on understanding:

* 🏗️ Application Architecture
* ⚡ Real-Time Systems
* 🔄 Distributed Communication
* 🗄️ Database Design
* 🚦 Performance & Scalability
* 🔐 Security
* ⚙️ Background Processing
* ⏰ Task Scheduling
* 🧪 Automated Testing
* 🐳 Docker & DevOps
* ☁️ Cloud Deployment
* 🧠 System Design

---

# ✨ Core Features

## 💬 Real-Time Chat

* 👤 One-to-one messaging
* 👥 Group/room chat
* ⌨️ Typing indicators
* 🟢 Online/offline presence
* ✓ Message read status
* ❤️ Message reactions
* ↩️ Reply to messages
* ✏️ Edit messages
* 🗑️ Delete messages
* 📎 File attachments
* 🔔 Real-time notifications

---

## 🎥 Video Meeting

Powered by **WebRTC**.

* 🎥 Video calling
* 🎤 Audio calling
* 🔇 Mute/unmute
* 📹 Camera control
* 🖥️ Screen sharing
* 👥 Multiple participants
* ✋ Raise hand
* 🚪 Join/leave events
* 🟢 Participant presence
* 🔄 Connection/reconnection handling

Laravel is used for **signaling, authentication and meeting management**, while WebRTC handles the actual peer-to-peer media communication.

---

## 🧑‍🏫 Collaborative Blackboard

A real-time shared whiteboard where multiple users can work together.

* ✏️ Freehand drawing
* 📏 Lines
* ▢ Rectangles
* ⭕ Circles
* 🔤 Text
* 🧹 Eraser
* ↩️ Undo
* ↪️ Redo
* 🖱️ Real-time cursors
* 👥 Multi-user collaboration
* 💾 Board history

---

## 💻 Collaborative Code Editor

A shared coding environment for multiple users.

* 📝 Monaco Editor
* 🌈 Syntax highlighting
* 👥 Multiple users
* 🖱️ Cursor presence
* 🔄 Real-time synchronization
* 📚 Document versions
* 🔍 Code diff
* 🧠 Collaborative editing using CRDT concepts

Technologies explored:

* Monaco Editor
* WebSockets
* Yjs
* CRDT

---

# 🧠 DSA Lab

NEXORA also contains an interactive DSA learning environment.

### 🔢 Sorting Algorithms

* Bubble Sort
* Selection Sort
* Insertion Sort
* Merge Sort
* Quick Sort
* Heap Sort

### 🔎 Searching Algorithms

* Linear Search
* Binary Search

### 🌳 Data Structures

* Array
* Linked List
* Stack
* Queue
* Hash Table
* Tree
* Binary Search Tree
* Heap
* Graph

Each algorithm focuses on:

* ⏱️ Time Complexity
* 💾 Space Complexity
* 🔄 Step-by-step execution
* 📊 Visualization
* 🧪 Test cases

---

# 📋 Task Management

Workspace-based task management.

* 📝 Create tasks
* 👤 Assign users
* 🚦 Priority
* 📅 Due dates
* 📌 Status
* 💬 Task comments
* 📎 Attachments
* 📜 Activity history
* 🔔 Real-time updates

### Kanban

```text
┌──────────────┬─────────────────┬──────────────┐
│ 📝 TODO      │ 🔄 IN PROGRESS  │ ✅ DONE      │
├──────────────┼─────────────────┼──────────────┤
│ Login API    │ WebSocket       │ Auth         │
│ Chat UI      │ Blackboard      │ RBAC         │
│ DSA Module   │ Video Meeting   │ Profile      │
└──────────────┴─────────────────┴──────────────┘
```

---

# 🔔 Real-Time Notification System

NEXORA uses Laravel's notification system with real-time broadcasting.

Examples:

```text
🔔 Rahul assigned you a task

💬 Priya mentioned you

🎥 Meeting starts in 10 minutes

👥 Rahul joined your room

✅ Your task was completed
```

Notification channels can include:

* 🗄️ Database
* 📧 Email
* ⚡ WebSocket/Broadcast
* 🌐 Browser notification

---

# ⚙️ Queue & Background Processing

Heavy operations are moved away from the HTTP request cycle.

```text
User Request
     ↓
Laravel
     ↓
Dispatch Job
     ↓
Redis Queue
     ↓
Horizon Worker
     ↓
Background Processing
     ↓
Result
     ↓
Notification
```

Example jobs:

* 📧 SendEmailJob
* 🔔 SendNotificationJob
* 📄 GenerateReportJob
* 📁 ProcessFileJob
* 🧠 ProcessDSASubmissionJob
* 🧹 CleanupJob
* 📊 GenerateAnalyticsJob

---

# ⏰ Scheduler & Cron

NEXORA implements both **Laravel Scheduler** and **Linux Cron**.

Example scheduled tasks:

```text
Every Minute
└── Check upcoming meetings

Every 5 Minutes
└── Check overdue tasks

Every Hour
└── Aggregate analytics

Every Day
├── Generate daily reports
└── Cleanup temporary data

Every Week
└── Generate workspace productivity report
```

Architecture:

```text
Linux Cron
    ↓
Laravel Scheduler
    ↓
Scheduled Task
    ↓
Dispatch Job
    ↓
Redis
    ↓
Horizon Worker
```

---

# 🗄️ Database Architecture

NEXORA uses MySQL with a relational database architecture.

Core entities include:

```text
users
user_profiles

workspaces
workspace_members

teams
team_members

rooms
room_members
room_sessions

messages
message_reads
message_reactions
message_attachments

meetings
meeting_participants
meeting_events

boards
board_elements
board_history

code_documents
code_versions
code_changes

tasks
task_comments
task_attachments
task_activity_logs

notifications
notification_preferences

dsa_problems
dsa_test_cases
dsa_submissions
submission_results

audit_logs
```

The database is designed to practice:

* 🔗 Relationships
* 🔐 Foreign keys
* 🚀 Indexing
* 🔍 Query optimization
* 🔄 Transactions
* 📄 Pagination
* 🔀 Polymorphic relationships
* 🧩 Composite indexes
* 🗑️ Soft deletes
* ⚡ Eager loading

---

# 🛠️ Technology Stack

## Backend

| Technology          | Purpose                |
| ------------------- | ---------------------- |
| 🐘 PHP              | Backend language       |
| 🚀 Laravel          | Application framework  |
| 🔐 Laravel Sanctum  | Authentication         |
| ⚡ Laravel Reverb    | WebSockets             |
| 📡 Broadcasting     | Real-time events       |
| 🔄 Redis            | Cache / Queue / PubSub |
| ⚙️ Laravel Queue    | Background jobs        |
| 📊 Laravel Horizon  | Queue monitoring       |
| ⏰ Laravel Scheduler | Scheduled tasks        |
| 🗄️ MySQL           | Database               |

## Frontend

| Technology       | Purpose                    |
| ---------------- | -------------------------- |
| ⚛️ React         | UI                         |
| 📘 TypeScript    | Type safety                |
| ⚡ Vite           | Build tool                 |
| 🌐 Axios         | API communication          |
| 💻 Monaco Editor | Code editor                |
| 🎨 Konva         | Collaborative canvas       |
| 🔄 Yjs           | Collaborative state / CRDT |

## DevOps

| Technology        | Purpose             |
| ----------------- | ------------------- |
| 🐳 Docker         | Containerization    |
| 🌐 Nginx          | Web server          |
| 🐙 GitHub Actions | CI/CD               |
| ☁️ AWS EC2        | Application hosting |
| 🗄️ AWS RDS       | Database            |
| 📦 AWS S3         | File storage        |
| 🚀 CloudFront     | CDN                 |
| 🌍 Route53        | DNS                 |
| 🔒 SSL/TLS        | HTTPS               |

---

# 📦 Important Laravel Packages

```text
laravel/sanctum
laravel/reverb
laravel/horizon

spatie/laravel-permission
spatie/laravel-activitylog

laravel/scout
dedoc/scramble

intervention/image
barryvdh/laravel-dompdf

league/flysystem-aws-s3-v3

larastan/larastan
pestphp/pest
```

---

# 🧪 Testing

Testing is treated as a first-class part of the project.

### Backend

* 🧪 Unit Tests
* 🔌 API Tests
* 🗄️ Database Tests
* 🔐 Authorization Tests
* ⚙️ Job Tests
* 📡 Event Tests
* 🔔 Notification Tests

### Frontend

* ⚛️ Component Tests
* 🪝 Hook Tests
* 🔌 API Integration Tests

Tools:

```text
Pest
PHPUnit
Vitest
React Testing Library
```

---

# 🔐 Security

NEXORA includes practical security considerations around:

* 🔑 Authentication
* 🛡️ Authorization
* 👮 RBAC
* 🚦 Rate limiting
* 🧹 Input validation
* 🛑 XSS protection
* 💉 SQL injection protection
* 📁 Secure file uploads
* 🔒 WebSocket authorization
* 🆔 IDOR protection
* 🌐 CORS
* 🔐 Secrets management
* 🐳 Container isolation
* ⚠️ Secure code execution

---

# 📈 Performance & Scalability

The project intentionally explores:

* ⚡ Redis caching
* 🗄️ Database indexing
* 🔍 Query optimization
* 🚫 N+1 prevention
* 📄 Pagination
* 🎯 Cursor pagination
* ⚙️ Queue workers
* 🔄 Horizontal scaling
* 🌐 CDN
* 📡 WebSocket scaling
* 🧠 React rendering optimization

---

# 🏗️ High-Level Architecture

```text
                         🌐 React
                            │
                            │ REST API
                            ↓
                     🚀 Laravel API
                            │
             ┌──────────────┼──────────────┐
             ↓              ↓              ↓
          🗄️ MySQL       ⚡ Redis       📡 Reverb
                            │              │
                            ↓              ↓
                         Queue        WebSockets
                            │
                            ↓
                         Horizon
                            │
                            ↓
                         Workers
                            │
             ┌──────────────┼──────────────┐
             ↓              ↓              ↓
          📧 Email        📊 Reports      📁 S3


                    🎥 WebRTC
                  ↙           ↘
             Browser A       Browser B
```

---

# 🚧 Development Roadmap

The project is developed incrementally.

```text
Phase 01 → 🏗️ Foundation
Phase 02 → 🗄️ Database
Phase 03 → 🔐 Authentication
Phase 04 → 👮 RBAC
Phase 05 → 🏢 Workspace
Phase 06 → 🚪 Rooms
Phase 07 → 🔌 REST APIs
Phase 08 → 💬 Real-Time Chat
Phase 09 → ⚡ Redis
Phase 10 → 📡 WebSockets / Reverb
Phase 11 → 🔔 Notifications
Phase 12 → ⚙️ Queues
Phase 13 → 📊 Horizon
Phase 14 → ⏰ Scheduler / Cron
Phase 15 → 📋 Task Management
Phase 16 → 📁 File Storage
Phase 17 → ☁️ AWS S3
Phase 18 → 🎥 WebRTC
Phase 19 → 🖥️ Screen Sharing
Phase 20 → 🧑‍🏫 Blackboard
Phase 21 → 💻 Collaborative Editor
Phase 22 → 🔄 Yjs / CRDT
Phase 23 → 🧠 DSA
Phase 24 → 🧪 Code Execution
Phase 25 → 🔎 Search
Phase 26 → 📜 Audit Logs
Phase 27 → 🔐 Security
Phase 28 → 🧪 Testing
Phase 29 → 🚀 Performance
Phase 30 → 🐳 Docker
Phase 31 → 🔄 CI/CD
Phase 32 → ☁️ AWS Deployment
Phase 33 → 📈 Scaling
Phase 34 → 🧠 System Design
```

---

# 🎓 What This Project Demonstrates

After completing NEXORA, the project should demonstrate practical knowledge of:

```text
Laravel
     ↓
REST APIs
     ↓
MySQL
     ↓
Redis
     ↓
Queues
     ↓
Jobs
     ↓
Events
     ↓
Listeners
     ↓
Notifications
     ↓
WebSockets
     ↓
WebRTC
     ↓
CRDT
     ↓
Docker
     ↓
CI/CD
     ↓
AWS
     ↓
System Design
```

---

# 💡 Senior-Level Engineering Questions

NEXORA is intentionally designed to create real engineering problems.

Examples:

### ⚡ Real-Time

> How would you support 10,000 concurrent users in a room?

### 🔄 Concurrency

> What happens when two users edit the same document simultaneously?

### ⚙️ Queue

> What happens if a worker crashes while processing a job?

### 🔴 Redis

> What happens if Redis becomes unavailable?

### 📡 WebSocket

> How does a client reconnect after the WebSocket server crashes?

### 🎥 WebRTC

> Why shouldn't Laravel handle the actual video stream?

### 🗄️ Database

> Which indexes would you add to the messages table and why?

### 📈 Scaling

> How would you scale NEXORA from one EC2 instance to multiple application servers?

### 🔐 Security

> How would you prevent unauthorized users from joining a private room?

These questions are part of the learning objective of the project.

---

# 🚀 Development Philosophy

NEXORA follows a simple rule:

> **Don't add technology just because it is popular. Add it when the project has a problem that requires it.**

For example:

```text
Need caching?
      ↓
Redis

Need asynchronous processing?
      ↓
Queue

Need queue monitoring?
      ↓
Horizon

Need real-time updates?
      ↓
WebSockets / Reverb

Need browser-to-browser video?
      ↓
WebRTC

Need conflict-free collaborative editing?
      ↓
CRDT / Yjs

Need scheduled operations?
      ↓
Scheduler + Cron
```

This keeps the project practical instead of artificially over-engineered.

---

# 📌 Project Status

🚧 **Currently in active development**

The project is being built incrementally, with each feature implemented, tested, documented, and reviewed before moving to the next phase.

---

# 🎯 Final Objective

The final objective of NEXORA is to become a complete portfolio project demonstrating the ability to design, develop, test, deploy, monitor, and scale a modern real-time application.

**Not just a CRUD application.**

**Not just a tutorial project.**

**A complete engineering project. 🚀**

---

## 👨‍💻 Author

**Sonu Bhaiya**

Laravel / PHP Developer
Building NEXORA to explore senior-level backend, real-time systems, architecture, and distributed application development.

---

⭐ If you find the architecture or implementation useful, feel free to explore the repository and follow the development journey.
