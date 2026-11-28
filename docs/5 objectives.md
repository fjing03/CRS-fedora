# **1 Introduction**

This chapter describes the background of the **TARUMT Class Replacement System** and the reasons for doing this project. The problem is explained with support from past research. The project objectives and the scope are also stated, and a development plan is given for the two Final Year Project (FYP) phases.

## **1.1 Project Objectives**

This section lists five SMART objectives that fit the Final Year Project Phase 1 (FYP1) and Final Year Project Phase 2 (FYP2) timeline. SMART means Specific and Measurable and Achievable and Relevant and Time-bound. Each objective adds one technical feature that separates this system from normal schedulers, and a measurable target for the project is given.

### **1.1.1 Objective 1 \- Multi-Entity Matrix Intersection Engine**

The first objective is to design and implement a Multi-Entity Matrix Intersection Engine. Only the times that are free across lecturer availability, stacked cohort schedules, room occupancy, and capacity filtering are kept by the engine. Mixed cohort groupings are handled in this way, and rooms with insufficient seating are excluded.

No similar system was found at TAR UMT Sabah during the problem study, so the planned engine is new there, and manual overlay is still needed in spreadsheets. It is reliable because fixed set intersection is used without estimation or machine learning, so the results stay predictable and checkable. Set operations are run on live timetable data instead of manual file comparing.

The engine is measured by testable checks. Correct common free slots must be returned for any combination of multiple cohorts within 500 ms. Rooms that are smaller than the total number of enrolled students must be excluded by the capacity filter. In addition, a clear message must be shown when no common slot is found, and empty results must be returned when the lecturer is fully occupied for the entire day.

The venue limits are applied as refined by the capacity matrix in Section 1.3.3. Lecture, Lecture plus Tutorial and Tutorial-only sessions of up to 35 students are hosted in tutorial rooms. Lectures at any enrolment are held in halls, and no minimum occupancy requirement is applied. Practical sessions are held in labs, and a few modules also keep a Lecture or Tutorial session there. The MPU-3133 session is shared by five cohorts with a total of **35 students**, which is exactly the capacity of a tutorial room. Therefore, the capacity check is passed by the smallest possible margin, and a room with 35 seats is the smallest room that may host it.

### **1.1.2 Objective 2 \- Optimistic Concurrency Control Layer**

The second objective is to implement an Optimistic Concurrency Control (OCC) layer that prevents double-booking. The version and state are rechecked at the moment of the database write, and a conflicted submission is stopped automatically with its changes cancelled.

OCC is not applied by any class replacement process at TAR UMT Sabah, so the OCC layer is new there, and transaction support is not provided in spreadsheets. Pessimistic scheduling is not used in the current process either, so a slot is never held for a whole booking session. One short database lock is also applied to the class that is being replaced. The lock is held only for that single submission, so a competing lecturer is refused immediately instead of being left to wait.

As a result, the interface stays responsive during concurrent submissions, because no lock is held for a long time.

Slots are managed with a state machine (Harel, 1987). In this model, the states a slot can be in are shown, together with the rules for moving from Available to Pending and then to Occupied. The state changes happen inside Atomicity, Consistency, Isolation, Durability (ACID) transactions. Each transaction either completes fully or has no effect, and saved data survives a restart.

The layer is measured by three checks. Only one of two concurrent submissions for the same slot may succeed, and the other is cancelled with an alert. All outcomes are kept in the audit trail.

### **1.1.3 Objective 3 \- First-Come-First-Served Digital Approval Dashboard**

The third objective is to develop a First-Come-First-Served (FCFS) digital approval dashboard that automates the verification workflow of the Programme Leader (PL).

The manual rechecking of schedules, the checking of venues, and the writing of "Y" in a cell are replaced by a pre-validated queue. A request is approved with one click so the slot becomes Occupied, or rejected with a mandatory reason so the slot returns to Available.

Every action is recorded in a timestamped audit trail. Several requests can also be decided together, and an approval may carry an optional note that is saved with the decision. Besides this, a pending request is rejected automatically by a scheduled check. This happens when its proposed start time falls within three working hours of the current time. In this way, a request is not kept in the queue for a class that is about to run.

The requested span is released as one unit, so an approval either takes the whole span or is refused.

This objective is new because manual rechecking by the PL is removed, since the slot is already validated. It is convenient because many manual steps are replaced by one-click approval, and the audit trail is built automatically. The same state machine from Available to Pending and then to Occupied is reused, and the rejection reason is stored on the request record.

The dashboard is measured by three checks. Pending requests are ordered by submission time, with the earliest first. Validity is precomputed, so no manual recheck by the PL is needed, while the system still revalidates at the database write. The audit trail keeps the PL identity, the timestamp, the action, the slot ID, and the rejection reason.

### **1.1.4 Objective 4 \- Role-Based Access Control**

The fourth objective is to build a role-based access control (RBAC) system, which is a method that gives each user only the actions allowed for his or her role. Three role tiers are used. View-only access is given to Students, request-and-submit workflows are given to Lecturers, and hybrid administrative privileges are given to PLs, where full lecturer creation rights are kept together with queue management.

Notifications are also sent, so the PL is notified of a submission, and the proposer is notified of an approval or rejection. Each notice is sent both to the in-app notification centre and by email, and the email message is queued so the page does not wait for it.

This objective is new because role separation is not provided in spreadsheets, and full lecturer rights are combined with queue management in the PL role. It is practical because the roles are modelled on the real Faculty of Computing and Information Technology (FOCS) workflow, in which teaching duties are also carried by PLs. The rules are enforced by role middleware on every route group and by a dedicated Programme Leader check (Laravel Documentation, 2026b).

The system is measured by role-based checks. Timetables and replacement status are only viewed by a student. Only his or her own pending requests are created, submitted and cancelled by a lecturer. All lecturer rights are kept and any queued request can be approved or rejected by a PL. Login is performed with Student ID or Staff ID and password under session control, and unauthenticated access is redirected to login. Alerts are sent in the app and by queued email on submission and on decision. These checks are tested in FYP2 by login tests across the three roles and by permission tests for each action.

### **1.1.5 Objective 5 \- Working Prototype**

The fifth objective is to deploy a fully functional Laravel and PostgreSQL web application on a local development server. The prototype is validated in this way within the FYP2 sprints. A prototype is an early trial version built to test the main ideas.

The server is loaded with realistic starting data for testing, covering 14 cohorts, 14 teaching staff, and 23 venues as detailed in Section 1.3.2 and Section 1.3.3.

This objective is developable in the 7-week sprint. It is relevant because the engine is validated on realistic data through the prototype. It is modern because Laravel 13 with Livewire 4 and Flux, PostgreSQL 18, TailwindCSS and Blade are combined into one full-stack system.

The deployment is measured by four checks. All seed data must be loaded with no missing foreign keys. The application must be started on the local development server with the Laravel Artisan serve command. All three user roles must be able to log in with test accounts and open their own dashboards.

The engine output on the MPU-3232 stack must be matched against the hand-checked valid slots. The stack is the set of cohorts that share the MPU-3232 module, and its slots are computed from the seeded data rather than from the original PDFs. Seeded data is used because the room capacities and the cohort sizes are set for the prototype (Section 1.3.2).
