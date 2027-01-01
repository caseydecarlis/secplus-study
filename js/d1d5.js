LESSONS.push(
{ id:'1-1a', o:'1.1', d:1, t:'Core security concepts', v:[M8('the-cia-triad','The CIA triad'),M8('defense-in-depth','Defense in depth'),M8('authentication-authorization-and-accounting','Authentication, authorization and accounting'),M8('non-repudiation','Non-repudiation')],
body:`## The CIA triad
Every control protects at least one of these.
Confidentiality | Only the right people can **see** it. Encryption, access control.
Integrity | It hasn't been **changed**. Hashing, digital signatures.
Availability | It's **there when needed**. Backups, redundancy, patching.

! Ransomware that encrypts files mostly hits **availability**. A changed bank balance hits **integrity**. A leaked list hits **confidentiality**.

## Non-repudiation
Someone **can't deny** having done it. A **digital signature** gives this, because only that person has the private key. A shared password can't.

## AAA
Authentication | **Who are you?** Prove it.
Authorization | **What may you do?**
Accounting | **What did you do?** Logs.

Identification (claiming a name) comes before authentication. People are authenticated with passwords and factors, and **systems** usually with **certificates**.

## Big ideas
- **Least privilege**: the minimum access the job needs.
- **Zero Trust**: never trust by location, always verify.
- **Defense in depth**: several layers, so that one failure isn't the end. The layers should be of different kinds.
- **Separation of duties**: no one person can finish a risky task alone.
- **Gap analysis**: compare where you are with where you want to be, then plan the difference.`,
terms:[['CIA triad','Confidentiality, integrity and availability.'],['Confidentiality','Only authorized people can see the information.'],['Integrity','Information hasn\'t been changed without permission.'],['Availability','Systems and data are there when needed.'],['Non-repudiation','Someone can\'t deny an action. Provided by digital signatures.'],['AAA','Authentication, authorization and accounting.'],['Least privilege','Giving only the access that a job needs.'],['Defense in depth','Using several different layers of protection.'],['Separation of duties','Splitting a risky task so no one person can do it alone.'],['Gap analysis','Comparing the current state with the desired state.']],
q:[['A manager must be unable to deny approving a contract. What provides this?',['A digital signature','A shared password','Full-disk encryption','A load balancer'],'Only the signer holds the private key, which gives non-repudiation.'],
['A user signs in successfully but can\'t open the payroll folder. Which part of AAA is stopping them?',['Authorization','Authentication','Accounting','Identification'],'They proved who they are. Authorization decides what they may open.'],
['One employee creates payments and a different one must approve them. What principle is this?',['Separation of duties','Defense in depth','Non-repudiation','Single sign-on'],'Splitting the task means fraud would need two people.']]},

{ id:'1-1b', o:'1.1', d:1, t:'Security controls: categories and types', v:[M8('security-controls','Security controls')],
body:`Each control has a **category** (what it is) and a **type** (what it does). Questions ask for one or the other, so read carefully.

## Four categories: what is it?
Technical | Done by **technology**. Firewall, encryption, antivirus.
Managerial | **Decisions and paperwork** by leaders. Risk assessments, policies.
Operational | Done by **people** day to day. Training, awareness, log review.
Physical | You can **touch** it. Locks, fences, badge readers.

## Six types: what does it do?
Preventive | **Stops** it. Lock, firewall rule.
Deterrent | **Discourages** it. Warning sign, visible camera.
Detective | **Notices** it. Log review, motion sensor, IDS.
Corrective | **Fixes** it afterward. Restoring a backup.
Compensating | A **stand-in** when the ideal control isn't possible.
Directive | **Tells** people what to do. Policy, "Authorized staff only".

## Compensating controls
Use these when the normal control can't be done. An old machine can't be patched, so you isolate it. A small office can't split duties, so the owner reviews every payment. The key words are "**instead of**", "**can't**" and "**until**".

! A server can't be patched for 60 days, so the team blocks access to it at the firewall. The firewall rule is **technical** by category and **compensating** by type.

## One thing, several types
A camera can **deter** (people see it) and **detect** (it records). Choose the one the question describes. A hidden camera doesn't deter anyone, so it's only detective.`,
terms:[['Technical control','A control carried out by technology, such as a firewall.'],['Managerial control','A control based on leadership decisions, such as risk assessments.'],['Operational control','A control carried out by people, such as training.'],['Physical control','A control you can touch, such as a lock or fence.'],['Preventive control','Stops something from happening.'],['Deterrent control','Discourages someone from trying.'],['Detective control','Notices that something happened.'],['Corrective control','Repairs the damage afterward.'],['Compensating control (type)','Stands in when the ideal control can\'t be used.'],['Directive control','Tells people what they should do.']],
q:[['An old system can\'t support MFA, so access is limited to one monitored workstation. What type of control is that?',['Compensating','Corrective','Deterrent','Directive'],'It stands in for a control that isn\'t possible.'],
['What category does security awareness training belong to?',['Operational','Technical','Managerial','Physical'],'Operational controls are carried out by people.'],
['A sign says "Area under video surveillance", although no cameras work. What type of control is the sign?',['Deterrent','Detective','Corrective','Preventive'],'It can discourage people, but it can\'t detect or stop anything.']]},

{ id:'1-2', o:'1.2', d:1, t:'Change management', v:[M8('change-management','Change management'),M8('technical-change-management','Technical change management')],
body:`Unplanned changes cause outages and open holes. Change management makes sure that someone has thought first.

## The process
Approval | A **change advisory board** (or similar) says yes.
Ownership | Someone is responsible for the change.
Stakeholders | Everyone affected is told.
Impact analysis | What could go wrong, and how badly?
Test results | Proof from a test environment.
Backout plan | **How to undo it.**
Maintenance window | An agreed time with the least disruption.
Standard operating procedure | The written steps.

! "The change failed and the team couldn't return to the old state." What was missing? The **backout plan**.

## Technical effects
- **Allow and deny lists** may need updating.
- **Restricted activities**: do only what was approved. If more is needed, ask again.
- **Downtime**, and **service** or **application restarts**.
- **Dependencies**: other systems that rely on this one.
- **Legacy applications** may break.

## Documentation
Update **diagrams**, **policies** and **procedures** as part of the change, not someday.

**Version control** tracks every version of a file: who changed what and when. You can compare versions and go back.

## Emergency changes
Sometimes a fix can't wait. Use the emergency process: a quick approval, then the full paperwork afterward. It's never "skip the process".`,
terms:[['Change advisory board','The group that reviews and approves changes.'],['Impact analysis','Working out what a change could affect.'],['Backout plan','The steps to undo a change if it fails.'],['Maintenance window','An agreed time for changes, chosen to cause the least disruption.'],['Dependency','A system or part that another one relies on.'],['Version control','Tracking every version of a file so changes can be compared or undone.'],['Standard operating procedure','Written steps for doing a task the same way each time.']],
q:[['An update breaks a server and no one knows how to return to the old version. What was missing?',['A backout plan','A maintenance window','A stakeholder list','A deny list'],'The backout plan describes how to undo a change.'],
['While applying an approved firewall change, an engineer notices another rule to fix. What should they do?',['Submit it as a separate change','Fix it now and mention it later','Fix it if it takes under a minute','Ask a coworker to do it'],'Only approved work is allowed. Anything extra needs its own approval.'],
['Why restart dependent services after a change is a planning concern?',['Other systems may lose service during the restart','Restarting deletes the change record','Restarts always require new certificates','It changes the data owner'],'Dependencies mean one restart can interrupt several systems, so timing and notice matter.']]},

{ id:'1-3a', o:'1.3', d:1, t:'Encryption and key exchange', v:[M8('encrypting-data','Encrypting data'),M8('key-exchange','Key exchange'),M8('obfuscation','Obfuscation')],
body:`## Two kinds of encryption
Symmetric | **One shared key.** Fast. Good for lots of data. Problem: how do you share the key? **AES**.
Asymmetric | **A key pair**: public and private. Slow. Good for sharing keys and signing. **RSA**, **ECC**.

ECC gives the same strength as RSA with much **smaller keys**, so it suits phones and small devices.

## Which key do I use?
Send a secret **to** Bob | Encrypt with **Bob's public** key. Only Bob's private key opens it.
**Prove** it came from me | Sign with **my private** key. Anyone can check with my public key.

! Encrypt uses the **receiver's public** key. Sign uses the **sender's private** key. Most questions here are one of these two.

## Together
HTTPS uses both: asymmetric to agree on a key, then symmetric for the data.
- **Diffie-Hellman** lets two sides create a shared key over an open network.
- **Ephemeral keys (ECDHE)** are new for each session. This gives **perfect forward secrecy**: stealing today's key doesn't open yesterday's traffic.
- **Key length**: longer is stronger with the same algorithm.
- **Key escrow**: a trusted third party holds a copy.

## Where to encrypt
Full-disk | Everything on the drive. Protects a **lost laptop**.
Partition or volume | One section.
File | One file.
Database | The whole database, or one **column** or **record**.
Transport | Data moving, with TLS or a VPN.

## Tools
TPM | A chip in **one computer** that holds its keys.
HSM | A strong device for **many** keys in a data center.
Key management system | Central control of keys.
Secure enclave | A protected area inside a processor.

**Steganography** hides the fact that there's a message at all.`,
terms:[['Symmetric encryption','One shared key both locks and unlocks. Fast. AES is an example.'],['Asymmetric encryption','Uses a public and private key pair. RSA and ECC are examples.'],['AES','The standard symmetric encryption algorithm.'],['ECC','Elliptic curve cryptography. Strong asymmetric encryption with small keys.'],['Diffie-Hellman','Lets two parties create a shared key over an open network.'],['Perfect forward secrecy','Using a new key each session so that one stolen key can\'t open past traffic.'],['Key escrow','A trusted third party holds a copy of the keys.'],['TPM','A chip in one computer that stores its encryption keys.'],['HSM','Hardware security module. Protects and manages many keys.'],['Full-disk encryption','Encrypts the whole drive. Protects data on a lost device.'],['Secure enclave','A protected area in a processor for keys and sensitive work.']],
q:[['Alice wants to send a file that only Bob can read. Which key should she encrypt with?',['Bob\'s public key','Bob\'s private key','Alice\'s private key','Alice\'s public key'],'Only Bob\'s private key can open what his public key locked.'],
['A large database backup must be encrypted quickly. Which should be used?',['AES','RSA','ECC','Diffie-Hellman'],'Symmetric encryption such as AES is much faster for large amounts of data.'],
['A bank needs a dedicated device to protect thousands of keys. Which fits?',['An HSM','A TPM','A key escrow letter','A self-signed certificate'],'A TPM serves one computer. An HSM is built to protect many keys.']]},

{ id:'1-3b', o:'1.3', d:1, t:'Hashing, signatures and certificates', v:[M8('hashing-and-digital-signatures','Hashing and digital signatures'),M8('public-key-infrastructure','Public key infrastructure'),M8('certificates','Certificates')],
body:`## Hashing
A hash turns any input into a **fixed-length fingerprint**. It's **one way**. Change one letter and the whole hash changes. It proves **integrity**, not secrecy.

- Good: **SHA-256**. Broken: **MD5**, **SHA-1**.
- **Salting** adds random data to each password before hashing. Two people with the same password then get different hashes, and **rainbow tables** fail.
- **Key stretching** (bcrypt, PBKDF2) hashes many times to slow down guessing.
- **HMAC** adds a shared key, so it proves the sender too.

## Digital signatures
1. Hash the message.
2. Lock the hash with the sender's **private** key.
3. The receiver unlocks it with the **public** key and compares.

This gives **integrity, authentication and non-repudiation**. It does **not** hide the message.

## Certificates
A certificate ties a **public key to a name**, and a trusted party vouches for it.
CA | Certificate authority. Issues and signs certificates.
Root CA | The top of the chain. Kept **offline**.
Intermediate CA | Does the daily signing, so the root stays safe.
CSR | Certificate signing request. You send your **public** key and name. **The private key never leaves you.**
Self-signed | No CA. Fine for a lab, but browsers warn.
Wildcard | Covers \`*.example.com\`, all names at one level.
SAN | Lists several names in one certificate.

## Is it still good?
CRL | A **list** of revoked certificates you download. Can be out of date.
OCSP | Asks about **one** certificate, live.
OCSP stapling | The **server** brings the proof, which is faster and more private.

! If a private key is stolen, **revoke** the certificate. Waiting for it to expire leaves the door open.

A **blockchain** is a shared public ledger. Each block holds the hash of the one before, so changes show.`,
terms:[['Hash','A fixed-length, one-way fingerprint of data. Proves integrity.'],['Salting','Adding random data to a password before hashing it.'],['Key stretching','Hashing many times to slow down password guessing.'],['Digital signature','A hash locked with the sender\'s private key. Proves who sent it and that it hasn\'t changed.'],['Certificate authority','A trusted organization that issues and signs certificates.'],['CSR','Certificate signing request. Sends your public key and name to a CA.'],['Wildcard certificate','One certificate for all names at one level of a domain.'],['CRL','A downloadable list of revoked certificates.'],['OCSP','Checks live whether one certificate has been revoked.'],['OCSP stapling','The server supplies fresh proof that its certificate is still valid.'],['Root of trust','The starting point that everything else\'s trust is built on, such as a root CA or TPM.'],['Blockchain','A shared ledger where each block includes the hash of the one before.']],
q:[['Two users have the same password but different stored hashes. Why?',['A salt was added to each','The passwords were encrypted with AES','One hash used OCSP','The hashes were stapled'],'Salting adds different random data to each password before hashing.'],
['What does an organization send to a certificate authority to get a certificate?',['A CSR with its public key','Its private key','A CRL','A hash of its root certificate'],'The request holds the public key and identity. The private key is never shared.'],
['A web server\'s private key was stolen. What should be done with its certificate?',['Revoke it and issue a new one','Wait for it to expire','Add a wildcard','Move it to another server'],'Revoking tells everyone not to trust it. Then make a new key pair.']]},

{ id:'5-1', o:'5.1', d:5, t:'Policies, standards and procedures', v:[M7('security-policies','Security policies'),M7('security-standards','Security standards'),M7('security-procedures','Security procedures')],
body:`**Governance** is how an organization sets direction. These documents carry it out, from general to exact.

Policy | **What** we require and why. Approved by leaders. **Must** follow.
Standard | The **specific rule**. "Passwords are at least 15 characters." **Must** follow.
Baseline | The **minimum setup** for a kind of system.
Procedure | **Step by step** how to do it. **Must** follow.
Guideline | **Advice.** Optional.
Runbook or playbook | Steps for a particular event, such as a phishing report.

! "Recommended" means guideline. "Step 1, step 2" means procedure. "Must be AES-256" means standard. "All data must be protected" means policy.

## Policies to know
Acceptable use (AUP) | What staff may do with company technology. Staff sign it.
Information security policy | The main one. Others follow from it.
BYOD | Rules for personal devices.
Incident response | Who does what in an incident.
Business continuity | Keep the business **working**.
Disaster recovery | Bring **IT** back.
Change management | How changes are approved.
Software development life cycle (SDLC) | How software is built safely.

Common **standards** cover passwords, access control, physical security and encryption. Common **procedures** cover onboarding, offboarding and change management.

## What shapes them
Laws and regulations, industry rules, and local, national or global reach.

## Who decides
**Boards** and **committees** set direction. Structure can be **centralized** (one group decides for all) or **decentralized** (each unit decides). Policies are **reviewed and revised** regularly, and after big events.`,
terms:[['Policy','A high-level statement of what must be done, approved by leaders.'],['Standard','A specific required rule, such as a minimum password length.'],['Procedure','Required step-by-step instructions.'],['Guideline','Recommended advice that is not required.'],['Baseline','The minimum secure setup for a type of system.'],['Runbook','Detailed steps for handling a particular task or event.'],['Acceptable use policy','Rules for how staff may use company technology.'],['Governance','How an organization directs and oversees security.'],['BYOD','Bring your own device. Using personal devices for work.'],['SDLC','Software development life cycle. The stages of building software.']],
q:[['A document says "It is recommended that staff lock their screens when leaving their desks." What is it?',['A guideline','A standard','A policy','A procedure'],'"Recommended" means optional, which makes it a guideline.'],
['Which document states that all laptops must use AES-256 disk encryption?',['A standard','A guideline','A charter','A procedure'],'A specific, required technical rule is a standard.'],
['New staff sign a document on what they may do with company computers. Which is it?',['Acceptable use policy','Service level agreement','Disaster recovery plan','Runbook'],'The acceptable use policy sets rules for using company technology.']]},

{ id:'5-2', o:'5.2', d:5, t:'Risk management', v:[M7('risk-management','Risk management'),M7('risk-analysis','Risk analysis'),M7('risk-management-strategies','Risk management strategies'),M7('business-impact-analysis','Business impact analysis')],
body:`## The steps
Identify, assess, analyze, treat, then monitor and report.

Assessments can be **ad hoc**, **one-time**, **recurring** or **continuous**.

## Analysis
Qualitative | **Words**: high, medium, low. Quick, and a matter of opinion.
Quantitative | **Money and numbers.**

## The math
SLE | Single loss expectancy = asset value × exposure factor
ARO | Annualized rate of occurrence: times **per year**
ALE | Annualized loss expectancy = **SLE × ARO**

**Example.** A server is worth $20,000. A flood would destroy half of it, and comes once in ten years.
- SLE = 20,000 × 0.5 = **$10,000**
- ARO = 1 ÷ 10 = **0.1**
- ALE = 10,000 × 0.1 = **$1,000 a year**

So spending $5,000 a year to prevent it isn't worth it.

! Once every ten years is an ARO of **0.1**, not 10.

## Treating risk
Mitigate | Reduce it with controls.
Transfer | Move the cost to someone else. **Insurance.**
Avoid | **Stop doing** the risky thing.
Accept | Live with it. An **exemption** or **exception** records this.

## Words leaders use
Risk appetite | How much risk we're **willing** to take overall: expansionary, conservative or neutral.
Risk tolerance | How far we may **stray** from that.
Risk register | The **list** of risks, owners and status.
Key risk indicator | A number that warns that a risk is growing.
Inherent risk | Before controls.
Residual risk | What's **left** after controls.

## Business impact analysis
A **BIA** finds the most important functions and sets their **RTO** and **RPO**, and uses **MTTR** and **MTBF**.`,
terms:[['SLE','Single loss expectancy. Asset value times exposure factor.'],['ARO','Annualized rate of occurrence. How many times a year it is expected.'],['ALE','Annualized loss expectancy. SLE times ARO.'],['Qualitative analysis','Rating risk in words such as high, medium and low.'],['Quantitative analysis','Rating risk in money and numbers.'],['Risk register','A list of risks with their owners and status.'],['Risk appetite','How much risk an organization is willing to take.'],['Risk transfer','Moving the cost of a risk to someone else, such as an insurer.'],['Risk avoidance','Stopping the activity that causes the risk.'],['Residual risk','The risk left after controls are in place.'],['Business impact analysis','Finds critical functions and how long they can be down.']],
q:[['An asset is worth $50,000, a fire would destroy 40% of it, and fires happen once in 20 years. What is the ALE?',['$1,000','$20,000','$2,500','$400,000'],'SLE is 50,000 × 0.4 = 20,000. ARO is 1 ÷ 20 = 0.05. ALE is 20,000 × 0.05 = 1,000.'],
['A company buys insurance against data breaches. Which treatment is this?',['Transfer','Avoid','Mitigate','Accept'],'Insurance moves the financial cost to the insurer.'],
['After adding a firewall and MFA, some risk remains. What is it called?',['Residual risk','Inherent risk','Risk appetite','Exposure factor'],'Residual risk is what remains after controls.']]},

{ id:'5-3', o:'5.3', d:5, t:'Third-party risk', v:[M7('third-party-risk-assessment','Third-party risk assessment'),M7('agreement-types','Agreement types')],
body:`A supplier's weakness can become yours.

## Choosing one
- **RFP** (request for proposal): asks suppliers to bid and answer your security questions.
- **Due diligence**: check its finances, history, security and legal record **before** signing.
- **Conflict of interest**: is the person choosing linked to the supplier?
- **Questionnaires**, **penetration test results** and **independent assessments**.
- **Right-to-audit clause**: lets **you** inspect them. It must be in the contract.
- **Supply chain analysis**: who do **they** depend on?
- **Vendor lock-in**: how hard is it to leave?
- **Jurisdiction**: which country's laws apply?

## Agreements
SLA | Service level agreement. **Measurable promises**, such as 99.9% uptime, with penalties.
MOU | Memorandum of understanding. **Informal** intent to work together.
MOA | Memorandum of agreement. More formal, sets out each side's duties.
MSA | Master service agreement. **Overall terms** for a long relationship.
SOW or WO | Statement of work or work order. **One job**: tasks, dates and price. Comes under the MSA.
NDA | Non-disclosure agreement. **Keep it secret.**
BPA | Business partners agreement. How partners share profit and duties.

! Uptime numbers mean **SLA**. Overall terms mean **MSA**, and details of one project mean **SOW**. Good intentions mean **MOU**.

## After signing
**Monitor** the supplier: review reports, repeat assessments and check they still meet the terms. When it ends, **offboard** properly: remove their access, and get your data back or proof that it was destroyed.

**Rules of engagement** set what a tester may do, when, and to which systems.`,
terms:[['SLA','Service level agreement. Measurable promises such as uptime.'],['MOU','Memorandum of understanding. An informal statement of intent.'],['MSA','Master service agreement. Overall terms for a long relationship.'],['SOW','Statement of work. The tasks, dates and price for one job.'],['NDA','Non-disclosure agreement. A promise to keep information secret.'],['BPA','Business partners agreement. How partners share profits and duties.'],['Due diligence','Checking a supplier carefully before signing.'],['Right-to-audit clause','A contract term letting you inspect a supplier.'],['Vendor lock-in','Being unable to leave a supplier easily.'],['RFP','Request for proposal. Asks suppliers to bid.'],['Rules of engagement','What testers may do, when, and to which systems.']],
q:[['A contract promises 99.95% uptime with refunds if it is missed. Which document contains this?',['SLA','MOU','NDA','RFP'],'Measurable service promises belong in a service level agreement.'],
['Two companies have an MSA and start a new project. Which document sets its tasks, dates and cost?',['SOW','BPA','MOU','SLA'],'The statement of work covers one job under the master agreement.'],
['A customer wants the legal ability to inspect a supplier\'s security. What should be in the contract?',['A right-to-audit clause','A memorandum of understanding','A geofencing rule','A risk register'],'Without the clause, the supplier could refuse.']]},

{ id:'5-4', o:'5.4', d:5, t:'Compliance and privacy', v:[M7('compliance','Compliance'),M7('privacy','Privacy')],
body:`**Compliance** means following the laws, contracts and rules that apply to you, and being able to **prove** it.

## Showing it
Internal reporting | To your own leaders.
External reporting | To regulators or customers.
Attestation and acknowledgment | Someone **signs** to confirm it's true, or that they read it.
Internal monitoring | Your own checks.
External monitoring | Someone else's checks.
Automation | Tools that check all the time.
Due care | Doing what is **reasonable** every day.
Due diligence | **Looking into** it properly first.

Staff need training that matches their role, and records are the evidence.

## What happens if you don't
Fines, sanctions, loss of **license**, damage to **reputation**, and broken contracts.

## Privacy
**GDPR** covers people in the European Union, wherever the company is. Key ideas:
- **Data subject**: the person.
- **Controller** decides, **processor** acts for it.
- **Right to be forgotten**: a person can ask for their data to be erased.
- **Data inventory**: know what you hold and where.
- **Retention**: don't keep it longer than needed.
- Breaches may have to be reported fast. GDPR gives **72 hours** to tell the regulator.

Others to recognize are **HIPAA** (US health), **PCI DSS** (payment cards, and it's an industry rule, not a law), **SOX** (US public company finances) and **GLBA** (US banks).

## Legal duties
- **Legal hold** beats a deletion schedule. Stop deleting.
- V8 also names **anti-money laundering**, **counter-terrorist financing** and **anti-bribery** rules.

! A customer asks for erasure, but a **legal hold** covers the data. Keep it, and get legal advice.`,
terms:[['Compliance','Following the laws, contracts and rules that apply, and proving it.'],['Attestation','A signed statement that something is true.'],['Due care','Taking reasonable steps every day.'],['GDPR','The European Union\'s data protection law.'],['Right to be forgotten','A person\'s right to have their personal data erased.'],['PCI DSS','Industry security rules for handling payment cards.'],['HIPAA','US law protecting health information.'],['Data inventory','A record of what data you hold and where it is.'],['Sanctions','Penalties for breaking rules, which can include limits on doing business.']],
q:[['A customer in France asks a company to erase all of their personal data. Which right is this?',['Right to be forgotten','Right to audit','Legal hold','Due care'],'GDPR lets people ask for their personal data to be erased, with some exceptions.'],
['A lawsuit begins while old emails are due for automatic deletion. What should the company do?',['Suspend deletion of the relevant emails','Delete them as scheduled','Encrypt them and then delete them','Move them to a public cloud'],'A legal hold overrides the normal retention schedule.'],
['Which set of rules applies to a shop that accepts credit cards?',['PCI DSS','HIPAA','SOX','GLBA'],'PCI DSS is the payment card industry\'s own security standard.']]},

{ id:'5-5', o:'5.5', d:5, t:'Audits, penetration tests and attack models', v:[M7('audits-and-assessments','Audits and assessments'),M7('penetration-tests','Penetration tests'),YT('7GyK3x1Helo','MITRE ATT&CK, Diamond Model or Cyber Kill Chain?')],
body:`## Audits
Internal | Done by your own people. Compliance checks, **audit committee**, **self-assessment**.
External | Done by outsiders. **Regulatory**, **independent third party**. More trusted.

Start by agreeing the **scope**. Auditors gather evidence by **interviews**, **observation**, **document review** and **testing samples**. **Attestation** is the formal statement at the end. A **gap analysis** shows what's missing.

## Penetration tests
A test **exploits** flaws. A scan only finds them. Get **written permission** and rules of engagement first.

Known environment | Full information.
Partially known | Some.
Unknown environment | None. Like a real attacker.

Offensive (red) | Attacks.
Defensive (blue) | Defends.
Integrated (purple) | Both together, sharing what they learn.
Physical | Tests doors, locks and guards.

## Reconnaissance
Passive | **No contact** with the target. Public records, social media.
Active | **Touches** the target. Port scans. It can be noticed.

! Reading job ads is passive. Running a port scan is active.

## Models of attack
MITRE ATT&CK | A big **library of real attacker techniques**, grouped by tactic.
Cyber Kill Chain | **Seven steps in order.** Break one and you stop the attack.
Diamond Model | Links four points: **adversary, capability, infrastructure, victim**.

The kill chain steps are reconnaissance, weaponization, delivery, exploitation, installation, command and control, and actions on objectives.

- "Which techniques do we detect?" is **ATT&CK**.
- "How far did they get?" is the **Kill Chain**.
- "How are these attacks related?" is the **Diamond Model**.

After getting in, testers may try **lateral movement**, **persistence** and **pivoting**. Then they clean up and report.`,
terms:[['MITRE ATT&CK','A library of real attacker tactics and techniques.'],['Cyber Kill Chain','Seven steps of an attack in order, from reconnaissance to actions on objectives.'],['Diamond Model','Describes an attack by adversary, capability, infrastructure and victim.'],['Passive reconnaissance','Gathering information without touching the target.'],['Active reconnaissance','Gathering information by contacting the target, such as port scanning.'],['Known environment test','Testers are given full information.'],['Unknown environment test','Testers start with no information.'],['Red team','Plays the attacker.'],['Blue team','Defends.'],['Purple team','Attackers and defenders working together.'],['Pivoting','Using one compromised system to reach others.']],
q:[['A team wants to compare its detections against a library of known attacker techniques. What should it use?',['MITRE ATT&CK','The Cyber Kill Chain','The Diamond Model','CVSS'],'ATT&CK lists techniques seen in real attacks, so coverage can be mapped.'],
['A tester reads the company\'s job ads and staff profiles online. What is this?',['Passive reconnaissance','Active reconnaissance','Pivoting','Exploitation'],'The target\'s systems are never touched.'],
['Which model describes an attack by adversary, capability, infrastructure and victim?',['Diamond Model','Cyber Kill Chain','Zero Trust model','OSI model'],'Those are the four points of the Diamond Model.']]},

{ id:'5-6', o:'5.6', d:5, t:'Security awareness', v:[M7('security-awareness','Security awareness'),M7('user-training','User training')],
body:`People are targeted most, so training is a real control.

## Kinds of training
New hire | At the start, before access.
Role-based | Fits the job. Finance learns payment fraud, and developers learn safe code.
Recurring | At least yearly, with short reminders.
After an incident | While it's fresh.

It can be given as a class, online lesson, game, poster or **simulated phishing** message.

## Topics
- **Phishing**: how to spot it, and how to **report** it.
- **Business email compromise**: confirm payment changes by **calling a known number**.
- **Passwords** and password managers.
- **Removable media**: don't plug in a USB stick you found.
- **Social engineering** by phone and in person.
- **Insider threat** signs.
- **Operational security**: what not to say in public or online.
- **Remote and hybrid work**: VPN, privacy screens, home Wi-Fi.
- **AI**: what may be typed into a chatbot, and deepfake calls.

## Anomalous behavior
Teach people to notice three kinds.
Risky | Turning off antivirus.
Unexpected | Signing in from a new country.
Unintentional | Emailing the wrong person.

## Measuring it
**Click rate** is how many fell for a test. **Report rate** is how many told you, and it is often the better sign. Track both over time.

! A good program rewards reporting. If people are afraid of blame, they **hide** mistakes, and you find out late.

## If someone clicks
They should report it straight away. They shouldn't delete the message, because the team needs it. Give a short, friendly lesson.`,
terms:[['Simulated phishing','A safe fake phishing message used to train and measure staff.'],['Click rate','The share of people who fell for a phishing test.'],['Report rate','The share of people who reported a phishing test.'],['Operational security','Not giving away details that help an attacker.'],['Role-based training','Training that fits a person\'s job.'],['Unintentional behavior','A security mistake made without meaning to.']],
q:[['An accounts clerk gets an email with new bank details for a supplier. What is the best action?',['Call the supplier on a number already on file','Reply to the email to confirm','Call the number in the email','Pay a small amount first as a test'],'A separate, known contact route can\'t be controlled by the attacker.'],
['Which result best shows that awareness training is working?',['More staff report test phishing messages','Fewer training sessions are held','More emails are deleted','The mail server has less traffic'],'Reporting shows people notice and act, which lets the team respond quickly.'],
['A user realizes they clicked a phishing link. What should they do first?',['Report it immediately','Delete the email','Wait to see if anything happens','Restart the computer'],'Fast reporting lets the team contain it. The message is evidence.']]}
);
