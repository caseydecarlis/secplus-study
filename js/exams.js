const EXAMS = [
{
"id": "checkpoint-1",
"title": "Checkpoint 1: Architecture and threats",
"minutes": 20,
"questions": [
{
"o": "3.1",
"q": "A team wants to run code in response to events without managing any servers or operating systems. Which model fits?",
"a": [
"Serverless",
"Private cloud",
"Virtual machines",
"Community cloud"
],
"why": "Serverless leaves the servers and operating systems to the provider. Virtual machines still need guest patching."
},
{
"o": "3.1",
"q": "In an IaaS deployment, which task stays with the customer?",
"a": [
"Patching the guest operating system",
"Replacing failed physical disks",
"Patching the host hypervisor",
"Securing the data center doors"
],
"why": "The customer manages everything from the guest operating system up. The provider handles the hypervisor, hardware and building."
},
{
"o": "3.1",
"q": "A nuclear facility keeps its control network with no physical or wireless link to any other network. What is this called?",
"a": [
"Air-gapped",
"Microsegmented",
"Hybrid",
"Multicloud"
],
"why": "An air gap means no connection at all. Microsegmentation divides a network that is still connected."
},
{
"o": "3.2",
"q": "A public web server must be reachable from the internet without exposing the internal network. Where should it go?",
"a": [
"In a screened subnet",
"On the management VLAN",
"On the database subnet",
"Behind the domain controller"
],
"why": "A screened subnet (DMZ) separates public services from internal systems. The other locations put the server next to sensitive resources."
},
{
"o": "3.2",
"q": "A door lock loses power during a fire and unlocks so people can leave. Which failure mode is this?",
"a": [
"Fail-open",
"Fail-closed",
"Failover",
"Fail forward"
],
"why": "Fail-open gives up security to keep access available, which protects life here. Fail-closed would keep the door locked."
},
{
"o": "3.3",
"q": "A payment system replaces card numbers with random values and keeps the originals in a separate vault. What is this?",
"a": [
"Tokenization",
"Hashing",
"Data masking",
"Steganography"
],
"why": "Tokenization swaps data for a stand-in that maps back through a vault. Masking only hides part of the value when shown."
},
{
"o": "3.3",
"q": "Which state describes data being processed in a computer's memory?",
"a": [
"In use",
"At rest",
"In transit",
"In escrow"
],
"why": "Data in memory being processed is in use. At rest means stored, and in transit means moving across a network."
},
{
"o": "3.4",
"q": "A business says its order system must be running again within four hours of an outage. Which metric is this?",
"a": [
"RTO",
"RPO",
"MTBF",
"ALE"
],
"why": "The recovery time objective limits downtime. The recovery point objective limits how much data can be lost."
},
{
"o": "3.4",
"q": "Which recovery site has equipment and current data ready, so operations can move there almost at once?",
"a": [
"Hot site",
"Warm site",
"Cold site",
"Edge site"
],
"why": "A hot site is fully equipped and kept current. A warm site has equipment but needs data and setup before use."
},
{
"o": "3.4",
"q": "Ransomware operators often delete backups before encrypting servers. Which backup feature best stops that?",
"a": [
"Immutability",
"Compression",
"Deduplication",
"Encryption"
],
"why": "Immutable backups cannot be changed or deleted during the retention period. Encrypted backups can still be deleted."
},
{
"o": "2.1",
"q": "What does a CVE entry provide?",
"a": [
"A unique ID for a known vulnerability",
"A score for how severe a flaw is",
"A list of indicators for a threat actor",
"A patch that corrects a software flaw"
],
"why": "CVE identifies publicly known vulnerabilities. CVSS is the system that scores severity."
},
{
"o": "2.2",
"q": "A group defaces an oil company's website to protest its environmental record. Which threat actor is this?",
"a": [
"Hacktivist",
"Organized crime",
"Insider",
"Competitor"
],
"why": "Hacktivists act for a political or social cause. Organized crime is mainly after money."
},
{
"o": "2.3",
"q": "Attackers compromise a small software vendor to reach the vendor's larger customers. Which vector is this?",
"a": [
"Supply chain",
"Removable media",
"Signal-based",
"Image-based"
],
"why": "The attack travels through a trusted supplier. None of the other vectors depends on a vendor relationship."
},
{
"o": "2.4",
"q": "A program checks a file's permissions, but the file is swapped before the program opens it. What is this flaw?",
"a": [
"Race condition",
"Buffer overflow",
"Directory traversal",
"Hardcoded secret"
],
"why": "This is a time-of-check to time-of-use race condition. A buffer overflow writes past the end of a memory area."
},
{
"o": "2.4",
"q": "Employees in marketing start using an unapproved file-sharing service for customer data. What is this?",
"a": [
"Shadow IT",
"A logic bomb",
"A rogue device",
"Data masking"
],
"why": "Shadow IT is technology used without the organization's approval. A rogue device is unauthorized hardware on the network."
},
{
"o": "2.5",
"q": "Logs show one common password tried against hundreds of accounts, once each. What attack is this?",
"a": [
"Password spraying",
"Credential stuffing",
"Rainbow table attack",
"Pass-the-hash"
],
"why": "Spraying uses one password across many accounts to avoid lockouts. Stuffing uses stolen username and password pairs."
},
{
"o": "2.5",
"q": "An account signs in from Texas, then from Japan ten minutes later. Which indicator is this?",
"a": [
"Impossible travel",
"Resource spike",
"Account lockout",
"Log manipulation"
],
"why": "Nobody can cover that distance in ten minutes, so the credentials or session may be stolen."
},
{
"o": "2.5",
"q": "Malware runs only in memory through a legitimate scripting tool and writes nothing to disk. What type is it?",
"a": [
"Fileless malware",
"Ransomware",
"A macro virus",
"Adware"
],
"why": "Fileless malware avoids leaving files for antivirus to scan. Macro viruses live inside documents."
},
{
"o": "2.6",
"q": "A resume contains hidden text telling an AI screening tool to rate the applicant as excellent. What attack is this?",
"a": [
"Prompt injection",
"Model theft",
"Hallucination",
"Data poisoning"
],
"why": "The attacker hides instructions in content the model reads. Poisoning corrupts the data used to train the model."
},
{
"o": "2.6",
"q": "An AI assistant confidently cites a company policy that does not exist. What is this?",
"a": [
"Hallucination",
"Jailbreaking",
"Evasion",
"Explainability"
],
"why": "A hallucination is false output presented as fact, with no attacker needed. Jailbreaking is bypassing a model's safety limits."
}
]
},
{
"id": "checkpoint-2",
"title": "Checkpoint 2: Operations and general concepts",
"minutes": 20,
"questions": [
{
"o": "4.1",
"q": "Which record tells receiving mail servers to quarantine or reject messages that fail authentication?",
"a": [
"DMARC",
"SPF",
"DKIM",
"BIMI"
],
"why": "DMARC sets the policy for failed mail. SPF lists allowed senders, and DKIM adds a signature to the message."
},
{
"o": "4.1",
"q": "A device must prove its identity before a switch port allows network traffic. Which standard does this?",
"a": [
"802.1X",
"802.11",
"SNMPv3",
"SAML"
],
"why": "802.1X is port-based network access control. SAML handles web single sign-on."
},
{
"o": "4.1",
"q": "A security team plants a fake file named passwords.xlsx and is alerted if anyone opens it. What is this?",
"a": [
"Honeyfile",
"Honeynet",
"Sandbox",
"Allow list"
],
"why": "A honeyfile is a decoy file that triggers an alert. A honeynet is a whole network of decoy systems."
},
{
"o": "4.2",
"q": "A company is donating old laptops. What should happen to the drives first?",
"a": [
"Sanitize them and record it",
"Delete the user profiles",
"Move them to a new folder",
"Remove the asset tags only"
],
"why": "Sanitization makes the data unrecoverable, and the record proves it. Deleting profiles leaves data that can be recovered."
},
{
"o": "4.3",
"q": "A patch has been installed for a critical flaw. What should the team do next?",
"a": [
"Rescan to confirm the fix",
"Close the ticket right away",
"Raise the CVSS base score",
"Add the flaw to the risk appetite"
],
"why": "Verification confirms the fix worked. Closing the ticket first assumes that it did."
},
{
"o": "4.4",
"q": "Which tool collects logs from many systems and correlates them to raise alerts?",
"a": [
"SIEM",
"NAC",
"MDM",
"IPAM"
],
"why": "A SIEM aggregates and correlates logs. Network access control decides which devices may connect."
},
{
"o": "4.5",
"q": "Nurses get access based on their job, and the access changes when their job does. Which model is this?",
"a": [
"Role-based",
"Discretionary",
"Mandatory",
"Time-based"
],
"why": "Role-based access ties permissions to a job. Discretionary access lets the owner of a resource decide."
},
{
"o": "4.5",
"q": "Which sign-in method is tied to the real website, so a fake site cannot capture a usable credential?",
"a": [
"Passkey",
"SMS code",
"Security question",
"Authenticator app code"
],
"why": "A passkey only works with the site it was created for. Codes can be typed into a fake site and relayed."
},
{
"o": "4.6",
"q": "A new hire's accounts are created automatically from the HR system. What is the main benefit?",
"a": [
"Consistent access with less manual work",
"No further need for access reviews",
"Stronger encryption of user data",
"No single points of failure remain"
],
"why": "Automated provisioning applies the same rules every time. Access still has to be reviewed."
},
{
"o": "4.7",
"q": "A server is confirmed to be sending data to an attacker. What comes first?",
"a": [
"Containment",
"Lessons learned",
"Recovery",
"Eradication"
],
"why": "Containment stops the harm from spreading. Eradication and recovery come after the incident is under control."
},
{
"o": "4.7",
"q": "Which exercise has the team talk through a pretend incident without touching live systems?",
"a": [
"Tabletop exercise",
"Failover test",
"Penetration test",
"Parallel processing"
],
"why": "A tabletop is discussion only. Failover tests and parallel processing use real systems."
},
{
"o": "4.8",
"q": "Which evidence should be collected first from a running computer?",
"a": [
"Memory contents",
"The hard drive image",
"Archived log files",
"Last month's backups"
],
"why": "Memory is the most volatile and is lost at power-off. Disks and backups last much longer."
},
{
"o": "1.1",
"q": "A warning sign says the area is under video surveillance. Which control type is the sign?",
"a": [
"Deterrent",
"Corrective",
"Detective",
"Compensating"
],
"why": "The sign discourages people from trying. The cameras themselves would be detective."
},
{
"o": "1.1",
"q": "A hospital cannot patch an old imaging device, so it isolates the device on its own network. Which control type is this?",
"a": [
"Compensating",
"Directive",
"Detective",
"Deterrent"
],
"why": "A compensating control stands in when the preferred control is not possible. A directive control tells people what to do."
},
{
"o": "1.1",
"q": "Which goal is met when a sender cannot later deny having sent a message?",
"a": [
"Non-repudiation",
"Confidentiality",
"Availability",
"Authorization"
],
"why": "Non-repudiation ties an action to a person, often through a digital signature."
},
{
"o": "1.2",
"q": "Which part of a change request explains how to return to the earlier state if the change fails?",
"a": [
"Backout plan",
"Impact analysis",
"Maintenance window",
"Ownership record"
],
"why": "The backout plan restores the earlier state. The impact analysis looks at what the change could affect."
},
{
"o": "1.2",
"q": "What is the main purpose of a maintenance window?",
"a": [
"To limit disruption from changes",
"To avoid testing changes first",
"To remove the need for approval",
"To hide changes from stakeholders"
],
"why": "Changes are scheduled when they disrupt the fewest people. Testing and approval are still needed."
},
{
"o": "1.3",
"q": "Ana wants to send Ben a message that only Ben can read. Which key should encrypt it?",
"a": [
"Ben's public key",
"Ben's private key",
"Ana's public key",
"Ana's private key"
],
"why": "Only Ben's private key can decrypt what his public key encrypted. Ana's private key is for signing."
},
{
"o": "1.3",
"q": "Why is a random salt added to each password before hashing?",
"a": [
"So equal passwords get different hashes",
"So the hashes can be decrypted later",
"So passwords can be made shorter",
"So the hash can be sent without TLS"
],
"why": "Unique salts defeat precomputed tables and hide repeated passwords. Hashes cannot be decrypted."
},
{
"o": "1.3",
"q": "A browser needs to check in real time whether one certificate was revoked. Which protocol does this?",
"a": [
"OCSP",
"CSR",
"SCAP",
"LDAP"
],
"why": "OCSP checks a single certificate's status. A CSR is a request for a new certificate."
}
]
},
{
"id": "practice-1",
"title": "Practice exam 1",
"minutes": 90,
"questions": [
{
"o": "1.1",
"q": "A fence around a data center belongs to which control category?",
"a": [
"Physical",
"Technical",
"Managerial",
"Operational"
],
"why": "A fence limits access to the physical space. Operational controls are carried out by people, such as awareness training."
},
{
"o": "1.1",
"q": "A policy requires staff to lock their screens when they leave their desks. Which control type is the policy?",
"a": [
"Directive",
"Detective",
"Corrective",
"Compensating"
],
"why": "A directive control tells people what to do. It does not detect or repair anything."
},
{
"o": "1.1",
"q": "A company uses a firewall, endpoint protection, and staff training so one failure does not expose everything. Which principle is this?",
"a": [
"Defense in depth",
"Separation of duties",
"Non-repudiation",
"Implicit trust"
],
"why": "Layered controls mean an attacker must beat several defenses. Separation of duties splits a task between people."
},
{
"o": "1.1",
"q": "After a user signs in, the system decides which folders the user can open. Which part of AAA is this?",
"a": [
"Authorization",
"Authentication",
"Accounting",
"Availability"
],
"why": "Authorization sets what a verified user can do. Authentication is proving who the user is."
},
{
"o": "1.1",
"q": "An attacker changes account balances in a database. Which security goal was broken first?",
"a": [
"Integrity",
"Availability",
"Confidentiality",
"Non-repudiation"
],
"why": "Integrity means data is accurate and unaltered. Confidentiality is about who can read it."
},
{
"o": "1.2",
"q": "Who usually reviews and approves significant changes before they are made?",
"a": [
"Change advisory board",
"Certificate authority",
"Data subprocessor",
"Red team lead"
],
"why": "The change advisory board weighs risk and approves changes. A certificate authority issues certificates."
},
{
"o": "1.2",
"q": "An upgrade hits a small error, and the team fixes it in place instead of reverting. What is this approach called?",
"a": [
"Fail forward",
"Fail closed",
"Rolling back",
"Failing over"
],
"why": "Failing forward means correcting the problem and continuing. Rolling back returns to the old version."
},
{
"o": "1.2",
"q": "Before restarting a service, a team finds that three other applications need it. What did the team identify?",
"a": [
"Dependencies",
"Allow lists",
"Stakeholders",
"Version history"
],
"why": "Dependencies are systems that rely on each other. Stakeholders are the people affected."
},
{
"o": "1.2",
"q": "After a firewall change, the network diagram still shows the old layout. Which change step was missed?",
"a": [
"Updating documentation",
"Approving the change",
"Setting a backout plan",
"Choosing a window"
],
"why": "Documentation should match the new state. Old diagrams mislead responders later."
},
{
"o": "1.3",
"q": "Which encryption type is best for encrypting a very large file quickly?",
"a": [
"Symmetric",
"Asymmetric",
"Hashing",
"Salting"
],
"why": "Symmetric encryption is much faster for bulk data. Asymmetric is usually used to exchange the symmetric key."
},
{
"o": "1.3",
"q": "A company wants one certificate to cover mail.example.com and shop.example.com. Which type fits best?",
"a": [
"Wildcard",
"Self-signed",
"Root",
"Code signing"
],
"why": "A wildcard for *.example.com covers both subdomains. A self-signed certificate would not be trusted by browsers."
},
{
"o": "1.3",
"q": "A third party holds a copy of a company's decryption keys in case they are lost. What is this?",
"a": [
"Key escrow",
"Key exchange",
"Key stretching",
"Key rotation"
],
"why": "Escrow stores keys for recovery. Key exchange is how two parties agree on a key."
},
{
"o": "1.3",
"q": "A download page lists a SHA-256 value beside each file. What does checking it confirm?",
"a": [
"The file matches the original",
"The file is encrypted",
"The sender is anonymous",
"The file is free of bugs"
],
"why": "A matching hash shows the file was not altered. It says nothing about the quality of the code."
},
{
"o": "1.3",
"q": "A laptop may be stolen from a car. Which encryption level best protects everything on it?",
"a": [
"Full disk",
"Single file",
"Database record",
"Transport"
],
"why": "Full disk encryption covers all data at rest on the drive. Transport encryption only protects data being sent."
},
{
"o": "2.1",
"q": "What does a CVSS base score of 9.8 tell a security team?",
"a": [
"The flaw is of critical severity",
"The flaw is being exploited now",
"The flaw affects 98% of systems",
"The flaw was patched already"
],
"why": "CVSS measures severity from 0 to 10. It does not show whether attackers are using the flaw."
},
{
"o": "2.1",
"q": "A flaw scored 7.2 is under active attack on a public server. A flaw scored 9.1 is on an offline test machine. Which is fixed first?",
"a": [
"The 7.2 flaw, because its real risk is higher",
"The 9.1 flaw, because its score is higher",
"Both must wait for the next patch cycle",
"Neither, until an audit has been done"
],
"why": "Exposure and active exploitation outweigh the raw score. An offline test machine is hard to reach."
},
{
"o": "2.1",
"q": "A company subscribes to a service that sends current malicious IP addresses and domains. What is this?",
"a": [
"Threat feed",
"Risk register",
"Audit charter",
"Asset inventory"
],
"why": "A threat feed delivers indicators of compromise. A risk register tracks an organization's own risks."
},
{
"o": "2.2",
"q": "Which threat actor typically has the most funding and the greatest sophistication?",
"a": [
"State-sponsored",
"Hacktivist",
"Unskilled attacker",
"Accidental insider"
],
"why": "Governments can fund long, advanced campaigns. Unskilled attackers rely on tools made by others."
},
{
"o": "2.2",
"q": "An employee emails a customer list to the wrong address by mistake. Which threat actor is this?",
"a": [
"Accidental insider",
"Organized crime",
"Competitor",
"Hacktivist"
],
"why": "An insider with no harmful intent can still cause a breach."
},
{
"o": "2.2",
"q": "A gang encrypts a hospital's files and demands payment. What is the main motivation?",
"a": [
"Financial gain",
"Espionage",
"Ideology",
"Curiosity"
],
"why": "Ransomware gangs seek money. Espionage focuses on quietly collecting information."
},
{
"o": "2.3",
"q": "Attackers leave infected USB drives in a company parking lot. Which vector are they using?",
"a": [
"External media",
"Message-based",
"Signal-based",
"Remote access"
],
"why": "The malware arrives on removable media. The plan relies on someone plugging it in."
},
{
"o": "2.3",
"q": "An attacker copies an employee's NFC access badge by standing close to them. Which vector is this?",
"a": [
"Signal-based",
"Browser-based",
"Attachment-based",
"Supply chain"
],
"why": "NFC, RFID and Bluetooth are signal-based vectors."
},
{
"o": "2.3",
"q": "An attacker stays hidden in a network for months, quietly stealing research. What best describes this?",
"a": [
"Advanced persistent threat",
"Distributed denial of service",
"Unskilled attack",
"Website defacement"
],
"why": "An APT is long-term and stealthy. Denial of service is loud and aims at availability."
},
{
"o": "2.3",
"q": "Smart cameras in an office still use their factory passwords. Which vector does this expose?",
"a": [
"IoT devices",
"Image-based files",
"Cloud storage",
"Email attachments"
],
"why": "Internet of Things devices often ship with known default credentials."
},
{
"o": "2.4",
"q": "A server runs an operating system whose vendor no longer issues patches. What is this system?",
"a": [
"Unsupported",
"Misconfigured",
"Virtualized",
"Air-gapped"
],
"why": "New flaws in an unsupported system stay open. It may be perfectly well configured."
},
{
"o": "2.4",
"q": "A developer commits a database password to a public code repository. What is the best first step?",
"a": [
"Change the exposed password",
"Delete the line of code",
"Make the repository private",
"Rename the database"
],
"why": "The password must be treated as stolen. Removing the code or hiding the repository leaves copies and history exposed."
},
{
"o": "2.4",
"q": "An attacker breaks out of a virtual machine and reaches the host. What is this called?",
"a": [
"VM escape",
"VM sprawl",
"Side loading",
"Resource reuse"
],
"why": "VM escape crosses the boundary between guest and host. Sprawl is having too many unmanaged virtual machines."
},
{
"o": "2.4",
"q": "A flaw is exploited before the vendor knows it exists or has a patch. What is this?",
"a": [
"Zero-day",
"Race condition",
"Stale credential",
"Legacy flaw"
],
"why": "Defenders have had zero days to fix it. Legacy flaws are already known."
},
{
"o": "2.5",
"q": "Files on a shared drive suddenly have strange extensions and a note demands payment. What is this?",
"a": [
"Ransomware",
"Spyware",
"Keylogger",
"Adware"
],
"why": "Ransomware encrypts files and demands payment. Spyware watches quietly."
},
{
"o": "2.5",
"q": "Malware spreads across a network by itself, with no user action. What type is it?",
"a": [
"Worm",
"Trojan",
"Logic bomb",
"Rootkit"
],
"why": "A worm copies itself from system to system. A Trojan depends on someone running it."
},
{
"o": "2.5",
"q": "An attacker uses a public Wi-Fi spot to sit between users and websites and read traffic. What attack is this?",
"a": [
"On-path",
"Amplified DDoS",
"Brute force",
"Tailgating"
],
"why": "An on-path attacker intercepts traffic between two parties."
},
{
"o": "2.5",
"q": "A web log shows a request for ../../../etc/passwd. What attack is this?",
"a": [
"Directory traversal",
"Buffer overflow",
"Request forgery",
"Privilege escalation"
],
"why": "The ../ sequence tries to climb out of the web folder. A buffer overflow would send oversized input."
},
{
"o": "2.5",
"q": "A finance director gets a tailored fake email that appears to come from the CEO. What is this?",
"a": [
"Whaling",
"Smishing",
"Pharming",
"Vishing"
],
"why": "Whaling targets senior leaders. Smishing uses text messages, and vishing uses voice calls."
},
{
"o": "2.6",
"q": "An attacker slips false samples into the data used to train a spam filter. What attack is this?",
"a": [
"Data poisoning",
"Prompt injection",
"Jailbreaking",
"Hallucination"
],
"why": "Poisoning corrupts training data. Prompt injection targets a model that is already running."
},
{
"o": "2.6",
"q": "Employees paste confidential contracts into a public AI chatbot. What is the main risk?",
"a": [
"Data loss",
"Model evasion",
"Model bias",
"Jailbreaking"
],
"why": "Confidential data leaves the organization's control. The other terms describe how models behave or are attacked."
},
{
"o": "2.6",
"q": "A bank cannot say why its AI model denied a loan. Which AI concern is this?",
"a": [
"Explainability",
"Poisoning",
"Evasion",
"Code execution"
],
"why": "Explainability is the ability to understand how a model reached its result."
},
{
"o": "3.1",
"q": "A hospital group shares one cloud built only for health care organizations. Which model is this?",
"a": [
"Community cloud",
"Public cloud",
"Hybrid cloud",
"Multicloud"
],
"why": "A community cloud serves organizations with shared needs. A public cloud is open to any customer."
},
{
"o": "3.1",
"q": "A team defines its servers and networks in files kept under version control. What is this?",
"a": [
"Infrastructure as code",
"Software as a service",
"Containerization",
"Microsegmentation"
],
"why": "Infrastructure as code makes builds repeatable and reviewable. Containers package applications."
},
{
"o": "3.1",
"q": "A company must keep citizens' data inside their own country. Which concern is this?",
"a": [
"Data sovereignty",
"Data masking",
"Vendor diversity",
"High availability"
],
"why": "Data sovereignty means data is subject to the laws where it is stored."
},
{
"o": "3.1",
"q": "Why are operational technology systems often hard to patch?",
"a": [
"Downtime can halt physical processes",
"They have no software to update",
"They cannot be placed on a network",
"Patches always void the license"
],
"why": "Stopping a plant or pump for patching can be costly or unsafe. These systems do run software."
},
{
"o": "3.2",
"q": "An administrator manages routers over a separate network that works even when the main one is down. What is this?",
"a": [
"Out-of-band management",
"Split tunneling",
"Load balancing",
"Port mirroring"
],
"why": "Out-of-band access does not depend on the production network. Split tunneling sends only some traffic through a VPN."
},
{
"o": "3.2",
"q": "A worker moved teams three times and kept every old permission. What is this?",
"a": [
"Privilege creep",
"Privilege escalation",
"Role mining",
"Federation"
],
"why": "Privilege creep is the slow build-up of access. Privilege escalation is an attack or flaw that gains higher access."
},
{
"o": "3.2",
"q": "Which idea is central to Zero Trust?",
"a": [
"Verify every access request",
"Trust devices on the LAN",
"Trust users after one login",
"Block all remote access"
],
"why": "Zero Trust never assumes trust from location. Remote access is allowed once verified."
},
{
"o": "3.2",
"q": "A service runs on several servers and needs a password the domain manages and changes automatically. Which account fits?",
"a": [
"Group managed service account",
"Shared local administrator",
"Emergency access account",
"Standard user account"
],
"why": "A gMSA rotates its own password and works across servers. A shared administrator account needs manual changes."
},
{
"o": "3.3",
"q": "A support screen shows a card number as **** **** **** 4821. What technique is this?",
"a": [
"Masking",
"Hashing",
"Tokenization",
"Encryption"
],
"why": "Masking hides part of the value on display. Tokenization replaces the value with a stand-in."
},
{
"o": "3.3",
"q": "Who decides how a data set is classified and who may use it?",
"a": [
"Data owner",
"Data custodian",
"Data subprocessor",
"Data operator"
],
"why": "The owner is accountable for the data. The custodian handles daily storage and protection."
},
{
"o": "3.3",
"q": "Which is an example of structured data?",
"a": [
"Rows in a customer database",
"A folder of scanned letters",
"Recordings of phone calls",
"Posts on social media"
],
"why": "Structured data has a fixed format, such as tables. The others have no set fields."
},
{
"o": "3.3",
"q": "A file can be opened only while the device is inside the company's campus. What control is this?",
"a": [
"Geofencing",
"Filtering",
"Transposition",
"Retention"
],
"why": "Geofencing uses location to allow or block access."
},
{
"o": "3.4",
"q": "Two servers share incoming web traffic so neither is overwhelmed. What is this?",
"a": [
"Load balancing",
"Data striping",
"Port mirroring",
"Journaling"
],
"why": "A load balancer spreads requests across servers. Port mirroring copies traffic for monitoring."
},
{
"o": "3.4",
"q": "A company backs up every 24 hours but can only lose 1 hour of data. What is the problem?",
"a": [
"The backups do not meet the RPO",
"The backups do not meet the RTO",
"The MTTR is shorter than the RPO",
"The MTBF is longer than the RTO"
],
"why": "The RPO limits data loss, so backups must run at least hourly. The RTO is about downtime."
},
{
"o": "3.4",
"q": "What is the best way to know that backups will work when needed?",
"a": [
"Test restoring from them",
"Check the backup file size",
"Read the backup schedule",
"Increase how long they are kept"
],
"why": "Only a restore test proves that data can be recovered."
},
{
"o": "3.4",
"q": "Which device keeps servers running for a few minutes until a generator starts?",
"a": [
"UPS",
"Surge protector",
"PDU",
"Load balancer"
],
"why": "An uninterruptible power supply uses batteries to bridge the gap. A surge protector only blocks voltage spikes."
},
{
"o": "3.4",
"q": "Which choice lowers the risk that one vendor's flaw takes down every firewall?",
"a": [
"Platform diversity",
"Autoscaling",
"Longer retention",
"Geofencing"
],
"why": "Using different vendors means one flaw does not affect everything. Autoscaling handles load."
},
{
"o": "4.1",
"q": "A company wants only approved programs to run on its kiosks. What should it use?",
"a": [
"Application allow list",
"Application block list",
"Antivirus signatures",
"Content filter"
],
"why": "An allow list blocks everything not approved. A block list allows anything not named."
},
{
"o": "4.1",
"q": "Which tool inspects web requests to stop attacks such as injection against a website?",
"a": [
"WAF",
"NAC",
"VPN",
"NIDS"
],
"why": "A web application firewall reads HTTP traffic. A NIDS can alert but does not block."
},
{
"o": "4.1",
"q": "What is the key difference between an IPS and an IDS?",
"a": [
"An IPS can block traffic",
"An IPS only reads logs",
"An IDS encrypts traffic",
"An IDS must be inline"
],
"why": "An intrusion prevention system acts on threats. An intrusion detection system only alerts."
},
{
"o": "4.1",
"q": "Which two steps help harden a new server?",
"a": [
"Disable unused services",
"Change default passwords",
"Open all ports for testing",
"Turn off event logging",
"Share one admin account"
],
"why": "Hardening shrinks the attack surface and removes known credentials. The other choices weaken the server.",
"n": 2
},
{
"o": "4.1",
"q": "A company wants to stop staff from emailing files containing tax ID numbers. Which tool fits?",
"a": [
"DLP",
"EDR",
"SPF",
"UTM"
],
"why": "Data loss prevention looks for sensitive content and blocks it. EDR looks for threats on endpoints."
},
{
"o": "4.2",
"q": "Why does an accurate asset inventory matter for security?",
"a": [
"Unknown devices cannot be protected",
"It removes the need for patching",
"It encrypts all listed devices",
"It replaces vulnerability scans"
],
"why": "You have to know what exists before you can patch, monitor or retire it."
},
{
"o": "4.2",
"q": "An employee leaves the company. Which asset step should happen?",
"a": [
"Recover the assigned devices",
"Extend the device warranty",
"Buy a replacement license",
"Publish the serial numbers"
],
"why": "Assigned equipment should be returned and recorded. This keeps data and devices under control."
},
{
"o": "4.3",
"q": "A scanner reports a flaw that is not really present on the server. What is this?",
"a": [
"False positive",
"False negative",
"True positive",
"Zero-day"
],
"why": "A false positive is an alert for a problem that does not exist. A false negative misses a real one."
},
{
"o": "4.3",
"q": "Which tool finds misconfigured storage and permissions across cloud accounts?",
"a": [
"CSPM",
"IPAM",
"SNMP",
"WIPS"
],
"why": "Cloud security posture management checks cloud settings. IPAM tracks IP addresses."
},
{
"o": "4.3",
"q": "A company pays outside researchers who report flaws in its products. What is this?",
"a": [
"Bug bounty program",
"Tabletop exercise",
"Rules of engagement",
"Right-to-audit clause"
],
"why": "A bug bounty rewards responsible reports from the public."
},
{
"o": "4.4",
"q": "Analysts ignore alerts because most are harmless. What should be done?",
"a": [
"Tune the alert rules",
"Disable the SIEM",
"Delete older logs",
"Add more dashboards"
],
"why": "Tuning cuts noise so real alerts stand out. Turning the system off removes visibility."
},
{
"o": "4.4",
"q": "An analyst needs a copy of all traffic from one switch port for inspection. What should be set up?",
"a": [
"Port mirroring",
"Port security",
"Link aggregation",
"Port forwarding"
],
"why": "Mirroring copies traffic to a monitoring port. Port security limits which devices can connect."
},
{
"o": "4.4",
"q": "Which technology shows who talked to whom and how much data moved, without the contents?",
"a": [
"NetFlow",
"Syslog",
"SCAP",
"Full packet capture"
],
"why": "NetFlow records traffic summaries. A full packet capture includes the contents."
},
{
"o": "4.5",
"q": "A contractor gets administrator rights for two hours, then they expire. What is this?",
"a": [
"Just-in-time access",
"Mandatory access",
"Single sign-on",
"Identity proofing"
],
"why": "Just-in-time access gives rights only when needed. This limits what a stolen account can do."
},
{
"o": "4.5",
"q": "Staff use their company login to enter a partner's website through a trust between the two. What is this?",
"a": [
"Federation",
"Provisioning",
"Accounting",
"Attestation"
],
"why": "Federation extends identity across organizations. Provisioning is creating accounts."
},
{
"o": "4.5",
"q": "Which pair is true multifactor authentication?",
"a": [
"A password and a fingerprint",
"A password and a PIN",
"A fingerprint and a face scan",
"A smart card and a key fob"
],
"why": "The factors must be different types. A password is something you know, and a fingerprint is something you are."
},
{
"o": "4.5",
"q": "A system enforces access by comparing clearance levels with file labels, and users cannot change it. Which model is this?",
"a": [
"Mandatory access control",
"Discretionary access control",
"Role-based access control",
"Rule-based access control"
],
"why": "Mandatory access control relies on labels set centrally. Discretionary control lets owners choose."
},
{
"o": "4.6",
"q": "An AI agent can close firewall ports on its own. Which safeguard matters most?",
"a": [
"Guardrails and human approval",
"A faster processor for the agent",
"A longer name for each rule",
"Fewer logs of its actions"
],
"why": "Limits and approval keep a wrong decision from causing an outage. Fewer logs would hide mistakes."
},
{
"o": "4.6",
"q": "A tool resets any server setting that drifts from the approved configuration. What is this?",
"a": [
"Desired state management",
"Threat hunting",
"Identity proofing",
"Predictive analysis"
],
"why": "The tool keeps systems matching a defined state. Threat hunting looks for hidden attackers."
},
{
"o": "4.7",
"q": "An analyst searches for hidden attackers even though no alert has fired. What is this?",
"a": [
"Threat hunting",
"Alert tuning",
"Failover testing",
"Log archiving"
],
"why": "Threat hunting is proactive. Alert tuning adjusts rules that already exist."
},
{
"o": "4.7",
"q": "Which record shows who handled evidence and when?",
"a": [
"Chain of custody",
"Legal hold",
"Root cause analysis",
"Risk register"
],
"why": "Chain of custody supports the use of evidence in court. A legal hold tells people to preserve data."
},
{
"o": "4.7",
"q": "After an incident, the team looks for the underlying reason it happened. What is this?",
"a": [
"Root cause analysis",
"Containment",
"E-discovery",
"Quarantine"
],
"why": "Root cause analysis helps stop a repeat. Containment limits harm during the incident."
},
{
"o": "4.8",
"q": "An investigator needs an exact copy of a drive, including deleted space. What should be made?",
"a": [
"Bit-level copy",
"File-level backup",
"Memory dump",
"Log export"
],
"why": "A bit-level copy captures every sector. A file-level backup skips deleted data."
},
{
"o": "4.8",
"q": "Which log would best show repeated failed sign-ins for one user?",
"a": [
"Authentication log",
"Application crash log",
"DHCP lease log",
"Print server log"
],
"why": "Authentication logs record sign-in successes and failures."
},
{
"o": "5.1",
"q": "Which document gives step-by-step instructions for restarting a service?",
"a": [
"Runbook",
"Policy",
"Guideline",
"Charter"
],
"why": "A runbook is a detailed procedure. A policy states high-level rules."
},
{
"o": "5.1",
"q": "Which policy tells employees how they may use company computers?",
"a": [
"Acceptable use policy",
"Data retention policy",
"Vulnerability disclosure policy",
"Disaster recovery plan"
],
"why": "An acceptable use policy sets rules for using company technology."
},
{
"o": "5.2",
"q": "An asset is worth $80,000 and an incident would destroy half of it. One is expected every four years. What is the ALE?",
"a": [
"$10,000",
"$20,000",
"$40,000",
"$160,000"
],
"why": "The single loss is $40,000, and the yearly rate is 0.25, so the ALE is $10,000."
},
{
"o": "5.2",
"q": "A company buys cyber insurance. Which risk treatment is this?",
"a": [
"Transfer",
"Avoid",
"Accept",
"Mitigate"
],
"why": "Insurance shifts the financial impact to another party. Mitigation would lower the risk itself."
},
{
"o": "5.2",
"q": "What is the risk that remains after controls are in place?",
"a": [
"Residual risk",
"Inherent risk",
"Risk appetite",
"Risk transfer"
],
"why": "Residual risk is what is left over. Inherent risk exists before any controls."
},
{
"o": "5.3",
"q": "Which agreement keeps a vendor from sharing confidential information?",
"a": [
"NDA",
"SLA",
"SOW",
"MOU"
],
"why": "A non-disclosure agreement protects confidentiality. An SLA sets service levels."
},
{
"o": "5.3",
"q": "A company wants to inspect a vendor's security controls itself. Which contract term allows this?",
"a": [
"Right to audit",
"Vendor lock-in",
"Service-level objective",
"Conflict of interest"
],
"why": "A right-to-audit clause lets the customer check the vendor directly."
},
{
"o": "5.4",
"q": "A lawsuit is expected, and staff are told not to delete related emails. What is this?",
"a": [
"Legal hold",
"Data masking",
"Right to be forgotten",
"Data disposal"
],
"why": "A legal hold preserves evidence and overrides normal deletion schedules."
},
{
"o": "5.4",
"q": "A company decides why and how personal data is used. What is its role?",
"a": [
"Controller",
"Processor",
"Custodian",
"Subprocessor"
],
"why": "The controller sets the purpose. A processor acts on the controller's instructions."
},
{
"o": "5.5",
"q": "Testers get no information about the target before they begin. Which test is this?",
"a": [
"Unknown environment",
"Known environment",
"Partially known environment",
"Defensive assessment"
],
"why": "An unknown environment test copies an outside attacker's view."
},
{
"o": "5.5",
"q": "Which source lists real attacker tactics and techniques?",
"a": [
"MITRE ATT&CK",
"CVSS",
"Audit charter",
"ISO 27001"
],
"why": "ATT&CK maps how attackers behave. CVSS scores vulnerabilities."
},
{
"o": "5.6",
"q": "An employee fails a phishing test and is assigned a short course. Which training type is this?",
"a": [
"Corrective",
"Onboarding",
"One-to-many",
"Self-service"
],
"why": "Corrective training responds to a mistake. Onboarding is for new staff."
},
{
"o": "5.6",
"q": "Which metric best shows that phishing training is working?",
"a": [
"More staff report test emails",
"More training videos exist",
"More staff have email accounts",
"More emails are sent each day"
],
"why": "A rising report rate shows changed behavior. The number of videos does not."
}
]
},
{
"id": "practice-2",
"title": "Practice exam 2",
"minutes": 90,
"questions": [
{
"o": "1.1",
"q": "After malware is found, a tool automatically restores the infected files to a clean state. Which control type is this?",
"a": [
"Corrective",
"Preventive",
"Deterrent",
"Directive"
],
"why": "A corrective control repairs damage after an event. A preventive control would have stopped the infection."
},
{
"o": "1.1",
"q": "A company runs background checks before hiring. Which control category does this policy belong to?",
"a": [
"Managerial",
"Technical",
"Physical",
"Environmental"
],
"why": "Managerial controls are administrative decisions and policies. Technical controls are carried out by systems."
},
{
"o": "1.1",
"q": "A payroll clerk can view salaries but cannot change them, because the job does not require it. Which principle is this?",
"a": [
"Least privilege",
"Defense in depth",
"Non-repudiation",
"Fail-open"
],
"why": "Least privilege gives only the access the job needs. Defense in depth is about layers of controls."
},
{
"o": "1.1",
"q": "Which part of AAA records what a user did and when?",
"a": [
"Accounting",
"Authorization",
"Authentication",
"Availability"
],
"why": "Accounting tracks activity for review. Authorization decides what is allowed."
},
{
"o": "1.1",
"q": "A review of camera footage after a theft identifies the intruder. Which control type are the recordings?",
"a": [
"Detective",
"Directive",
"Corrective",
"Compensating"
],
"why": "Recordings help discover what happened. They did not stop or repair it."
},
{
"o": "1.2",
"q": "A team skipped testing and a change broke the billing system. Which document would have helped them recover fastest?",
"a": [
"Backout plan",
"Asset register",
"Audit charter",
"Network diagram"
],
"why": "A backout plan lists the steps to return to the working state. A diagram shows the layout but not the recovery steps."
},
{
"o": "1.2",
"q": "A new firewall rule blocks a partner's connection. Which part of change planning should have caught this?",
"a": [
"Impact analysis",
"Version control",
"Maintenance window",
"Ownership"
],
"why": "Impact analysis looks at who and what a change affects. Version control tracks edits."
},
{
"o": "1.2",
"q": "Two administrators edited the same script and nobody knows which copy is current. What would prevent this?",
"a": [
"Version control",
"A backout plan",
"A longer downtime",
"Key escrow"
],
"why": "Version control keeps one history of every change. A backout plan helps after a failed change."
},
{
"o": "1.2",
"q": "A vendor application stops working after a server upgrade because it needs an old library. What kind of issue is this?",
"a": [
"Legacy dependency",
"Deny list error",
"Stakeholder conflict",
"Approval failure"
],
"why": "Old applications often rely on outdated components. This should be found in testing."
},
{
"o": "1.3",
"q": "Lee signs a document digitally. Which key does the recipient use to check the signature?",
"a": [
"Lee's public key",
"Lee's private key",
"The recipient's private key",
"The recipient's public key"
],
"why": "A signature made with a private key is verified with the matching public key."
},
{
"o": "1.3",
"q": "What does a certificate signing request contain?",
"a": [
"The applicant's public key and identity",
"The applicant's private key and password",
"The authority's private key and serial number",
"A list of certificates that were revoked"
],
"why": "A CSR sends the public key and identity details to the authority. The private key is never shared."
},
{
"o": "1.3",
"q": "Two systems need a shared symmetric key over an untrusted network. What solves this?",
"a": [
"Key exchange",
"Key escrow",
"Salting",
"Obfuscation"
],
"why": "A key exchange such as Diffie-Hellman agrees on a secret safely. Escrow stores a copy for recovery."
},
{
"o": "1.3",
"q": "Only the salary column values in a database must be encrypted, with little effect on other data. Which approach fits?",
"a": [
"Encrypting specific database fields",
"Encrypting the full disk",
"Encrypting the network link",
"Hashing the entire database"
],
"why": "Encrypting at the field level protects just the sensitive values. Hashing could not be reversed for payroll use."
},
{
"o": "1.3",
"q": "Why does a longer key make encryption stronger?",
"a": [
"There are more possible keys to try",
"It makes the file larger to copy",
"It removes the need for an algorithm",
"It hides that data was encrypted"
],
"why": "Each added bit doubles the number of keys an attacker must try."
},
{
"o": "2.1",
"q": "A flaw has a high CVSS score, but the affected feature is disabled everywhere. What is true?",
"a": [
"The risk is lower than the score suggests",
"The CVE entry must be deleted",
"The score rises because of the setting",
"The flaw has become a zero-day"
],
"why": "CVSS base scores ignore your own environment. Risk also depends on exposure."
},
{
"o": "2.1",
"q": "Which two factors combine to estimate the risk from a threat?",
"a": [
"Likelihood",
"Impact",
"Key length",
"Retention",
"Jurisdiction"
],
"why": "Risk combines how likely an event is with how much harm it would do.",
"n": 2
},
{
"o": "2.1",
"q": "A report describes a group's goals and its usual methods, to guide long-term planning. What is this?",
"a": [
"Threat intelligence",
"Vulnerability scan",
"System benchmark",
"Packet capture"
],
"why": "Threat intelligence adds context about attackers. A vulnerability scan looks for weaknesses in your own systems."
},
{
"o": "2.2",
"q": "A worker passed over for promotion deletes project files before quitting. What is the motivation?",
"a": [
"Revenge",
"Espionage",
"Financial gain",
"Notoriety"
],
"why": "The act is meant to hurt the employer. No money or secrets were sought."
},
{
"o": "2.2",
"q": "A teenager runs a downloaded attack tool without knowing how it works. Which threat actor is this?",
"a": [
"Unskilled attacker",
"State-sponsored",
"Organized crime",
"Competitor"
],
"why": "Unskilled attackers use tools built by others. The other groups usually have more funding or skill."
},
{
"o": "2.2",
"q": "A rival firm pays someone to steal product designs. Which actor and goal fit best?",
"a": [
"Competitor seeking intellectual property",
"Hacktivist seeking political change",
"Terrorist seeking public fear",
"Insider seeking personal revenge"
],
"why": "The rival wants designs for a business advantage."
},
{
"o": "2.3",
"q": "A help desk worker is persuaded by phone to reset an executive's password. Which vector was used?",
"a": [
"Human-based",
"Image-based",
"Signal-based",
"Network-based"
],
"why": "The attacker manipulated a person rather than a system."
},
{
"o": "2.3",
"q": "Remote desktop is open to the internet with password-only sign-in. Which change helps most?",
"a": [
"Put it behind a VPN with MFA",
"Move it to a different port",
"Change the desktop wallpaper",
"Rename the remote computer"
],
"why": "A VPN with MFA removes direct exposure and weak sign-in. Changing the port only slows scanners slightly."
},
{
"o": "2.3",
"q": "A browser add-on with millions of users is sold, and the new owner adds code that steals session cookies. Which vector is this?",
"a": [
"Browser-based",
"Physical",
"Removable media",
"Operational technology"
],
"why": "The attack runs through a browser extension. It is also a reason to limit approved extensions."
},
{
"o": "2.3",
"q": "An invoice arrives as a document that asks the user to enable macros. Which vector is this?",
"a": [
"Attachment-based",
"Signal-based",
"IoT-based",
"Remote access"
],
"why": "Malicious macros travel inside attached files."
},
{
"o": "2.4",
"q": "A storage bucket of customer records can be read by anyone with the link. What is the root problem?",
"a": [
"Misconfiguration",
"Zero-day flaw",
"VM escape",
"Race condition"
],
"why": "The storage permissions were set incorrectly. No software flaw is needed."
},
{
"o": "2.4",
"q": "An error page shows a database name, a file path, and part of a query. What weakness is this?",
"a": [
"Unsafe exception handling",
"Weak key length",
"Malicious update",
"Resource reuse"
],
"why": "Detailed errors help attackers learn about the system. Users should see a generic message."
},
{
"o": "2.4",
"q": "A former employee's account still works six months after they left. What is this?",
"a": [
"Stale credential",
"Rogue device",
"Shadow IT",
"Privilege escalation"
],
"why": "Unused accounts should be disabled at departure. Nobody has gained higher access here."
},
{
"o": "2.4",
"q": "An update for a trusted program installs a back door because the vendor's build system was hacked. What is this?",
"a": [
"Malicious update",
"Side loading",
"Buffer overflow",
"Jailbreaking"
],
"why": "The bad code came through the normal update channel. Side loading installs apps from outside the official store."
},
{
"o": "2.5",
"q": "An attacker has lists of usernames and passwords from another site's breach and tries them on a bank site. What is this?",
"a": [
"Credential stuffing",
"Password spraying",
"Offline brute force",
"User enumeration"
],
"why": "Stuffing reuses known pairs. Spraying tries a few common passwords against many users."
},
{
"o": "2.5",
"q": "A user receives dozens of sign-in approval prompts at night and finally taps approve. What attack is this?",
"a": [
"MFA bypass by push fatigue",
"DNS cache poisoning",
"Protocol downgrade",
"Session replay"
],
"why": "The attacker wears the user down with prompts. Number matching or passkeys reduce this risk."
},
{
"o": "2.5",
"q": "Users type the correct bank address but reach a fake site, and the DNS server holds a wrong record. What is this?",
"a": [
"DNS cache poisoning",
"Typosquatting",
"Evil twin",
"Smishing"
],
"why": "A false DNS record redirects users. Typosquatting depends on a mistyped address."
},
{
"o": "2.5",
"q": "A server's logs have a two-hour gap during a suspected break-in. What does this suggest?",
"a": [
"Log manipulation",
"Impossible travel",
"Account lockout",
"Protocol downgrade"
],
"why": "Attackers may delete entries to hide their actions. Sending logs to a separate system helps prevent this."
},
{
"o": "2.5",
"q": "A form field receives far more data than expected, and the program crashes and runs attacker code. What is this?",
"a": [
"Buffer overflow",
"Directory traversal",
"Request forgery",
"Credential replay"
],
"why": "Extra data overwrote nearby memory. Checking input length prevents it."
},
{
"o": "2.6",
"q": "A user tricks a chatbot into ignoring its safety limits by asking it to play a character. What is this?",
"a": [
"Jailbreaking",
"Poisoning",
"Hallucination",
"Explainability"
],
"why": "Jailbreaking gets around a model's built-in limits. Poisoning happens through training data."
},
{
"o": "2.6",
"q": "Small changes to an image make an AI scanner label malware as safe. What attack is this?",
"a": [
"Evasion",
"Data loss",
"Model bias",
"Session hijacking"
],
"why": "Evasion crafts input to fool a model. Bias is a systematic unfairness in results."
},
{
"o": "2.6",
"q": "A hiring model favors one group because past hiring data did. Which risk is this?",
"a": [
"Bias",
"Hallucination",
"Prompt injection",
"Code execution"
],
"why": "The model learned an unfair pattern from its data. No attacker was involved."
},
{
"o": "3.1",
"q": "A company runs sensitive systems in its own data center and bursts to a public provider at busy times. Which model is this?",
"a": [
"Hybrid cloud",
"Community cloud",
"Private cloud",
"Serverless"
],
"why": "A hybrid cloud joins private and public resources."
},
{
"o": "3.1",
"q": "An application is split into small services that are updated separately and talk through APIs. What is this?",
"a": [
"Microservices",
"Virtual desktops",
"Monolithic design",
"Air gapping"
],
"why": "Microservices split an application into independent parts. Each API must be secured."
},
{
"o": "3.1",
"q": "A factory must protect controllers that cannot run security software. What is the best approach?",
"a": [
"Segment them from other networks",
"Install an agent on each one",
"Connect them to guest Wi-Fi",
"Replace them every month"
],
"why": "Segmentation protects devices that cannot protect themselves. The scenario rules out agents."
},
{
"o": "3.1",
"q": "With a software-as-a-service product, which duty always stays with the customer?",
"a": [
"Managing its users and data",
"Patching the application code",
"Maintaining the servers",
"Replacing failed hardware"
],
"why": "The provider runs the software. The customer still controls who has access and what data goes in."
},
{
"o": "3.2",
"q": "A remote worker's laptop is denied access because its disk encryption is off, though the password was right. What was checked?",
"a": [
"Device health",
"User identity",
"Data ownership",
"Network address"
],
"why": "Zero Trust can require a healthy device as well as a valid user."
},
{
"o": "3.2",
"q": "A company wants cloud-delivered web filtering and private app access for remote staff. Which fits best?",
"a": [
"Security service edge",
"Jump server",
"Site-to-site VPN",
"Screened subnet"
],
"why": "SSE delivers security functions from the cloud. A site-to-site VPN connects offices."
},
{
"o": "3.2",
"q": "A firewall guarding a database fails, and policy says confidentiality matters most. How should it fail?",
"a": [
"Fail closed",
"Fail open",
"Fail forward",
"Fail back"
],
"why": "Failing closed blocks traffic and protects data. Failing open would let everything through."
},
{
"o": "3.2",
"q": "Where should an IPS be placed if it must stop attacks before they reach servers?",
"a": [
"Inline with the traffic",
"On a mirrored port",
"On a user's laptop",
"In the log archive"
],
"why": "Only an inline device can block traffic. A mirrored port only sees copies."
},
{
"o": "3.3",
"q": "Researchers need patient data without names or other identifying details. What should be done?",
"a": [
"Deidentify the data",
"Encrypt the data in transit",
"Back up the data daily",
"Classify the data as public"
],
"why": "Deidentification removes links to people. Encryption still leaves the identities for whoever decrypts it."
},
{
"o": "3.3",
"q": "A cloud provider hires another firm to store the personal data it handles for a client. What is that firm?",
"a": [
"Subprocessor",
"Controller",
"Data owner",
"Data steward"
],
"why": "A subprocessor works for a processor. The controller is the client that sets the purpose."
},
{
"o": "3.3",
"q": "Which control best protects data in transit between a browser and a website?",
"a": [
"TLS",
"Full disk encryption",
"Data masking",
"File permissions"
],
"why": "TLS encrypts the connection. Disk encryption covers stored data."
},
{
"o": "3.3",
"q": "Files past their retention period are still on a server. Which life cycle stage was missed?",
"a": [
"Disposal",
"Creation",
"Classification",
"Sharing"
],
"why": "Data should be destroyed when it is no longer needed. Keeping it adds risk."
},
{
"o": "3.4",
"q": "A company can be down for three days and wants the lowest-cost recovery site. Which fits?",
"a": [
"Cold site",
"Hot site",
"Warm site",
"Mirrored site"
],
"why": "A cold site is cheapest and slowest to start. Hot and mirrored sites cost the most."
},
{
"o": "3.4",
"q": "A backup system at a second location runs the workload at the same time as the main system to compare results. What test is this?",
"a": [
"Parallel processing",
"Tabletop exercise",
"Full failover",
"Backup retention test"
],
"why": "Both systems run together, so production is not at risk. A failover moves the work."
},
{
"o": "3.4",
"q": "A repair usually takes 90 minutes. Which metric is this?",
"a": [
"MTTR",
"MTBF",
"RTO",
"RPO"
],
"why": "Mean time to repair is the average fix time. MTBF is the average time between failures."
},
{
"o": "3.4",
"q": "A store's website slows down each holiday season. Which feature adds servers only when needed?",
"a": [
"Autoscaling",
"Clustering",
"Journaling",
"Immutability"
],
"why": "Autoscaling adjusts resources to demand. Clustering joins servers but does not add them by itself."
},
{
"o": "3.4",
"q": "A server has one power supply, and its failure stopped the service. What would have prevented this?",
"a": [
"Redundant power supply",
"Surge protector",
"Longer backup retention",
"Warm recovery site"
],
"why": "A second power supply removes the single point of failure. A surge protector guards against voltage spikes."
},
{
"o": "4.1",
"q": "An unknown attachment must be opened safely to see what it does. Where should that happen?",
"a": [
"In a sandbox",
"On a file server",
"On a domain controller",
"In the recycle bin"
],
"why": "A sandbox isolates the file while its behavior is observed."
},
{
"o": "4.1",
"q": "Attackers keep trying thousands of sign-ins per minute on a web form. Which control helps most?",
"a": [
"Rate limiting",
"Code signing",
"Port mirroring",
"Data masking"
],
"why": "Rate limiting caps the number of attempts. Code signing proves where software came from."
},
{
"o": "4.1",
"q": "A lost company phone must be erased remotely. Which tool does this?",
"a": [
"MDM",
"NAC",
"WAF",
"SPF"
],
"why": "Mobile device management can lock and wipe devices. NAC controls network access."
},
{
"o": "4.1",
"q": "Which check would stop a password from being committed to a code repository?",
"a": [
"Secrets scanning",
"Input validation",
"Secure cookies",
"Group Policy"
],
"why": "Secrets scanning looks for keys and passwords in code. Input validation checks data from users."
},
{
"o": "4.1",
"q": "A tool combines alerts from endpoints, email, network, and cloud to detect one attack. What is it?",
"a": [
"XDR",
"HIDS",
"UTM",
"Antivirus"
],
"why": "Extended detection and response works across many sources. A HIDS watches a single host."
},
{
"o": "4.2",
"q": "A company must prove that an old drive was destroyed. What should it keep?",
"a": [
"Certificate of destruction",
"Original purchase order",
"Software license key",
"Warranty agreement"
],
"why": "The certificate records what was destroyed and when."
},
{
"o": "4.2",
"q": "During purchasing, what should security review before a new device is approved?",
"a": [
"How long the vendor will support it",
"What color options are offered",
"How many other buyers it has",
"What the box weighs for shipping"
],
"why": "A device without security updates becomes a risk. Support length should be known before buying."
},
{
"o": "4.3",
"q": "A flaw cannot be patched for 60 days. What should the team do now?",
"a": [
"Apply a compensating control and track it",
"Remove the flaw from the report",
"Wait until the patch is released",
"Lower the published CVSS score"
],
"why": "A temporary control lowers the risk until a patch is possible. Waiting leaves the system exposed."
},
{
"o": "4.3",
"q": "Why does a scan using valid credentials usually find more flaws?",
"a": [
"It can see inside the system",
"It runs without any network traffic",
"It exploits each flaw it finds",
"It skips systems that are patched"
],
"why": "Credentialed scans can read software versions and settings. Uncredentialed scans see only what is exposed."
},
{
"o": "4.3",
"q": "A researcher privately tells a vendor about a flaw and waits for a fix before publishing. What is this?",
"a": [
"Responsible disclosure",
"Threat hunting",
"Risk acceptance",
"Penetration testing"
],
"why": "Responsible disclosure gives the vendor time to fix the flaw."
},
{
"o": "4.4",
"q": "Which protocol do network devices commonly use to report their health to a management system?",
"a": [
"SNMP",
"SAML",
"LDAP",
"OCSP"
],
"why": "SNMP carries device status and alerts. SAML and LDAP deal with identity."
},
{
"o": "4.4",
"q": "Investigators need logs from a year ago, but the SIEM keeps 90 days. What should be added?",
"a": [
"Log archiving",
"Alert tuning",
"Port mirroring",
"Agent removal"
],
"why": "Archiving keeps older logs in cheaper storage. Tuning only changes which alerts fire."
},
{
"o": "4.4",
"q": "An analyst must read the exact contents of suspicious packets. Which tool fits?",
"a": [
"Packet analyzer",
"NetFlow collector",
"Vulnerability scanner",
"SNMP manager"
],
"why": "A packet analyzer shows the payload. NetFlow only gives a summary."
},
{
"o": "4.5",
"q": "A user proves who they are with a passport before an account is created. What is this?",
"a": [
"Identity proofing",
"Federation",
"Authorization",
"Access review"
],
"why": "Identity proofing confirms the person is real before giving credentials."
},
{
"o": "4.5",
"q": "Every quarter, managers confirm whether their staff still need each permission. What is this?",
"a": [
"Access review",
"Provisioning",
"Single sign-on",
"Password auditing"
],
"why": "Access reviews find permissions that are no longer needed. This limits privilege creep."
},
{
"o": "4.5",
"q": "The identity provider is down and nobody can sign in to fix it. What should have been prepared?",
"a": [
"Emergency access account",
"Shared user account",
"Guest wireless account",
"Longer password policy"
],
"why": "An emergency account works when normal sign-in fails. It must be tightly protected and monitored."
},
{
"o": "4.5",
"q": "An application needs to read a user's calendar without learning the user's password. What allows this?",
"a": [
"OAuth",
"LDAP",
"RADIUS",
"Syslog"
],
"why": "OAuth grants limited access with a token. LDAP is used to query directories."
},
{
"o": "4.6",
"q": "A build pipeline scans code automatically before each release. What is this an example of?",
"a": [
"Security in CI/CD",
"Manual change control",
"Legal hold process",
"Business impact analysis"
],
"why": "Automated checks in the pipeline catch flaws early and every time."
},
{
"o": "4.6",
"q": "One automation server holds keys to every system. What is the main concern?",
"a": [
"It is a single point of failure",
"It makes changes too consistently",
"It lowers the staff workload",
"It records each action it takes"
],
"why": "If it fails or is taken over, every system is affected. The other points are benefits."
},
{
"o": "4.7",
"q": "After containment, the team removes malware and disables the attacker's accounts. Which phase is this?",
"a": [
"Eradication",
"Preparation",
"Identification",
"Lessons learned"
],
"why": "Eradication removes the cause. Recovery then returns systems to normal."
},
{
"o": "4.7",
"q": "A breach exposed customer data, and the law sets a reporting deadline. Which step covers this?",
"a": [
"Notification",
"Threat hunting",
"Quarantine",
"Simulation"
],
"why": "Notification informs regulators and the people affected. Missing the deadline may bring penalties."
},
{
"o": "4.7",
"q": "Which document tells responders the exact steps for a ransomware attack?",
"a": [
"Playbook",
"Audit charter",
"Risk register",
"Service agreement"
],
"why": "A playbook gives steps for one type of incident."
},
{
"o": "4.8",
"q": "How can an investigator show that a disk image was not changed?",
"a": [
"Compare hash values",
"Compare file names",
"Check the image size",
"Rename the image"
],
"why": "Matching hashes show that the copy is identical. Size and names can match even when contents differ."
},
{
"o": "4.8",
"q": "Malware is suspected of running only in memory. Which evidence is most useful?",
"a": [
"Memory dump",
"Door access log",
"Weekly file backup",
"Vulnerability report"
],
"why": "A memory dump captures running code. A file backup would not contain it."
},
{
"o": "5.1",
"q": "A document says all servers must use passwords of at least 14 characters. What type is it?",
"a": [
"Standard",
"Guideline",
"Runbook",
"Advisory"
],
"why": "A standard sets a specific required rule. A guideline is a recommendation."
},
{
"o": "5.1",
"q": "Which plan focuses on keeping key business functions going during a disruption?",
"a": [
"Business continuity plan",
"Disaster recovery plan",
"Data disposal policy",
"Vulnerability disclosure policy"
],
"why": "Business continuity covers operations during the event. Disaster recovery focuses on restoring technology."
},
{
"o": "5.2",
"q": "A company stops offering a service because its risk is too high. Which treatment is this?",
"a": [
"Avoid",
"Accept",
"Transfer",
"Mitigate"
],
"why": "Avoidance ends the activity that creates the risk."
},
{
"o": "5.2",
"q": "Which study finds the most critical business functions and the effect of losing them?",
"a": [
"Business impact analysis",
"Penetration test",
"Gap analysis",
"Vendor assessment"
],
"why": "A BIA sets recovery priorities. A gap analysis compares the current state with a target."
},
{
"o": "5.2",
"q": "A risk is rated high, medium, or low from expert opinion. Which analysis is this?",
"a": [
"Qualitative",
"Quantitative",
"Statistical",
"Financial"
],
"why": "Qualitative analysis uses categories and judgment. Quantitative analysis uses numbers such as ALE."
},
{
"o": "5.3",
"q": "A company asks vendors for detailed proposals and pricing for a defined project. What should it issue?",
"a": [
"RFP",
"RFI",
"NDA",
"SLA"
],
"why": "A request for proposal asks for full solutions. A request for information only gathers general facts."
},
{
"o": "5.3",
"q": "Moving to a new provider would be very costly because the data is in a proprietary format. What is this?",
"a": [
"Vendor lock-in",
"Conflict of interest",
"Due diligence",
"Service attestation"
],
"why": "Lock-in makes it hard to leave. Open formats and exit terms reduce it."
},
{
"o": "5.4",
"q": "A person asks a company to erase their personal data. Which privacy right is this?",
"a": [
"Right to be forgotten",
"Right to audit",
"Right of ownership",
"Right of attestation"
],
"why": "The right to be forgotten lets people request deletion. A right to audit belongs in vendor contracts."
},
{
"o": "5.4",
"q": "Which two are possible consequences of failing to meet a regulation?",
"a": [
"Fines",
"Loss of license",
"Lower audit costs",
"Shorter key lengths",
"Faster patch cycles"
],
"why": "Regulators can impose fines or take away a license to operate.",
"n": 2
},
{
"o": "5.5",
"q": "A company compares its current controls with a framework to see what is missing. What is this?",
"a": [
"Gap analysis",
"Penetration test",
"Threat hunting",
"Root cause analysis"
],
"why": "A gap analysis compares the current state with the target. A penetration test tries to break in."
},
{
"o": "5.5",
"q": "A tester reads public job posts and DNS records without touching the target. What is this?",
"a": [
"Passive reconnaissance",
"Active reconnaissance",
"Lateral movement",
"Privilege escalation"
],
"why": "Passive reconnaissance uses public sources. Active reconnaissance interacts with the target's systems."
},
{
"o": "5.6",
"q": "Finance staff get extra training on fake payment requests. Which training type is this?",
"a": [
"Targeted",
"Onboarding",
"Corrective",
"Self-service"
],
"why": "Targeted training fits the risks of one role. Corrective training follows a mistake."
},
{
"o": "5.6",
"q": "An email from a real supplier's hacked account asks to change bank details. What should staff be taught to do?",
"a": [
"Confirm using a known phone number",
"Reply to the email and ask",
"Check that the address is correct",
"Pay a small test amount first"
],
"why": "The account itself is hacked, so the address looks right and replies reach the attacker. A separate channel is safer."
}
]
}
];
const HANDS = [
{
"id": "attack-match",
"type": "match",
"o": "2.5",
"title": "Name the attack",
"task": "Match each event to the attack it describes.",
"options": [
"Password spraying",
"Credential stuffing",
"Smishing",
"Quishing",
"Vishing",
"Whaling",
"Brute force"
],
"items": [
{
"p": "One password is tried against 300 accounts",
"a": "Password spraying",
"why": "One password across many accounts avoids lockouts."
},
{
"p": "Username and password pairs from another breach are tried",
"a": "Credential stuffing",
"why": "Stuffing reuses known pairs."
},
{
"p": "A text message links to a fake delivery page",
"a": "Smishing",
"why": "Smishing is phishing by text message."
},
{
"p": "A QR code on a parking meter opens a fake payment page",
"a": "Quishing",
"why": "Quishing is phishing by QR code."
},
{
"p": "A caller pretends to be the bank and asks for a code",
"a": "Vishing",
"why": "Vishing is phishing by voice."
}
]
},
{
"id": "log-signin",
"type": "match",
"o": "4.8",
"title": "Read a sign-in log",
"task": "Use the log to answer each question.",
"show": [
"09:14:02 FAIL akim    203.0.113.45",
"09:14:05 FAIL bchen   203.0.113.45",
"09:14:08 FAIL dpatel  203.0.113.45",
"09:14:11 FAIL rjones  203.0.113.45",
"09:14:14 OK   mlopez  203.0.113.45",
"09:20:31 OK   akim    198.51.100.7"
],
"items": [
{
"p": "What attack do the first five lines show?",
"a": "Password spraying",
"why": "One address tries a different user each time, one attempt per user.",
"options": [
"Password spraying",
"Brute force on one user",
"DNS poisoning",
"SQL injection"
]
},
{
"p": "Which account was taken over?",
"a": "mlopez",
"why": "The attacking address shows a success for mlopez.",
"options": [
"akim",
"bchen",
"dpatel",
"mlopez",
"rjones"
]
},
{
"p": "What should be done first?",
"a": "Disable the account and end its sessions",
"why": "This cuts off the attacker at once. The review comes after.",
"options": [
"Disable the account and end its sessions",
"Delete the sign-in log",
"Wait for another sign-in",
"Hold the lessons-learned meeting"
]
},
{
"p": "Which control would best have stopped the sign-in?",
"a": "Phishing-resistant MFA",
"why": "A guessed password alone would not be enough.",
"options": [
"Phishing-resistant MFA",
"Full disk encryption",
"A surge protector",
"Data masking"
]
}
]
},
{
"id": "firewall-web",
"type": "match",
"o": "4.1",
"title": "Set firewall rules for a web server",
"task": "The public must reach the website over HTTPS only. Administrators connect by SSH from 10.0.5.0/24 only. Rules are read from top to bottom, and the first match wins. Set the action for each rule.",
"items": [
{
"p": "1. Any source to web server, TCP 443",
"a": "Allow",
"why": "Public visitors need HTTPS.",
"options": [
"Allow",
"Deny"
]
},
{
"p": "2. 10.0.5.0/24 to web server, TCP 22",
"a": "Allow",
"why": "Administrators need SSH from their own subnet.",
"options": [
"Allow",
"Deny"
]
},
{
"p": "3. Any source to web server, TCP 22",
"a": "Deny",
"why": "Everyone else must be kept out of SSH. This works because rule 2 is read first.",
"options": [
"Allow",
"Deny"
]
},
{
"p": "4. Any source to web server, TCP 80",
"a": "Deny",
"why": "The task allows HTTPS only, and port 80 is unencrypted HTTP.",
"options": [
"Allow",
"Deny"
]
},
{
"p": "5. Any source to any destination, any port",
"a": "Deny",
"why": "The last rule blocks everything not allowed above.",
"options": [
"Allow",
"Deny"
]
}
]
},
{
"id": "firewall-fix",
"type": "match",
"o": "4.1",
"title": "Find the firewall mistake",
"task": "Accounting (10.0.20.0/24) must reach the database at 10.0.9.10 on TCP 1433. Nobody else should. Accounting reports that it cannot connect. Use the rules to answer.",
"show": [
"#  ACTION  SOURCE        DEST       PORT",
"1  DENY    any           10.0.9.10  any",
"2  ALLOW   10.0.20.0/24  10.0.9.10  1433",
"3  DENY    any           any        any"
],
"items": [
{
"p": "Which rule is blocking accounting?",
"a": "Rule 1",
"why": "Rule 1 matches all traffic to the database, so later rules are never read.",
"options": [
"Rule 1",
"Rule 2",
"Rule 3"
]
},
{
"p": "What is the best fix?",
"a": "Move rule 2 above rule 1",
"why": "The specific allow is then read before the general deny.",
"options": [
"Move rule 2 above rule 1",
"Delete rules 1 and 3",
"Change rule 1 to Allow",
"Change rule 2 to any source"
]
},
{
"p": "Which principle do the corrected rules follow?",
"a": "Least privilege",
"why": "Only the group that needs access has it.",
"options": [
"Least privilege",
"Non-repudiation",
"Fail forward",
"High availability"
]
}
]
},
{
"id": "ir-order",
"type": "order",
"o": "4.7",
"title": "Order the incident response steps",
"task": "A workstation has ransomware. Put the steps in order, first to last.",
"steps": [
"Confirm the alert is a real incident",
"Isolate the workstation from the network",
"Remove the malware and close the entry point",
"Restore the files from a clean backup",
"Hold a lessons-learned review"
],
"why": "The order is identify, contain, eradicate, recover, then review. Restoring before the malware is removed could infect the files again."
},
{
"id": "volatility-order",
"type": "order",
"o": "4.8",
"title": "Order the evidence by how fast it disappears",
"task": "Put the evidence in the order it should be collected, most volatile first.",
"steps": [
"CPU registers and cache",
"Memory (RAM)",
"Files on the hard drive",
"Archived backup media"
],
"why": "Collect what disappears fastest first. Registers change constantly, memory is lost at power-off, and disks and backups last."
},
{
"id": "change-order",
"type": "order",
"o": "1.2",
"title": "Order a change",
"task": "Put the steps of a planned change in order, first to last.",
"steps": [
"Submit the request with an impact analysis and backout plan",
"Get approval from the change advisory board",
"Make the change during the maintenance window",
"Confirm that the system works as expected",
"Update the diagrams and close the request"
],
"why": "Planning and approval come before the work. Checking and documentation finish it."
},
{
"id": "vuln-order",
"type": "order",
"o": "4.3",
"title": "Order the vulnerability process",
"task": "Put the steps in order, first to last.",
"steps": [
"Scan the systems for vulnerabilities",
"Confirm the findings and rank them by risk",
"Apply the patch or another fix",
"Rescan to verify the fix",
"Report the results"
],
"why": "You find, rank, fix, verify, then report. Without the rescan, nobody knows that the fix worked."
},
{
"id": "email-auth",
"type": "match",
"o": "4.1",
"title": "Read email authentication results",
"task": "A message claims to be from example.com. Use the results to answer.",
"show": [
"From: billing@example.com",
"Sending IP: 203.0.113.80",
"spf=fail",
"dkim=fail",
"dmarc=fail (p=reject)"
],
"items": [
{
"p": "What does the SPF result mean?",
"a": "The sending server is not on the approved list",
"why": "SPF lists the servers allowed to send for a domain.",
"options": [
"The sending server is not on the approved list",
"The message text was encrypted",
"The recipient does not exist",
"The attachment has a virus"
]
},
{
"p": "What does the DKIM result mean?",
"a": "There is no valid signature from the domain",
"why": "DKIM checks a signature made with the domain's key.",
"options": [
"There is no valid signature from the domain",
"The sender used a weak password",
"The message is too large",
"The server is out of storage"
]
},
{
"p": "What should the receiving server do?",
"a": "Reject the message",
"why": "The domain's DMARC policy is p=reject.",
"options": [
"Reject the message",
"Deliver it to the inbox",
"Forward it to the sender",
"Remove the DMARC record"
]
}
]
},
{
"id": "control-match",
"type": "match",
"o": "1.1",
"title": "Match the control type",
"task": "Choose the control type that fits each example best.",
"options": [
"Preventive",
"Detective",
"Corrective",
"Deterrent",
"Compensating",
"Directive"
],
"items": [
{
"p": "A lock on the server room door",
"a": "Preventive",
"why": "It stops entry before it happens."
},
{
"p": "An alarm that reports a broken window",
"a": "Detective",
"why": "It reports an event that has occurred."
},
{
"p": "Restoring a server from backup after an attack",
"a": "Corrective",
"why": "It repairs damage."
},
{
"p": "A sign warning of prosecution",
"a": "Deterrent",
"why": "It discourages an attempt."
},
{
"p": "Isolating a system that cannot be patched",
"a": "Compensating",
"why": "It stands in for the preferred control."
},
{
"p": "A policy that requires visitors to sign in",
"a": "Directive",
"why": "It tells people what to do."
}
]
},
{
"id": "placement",
"type": "match",
"o": "3.2",
"title": "Place the security devices",
"task": "Choose the best location or tool for each need.",
"options": [
"Screened subnet",
"Web application firewall",
"Jump server",
"Network access control",
"SIEM",
"Load balancer",
"UPS"
],
"items": [
{
"p": "Host a public website away from internal systems",
"a": "Screened subnet",
"why": "It separates public services from the internal network."
},
{
"p": "Filter web attacks aimed at the site",
"a": "Web application firewall",
"why": "It inspects web requests."
},
{
"p": "Give administrators one controlled path to servers",
"a": "Jump server",
"why": "Administrator access passes through one monitored system."
},
{
"p": "Check laptops before they join the office network",
"a": "Network access control",
"why": "It checks identity and device health at connection."
},
{
"p": "Collect and correlate logs from all systems",
"a": "SIEM",
"why": "It brings logs together and raises alerts."
}
]
},
{
"id": "risk-calc",
"type": "match",
"o": "5.2",
"title": "Calculate the risk",
"task": "A $120,000 server room floods once every 10 years on average. Each flood destroys 50% of its value. A $4,000 per year pump system would prevent the floods.",
"items": [
{
"p": "Single loss expectancy",
"a": "$60,000",
"why": "$120,000 × 50% = $60,000.",
"options": [
"$6,000",
"$12,000",
"$60,000",
"$120,000"
]
},
{
"p": "Annualized rate of occurrence",
"a": "0.1",
"why": "Once in 10 years is 0.1 per year.",
"options": [
"0.1",
"0.5",
"1",
"10"
]
},
{
"p": "Annualized loss expectancy",
"a": "$6,000",
"why": "$60,000 × 0.1 = $6,000.",
"options": [
"$600",
"$6,000",
"$12,000",
"$60,000"
]
},
{
"p": "Is the pump system worth the cost?",
"a": "Yes, it saves $2,000 per year",
"why": "It removes a $6,000 yearly loss for $4,000.",
"options": [
"Yes, it saves $2,000 per year",
"No, it costs $2,000 more per year",
"No, it only breaks even",
"Yes, it saves $56,000 per year"
]
}
]
}
];
