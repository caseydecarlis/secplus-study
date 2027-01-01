LESSONS.push(
{ id:'4-1a', o:'4.1', d:4, t:'Limiting exposure, hardening and deception', v:[M7('segmentation-and-access-control','Segmentation and access control'),M7('mitigation-techniques','Mitigation techniques'),M7('hardening-techniques','Hardening techniques'),M7('hardening-targets','Hardening targets'),M7('secure-baselines','Secure baselines')],
body:`This objective is "pick the right control for the situation". Start with the ones that shrink what an attacker can reach.

## Limit exposure
Segmentation | Splits the network so a break-in can't spread.
Isolation | Cuts one system off completely.
Sandboxing | Runs something suspicious in a sealed test space.
Application allow list | **Only** approved programs run. Strong, but takes upkeep.
Application deny list | Blocks known bad programs. Everything else runs.
Least privilege | Only the access the job needs.
Patching | Fixes known flaws. Test first, then roll out.

## Hardening
Remove what isn't needed and lock down the rest.
- Change default passwords.
- Turn off unused ports, services and accounts.
- Install endpoint protection and a host firewall.
- Encrypt the disk.
- Start from a **secure baseline**: a known good setup. **Establish, deploy, maintain** it, using guides such as **CIS Benchmarks** or **STIGs**.

Mobile devices are managed with **MDM**, which can enforce settings and wipe a lost phone. Ownership models are **BYOD** (your own), **COPE** (company's, personal use allowed) and **CYOD** (choose from a list).

Wi-Fi should use **WPA3**, which replaces the shared-key handshake with **SAE** and resists offline guessing.

## Deception
Honeypot | A fake **system** to attract attackers.
Honeynet | A fake **network** of them.
Honeyfile | A fake **file**, such as passwords.xlsx.
Honeytoken | A fake **piece of data**, such as a bogus API key, that raises an alert when used.

Nobody has a real reason to touch these, so any activity is worth a look.

! "Only approved software may run" is an allow list. "Alert us if someone uses this fake credential" is a honeytoken.`,
terms:[['Sandboxing','Running suspicious code in a sealed space where it can\'t do harm.'],['Application allow list','Only approved programs can run.'],['Hardening','Reducing weaknesses by removing what isn\'t needed and locking down settings.'],['Secure baseline','A known good configuration that systems are built from and checked against.'],['CIS Benchmarks','Widely used guides to secure configuration.'],['Honeypot','A fake system that attracts and studies attackers.'],['Honeytoken','A fake piece of data that raises an alert when someone uses it.'],['MDM','Mobile device management. Enforces settings on phones and can wipe them.'],['COPE','Corporate-owned, personally enabled. A company phone that staff can also use personally.'],['WPA3 and SAE','WPA3 is current Wi-Fi security. SAE is its handshake, which resists offline password guessing.']],
q:[['A kiosk should run one program and nothing else. Which control is best?',['An application allow list','An application deny list','A honeypot','A sandbox'],'An allow list blocks everything that isn\'t approved.'],
['A team puts a fake database password in a config file and gets an alert when it is used. What is it?',['A honeytoken','A honeynet','A baseline','A tokenized value'],'A planted piece of data that triggers an alert is a honeytoken.'],
['An analyst receives a strange attachment and wants to see what it does safely. Where should it be opened?',['In a sandbox','On a jump server','On a staff laptop with MDM','In the screened subnet'],'A sandbox is sealed off so the file can run without harming anything.']]},

{ id:'4-1b', o:'4.1', d:4, t:'Firewalls, filtering and endpoint tools', v:[M7('firewalls','Firewalls'),M7('web-filtering','Web filtering'),M7('endpoint-security','Endpoint security'),M7('monitoring-data','Monitoring data'),M7('operating-system-security','Operating system security')],
body:`## Firewalls
Packet filter (layer 4) | Checks addresses and ports only.
Stateful | Remembers connections and lets replies back in.
NGFW (layer 7) | Next-generation. Understands **applications** and users, and can include an IPS.
WAF | Web application firewall. Protects a **web app** from SQL injection and XSS.
UTM | Unified threat management. Many tools in one box, for smaller sites.

**Access control lists** are read **top to bottom**, and the first match wins. At the end is an **implicit deny**: anything not allowed is blocked.

! SQL injection against your website calls for a **WAF**. Blocking one app, whatever port it uses, calls for an **NGFW**.

## IDS and IPS
An **IDS** alerts. An **IPS** blocks.
Signature-based | Matches known attacks. Misses new ones.
Anomaly-based | Flags what differs from normal. Finds new attacks, but has more false alarms.

## Content filtering
- **Web filter**: blocks by category, address or **reputation**. It can use an **agent** on each laptop or a central proxy.
- **DNS filtering**: refuses to look up known bad domains. Simple, and covers every app.

## On the endpoint
Antivirus | Known malware files.
EDR | Endpoint detection and response. Watches **behavior** on the device, and can isolate it.
XDR | Extends EDR across network, email and cloud.
HIDS and HIPS | Detection or prevention on one host.
File integrity monitoring (FIM) | Alerts when important files change.
DLP | Stops sensitive data leaving.

## Letting devices in
**NAC** (network access control) checks a device's health, such as patches and antivirus, **before** it joins. One that fails goes to a **quarantine** network.`,
terms:[['NGFW','Next-generation firewall. Filters by application and user as well as address and port.'],['WAF','Web application firewall. Protects web apps from attacks such as SQL injection.'],['Stateful firewall','Tracks connections and allows replies to ones it approved.'],['Implicit deny','Anything not expressly allowed is blocked.'],['EDR','Endpoint detection and response. Watches behavior on a device and can isolate it.'],['XDR','Extended detection and response. Joins endpoint, network, email and cloud data.'],['NAC','Network access control. Checks a device\'s health before letting it join.'],['FIM','File integrity monitoring. Alerts when important files change.'],['DNS filtering','Refusing to look up known malicious domains.'],['UTM','Unified threat management. Several security tools in one device.']],
q:[['A company\'s online store keeps receiving SQL injection attempts. What should be placed in front of it?',['A WAF','A stateful firewall','A NAC system','A DNS filter'],'A web application firewall understands web requests and blocks injection.'],
['Laptops missing recent patches must be kept off the main network until fixed. Which tool does this?',['NAC','FIM','XDR','A honeypot'],'Network access control checks posture and can quarantine a device.'],
['Traffic matches no rule in a firewall\'s list. What normally happens?',['It is blocked by the implicit deny','It is allowed and logged','It is sent to the IDS','It is decrypted'],'The hidden last rule denies anything not already allowed.']]},

{ id:'4-1c', o:'4.1', d:4, t:'Email authentication and secure development', v:[YT('Q8NUW3CZRvw','CertMike explains DMARC, DKIM and SPF'),M7('email-security','Email security'),M7('application-security','Application security'),M7('secure-protocols','Secure protocols')],
body:`## Email authentication
Three DNS records work together to stop faked senders.

SPF | A **list of servers** allowed to send for your domain.
DKIM | A **digital signature** on each message. Proves it wasn't changed and came from your domain.
DMARC | The **policy**. Tells receivers what to do when checks fail: **none**, **quarantine** or **reject**. Also sends you reports.

DMARC passes if SPF **or** DKIM passes **and** matches the domain shown in the From line.

! Who may send is **SPF**. Was it altered is **DKIM**. What to do about failures is **DMARC**.

An **email gateway** filters spam and malware before it reaches the inbox.

## Secure development
Static analysis (SAST) | Reads the **source code** without running it. Early and cheap.
Dynamic analysis (DAST) | Tests the **running** app from outside.
Fuzzing | Throws random input at it to see what breaks.
Software composition analysis | Checks **third-party libraries** for known flaws.
Secrets scanning | Finds passwords and keys in code.
Code signing | Proves who published it and that it wasn't changed.
Input validation | Accepts only the kind of data expected.
Secure cookies | The Secure flag sends them over HTTPS only.

Developers work in separate **development, test, staging and production** environments. Don't put real customer data in test.

## Operating system policy
- **Group Policy**: pushes settings to Windows computers from one place.
- **SELinux**: enforces **mandatory access control** on Linux.

## Ports worth knowing
22 | SSH, SFTP
25, 587 | SMTP, and SMTP with TLS
53 | DNS
443 | HTTPS
636 | LDAPS
993, 995 | IMAPS, POP3S
3389 | RDP`,
terms:[['SPF','A DNS record listing the servers allowed to send email for a domain.'],['DKIM','A digital signature that shows an email came from the domain and wasn\'t changed.'],['DMARC','A policy that tells receivers what to do with mail that fails SPF and DKIM: none, quarantine or reject.'],['SAST','Static analysis. Checks source code without running it.'],['DAST','Dynamic analysis. Tests an application while it runs.'],['Fuzzing','Sending random or malformed input to find flaws.'],['Code signing','A digital signature that proves who published software and that it wasn\'t changed.'],['Input validation','Accepting only data of the expected type and form.'],['Group Policy','Central control of settings on Windows computers.'],['SELinux','Mandatory access control for Linux.']],
q:[['A domain owner wants other mail systems to reject messages that fail authentication. What should be set?',['A DMARC policy of reject','An SPF record only','A DKIM key only','An S/MIME certificate'],'SPF and DKIM provide the checks. DMARC tells receivers what to do when they fail.'],
['Which test examines source code before the program is ever run?',['Static analysis','Dynamic analysis','Fuzzing','A penetration test'],'Static analysis reads the code. The others need it running.'],
['A receiver wants to confirm that an email wasn\'t altered on the way. Which record helps?',['DKIM','SPF','DNSSEC','MX'],'DKIM signs the message, so any change breaks the signature.']]},

{ id:'4-2', o:'4.2', d:4, t:'Asset management and disposal', v:[M7('asset-management','Asset management')],
body:`You can't protect what you don't know you have.

## Through its life
Acquisition | Buy from trusted suppliers. Check for tampering.
Assignment | Every asset has an **owner** and a **classification**.
Monitoring and tracking | Keep an **inventory**. Scan to find what's missing from it (**enumeration**).
Disposal | Remove the data, then the device.

This covers **hardware, software and data**. Software inventory shows license problems and programs that no longer get patches. A **CMDB** is a database of these items and how they connect.

## Getting rid of data
NIST describes three levels, from light to final:
Clear | Overwrite with normal commands. Protects against simple recovery.
Purge | Stronger. Protects even against a lab. Examples are **cryptographic erase** and **degaussing**.
Destroy | The media can't be used again: shred, pulverize, incinerate.

- **Wiping** or overwriting lets you reuse the drive.
- **Degaussing** uses a strong magnet. It works on hard drives and tape but **not on SSDs**.
- **Cryptographic erase** throws away the key, so encrypted data is unreadable. Fast, and good for SSDs.

! Selling or reusing the drive means wipe, purge or crypto-erase. Top secret or failed drives mean physical destruction.

## Proof
A **certificate of destruction** from the disposal company shows when and how each item was destroyed. Keep it for auditors.

## Retention
Before you destroy anything, check that no law, policy or **legal hold** requires you to keep it.`,
terms:[['Asset inventory','A full, current list of hardware, software and data.'],['Enumeration','Scanning to discover the assets that exist.'],['Sanitization','Removing data so that it can\'t be recovered.'],['Degaussing','Erasing magnetic media with a strong magnet. Doesn\'t work on SSDs.'],['Cryptographic erase','Destroying the encryption key so the data can\'t be read.'],['Certificate of destruction','Written proof that media was destroyed.'],['CMDB','Configuration management database. Records items and how they connect.']],
q:[['A company wants to erase encrypted SSDs quickly so they can be reused. What is the best method?',['Cryptographic erase','Degaussing','Shredding','Incineration'],'Destroying the key makes the data unreadable and keeps the drive usable. Degaussing doesn\'t work on SSDs.'],
['What shows an auditor that a vendor really destroyed old drives?',['A certificate of destruction','An asset tag','A service level agreement','A baseline report'],'The certificate records what was destroyed, when and how.'],
['A scan finds 40 devices that aren\'t in the inventory. What activity found them?',['Enumeration','Sanitization','Attestation','Tokenization'],'Enumeration discovers what is actually on the network.']]},

{ id:'4-3', o:'4.3', d:4, t:'Vulnerability management', v:[M7('vulnerability-scanning','Vulnerability scanning'),M7('vulnerability-remediation','Vulnerability remediation'),M7('penetration-testing','Penetration testing'),YT('jSAJrphRjIc','What is cloud security posture management?')],
body:`It's a loop: **find, analyze, fix, verify, report.**

## Find
- **Vulnerability scan**: looks for known flaws. It doesn't exploit them.
- **Credentialed scan**: signs in, so it sees more and has fewer false alarms.
- **Non-credentialed scan**: sees what an outsider sees.
- **Code review**, **static and dynamic analysis**.
- **CSPM** for cloud settings.
- **Penetration test**: a person really tries to break in.
- **Bug bounty**: pays outsiders who report flaws. **Responsible disclosure** gives the vendor time to fix it before it goes public.

## Analyze
False positive | The scanner says there's a problem, but **there isn't**.
False negative | There **is** a problem, and the scanner missed it. More dangerous.

Set priorities with more than the CVSS score:
- Is it being exploited now?
- Is the system exposed to the internet?
- How much does the business depend on it?
- **Exposure factor**: the share of value lost if it is hit.
- Risk tolerance and industry rules.

## Fix
Patch | The normal answer.
Segment | If it can't be patched.
Compensating control | Something else that reduces the risk.
Exception or exemption | Formally accept it, with approval and a review date.
Insurance | Moves the cost to someone else.

## Verify
**Rescan** to prove it's fixed. An audit can check the process.

! If a question says the patch was applied and asks what's **next**, the answer is rescan.

## Report
Tell leaders what remains open, how long fixes take and whether things are improving.`,
terms:[['Credentialed scan','A scan that signs in to systems, giving more detail and fewer false alarms.'],['False positive','An alert for a problem that isn\'t there.'],['False negative','A real problem that was missed.'],['Bug bounty','A program that pays outsiders for reporting flaws.'],['Responsible disclosure','Telling the vendor first and giving time to fix a flaw before it goes public.'],['Compensating control','A different control used when the preferred one isn\'t possible.'],['Exposure factor','The percentage of an asset\'s value lost in one incident.'],['Rescan','Scanning again after a fix to prove that it worked.']],
q:[['A patch has been installed on 50 servers. What should happen next?',['Rescan the servers','Close the ticket','File an exception','Increase the CVSS score'],'Verification comes after remediation. A rescan shows the flaw is gone.'],
['A scanner says a flaw exists, but the team proves the software isn\'t installed. What is this result?',['A false positive','A false negative','A true positive','A zero-day'],'It reported a problem that isn\'t there.'],
['A medical device can\'t be patched until next year. Placing it behind a strict firewall is an example of what?',['A compensating control','A false negative','Responsible disclosure','Risk avoidance'],'When the preferred fix isn\'t possible, another control reduces the risk.']]},

{ id:'4-4', o:'4.4', d:4, t:'Alerting and monitoring', v:[M7('security-monitoring','Security monitoring'),M7('security-tools','Security tools')],
body:`## What to watch
**Systems**, **applications** and **infrastructure**. Bring their logs to one place so you can connect events.

## The activities
Log aggregation | Collects logs centrally.
Alerting | Tells someone that a rule matched.
Scanning | Checks systems on a schedule.
Reporting | Shows trends to people who decide.
Archiving | Keeps old logs for law and investigations.
Alert tuning | Adjusts rules to cut false alarms.
Quarantine | Isolates something suspicious.

! Too many false alarms cause **alert fatigue**, and real attacks get missed. The fix is **tuning**, not switching alerts off.

## The tools
SIEM | Collects logs from everywhere, **correlates** them and alerts.
SOAR | Runs automatic **responses**, called playbooks.
Syslog | The standard way to **send** logs.
SNMP | Checks the health of network devices. A **trap** is a message the device sends by itself. Use **SNMPv3**.
NetFlow | A **summary** of traffic: who talked to whom, when and how much. Not the contents.
Packet capture | The full contents. Shows everything and takes a lot of space.
SCAP | A standard that lets security tools share checks and results.
Benchmarks | The secure settings that SCAP tools compare against.
Vulnerability scanner | Finds known flaws.
DLP and antivirus | Also send alerts.

! Need to know how much data a server sent, and where? **NetFlow**. Need to see what was in it? **Packet capture**.

## Agent or agentless
An **agent** is software on the device. It sees more and works off the network. **Agentless** needs no install, but it only sees what it can reach when it checks.

## Time matters
Sync every clock with **NTP**. If the clocks differ, you can't put events in order.`,
terms:[['SIEM','Security information and event management. Collects, correlates and alerts on logs.'],['SOAR','Security orchestration, automation and response. Runs automatic playbooks.'],['Syslog','The standard way for devices to send log messages.'],['SNMP trap','An alert a network device sends by itself.'],['NetFlow','A summary of traffic: who talked to whom, when and how much.'],['SCAP','A standard that lets security tools share configuration checks and results.'],['Alert tuning','Adjusting rules to cut false alarms.'],['Alert fatigue','Missing real alerts because there are too many false ones.'],['Packet capture','A full recording of network traffic, including contents.'],['NTP','Network Time Protocol. Keeps clocks in sync so that logs line up.']],
q:[['Analysts ignore most alerts because nearly all are false. What should be done?',['Tune the alert rules','Turn off the SIEM','Archive the logs sooner','Switch to SNMPv1'],'Tuning cuts false alarms so that real ones stand out.'],
['Which source shows how much data went between two hosts, but not the contents?',['NetFlow','Packet capture','SCAP','A memory dump'],'NetFlow records a summary of connections.'],
['A team wants failed logins, firewall logs and VPN logs combined to spot an attack. What do they need?',['A SIEM','A WAF','A jump server','A UTM'],'A SIEM gathers logs from many sources and correlates them.']]},

{ id:'4-5a', o:'4.5', d:4, t:'Accounts, federation and single sign-on', v:[M7('identity-and-access-management','Identity and access management')],
body:`## The life of an account
Identity proofing | Checking someone is who they say, **before** giving an account.
Provisioning | Creating the account with the right access.
Permission changes | Updating it when the job changes. Otherwise you get **privilege creep**.
Access review (attestation) | Managers regularly confirm that access is still needed.
Deprovisioning | **Disabling** it when someone leaves, right away.

! When someone leaves, **disable** the account first. Deleting it could destroy files and encryption keys you need.

## One login for many things
**Single sign-on (SSO)**: sign in once, use many systems. Fewer passwords, but one stolen login opens everything, so add MFA.

**Federation**: trusting logins from **another organization**. Example: signing in to a partner's site with your work account.

Identity provider (IdP) | Checks who you are.
Service provider (SP) | The app you want. It trusts the IdP.

## The protocols
SAML | Passes **authentication** between an IdP and web apps, in XML. Common for work SSO.
OAuth | **Authorization.** Lets one app use your data in another without your password.
OpenID Connect (OIDC) | Adds **authentication** on top of OAuth. "Sign in with Google."
LDAP | Looks up users in a **directory**. Secure form is LDAPS on port 636.
Kerberos | Tickets for SSO inside a Windows domain.
RADIUS | Central login for network access such as Wi-Fi and VPN.
TACACS+ | Central login for managing network devices.

! "Let this app post to my calendar" is OAuth. "Let staff use the company login on a cloud app" is SAML.

## Other words
**Attestation** also means proving that a device or its software is in a trusted state. **Interoperability** means systems from different makers work together.`,
terms:[['Identity proofing','Checking that people are who they claim before giving them an account.'],['Provisioning','Creating accounts and giving the right access.'],['Deprovisioning','Removing access when it is no longer needed.'],['Privilege creep','Collecting more and more access over time as jobs change.'],['SSO','Single sign-on. One login gives access to many systems.'],['Federation','Trusting logins that come from another organization.'],['SAML','Passes authentication from an identity provider to web apps. Uses XML.'],['OAuth','Authorization. Lets an app use your data elsewhere without your password.'],['OpenID Connect','Adds authentication on top of OAuth.'],['LDAP','Protocol for looking up users in a directory. LDAPS is the secure form.'],['Kerberos','Uses tickets to give single sign-on inside a domain.'],['RADIUS','Central authentication for network access such as Wi-Fi and VPN.']],
q:[['A photo printing site wants to read a user\'s cloud photos without learning the password. Which standard fits?',['OAuth','LDAP','RADIUS','Kerberos'],'OAuth grants limited access to another service without sharing the password.'],
['An employee has changed departments five times and can still open all the old systems. What is the problem?',['Privilege creep','Identity proofing','Federation','Attestation'],'Access was added with each move and never removed.'],
['An employee quits today. What should be done with the account first?',['Disable it','Delete it','Rename it','Leave it until the next review'],'Disabling stops access at once and keeps files and keys.']]},

{ id:'4-5b', o:'4.5', d:4, t:'MFA, access models and passwordless', v:[M7('access-controls','Access controls'),M7('multifactor-authentication','Multifactor authentication'),M7('password-security','Password security'),YT('ceMFO302dtU','Passkeys and FIDO2, simply explained')],
body:`## Factors
Something you know | Password, PIN.
Something you have | Phone, smart card, security key.
Something you are | Fingerprint, face.
Somewhere you are | Location.

**MFA needs two different kinds.** A password and a PIN are both things you know, so that isn't MFA.

Strongest to weakest: **security key or passkey**, authenticator app, text message. Text codes can be stolen by **SIM swapping**. **MFA fatigue** means sending push prompts until someone taps yes. **Number matching** helps stop it.

## Biometrics
FAR | False **acceptance**: lets in the wrong person. The dangerous one.
FRR | False **rejection**: keeps out the right person. The annoying one.
CER | Where the two are equal. **Lower is better.**

## Access control models
MAC | **Mandatory.** Labels and clearances, set by the system. Military.
DAC | **Discretionary.** The **owner** of the file decides.
RBAC | **Role-based.** Access follows your job.
Rule-based | System rules for all, such as firewall rules.
ABAC | **Attribute-based.** Combines many facts: who, what, where, device.
Time of day | Only at set hours.
Least privilege | Only what is needed.

! Labels means MAC. Owner chooses means DAC. Job title means RBAC. "Finance staff, on a company laptop, in the office" means ABAC.

## Passwords
**Length beats complexity.** Current advice is long passphrases, checks against known leaked passwords, and a change only when there's a sign of compromise. Use a **password manager**.

## Passwordless
A **passkey** (FIDO2) keeps a **private key on your device** and gives the site only the public key. There's nothing to type, so it **resists phishing**: it won't work on a fake site.`,
terms:[['MFA','Multifactor authentication. Two or more different kinds of proof.'],['Passkey','A phishing-resistant login using a private key kept on your device.'],['MFA fatigue','Sending repeated login prompts until the user approves one.'],['False acceptance rate','How often a biometric system lets in the wrong person.'],['False rejection rate','How often a biometric system refuses the right person.'],['Crossover error rate','Where false acceptance and false rejection are equal. Lower is better.'],['MAC (access control)','Mandatory access control. Uses labels and clearances set by the system.'],['DAC','Discretionary access control. The owner decides who gets access.'],['RBAC','Role-based access control. Access follows the job role.'],['ABAC','Attribute-based access control. Combines facts such as user, device and location.'],['SIM swapping','Moving a victim\'s phone number to the attacker\'s SIM to steal text codes.']],
q:[['Which of these is multifactor authentication?',['A password and a fingerprint','A password and a PIN','A fingerprint and a face scan','Two security questions'],'They must be different kinds. A password is something you know and a fingerprint is something you are.'],
['Access depends on department, device health and location together. Which model is it?',['ABAC','DAC','MAC','RBAC'],'Combining several attributes is attribute-based access control.'],
['Why does a passkey resist phishing?',['It only works with the real site it was made for','It changes every 30 seconds','It is longer than a password','It is sent by text message'],'The key is tied to the real site, so a fake site gets nothing usable.']]},

{ id:'4-6', o:'4.6', d:4, t:'Automation, orchestration and AI in operations', v:[M7('scripting-and-automation','Scripting and automation')],
body:`**Automation** does one task without a person. **Orchestration** links many automated tasks across systems.

## Good uses
User provisioning | New hire gets accounts automatically, and loses them on leaving.
Guardrails | Stops unsafe changes before they happen, such as a public bucket.
Security groups | Applies the right firewall rules to each new server.
Ticket creation and escalation | An alert opens a ticket and pages someone if ignored.
Enabling and disabling services | Turns off access during an incident.
Continuous integration and testing | Checks code every time it changes.
APIs | Let tools talk to each other.

## Benefits
Saves time, enforces **baselines**, scales, keeps staff, speeds reaction and acts as a **workforce multiplier**.

## Think before you automate
- **Complexity**: hard to understand and fix.
- **Cost** to build.
- **Single point of failure**: one script everyone relies on.
- **Technical debt**: quick fixes that cost more later.
- **Ongoing supportability**: who looks after it when its author leaves?

! "Only one person understands the script" is about **supportability**. "If it breaks, everything stops" is a **single point of failure**.

## CI/CD
**Continuous integration**: code is merged and tested often. **Continuous delivery**: always ready to release. **Continuous deployment**: released automatically. Put security scans in the pipeline, so problems are caught early (**shift left**).

## AI in operations
V8 adds this:
- **Anomaly detection** and **predictive analysis**: spotting odd patterns and likely trouble.
- **Chatbots**: answer staff and summarize alerts.
- **Agentic tools**: take steps on their own.

AI can be wrong. Use guardrails, check its output, limit its access and keep a person approving big actions.`,
terms:[['Orchestration','Linking many automated tasks across different systems.'],['Guardrails','Automatic limits that stop unsafe changes or actions.'],['CI/CD','Merging, testing and releasing code often and automatically.'],['Technical debt','The later cost of choosing a quick fix now.'],['Single point of failure','One part whose failure stops everything.'],['Workforce multiplier','Something that lets a small team do more.'],['Shift left','Testing for security earlier in development.'],['Agentic AI','AI that takes actions by itself toward a goal.'],['Anomaly detection','Finding activity that differs from normal.']],
q:[['A cloud team wants any attempt to create a public storage bucket to be blocked automatically. What is this?',['A guardrail','A ticket escalation','Technical debt','A parallel test'],'Guardrails stop unsafe actions before they take effect.'],
['The author of a key automation script has left, and nobody knows how it works. Which consideration was missed?',['Ongoing supportability','Scalability','Reaction time','Standard baselines'],'Somebody has to be able to maintain automation over time.'],
['Where should code be scanned for flaws so that they are found as early as possible?',['In the CI/CD pipeline','In production only','During the yearly audit','After the release'],'Scanning at each code change finds problems when they are cheapest to fix.']]},

{ id:'4-7', o:'4.7', d:4, t:'Incident response', v:[M7('incident-response','Incident response'),M7('incident-planning','Incident planning'),M7('digital-forensics','Digital forensics')],
body:`Learn the order. Many questions ask "what should happen **next**?"

1. Preparation | Plans, tools, contacts and training, before anything happens.
2. Detection | Noticing it.
3. Analysis | Is it real? How bad? What's affected?
4. Containment | **Stop it spreading.** Isolate the machine.
5. Eradication | Remove the cause: malware, bad accounts, the flaw.
6. Recovery | Restore and return to normal. Watch closely.
7. Lessons learned | What went well, what didn't, and what to change.

! An infected laptop is confirmed: **contain** first by taking it off the network. Don't wipe it (that loses evidence), and don't switch it off if you need its memory.

## Practice
Tabletop | Talk through it.
Simulation | Act it out.

## Finding out more
- **Root cause analysis**: why it happened, not only what.
- **Threat hunting**: looking for attackers **before** an alert.

## Forensics
Legal hold | An order to **keep** relevant data.
Chain of custody | A record of everyone who handled the evidence.
Acquisition | Making the copy.
Preservation | Keeping it unchanged, proved with a **hash**.
Reporting | Writing up what was done and found.
E-discovery | Finding electronic records for a legal case.

Collect the **most volatile** first: CPU and cache, then memory, then disk, then backups.

## Telling people
Notify leaders, legal, customers and regulators as law and contracts require. Some laws set short deadlines. Decide **in advance** who speaks. In a ransomware case, **negotiation** and any payment are decisions for leaders, lawyers and the insurer, not for the technician.`,
terms:[['Containment','Stopping an incident from spreading.'],['Eradication','Removing the cause of an incident.'],['Recovery','Returning systems to normal and watching them.'],['Lessons learned','A review after an incident to improve next time.'],['Root cause analysis','Finding the underlying reason an incident happened.'],['Threat hunting','Searching for attackers before any alert.'],['Legal hold','An order to keep data that may matter in a legal case.'],['Chain of custody','A record of everyone who handled evidence.'],['Order of volatility','Collecting the evidence that disappears fastest first, such as memory.'],['E-discovery','Finding and producing electronic records for a legal case.']],
q:[['Malware is confirmed on one workstation. What should the responder do next?',['Isolate it from the network','Reinstall the operating system','Hold a lessons learned meeting','Delete its log files'],'Containment follows analysis. It stops the spread and keeps the evidence.'],
['Which evidence should be collected first?',['System memory','The hard disk','Backup tapes','Printed reports'],'Memory disappears when power is lost, so it is the most volatile of these.'],
['An analyst searches the network for signs of attackers, although no alert has fired. What is this?',['Threat hunting','Eradication','E-discovery','Root cause analysis'],'Hunting is proactive. It starts from a theory, not an alert.']]},

{ id:'4-8', o:'4.8', d:4, t:'Data sources for an investigation', v:[M7('log-data','Log data'),M7('digital-forensics','Digital forensics')],
body:`The exam gives you a question to answer and asks **which log** to open.

Firewall log | What traffic was allowed or blocked, by address and port.
Application log | What happened inside one app, such as errors and user actions.
Endpoint log | Programs started and files changed on a device.
OS security log | Logins, failed logins, and permission changes.
IDS or IPS log | Which attack patterns were seen.
Network log | Connections through switches, routers and wireless.
DNS log | Which domain names were looked up.
Web or proxy log | Which sites were visited.
Metadata | Data **about** data: email headers, photo location, file dates.

! Who signed in at 2 a.m.? OS security log. Did this PC contact a bad domain? DNS log. Where did this email really come from? The **headers**.

## Other sources
Vulnerability scans | What was weak at the time.
Automated reports | Regular summaries.
Dashboards | A quick view of right now.
Packet captures | The actual traffic.

## Artifacts
- **Memory dump**: running programs, network connections, and sometimes encryption keys.
- **Disk image**: an exact, **bit-for-bit** copy, including deleted space.
- Registry entries, browser history, scheduled tasks.

## Keeping it trustworthy
- Work on a **copy**, never the original.
- Use a **write blocker** when copying a disk.
- **Hash** the original and the copy. If they match, nothing changed.
- Send logs to a **central server**, so an attacker can't erase them.
- Use **write once, read many (WORM)** storage.
- Sync clocks, and note the time zone.

## People and parsing
Work with **HR** if an employee is involved and **legal** on what you may look at. **Parsing** turns raw logs from different systems into the same fields so they can be searched together.`,
terms:[['Metadata','Data about data, such as email headers or photo location.'],['Memory dump','A copy of what was in RAM, including running programs.'],['Disk image','An exact bit-for-bit copy of a drive, including deleted space.'],['Write blocker','A device that lets a drive be read but not changed.'],['WORM storage','Write once, read many. Records can\'t be changed.'],['Log parsing','Turning raw log lines into consistent fields so they can be searched.'],['OS security log','Records logins, failed logins and permission changes.'],['DNS log','Shows which domain names were looked up.']],
q:[['How can an examiner prove that a disk image matches the original drive?',['Compare hashes of both','Compare file names','Check the size of both','Encrypt both copies'],'Matching hashes show that the two are identical.'],
['An analyst wants to know whether a PC contacted a known malicious domain. Which source is best?',['DNS logs','OS security log','Vulnerability scan','Application log'],'DNS logs show which names each machine looked up.'],
['Attackers often erase logs on a machine they control. What best protects the records?',['Sending them to a central log server','Keeping them on the same disk','Making the files read-only for users','Renaming the log folder'],'A separate copy survives even if the local one is wiped.']]}
);
