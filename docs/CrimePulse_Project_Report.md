# CrimePulse: A Multilingual Legal Guidance Web Application for Criminal Procedure Information

The Project Report submitted to the

**[University Name]**
in partial fulfilment of the requirements for the degree of
**Bachelor of Technology in Computer Science and Engineering**

Submitted by
[Student Name 1] [USN 1]
[Student Name 2] [USN 2]
[Student Name 3] [USN 3]
[Student Name 4] [USN 4]

Under the guidance of
**[Guide Name]**, [Designation], Department of Computer Science and Engineering

[Department and College]
[Academic Year]

---

## Certificate

Certified that the project work entitled "CrimePulse: A Multilingual Legal Guidance Web Application" was carried out by [student names and USNs], bonafide students of the Department of Computer Science and Engineering, in partial fulfilment for the award of Bachelor of Technology in Computer Science and Engineering during the academic year [year].

Signature of the Guide: ____________________  Signature of the Programme Coordinator: ____________________

External Viva: Name of the Examiner ____________________ Signature with Date ____________________

## Declaration

We declare that this project report titled "CrimePulse: A Multilingual Legal Guidance Web Application for Criminal Procedure Information" is a record of original work carried out by us under the supervision of [Guide Name]. It has not formed the basis for the award of any other degree.

## Acknowledgement

We thank [College], our guide [Guide Name], our programme coordinator, and our families and friends for their guidance and support during this project.

## Abstract

Many people who face a criminal matter, or who witness one, do not know which offence applies, which authority to approach, or which documents a case needs. Legal texts are long, written in formal English, and rarely available in regional languages. CrimePulse is a web application that lets a user describe an incident in plain language, or upload a PDF such as a complaint or FIR copy, and returns the relevant offence from a structured library of criminal law provisions, the applicable Act and section, the punishment, and the documents typically needed for filing. The interface is available in English, Hindi, Tamil, Bengali, Telugu, and Kannada. Users can sign in, save their analysed cases, and view them later. Administrators can see all users' saved cases and the list of registered users. The application is built with React Router, TypeScript, Tailwind CSS, PostgreSQL, and Drizzle ORM on the Agent-Native framework. The matching engine is deliberately conservative: it uses keyword matching against a curated library, and it uses a large language model only to produce a step-by-step explanation grounded in that library. The system provides preliminary legal information and is not a substitute for advice from a qualified lawyer.

**Keywords:** legal information system, criminal procedure, multilingual interface, keyword matching, large language model, PostgreSQL, React Router.

## Table of Contents

1. Introduction
2. Literature Survey
3. Methodology
4. System Requirement Analysis
5. System Design
6. Implementation
7. Software Testing
8. Results and Evaluation
9. Conclusion and Future Work
10. References

---

## Chapter 1: Introduction

### 1.1 Overview

Criminal law in India is organised around several statutes, including the Bharatiya Nyaya Sanhita (BNS), the Bharatiya Nagarik Suraksha Sanhita (BNSS), and special laws. A person who is affected by a crime must often decide, within a short time, whether a complaint can be filed, where to file it, what evidence to gather, and which court hears an appeal. CrimePulse gives such a person a first-level, plain-language answer to these questions, in the language they read most comfortably.

### 1.2 Background and Motivation

Most legal information is published as long statute texts or in English-language commentary. Users with limited English, and users who are not familiar with legal terms, find it hard to connect a real situation, such as a shop break-in or a dispute over an acquittal, to the correct provision. Existing legal search tools typically return statute text rather than a practical explanation of what to do next.

The project was motivated by the need for a tool that starts from the user's own words, maps them to a verified set of provisions, and explains the next steps in a clear sequence.

### 1.3 Aim of the Project

The aim of the project is to build a web application that takes a plain-language description of an incident, or an uploaded PDF, and returns the applicable offences, their punishments, the required filing documents, and a step-by-step explanation, with the interface available in six languages.

### 1.4 Problem Statement

Users cannot easily match their situation to the applicable criminal law provisions. Statute texts are hard to read, regional-language resources are scarce, and no single tool connects an incident to the filing process. There is a need for a system that matches incidents to provisions in a transparent way, explains the steps in simple language, and keeps the user's saved cases private.

### 1.5 Scope of the Project

The project covers:

- A sign-in page, a user profile page, and separate access for regular users and administrators.
- An incident analysis page that accepts typed descriptions and PDF uploads, extracts text from the PDF, and returns matching offences.
- A curated offence library and filing-document list stored in PostgreSQL.
- A step-by-step answer for any question, generated from the offence library.
- Saving analysed cases per user, and admin views of all cases and users.
- Interface translation and offence-content translation into Hindi, Tamil, Bengali, Telugu, and Kannada.

The project does not provide legal representation, does not predict case outcomes, and does not replace official legal advice. The offence library covers a limited set of provisions and is expanded as needed.

### 1.6 Objectives

**Primary objectives**

- Accept a plain-language incident description and identify likely offences from a structured library.
- Accept PDF uploads and analyse their extracted text in the same way.
- Show the Act, section, punishment, and filing documents for each match.
- Provide step-by-step guidance for questions about police procedure, courts, and appeals.
- Provide a multilingual interface and offence content in six languages.

**Secondary objectives**

- Allow users to save analysed cases and return to them.
- Give administrators visibility of users and saved cases.
- Keep the matching logic transparent, so each result can be traced to a library entry.

---

## Chapter 2: Literature Survey

### 2.1 Study Areas

1. **Legal information retrieval.** Work on retrieving statutes and case law, including keyword and ranking approaches for legal documents.
2. **Legal question answering with language models.** Work on grounding language-model answers in a fixed corpus to reduce unsupported statements.
3. **Multilingual interface design.** Work on translating user interfaces and content for Indian languages while keeping legal terms accurate.
4. **Document text extraction.** Techniques for extracting text from digitally created PDF files for downstream analysis.
5. **Web application architecture.** Component-based front ends, server-side actions, and relational storage for user-generated records.

### 2.2 Review Summary

Existing legal information services tend to fall into three groups. Statute search portals return provision text but do not map a user's situation to a provision. Chat-based legal assistants give fluent answers but often do not show which source a statement comes from. Government and NGO legal-aid pages are authoritative but static and rarely available in every regional language. The gap is a system that is both traceable to a source and interactive.

### 2.3 Research Gap

The identified gaps this project addresses are:

1. **Traceability.** A result should point to a specific library entry, Act, and section.
2. **Plain-language procedure.** Users need the next steps, not only the statute text.
3. **Regional-language access.** Interface and offence content should be available in several Indian languages.
4. **Private, saved case history.** Users should be able to return to their analyses, with access rules that keep each user's data separate from others.

### 2.4 Conclusion

The literature and existing services show that a traceable, interactive, multilingual guidance tool addresses a real need. CrimePulse combines a curated legal library, keyword matching for traceability, and a language model constrained to that library for step-by-step explanations.

---

## Chapter 3: Methodology

The project followed an iterative development process. Each iteration added a feature, tested it in the running application, and adjusted the design based on the result.

1. **Requirement gathering.** The team listed the questions users are likely to ask and the information they need in return.
2. **Content preparation.** Offences, Acts, sections, punishments, and filing documents were entered into the database through SQL migrations. Each entry was checked against the source provision.
3. **Application scaffolding.** The application was created on the Agent-Native framework with React Router for pages and server actions for data access.
4. **Analysis engine.** A keyword matcher scores each offence against the lowercased input text, including extracted PDF text, and returns offences with a positive score, ordered by score.
5. **Step-by-step answers.** A server action sends the question and the offence library to a language model, with instructions to answer from the library, to state when it relies on general knowledge, and to reply in the user's language. The output is validated against a schema with a summary, ordered steps, and references.
6. **Accounts and authorisation.** Users sign in through the framework's authentication. Administrator access is granted to a configured list of email addresses. Listing of all cases and users is checked on the server, not only in the interface.
7. **Multilingual interface.** Interface strings and offence summaries were provided in six languages through a translation layer.
8. **Testing and review.** Each feature was verified in the browser and through type checking, as described in Chapter 7.

---

## Chapter 4: System Requirement Analysis

### 4.1 Functional Requirements

- **FR1 Sign-in.** Users sign in with email and password. Unauthenticated users cannot save cases.
- **FR2 Incident analysis.** The system accepts a description of at least 10 characters, a PDF, or both, and returns matching offences.
- **FR3 PDF upload.** The system accepts PDF files up to 10 MB, verifies the PDF signature, and extracts up to 20,000 characters of text.
- **FR4 Offence results.** Each result shows the Act, section, summary, punishment, and flags for punishability, cognizability, bailability, and court consideration.
- **FR5 Filing documents.** Each matched offence lists the documents typically needed and the route for obtaining them.
- **FR6 Step-by-step answer.** The system returns a summary, numbered steps, and the references used.
- **FR7 Saved cases.** Users save an analysed case. Regular users see only their own cases. Administrators see all cases.
- **FR8 Administrator user list.** Administrators see registered users, join date, last activity, and saved-case count.
- **FR9 Multilingual interface.** The interface and offence content can be shown in English, Hindi, Tamil, Bengali, Telugu, and Kannada.
- **FR10 Library browsing.** Users can browse the offence library and the filing-document list.

### 4.2 Non-Functional Requirements

- **NFR1 Accuracy of legal content.** Every library entry must cite its Act and section. Entries that lack a verified limitation period do not state one.
- **NFR2 Security.** Server actions derive the user's identity from the session, not from client input. Saved cases are scoped by owner email.
- **NFR3 Usability.** The main analysis form is a single page with example prompts and a clear submit action.
- **NFR4 Reliability.** If the language-model step fails, the offence results still display.
- **NFR5 Maintainability.** Actions, schema, migrations, and UI components are separated into their own folders.
- **NFR6 Compatibility.** The interface works on current desktop and mobile browsers.

### 4.3 Existing System

- Statute portals publish provision text without mapping user situations to provisions.
- General-purpose chat tools give fluent answers without a verifiable source for each statement.
- Printed legal-aid guides are not searchable and are rarely available in every language.

### 4.4 Limitation of Existing System

- Users must already know which law applies.
- Answers from general tools cannot be checked against a fixed source.
- Regional-language legal content is limited.
- Saved research is usually not tied to a user account.

### 4.5 Proposed System

CrimePulse accepts a plain-language description or PDF, matches it against a curated offence library, shows the matching provisions and filing documents, and provides a step-by-step explanation grounded in that library. It offers the interface in six languages, supports saved cases, and gives administrators an overview of users and cases.

### 4.6 Advantages of the Proposed System

- Each result links to a specific Act and section.
- Users can describe an incident without legal vocabulary.
- Regional-language users can read both the interface and the offence summaries.
- Users can return to their saved cases.
- Administrators can review usage without changing user data.

### 4.7 Feasibility Study

**Technical feasibility.** The system uses established open-source components: React, React Router, TypeScript, Tailwind CSS, PostgreSQL, and Drizzle ORM. PDF text extraction uses the unpdf library. The step-by-step feature uses the Vercel AI SDK with an Anthropic model.

**Economic feasibility.** The core stack is open source. Costs come from hosting, the PostgreSQL database, and language-model API usage, which is charged per request.

**Operational feasibility.** Users need only a browser. Administrators manage access through a configured list of email addresses. Offence content is updated through database migrations.

### 4.8 Use Case

**Actors:** Regular user, Administrator.

**Use case 1: Analyse an incident.** The user signs in, types a description or attaches a PDF, and submits. The system returns matching offences and a step-by-step answer. The user may save the case.

**Use case 2: Review saved cases.** The user opens the cases page and sees only their own saved cases.

**Use case 3: Review users and all cases.** The administrator opens the profile page, reviews the users table, and opens the all-cases view.

**Use case 4: Browse the library.** The user opens the library or filing-document pages to read entries without submitting a description.

---

## Chapter 5: System Design

### 5.1 System Architecture

The system has three layers.

- **Presentation layer.** React components and routes render the sign-in page, the home analysis page, the guided intake page, the profile page, the cases page, the library, and the filing page. Tailwind CSS provides the visual design.
- **Application layer.** Server actions, defined with the Agent-Native framework, handle analysis, step-by-step answers, saving cases, listing cases, listing users, and listing the library. Each action checks the caller's identity on the server.
- **Data layer.** PostgreSQL stores framework tables for users and sessions, the offence library, filing documents, and saved cases. Drizzle ORM defines the schema and runs the migrations.

### 5.2 Data Flow Diagrams

**Level 0.** The user sends a description, an optional PDF, and commands such as analyse, save, or list. The system returns offence matches, a step-by-step answer, saved-case records, and user listings.

**Level 1: Analysis flow.**

1. The browser reads the PDF as base64 and sends it with the description.
2. The analysis action checks the PDF signature, extracts text, and combines it with the description.
3. The action loads all offences and filing documents from the database.
4. Each offence is scored by counting its keywords that appear in the combined text.
5. Offences with a score above zero are sorted by score and limited to five. Filing documents are attached to each match.
6. The browser displays the matches or an empty-result message.

The step-by-step action follows a similar path, but sends the offence library and the question to a language model and returns a validated structure.

### 5.3 UML Diagrams

**Use case diagram.** Actors are the regular user and the administrator. The user is associated with analysis, saving, and viewing own cases. The administrator is associated with viewing all cases and users, in addition to the user actions.

**Class-level structure (main data entities).**

- `User` (framework table): name, email, creation time.
- `Session` (framework table): user reference, last update.
- `Offence`: id, title, act, section, summary, keywords, punishment, and four legal-status flags.
- `FilingDocument`: id, offence reference, name, purpose, filing route.
- `IncidentCase`: id, owner email, description, comma-separated offence IDs, creation time.

**Sequence diagram for analysis.** User → Analysis page → Analysis action → PDF helper (if a PDF is attached) → Database → Analysis action → Analysis page → User.

---

## Chapter 6: Implementation

### 6.1 Technology Stack

- **Language:** TypeScript.
- **Front end:** React, React Router, Tailwind CSS, Tabler icons.
- **Framework:** Agent-Native (`@agent-native/core`), with `defineAction` for server actions and hooks for calling them from the browser.
- **Database:** PostgreSQL, accessed through Drizzle ORM.
- **PDF text extraction:** unpdf.
- **Language model:** Vercel AI SDK with the Anthropic provider.
- **Validation:** Zod.
- **Tooling:** pnpm, Vite-based dev server, TypeScript type checking.

### 6.2 Code Structure

- `actions/`: server actions, including `analyze-incident.ts`, `answer-question.ts`, `save-case.ts`, `list-cases.ts`, `list-users.ts`, `list-offences.ts`, and `list-filing-documents.ts`.
- `app/routes/`: pages, including `_index.tsx` (home analysis page), `guided.tsx`, `profile.tsx`, `cases.tsx`, `library.tsx`, and `filing.tsx`.
- `app/components/`: shared components, including the offence card and the layout.
- `app/lib/`: translations and language helpers.
- `drizzle/`: schema and SQL migrations.
- `server/`: database connection, admin allow-list, and the PDF helper.

### 6.3 Key Algorithms

**Keyword matching.**

1. Combine the lowercased description and extracted PDF text.
2. For each offence, split its comma-separated keyword list and trim each keyword.
3. Score the offence by counting keywords that appear as substrings in the combined text.
4. Keep offences with a score above zero, sort by score in descending order, and keep the top five.

This method is transparent: each match can be explained by the keywords that caused it.

**PDF text extraction.**

1. Decode the base64 content.
2. Check that the first five bytes are the PDF signature.
3. Extract the text of all pages, merged into one string.
4. Limit the text to 20,000 characters.

**Step-by-step answer.**

1. Load all offences and filing documents and format them as a library text.
2. Send the system instructions, the library, and the question to the language model.
3. Require structured output with a summary, between one and ten steps, and a list of references.
4. Return the validated structure to the browser.

### 6.4 Offence Library Mapping

Each offence record maps a set of keywords to an Act and section, a summary, a punishment statement, and four flags: whether the offence is punishable, whether the court can consider it, whether it is cognizable, and whether it is bailable. Filing-document records attach to an offence and describe the document's purpose and where it is obtained. A migration adds the victim's appeal against acquittal under BNSS Section 413 (proviso) as an example of an entry that covers procedure rather than an offence.

### 6.5 Security and Access Control

- Server actions read the caller's email from the request session. Client-supplied identity is not trusted.
- Listing of all cases and users is allowed only for emails in the administrator allow-list, and the check runs on the server.
- Saved cases are stored with the owner's email, and regular users are filtered by it.
- PDF uploads are limited to 10 MB in the browser and checked for the PDF signature on the server.

---

## Chapter 7: Software Testing

### 7.1 Overview

Testing covered type safety, server-side access rules, and browser behaviour. Automated type checking confirms that the code is consistent, but it does not confirm that the user interface behaves correctly. Browser testing is recorded separately.

### 7.2 Scope

- Type checking of the whole application.
- Server actions for analysis, step-by-step answers, saving, listing cases, and listing users.
- Browser checks of the sign-in page, analysis form, PDF attachment, result display, save action, profile page, and language switching.
- Access checks confirming that non-administrators cannot list all cases or users.

### 7.3 Test Plan and Strategy

- **Unit-level checks:** keyword scoring, PDF signature check, and text truncation.
- **Integration checks:** analysis action with database records, save and list actions with the session.
- **System checks:** end-to-end flow from sign-in to saved case.
- **Usability checks:** language switching and result readability.

### 7.4 Test Cases

| ID | Objective | Steps | Input | Expected output | Status |
|----|-----------|-------|-------|-----------------|--------|
| TC01 | Sign-in page loads | Open the application | None | Sign-in page is shown | To be recorded |
| TC02 | Analysis of a theft description | Enter a description of a shop break-in and submit | Description of at least 10 characters | Theft-related offences are listed | To be recorded |
| TC03 | Short input rejected | Enter fewer than 10 characters and no PDF | Short text | Submit is disabled | To be recorded |
| TC04 | Non-PDF upload rejected | Attach a non-PDF file | Text file | Error message is shown | To be recorded |
| TC05 | PDF analysis | Attach a valid PDF containing a complaint | PDF file | Matches are based on the PDF text | To be recorded |
| TC06 | No-match state | Enter an unrelated sentence | Unrelated text | "No matching offence found" message is shown | To be recorded |
| TC07 | Appeal question | Ask about appealing an acquittal | Victim appeal question | Appeal entry is returned | To be recorded |
| TC08 | Step-by-step answer | Submit a question with the language model configured | Procedure question | Numbered steps are shown above the results | To be recorded |
| TC09 | Step-by-step fallback | Submit with no model key | Any question | Offence results still appear with a notice that steps are unavailable | To be recorded |
| TC10 | Save case | Save a result as a signed-in user | Analysed case | Case appears in the user's cases | To be recorded |
| TC11 | Regular user isolation | Sign in as a regular user and open cases | Own and other cases in database | Only own cases are shown | To be recorded |
| TC12 | Administrator view | Sign in as administrator and open all cases | Multiple users' cases | All cases are shown | To be recorded |
| TC13 | Administrator user list | Open the profile page as administrator | Registered users | Users table with saved-case counts is shown | To be recorded |
| TC14 | Language switch | Change language to Hindi | Language selector | Interface labels change | To be recorded |

The status column is to be completed after the tests are run.

---

## Chapter 8: Results and Evaluation

### 8.1 Dataset Used

The offence library is a curated set of entries rather than a machine-learning dataset. Each entry was written from the relevant Act and section. The library is stored in the database and extended through migrations. The current size and coverage of the library should be recorded here before submission: [number of offences], [number of filing-document entries], [Acts covered].

### 8.2 Evaluation Metrics

- **Match relevance.** The proportion of test descriptions for which the expected offence appears among the results. To be measured against a labelled set of [number] descriptions written by the team.
- **No-match rate.** The proportion of unrelated test inputs that correctly return no result.
- **Step quality.** A reviewer's rating of whether steps are correct, ordered, and grounded in the cited references, on a scale of 1 to 5.
- **Response time.** Time from submit to displayed results, measured on the deployed application.

### 8.3 Observations

- Keyword matching is transparent: each result can be traced to the keywords that matched.
- Keyword matching misses descriptions that use words not in the keyword list. Adding synonyms improves recall but can also add false matches.
- The step-by-step feature depends on the offence library. It can explain procedures that the library covers, and it states when it relies on general knowledge.
- Translations of offence content need review by a fluent speaker of each language.

### 8.4 Results

The results section should record the completed test table, the match-relevance and no-match figures from Section 8.2, and the screenshots of the analysis, result, saved-case, and administrator views. These figures are not yet measured and should be filled in after testing.

---

## Chapter 9: Conclusion and Future Work

CrimePulse provides a traceable, multilingual way for users to move from a plain-language incident description to the applicable provisions, the filing documents, and the next steps. The keyword-based matcher keeps results transparent, and the step-by-step feature adds explanation without departing from the library. Administrator views and per-user case records make the application usable for ongoing work.

**Future work**

- Expand the offence library and review every entry against the current text of the Act.
- Replace or supplement keyword matching with semantic search over the library, with the matched keywords still shown.
- Complete the offence and procedure content in all six languages, reviewed by native speakers and legal professionals.
- Add a verified table of limitation periods for each procedure, once sourced.
- Add audit logging for administrator views.
- Add a reviewer workflow so that a legal professional can approve library entries before they are shown.
- Evaluate the system with real users from different language groups.

---

## References

1. Bharatiya Nyaya Sanhita, 2023. Government of India.
2. Bharatiya Nagarik Suraksha Sanhita, 2023. Government of India.
3. Bharatiya Sakshya Adhiniyam, 2023. Government of India.
4. Agent-Native framework documentation. Available in the project repository.
5. Drizzle ORM documentation. https://orm.drizzle.team
6. React Router documentation. https://reactrouter.com
7. Vercel AI SDK documentation. https://ai-sdk.dev
8. unpdf library documentation. Available on the npm registry.
9. PostgreSQL documentation. https://www.postgresql.org/docs/

*Note to the team:* Add full bibliographic details for each reference in the format required by the university, and verify every statute reference against the official gazette text before submission.
