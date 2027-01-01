// Speed sort: one set for each lesson. "lesson | title | group | group (| group)", then the terms for each group in order.
const SORTS = `
1-1a | Confidentiality, integrity or availability? | Confidentiality | Integrity | Availability
Encryption; Access permissions; Data masking; Need to know
Hashing; Digital signature; Detecting changed files; Version history check
Backup power; Load balancer; Spare server; DDoS protection
1-1b | What does the control do? | Preventive | Detective | Corrective
Door lock; Firewall block rule; MFA; Disk encryption
Motion sensor; Log review; Camera recording; Intrusion detection alert
Restoring from backup; Removing malware; Patching after an attack; Fire extinguisher
1-2 | Before or after the change? | Before | After
Impact analysis; Get approval; Write a backout plan; Test in a sandbox; Pick the maintenance window; Name an owner
Confirm it works; Update the diagrams; Close the ticket; Update the procedures; Record the new version
1-3a | Symmetric or asymmetric? | Symmetric | Asymmetric
AES; One shared key; Fast for bulk data; Full-disk encryption; Same key locks and unlocks
RSA; ECC; Public and private keys; Diffie-Hellman; Used for signatures; Slower, safe key exchange
1-3b | Hash, signature or certificate? | Hash | Signature | Certificate
SHA-256; Fixed-length fingerprint; Salt is added to it; Can't be reversed
Made with a private key; Gives non-repudiation; Proves who sent it; Approves a contract
Issued by a CA; Asked for with a CSR; Revoked on a CRL; Links a name to a public key
3-1a | Who looks after it in IaaS? | You | Provider
Operating system patches; Your data; User accounts; Firewall rules on your server; Application updates
Building security; Physical servers; Power and cooling; The hypervisor; Broken disks; Network cables
3-1b | Which kind of system? | Container | Virtual machine | Industrial or embedded
Shares the host's kernel; Starts in seconds; Packs an app with its libraries; Managed by Kubernetes
Has its own operating system; Runs on a hypervisor; Risk of VM escape; Takes a snapshot of a whole computer
SCADA; Controls a pump; Often can't be patched; Real-time operating system
3-2a | Inline or passive? | Can block traffic | Only watches
IPS; Firewall; Inline proxy; WAF in blocking mode; Device set to fail-closed
IDS; SPAN port monitor; Network tap; Packet capture tool; NetFlow collector
3-2b | Secure or not? | Encrypted | Sends plain text
SSH; HTTPS; SFTP; LDAPS; SNMPv3; IPsec ESP
Telnet; HTTP; FTP; LDAP; SNMPv1; IPsec AH only
3-2c | Zero Trust planes | Control plane | Data plane
Policy engine; Policy administrator; Adaptive identity; Decides who gets access; Policy-driven access control; Threat scope reduction
Policy enforcement point; Subject and system; Implicit trust zones; Carries the actual traffic; Blocks or allows the connection
3-3a | Where is the data? | At rest | In transit | In use
File on a laptop disk; Backup tape; Database on a server; Photo in cloud storage
Email on its way; Web page loading; File moving over a VPN; Video call
Open in memory; Being calculated by the CPU; Document on the screen; Records loaded for a report
3-3b | Hide, swap or scramble? | Masking | Tokenization | Encryption
Shows only the last four digits; Stars on a receipt; Hides part of a value on screen
Random stand-in value; Original kept in a vault; Used for saved payment cards
Reversed with a key; AES; Protects a whole disk; Turns text into ciphertext
3-4a | Hot, warm or cold? | Hot site | Warm site | Cold site
Ready almost at once; Live copy of the data; Costs the most; Fits an RTO of minutes
Equipment but no current data; Ready in hours or a day; The middle price
Empty room with power; Costs the least; Takes days or weeks; Bring your own servers
3-4b | Which backup? | Full | Incremental | Differential
Copies everything; Slowest to make; Restore it by itself; The start of every set
Changes since the last backup of any kind; Smallest and fastest to make; Restore needs every piece
Changes since the last full; Grows each day; Restore needs the full and the latest one
2-1 | Threat, vulnerability or risk? | Threat | Vulnerability | Risk
A ransomware gang; A hurricane; An angry insider; A phishing crew
An unpatched server; A default password; An unlocked door; A missing input check
Likelihood times impact; A 20% chance of losing $50,000; What a register lists and ranks
2-2 | Who is behind it? | Nation-state | Organized crime | Hacktivist
Stays hidden for months; Steals defense designs; Has huge resources; Spies on another government
Wants a ransom; Sells stolen cards; Runs like a business; Demands cryptocurrency
Defaces a site to protest; Driven by beliefs; Leaks files to embarrass a company; Floods a site for a cause
2-3a | How did it reach you? | Email | Phone or text | In person
Phishing; Business email compromise; Spear phishing; A fake invoice attached
Vishing; Smishing; A cloned voice calling; A fake delivery text
Tailgating; Shoulder surfing; Dumpster diving; A fake repair worker
2-3b | Which way in? | Device | Supply chain | Network
USB stick in the car park; Old, unsupported phone; Stolen laptop; Infected memory card
Hacked software update; A flaw in a shared library; A breached IT provider; Fake hardware from a reseller
Open port; Weak Wi-Fi password; Bluetooth left on; Exposed remote desktop
2-4a | Which kind of weakness? | Injection | Memory | Timing
' OR 1=1; Input run as a command; Fixed with parameterized queries; A script placed in a comment box
Buffer overflow; Writing past the end; Crashes from too much input; Use after free
Race condition; Checked, then changed before use; TOC/TOU; Two requests at the same moment
2-4b | Who or what is weak? | Account | Cloud setup | Device
Shared admin login; Leaver's login still works; Too many permissions; Reused password
Public storage bucket; Open security group; Key left in public code; Logging turned off in the console
Jailbroken phone; Sideloaded app; Out-of-date firmware; End-of-life router
2-5a | Name that malware | Worm | Trojan | Ransomware
Spreads by itself; Needs no clicks; Moves from computer to computer; Uses up the network
Hidden in a free game; Looks useful; Opens a back door quietly; You install it yourself
Locks your files; Demands payment; Leaves a note; Beaten by offline backups
2-5b | What is being attacked? | Name lookups | Wi-Fi | Availability
DNS poisoning; Right address, wrong site; Domain hijacking; A changed hosts file
Evil twin; Deauthentication attack; Jamming; A rogue access point
DDoS; Amplified traffic; A botnet flood; Reflected DNS replies
2-5c | Password attack or web attack? | Password attack | Web application attack
Spraying; Brute force; Credential stuffing; Dictionary attack; Rainbow table; Pass the hash
SQL injection; Cross-site scripting; Directory traversal; CSRF; SSRF; Command injection
2-5d | What does the clue point to? | Stolen account | Malware on a device | Covered tracks
Impossible travel; Sign-in at 3 a.m.; Lockouts for no reason; Two sessions in two countries
CPU at 100% all night; Antivirus sites blocked; Regular calls to an odd address; Unknown programs running
Missing logs; Logging turned off; A two-hour gap; Changed log times
2-6 | How was the AI attacked? | Attack on training | Attack through the prompt | AI used as a weapon
Data poisoning; Mislabeled samples added; Back door hidden in a model
Prompt injection; Jailbreaking; Hidden text in a web page; "Ignore your rules"
Deepfake voice; Perfect phishing emails; Fake video of the boss; Faster password guessing
4-1a | Hardening or deception? | Hardening | Deception
Turn off unused ports; Remove default passwords; Allow list of programs; Disk encryption; Uninstall old software; Secure baseline
Honeypot; Honeynet; Honeyfile; Honeytoken; Fake database password; DNS sinkhole
4-1b | Where does it work? | Network | Endpoint | Web application
NGFW; IPS; NAC; Screened subnet
EDR; Host firewall; File integrity monitoring; Antivirus
WAF; Blocks SQL injection; Filters form input; Sits in front of a shop
4-1c | SPF, DKIM or DMARC? | SPF | DKIM | DMARC
Lists approved servers; Checks the sending address; Is this server allowed?
Signs each message; Shows the mail wasn't changed; Uses a public key in DNS
None, quarantine or reject; Says what to do on failure; Sends reports to the owner
4-2 | Which stage of an asset's life? | Getting it | Using it | Retiring it
Purchase approval; Check the supplier; Record it on arrival; Choose an approved model
Assign an owner; Scan for unknown devices; Update the inventory; Track where it is
Cryptographic erase; Shredding; Certificate of destruction; Sanitize the disk
4-3 | Find it, fix it or check it? | Find | Fix | Verify
Vulnerability scan; Penetration test; Bug bounty; Threat feed
Install the patch; Isolate the device; Change the setting; Add a compensating control
Rescan; Audit the result; Confirm the flaw is gone; Check that the patch installed
4-4 | Which tool? | SIEM | NetFlow | SOAR
Correlates many logs; One place for every alert; Searches past events
Who talked to whom; How much data was sent; Traffic without its contents
Runs a playbook; Responds automatically; Disables an account without waiting
4-5a | Which sign-in standard? | SAML | OAuth | Kerberos
XML messages; Signs staff in to web apps; Common for company SSO
Lets an app use your photos; Authorization, not login; Gives limited access tokens
Uses tickets; Windows domain sign-on; Key distribution center
4-5b | Which factor is it? | Something you know | Something you have | Something you are
Password; PIN; Security question; Passphrase
Security key; Authenticator app; Smart card; Hardware token
Fingerprint; Face scan; Iris scan; Voice pattern
4-6 | Good for automation or for a person? | Automate it | Ask a person
Creating new accounts; Blocking public buckets; Scanning code for flaws; Resetting test servers; Opening a ticket from an alert
Accepting a big risk; Shutting down the payment system; Deciding to tell customers; Approving an exception; Firing an employee
4-7 | Which phase? | Containment | Eradication | Recovery
Unplug the computer; Isolate the network part; Lock the stolen account; Block the attacker's address
Remove the malware; Close the flaw it used; Delete the attacker's accounts; Rebuild from a clean image
Restore the files; Bring services back; Watch closely for a return; Put the server back online
4-8 | Which source answers it? | Firewall log | Endpoint log | Packet capture
Was the connection blocked?; Which port was allowed?; Did it reach a bad address?
Which program started?; Who signed in to this PC?; Was a USB stick used?
What exactly was sent?; Read the full contents; Rebuild a downloaded file
5-1 | Which document? | Policy | Standard | Guideline
What we do and why; Set by leadership; Acceptable use
Exact and required; AES-256 on every laptop; Passwords need 14 characters; Lock after five minutes
Only a suggestion; "We recommend"; Optional advice; Friendly best practice
5-2 | What do you do with the risk? | Mitigate | Transfer | Avoid
Install a firewall; Add MFA; Build a flood barrier; Train the staff
Buy insurance; Have a contractor take the liability; Share the cost with an insurer
Close the risky service; Don't enter that market; Cancel the project; Stop collecting the data
5-3 | Which agreement? | SLA | NDA | SOW
Promises 99.9% uptime; Refund if the service is slow; Sets a response time
Keep our plans secret; Signed before sharing designs; Protects confidential talks
Tasks and dates; The price of one project; What will be delivered; Added under an MSA
5-4 | Which rule applies? | GDPR | PCI DSS | HIPAA
People in the EU; Right to be forgotten; 72 hours to report a breach
Card payments; A shop that takes credit cards; Protects card numbers
US health records; A hospital in Ohio; Patient files
5-5 | Passive or active? | Passive reconnaissance | Active reconnaissance
Reading job ads; Looking at staff profiles; Searching public records; Checking domain registration; Reading the company website
Port scan; Pinging servers; Vulnerability scan; Calling the help desk with questions; Trying doors in the building
5-6 | Report it or carry on? | Report it | Normal
A text from the "CEO" about gift cards; A login page with a strange address; A caller asks for your password; New bank details by email; A stranger follows you in; An approval request you didn't start
A calendar invite from your manager; The yearly training reminder you were told about; A visitor signed in with a badge; A ticket reply that you asked for; A lock screen after five minutes
`.trim().split('\n').reduce((A, r) => {
  const x = A.at(-1); if (!x || x.g.length === x.n.length) { const [id, t, ...n] = r.split(' | '); A.push({ id, t, n, g: [] }); } else x.g.push(r.split('; ')); return A;
}, []).map(x => ({ id: x.id, t: x.t, n: x.n, items: x.g.flatMap((g, i) => g.map(w => ({ w, g: i }))) }));
