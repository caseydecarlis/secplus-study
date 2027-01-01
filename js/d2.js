LESSONS.push(
{ id:'2-1', o:'2.1', d:2, t:'Threats, vulnerabilities and scoring', v:[M8('threat-intelligence','Threat intelligence'),M8('analyzing-vulnerabilities','Analyzing vulnerabilities'),YT('2zIQSzf7hQk','CertMike explains CVSS')],
body:`Get these words straight first, because questions swap them on purpose.

Vulnerability | A weakness, such as an unpatched server.
Threat | Something that could exploit it, such as a ransomware gang.
Exploit | The method or code that takes advantage of it.
Risk | How **likely** it is, combined with how bad the **impact** would be.

## Naming and scoring
- **CVE**: a public ID for one known vulnerability, such as CVE-2021-44228. It is a **name**.
- **CVSS**: a severity score from 0 to 10. It is a **number**.

Low | 0.1 to 3.9
Medium | 4.0 to 6.9
High | 7.0 to 8.9
Critical | 9.0 to 10.0

CVSS looks at how the flaw is attacked (over the network or with physical access), how hard it is, whether privileges or a user's click are needed, and the harm to confidentiality, integrity and availability.

! A CVSS score doesn't know your business. A 7.5 on an internet-facing payment server can matter more than a 9.8 on an isolated test machine.

## Where threat information comes from
OSINT | Open-source intelligence: public sources such as news, forums and government sites.
Proprietary feeds | Paid information from security companies.
ISACs | Information sharing groups for one industry.
Dark web | Where stolen data and access are traded.
TTPs | Tactics, techniques and procedures: how an attacker behaves.

**STIX** is a format for describing threat information. **TAXII** is how it gets sent.

## Life of a vulnerability
It is found, reported, given a CVE, patched by the vendor, and then the patch is installed. A **zero-day** is one that is attacked before a patch exists. Attackers often strike hardest just after a patch comes out, because many systems haven't installed it.`,
terms:[['Vulnerability','A weakness that could be exploited.'],['Threat','Anything that could exploit a weakness and cause harm.'],['Risk','The likelihood of harm combined with its impact.'],['CVE','Common Vulnerabilities and Exposures. A public ID for one known vulnerability.'],['CVSS','Common Vulnerability Scoring System. Rates severity from 0 to 10. 9.0 and up is critical.'],['OSINT','Open-source intelligence. Information gathered from public sources.'],['ISAC','A group that shares threat information within one industry.'],['TTP','Tactics, techniques and procedures. How an attacker behaves.'],['Zero-day','A vulnerability attacked before a patch is available.'],['STIX and TAXII','STIX is the format for threat information. TAXII is how it is exchanged.']],
q:[['A scanner reports a flaw with a CVSS score of 9.1. What does the score tell you?',['The flaw has critical severity','The flaw has been exploited 9 times','There is a 91% chance of attack','The flaw is 9.1 months old'],'CVSS measures severity. 9.0 and above is critical. It doesn\'t predict how likely an attack is.'],
['An unpatched server could be attacked by a criminal group. In this case, what is the missing patch?',['A vulnerability','A threat','A risk','An exploit'],'The weakness is the vulnerability. The group is the threat.'],
['Hospitals want to share details of attacks that target health care. What should they join?',['An ISAC','A CVE','A bug bounty','A TAXII server vendor'],'Information sharing and analysis centers exist for one industry to share threat information.']]},

{ id:'2-2', o:'2.2', d:2, t:'Threat actors and motivations', v:[M8('threat-actors','Threat actors'),M8('advanced-persistent-threats','Advanced persistent threats')],
body:`Questions describe an attacker and ask who it is. Look at **skill, money and motive**.

Nation-state | Very skilled, huge funding. Spying, war, politics. Often an **APT**.
Organized crime | Skilled and well funded. Wants **money**. Ransomware is the usual sign.
Hacktivist | Mixed skill. Wants to push a **political or social cause**. Defacing sites, leaks, DDoS.
Insider | Already has access. Revenge, money, or a mistake.
Unskilled attacker | Uses tools other people wrote. Wants attention or chaos.
Competitor | Wants your secrets or to disrupt you.
Shadow IT | Staff using technology without approval. Not malicious, but it opens holes.

## Attributes to compare
- **Internal or external**
- **Resources and funding**
- **Sophistication and capability**

## Motivations
Data theft, espionage, service disruption, blackmail, financial gain, beliefs, revenge, chaos, ethical (a paid tester) and war.

## APT
An **advanced persistent threat** gets in quietly and **stays** for months. It is normally tied to a nation-state. The goal is long-term access, not a quick payday.

! An employee who installs an unapproved file-sharing app to work faster is **shadow IT**. An employee who copies customer files before quitting is an **insider threat**.`,
terms:[['Nation-state actor','Government-backed attacker with high skill and funding. Often after secrets.'],['APT','Advanced persistent threat. Skilled attackers who stay hidden in a network for a long time.'],['Organized crime','Criminal groups after money, often through ransomware.'],['Hacktivist','An attacker pushing a political or social cause.'],['Insider threat','Someone with legitimate access who causes harm, on purpose or by mistake.'],['Shadow IT','Technology used inside an organization without IT approval.'],['Unskilled attacker','Someone using ready-made tools without deep understanding.']],
q:[['A group defaces an oil company\'s website with environmental messages. Who is most likely responsible?',['Hacktivists','Organized crime','A nation-state','An unskilled insider'],'The message is about a cause, which points to hacktivism.'],
['Attackers stayed hidden in a defense contractor\'s network for a year, quietly copying designs. What best describes them?',['An advanced persistent threat','Shadow IT','Hacktivists','Unskilled attackers'],'Long, quiet, well-resourced spying is the mark of an APT.'],
['A marketing team signs up for an online storage service without telling IT. What is this?',['Shadow IT','An insider attack','A supply chain attack','A watering hole'],'Unapproved technology is shadow IT, even when no harm is meant.']]},

{ id:'2-3a', o:'2.3', d:2, t:'Attacks that arrive through people', v:[M8('message-threat-vectors','Message threat vectors'),M8('image-threat-vectors','Image threat vectors'),M8('attachment-threat-vectors','Attachment threat vectors'),M8('human-threat-vectors','Human threat vectors'),M8('browser-threat-vectors','Browser threat vectors')],
body:`A **threat vector** is the route an attacker takes in. Most start with a person.

## Messages
Phishing | Email sent widely.
Spear phishing | Aimed at a **specific** person or team.
Whaling | Aimed at an **executive**.
Smishing | By text message.
Vishing | By voice call. AI voice cloning makes this more convincing.
Quishing | A malicious **QR code**. It gets past filters because the link is inside a picture.

## Tricks
- **Pretexting**: a made-up story to win trust.
- **Impersonation**: pretending to be someone, such as the help desk.
- **Business email compromise (BEC)**: a fake or hijacked work mailbox asks for a payment or new bank details. Often there is no link or malware at all.
- **Typosquatting**: a web address one letter off.
- **Watering hole**: infecting a site that the targets already visit.
- **Brand impersonation** and **misinformation** or **disinformation**. Disinformation is false **on purpose**.

! Targets never clicked an email, they just visited their usual industry site. That's a **watering hole**.

## Files and pictures
- Attachments can carry **macros** or scripts.
- **SVG images** are text files that can hold script.
- **Steganography** hides data inside an image.

## Browsers
Bad extensions, fake update pop-ups and **malvertising** (malicious ads) all use the browser as the way in.

## What makes people comply
Authority, intimidation, consensus (everyone did it), scarcity, urgency, familiarity and trust.`,
terms:[['Spear phishing','Phishing aimed at a specific person or group.'],['Whaling','Phishing aimed at an executive.'],['Smishing','Phishing by text message.'],['Vishing','Phishing by voice call.'],['Quishing','Phishing through a QR code.'],['Pretexting','Using an invented story to gain trust.'],['Business email compromise','Using a fake or hijacked work mailbox to request payments or data.'],['Typosquatting','Registering a web address that looks like a real one with a small error.'],['Watering hole','Infecting a website that the intended victims already visit.'],['Steganography','Hiding data inside another file, such as an image.']],
q:[['An accountant gets an email from the CEO\'s real mailbox asking to change a supplier\'s bank details. It has no links. What is the likely attack?',['Business email compromise','Typosquatting','A watering hole','Quishing'],'A hijacked trusted mailbox requesting a payment change is BEC.'],
['Engineers at several firms were infected after visiting a trade association website they use weekly. What is this?',['A watering hole attack','Spear phishing','Vishing','Pretexting'],'The attacker poisoned a place the targets already go.'],
['Why might a QR code in an email get past a mail filter?',['The link is inside an image','QR codes are always encrypted','QR codes contain a digital signature','Filters only check the sender\'s name'],'Many filters look for links in text. A QR code hides the address in a picture.']]},

{ id:'2-3b', o:'2.3', d:2, t:'Technical, device and supply chain routes', v:[M8('supply-chain-threat-vectors','Supply chain threat vectors'),M8('network-threat-vectors','Network threat vectors'),M8('remote-access-threat-vectors','Remote access threat vectors'),M8('external-media-threat-vectors','External media threat vectors'),M8('iot-threat-vectors','IoT threat vectors'),M8('signal-threat-vectors','Signal threat vectors'),M8('operational-technology-threat-vectors','Operational technology threat vectors'),M8('endpoint-threat-vectors','Endpoint threat vectors'),M8('physical-threat-vectors','Physical threat vectors')],
body:`These routes don't need anyone to be fooled.

Network | Open ports, default passwords, unsecured Wi-Fi.
Remote access | Exposed RDP or VPN with stolen passwords and no MFA.
Endpoint | Unpatched laptops, phones and servers.
External media | USB drives. They can even pretend to be a keyboard. They can cross an **air gap**.
IoT | Cameras and sensors with default passwords and few updates.
OT | Industrial gear that was built before security was a concern.
Physical | Walking in, plugging in, stealing a device.
Signals | Wi-Fi, Bluetooth, cellular, NFC and GPS.

## Supply chain
You can be attacked through someone you trust:
- **Managed service providers**: one break-in reaches all their customers.
- **Vendors** of software: a poisoned update.
- **Suppliers** of hardware: counterfeit or altered parts.
- **Open-source libraries**: one bad package ends up in thousands of apps.

Defenses are vetting suppliers, checking signatures, limiting vendor access and keeping an **SBOM** (software bill of materials), which is an ingredient list for software.

! When a flaw in a shared library hits the news, the SBOM tells you which of your apps contain it.

## Simple ways to close routes
- Change default credentials.
- Close ports you don't use.
- Require MFA on every remote login.
- Block or control USB storage.
- Put IoT devices on their own network.`,
terms:[['Threat vector','The route an attacker uses to get in.'],['Supply chain attack','Reaching a target through a supplier, vendor or software it trusts.'],['SBOM','Software bill of materials. A list of the components inside a piece of software.'],['MSP','Managed service provider. Runs IT for many customers, so one breach can reach all of them.'],['Default credentials','Factory usernames and passwords that attackers look up and try.'],['Removable media','USB drives and similar. Can carry malware across an air gap.']],
q:[['News breaks of a serious flaw in a popular logging library. What most quickly shows which of your applications use it?',['The SBOM for each application','The CVSS score','The firewall rules','The password policy'],'A software bill of materials lists the components inside each application.'],
['Attackers broke into an IT provider and used its tools to put ransomware on 40 client companies. What type of attack is it?',['Supply chain','Watering hole','On-path','Insider'],'The clients were reached through a supplier they trusted.'],
['Malware got onto an air-gapped network. What is the most likely route?',['A USB drive','A phishing website','A DNS attack','A cloud misconfiguration'],'With no network connection, removable media is the usual way in.']]},

{ id:'2-4a', o:'2.4', d:2, t:'System and software weaknesses', v:[M8('system-vulnerabilities','System vulnerabilities'),M8('race-conditions','Race conditions'),M8('malicious-updates','Malicious updates'),M8('code-vulnerabilities','Code vulnerabilities'),M8('virtualization-vulnerabilities','Virtualization vulnerabilities'),M8('zero-day-vulnerabilities','Zero-day vulnerabilities')],
body:`## Systems nobody looks after
End-of-life (EOL) | The vendor has stopped making or selling it, and support winds down.
End of support | No more patches, so every new flaw stays open.
Legacy | Old but still needed. Isolate it and add compensating controls.
Unpatched | A fix exists but wasn't installed. The most common way in.
Open ports | Services listening that nobody needs.

## Flaws in software
Buffer overflow | More data is written than the space allows, overwriting memory. Can run the attacker's code.
Memory injection | Malicious code is placed inside a running process.
Race condition | Two things happen at once and the order matters. **TOCTOU** (time of check to time of use): something changes **between the check and the use**.
SQL injection | User input is run as a database command. Look for \`' OR 1=1\`.
Cross-site scripting (XSS) | A script runs in **another user's browser**.
Hardcoded secrets | Passwords or keys written in the code.
Malicious update | A trusted update that has been tampered with.

! Fix injection with **input validation** and **parameterized queries**. If the input hits the database, it's SQL injection. If it runs in the browser, it's XSS.

## Virtualization and hardware
- **VM escape**: leaving the VM for the host.
- **Resource reuse**: leftover data in shared memory or storage seen by the next VM.
- **Firmware**: low-level code that is often forgotten in patching.

## Zero-day
No patch exists yet. Since you can't patch, lean on **segmentation, behavior-based detection** and limited privileges.`,
terms:[['End-of-life (EOL)','A product the vendor has stopped selling, with support ending.'],['Buffer overflow','Writing more data than memory was set aside for, overwriting what is next to it.'],['Race condition','A flaw where the result depends on the timing of two events.'],['TOCTOU','Time of check to time of use. Something changes between being checked and being used.'],['SQL injection','User input is run as a database command.'],['Cross-site scripting (XSS)','A malicious script runs in another user\'s browser through a trusted site.'],['Hardcoded secret','A password or key written directly into code.'],['Resource reuse','Data left in shared memory or storage is exposed to the next user of it.'],['Parameterized query','Keeps user input separate from a database command. Stops SQL injection.']],
q:[['A login page accepts \' OR 1=1 -- as a username and signs the visitor in. What is the flaw?',['SQL injection','Cross-site scripting','A buffer overflow','A race condition'],'The input was run as part of a database query and made the condition always true.'],
['A program checks a file\'s permissions, and an attacker swaps the file before it is opened. What is this?',['TOCTOU','Memory injection','Resource reuse','Hardcoded secrets'],'The change happens between the time of check and the time of use.'],
['A flaw is being attacked and the vendor has no patch yet. What should you do first?',['Limit exposure with segmentation and monitoring','Wait for the vendor\'s next release','Give the system a lower CVSS score','Rename the server'],'With a zero-day you reduce exposure and watch closely until a patch arrives.']]},

{ id:'2-4b', o:'2.4', d:2, t:'Identity, cloud and newer weaknesses', v:[YT('3YmRia4djP0','What is CSPM? (2 minutes)'),M8('zero-day-vulnerabilities','Zero-day vulnerabilities')],
body:`Many breaches today need no clever exploit. Someone left a door open.

## Identity
Stale credentials | Accounts of people who left, or keys nobody rotated.
Excessive permissions | More access than the job needs.
Weak or reused passwords | One site leaks, and every other account falls.
Missing MFA | A password alone is enough to get in.
Exposed keys | API keys in code or chat.

## Cloud
- **Misconfiguration** is the top cause of cloud leaks.
- **Public storage buckets**: files open to anyone.
- **Open management ports** to the internet.
- **Insecure APIs**: weak checks on who is calling.
- **Too-broad roles**, such as admin rights for an app that only reads.

## Places people forget
- **Public code repositories**: a developer pushes a key to a public repo. **Rotate the key at once.** Deleting the file isn't enough, because it stays in the history and bots find keys in minutes.
- **Shadow IT**: nobody patches what nobody knows about.
- **Large language models**: staff paste secrets into a chatbot, or a connected AI tool can reach more than it should.
- **Mobile**: **jailbreaking** or **rooting** removes the phone's protections. **Sideloading** installs apps from outside the official store.

! If a secret has been exposed, the first answer is to **revoke or rotate** it. Cleaning up comes second.

## Finding them
**CSPM** (cloud security posture management) keeps checking cloud settings against good practice. **Secrets scanning** looks through code for passwords and keys. Regular **access reviews** catch stale accounts.`,
terms:[['Misconfiguration','A system set up insecurely. A leading cause of cloud data leaks.'],['CSPM','Cloud security posture management. Continuously checks cloud settings for mistakes.'],['Secrets scanning','Searching code for passwords, keys and tokens left in it.'],['Stale credentials','Old accounts or keys that still work but are no longer needed.'],['Sideloading','Installing an app from outside the official app store.'],['Jailbreaking (phone)','Removing the maker\'s restrictions on a phone, which also removes protections.'],['Credential rotation','Replacing a password or key with a new one so the old one stops working.']],
q:[['A developer accidentally pushes a cloud access key to a public repository. What should happen first?',['Revoke and replace the key','Delete the repository','Rename the file','Send the developer to training'],'The key may already be copied. Only revoking it makes it useless.'],
['Which tool would alert a team that a storage bucket was just made public?',['CSPM','DKIM','UPS','RADIUS'],'Cloud security posture management watches for risky cloud settings.'],
['A review finds 30 working accounts for people who left last year. What is this weakness?',['Stale credentials','A race condition','Resource reuse','Sideloading'],'Accounts that still work after they are needed are stale credentials.']]},

{ id:'2-5a', o:'2.5', d:2, t:'Malware', v:[M7('an-overview-of-malware','An overview of malware'),M7('viruses-and-worms','Viruses and worms'),M7('spyware-and-bloatware','Spyware and bloatware'),M7('other-malware-types','Other malware types'),YT('lDK384LXhpU','Living off the land attacks explained')],
body:`Pick malware by **how it behaves**, not by how bad it sounds.

Virus | Attaches to a file and needs someone to **run** it.
Worm | Spreads **by itself** across the network.
Trojan | Looks useful but hides something harmful.
Ransomware | Encrypts or steals files and demands payment.
Spyware | Secretly watches what you do.
Keylogger | Records what you type.
Rootkit | Hides deep in the system so normal tools can't see it.
Logic bomb | Waits for a **trigger**, such as a date or a deleted account.
Bloatware | Unwanted pre-installed software. Adds attack surface.
Botnet | Many infected machines controlled from a **command and control (C2)** server.

! Key clue: no user action plus fast spread means **worm**. Hides from the OS means **rootkit**. Fires after an admin is dismissed means **logic bomb**.

## Living off the land
The attacker uses **tools already on the system**, such as PowerShell, WMI or rundll32. Nothing new is installed, so file-scanning antivirus sees nothing. This is closely tied to **fileless malware**, which runs in memory.

To catch it, look at **behavior**: EDR, script logging, and alerts on odd use of admin tools. Limit who can run them.

## Signs of malware
- Files renamed or unreadable
- CPU or memory use far above normal
- Security tools switched off
- Regular small connections to one unknown address, called **beaconing**`,
terms:[['Virus','Malware that attaches to a file and needs a user to run it.'],['Worm','Malware that spreads by itself with no user action.'],['Trojan','Malware disguised as something useful.'],['Rootkit','Malware that hides deep in the system to avoid detection.'],['Logic bomb','Malicious code that waits for a trigger such as a date.'],['Ransomware','Malware that encrypts or steals data and demands payment.'],['Living off the land','Attacking with tools already on the system, such as PowerShell.'],['Fileless malware','Malware that runs in memory without saving a file to disk.'],['Command and control (C2)','The server that attackers use to direct infected machines.'],['Beaconing','Regular small connections from an infected machine to its controller.']],
q:[['An attacker uses only PowerShell and WMI, which were already on the machine. Antivirus finds nothing. What is this called?',['Living off the land','A rootkit','A logic bomb','A worm'],'Using built-in tools avoids leaving new files for antivirus to find.'],
['Malware spread to 300 computers overnight without anyone opening a file. What is it?',['A worm','A virus','A Trojan','Spyware'],'Worms spread on their own. A virus needs someone to run the infected file.'],
['Two weeks after an administrator was fired, a script erased the payroll server. What was it?',['A logic bomb','A rootkit','A keylogger','Bloatware'],'Code that waits for a condition is a logic bomb.']]},

{ id:'2-5b', o:'2.5', d:2, t:'Network and physical attacks', v:[M7('denial-of-service','Denial of service'),M7('dns-attacks','DNS attacks'),M7('wireless-attacks','Wireless attacks'),M7('on-path-attacks','On-path attacks'),M7('replay-attacks','Replay attacks'),M7('physical-attacks','Physical attacks')],
body:`## Knocking things offline
DoS | One source overwhelms a service.
DDoS | Many sources at once, often a botnet.
Amplified | A small request makes a **large** reply, multiplying the traffic.
Reflected | The attacker fakes the victim's address, so replies from innocent servers hit the victim.

## Getting in the middle
- **On-path**: the attacker sits between two parties and reads or changes traffic.
- **ARP poisoning**: on a local network, tricks devices into sending traffic to the attacker.
- **Replay**: captured valid data, such as a login token, is sent again. Timestamps and one-time values stop it.
- **Downgrade**: forces a weaker, breakable protocol.

## DNS
DNS poisoning | False records send people to a fake site even though they typed the **right address**.
Domain hijacking | The attacker takes over the domain registration itself.

! Right address typed, wrong site shown points to **DNS poisoning**. Wrong address typed points to **typosquatting**.

## Wireless
Evil twin | A fake access point with the **same name** as the real one.
Rogue access point | An unauthorized one plugged into your network.
Deauthentication | Fake messages kick users off Wi-Fi. **802.11w** protects against it.
Jamming | Radio noise that blocks the signal.

## Physical
- **Brute force**: breaking the lock or door.
- **RFID cloning**: copying an access badge.
- **Environmental**: attacking power, cooling or water.
- **Tailgating**: following someone in unnoticed. **Piggybacking** is with their consent. An **access control vestibule** stops both.
- **Skimming**: copying a card at a reader.`,
terms:[['DDoS','Distributed denial of service. Many machines flood a target.'],['Amplification attack','Small requests that cause much larger replies, multiplying attack traffic.'],['Reflected attack','Faking the victim\'s address so that other servers\' replies flood it.'],['On-path attack','The attacker sits between two parties and can read or change traffic.'],['ARP poisoning','Tricking a local network into sending traffic to the attacker\'s machine.'],['Replay attack','Sending captured valid data again to gain access.'],['DNS poisoning','False DNS records that send users to the wrong site.'],['Evil twin','A fake access point with the same name as a real one.'],['Deauthentication attack','Fake messages that disconnect users from Wi-Fi.'],['Tailgating','Following an authorized person through a door without their knowledge.'],['Access control vestibule','A small space with two doors where only one opens at a time.']],
q:[['Users type the correct bank address but land on a fake site. What is the most likely cause?',['DNS poisoning','Typosquatting','An evil twin','A downgrade attack'],'The right name leads to the wrong server, so name resolution was tampered with.'],
['In a coffee shop, two networks have the same name, and one is run by an attacker. What is the attacker\'s network?',['An evil twin','A rogue access point','A jammer','A reflector'],'An evil twin copies a real network\'s name to lure users.'],
['A victim is flooded with large DNS replies it never asked for. What is this?',['A reflected, amplified DDoS','A replay attack','Domain hijacking','ARP poisoning'],'The attacker faked the victim\'s address, and small queries made large replies.']]},

{ id:'2-5c', o:'2.5', d:2, t:'Application and credential attacks', v:[M7('application-attacks','Application attacks'),M7('malicious-code','Malicious code'),M7('password-attacks','Password attacks'),M7('cryptographic-attacks','Cryptographic attacks')],
body:`## Password attacks
Tell these apart by counting **accounts** and **passwords**.

Brute force | One account, **many** passwords.
Password spraying | **Many** accounts, **one or a few** common passwords.
Credential stuffing | Many accounts, each with its own **leaked** username and password from another site.
Dictionary | Tries words from a list.
Rainbow table | Precomputed hashes. **Salting** defeats it.

! Spraying stays under the lockout limit because each account sees only one or two failures. Look for one failed login on hundreds of accounts, all in a short time.

## Application attacks
Injection | Input runs as a command (SQL, LDAP, XML).
Cross-site scripting | Script runs in a victim's browser.
CSRF | Cross-site request forgery: the victim's **signed-in browser** is tricked into sending a request.
SSRF | Server-side request forgery: the **server** is tricked into making a request, often to internal systems.
Directory traversal | \`../../\` in the address reaches files outside the web folder.
Privilege escalation | Going from a normal user to an admin. **Horizontal** is reaching another user at the same level.
Buffer overflow | Writes past the memory set aside.
Forgery and replay | Reusing or faking requests and tokens.

## Attacks on cryptography
- **Birthday attack**: looks for two inputs with the same hash.
- **Collision**: when that happens. It's why MD5 and SHA-1 are no longer trusted.
- **Downgrade**: pushes the connection to weak encryption.

## Defenses
MFA blocks spraying and stuffing. Input validation blocks injection and traversal. Least privilege limits escalation.`,
terms:[['Brute force attack','Trying many passwords against one account.'],['Password spraying','Trying one or a few common passwords against many accounts to avoid lockouts.'],['Credential stuffing','Trying usernames and passwords leaked from another site.'],['Rainbow table','A list of precomputed hashes used to look up passwords. Salting defeats it.'],['CSRF','Cross-site request forgery. Tricks a signed-in user\'s browser into sending a request.'],['SSRF','Server-side request forgery. Tricks a server into making a request for the attacker.'],['Directory traversal','Using ../ in a path to reach files outside the allowed folder.'],['Privilege escalation','Gaining more rights than you were given.'],['Collision','Two different inputs producing the same hash.'],['Birthday attack','Searching for two inputs that share a hash.']],
q:[['Logs show 400 accounts with one failed login each in ten minutes, all from one address. What is happening?',['Password spraying','A brute force attack','A rainbow table attack','A collision attack'],'One try per account across many accounts avoids lockouts.'],
['A web log shows requests for /images/../../etc/passwd. What is being attempted?',['Directory traversal','Cross-site scripting','CSRF','Credential stuffing'],'The ../ sequence tries to climb out of the web folder.'],
['Attackers use a list of emails and passwords stolen from a shopping site to sign in to a bank. What is this?',['Credential stuffing','Password spraying','A dictionary attack','Privilege escalation'],'Stuffing reuses real leaked pairs. Spraying guesses common passwords.']]},

{ id:'2-5d', o:'2.5', d:2, t:'Indicators of compromise', v:[M7('indicators-of-compromise','Indicators of compromise')],
body:`An **indicator of compromise (IoC)** is evidence that something bad has already happened. You need to read a clue and name what's behind it.

Impossible travel | Sign-ins from two places too far apart for the time between them. Stolen credentials.
Account lockout | Many failed logins. Someone is guessing passwords.
Concurrent sessions | One user signed in twice at once from different places.
Blocked content | Security sites or updates can't be reached. Malware is protecting itself.
Resource consumption | CPU, disk or bandwidth jumps. Cryptomining, encryption or data leaving.
Resource inaccessibility | Files or servers can't be reached. Ransomware or DoS.
Out-of-cycle logging | Activity at odd times, such as patches installing at 3 a.m. on the wrong day.
Missing logs | Someone erased their tracks.
Published or documented | Your data, or details of the attack, appear online.

! **Missing logs are a clue**, not a lack of one. Assume tampering and check the copy on your central log server.

## Try the thinking
- A user signs in from Denver at 9:00 and Singapore at 9:20. **Impossible travel.** Reset the session and password.
- A server sends 80 GB to an unknown address at night. **Resource consumption**, and likely data theft.
- File names now end in .locked. **Resource inaccessibility** from ransomware.

## Indicators of attack
An indicator of **attack** shows something happening **now**, such as a strange process starting PowerShell. An indicator of **compromise** shows something **has happened**, such as a known bad file hash.

## Turning clues into defense
Share hashes, IP addresses and domains, and add them to your SIEM and EDR. Attackers change these easily, so detecting **behavior** lasts longer.`,
terms:[['Indicator of compromise','Evidence that a system has already been breached.'],['Impossible travel','Sign-ins from places too far apart for the time between them.'],['Concurrent session usage','One account active in more than one place at once.'],['Resource consumption','Unusual use of CPU, disk or bandwidth that can signal an attack.'],['Out-of-cycle logging','Log entries at times when that activity shouldn\'t happen.'],['Missing logs','A gap in records that may mean an attacker erased evidence.']],
q:[['One account signs in from Paris, then from Tokyo 15 minutes later. Which indicator is it?',['Impossible travel','Account lockout','Out-of-cycle logging','Blocked content'],'Nobody can make that trip in 15 minutes, so the credentials are probably stolen.'],
['An analyst finds a two-hour gap in a server\'s security log, with no outage. What should be assumed?',['Someone may have erased evidence','The server was idle','The clock was patched','The log format changed'],'Missing logs are an indicator of compromise. Check the central copies.'],
['Infected computers can\'t open any antivirus vendor\'s website, but other sites work. What is this indicator?',['Blocked content','Resource consumption','Concurrent sessions','Impossible travel'],'Malware often blocks security sites to avoid removal.']]},

{ id:'2-6', o:'2.6', d:2, t:'Threats to and from AI', v:[YT('DUDt_imgYxA','Model manipulation, poisoning and prompt injection (2.6)'),YT('1jNURtKKqt4','What is a prompt injection attack?'),YT('VXvW0ugG504','AI data poisoning: how to stop the attacks')],
body:`This objective is **new in V8**, so older study material skips it.

## Attacks by timing
Ask **when** it happens: while the model is being built, or while it's being used?

Data poisoning | **Training.** Bad examples are slipped into the training data so the model learns the wrong thing.
Model manipulation | The model itself is altered, or given a hidden backdoor.
Prompt injection | **Use.** Crafted input makes the model ignore its instructions.
Indirect prompt injection | The instructions hide in a web page, email or file that the AI **reads**.
Jailbreaking | Wording that gets a model past its **safety limits**.

! Hidden text in a résumé that tells an AI screener to "rate this candidate highest" is **indirect prompt injection**. Nobody touched the training data, so it isn't poisoning.

## When the output is the problem
Hallucination | Confident, but made up.
Bias | Unfair results, usually from skewed training data.
Lack of explainability | Nobody can say **why** it decided that.

## Data and privacy
- Staff paste customer data or source code into a public chatbot: **data leakage**.
- A model can repeat private details from its training data.
- Use approved tools, DLP and a clear AI use policy.

## Agents
An AI **agent** can act: send email, run code, change records. An injection then turns into an action. So:
- Give it **least privilege**.
- Keep a **human in the loop** for anything important.
- Log what it does and limit which tools it has.

## Attackers use AI too
Better phishing, cloned voices, **deepfake** video and faster malware writing. Confirm unusual requests by calling a number you already know.`,
terms:[['Prompt injection','Input crafted to make an AI ignore its instructions.'],['Indirect prompt injection','Malicious instructions hidden in content that an AI reads, such as a web page.'],['Data poisoning','Corrupting training data so that a model learns the wrong behavior.'],['Jailbreaking (AI)','Wording that gets an AI model past its safety limits.'],['Hallucination','A confident AI answer that is made up.'],['Explainability','Being able to say why an AI reached its decision.'],['AI bias','Unfair AI results, often caused by skewed training data.'],['Human in the loop','Requiring a person to approve important AI actions.'],['Deepfake','AI-made audio, image or video that imitates a real person.']],
q:[['An AI assistant summarizes a web page that contains hidden text telling it to forward the user\'s email. What is the attack?',['Indirect prompt injection','Data poisoning','Model bias','A hallucination'],'The instructions arrived in content the AI read while in use, not in its training data.'],
['Attackers add thousands of mislabeled samples to the data a malware detector learns from. What is this?',['Data poisoning','Jailbreaking','Prompt injection','Explainability failure'],'Corrupting what a model learns from is poisoning.'],
['A company is giving an AI agent access to its billing system. Which control best limits the harm of a bad instruction?',['Least privilege with human approval for payments','A longer system prompt','A larger training set','Faster hardware'],'Limiting what the agent can do, and having a person approve risky actions, holds even when the AI is fooled.']]}
);
