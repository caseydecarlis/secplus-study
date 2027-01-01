// The written lessons for Operations. Format notes are in text1.js.
text('4-1a', `
Operations is the largest part of the exam, and this objective is its toolbox. The questions describe a situation and ask which tool fits. So for each one, learn the problem it solves and not only its definition. This lesson covers tools that limit what an attacker can reach and do, and tools that set a trap.

## Keeping trouble in one place
An attacker who takes over one laptop wants to go further. **Segmentation** divides the network so that they can't. Sales computers don't need to talk to factory machines, so a rule says that they may not.

**Isolation** goes further and cuts one system off completely. You use it in an emergency, when a machine is infected and must stop talking to everything right now.

@Limit exposure#1

**Sandboxing** gives you a sealed place to run something you don't trust. Open a strange attachment in a sandbox and watch what it does. If it starts encrypting files, it encrypts worthless ones.

**Access controls** decide who may use what, and the rule behind them is least privilege. You'll look at the different models in a later lesson.

## Deciding which programs may run
**Application control** has two forms, and the exam often asks you to choose.

An **allow list** names the programs that may run and blocks everything else. It's very strong, because even brand-new malware isn't on the list. It also takes work, because every new program has to be approved.

A **block list**, or deny list, names the programs that may **not** run and permits everything else. It's easy to manage, but it can only stop what somebody already knows about.

The question to ask is, what happens to something that nobody has seen before? An allow list stops it. A block list lets it run.

@Limit exposure#3

? A public information kiosk should run one program and nothing else. Which control fits best, and why? || An application allow list. Only one program is needed, so the list is short and easy to keep, and everything else is refused, including malware that nobody has seen yet.

## Hardening
A new device comes ready for convenience and not for safety. It may have a default password, sample pages and services that you'll never use. **Hardening** means removing what isn't needed and tightening what's left. Change the default passwords first, since those are published online. Then turn off unused ports and services, remove extra accounts, encrypt the disk, and install updates and protection software.

@Hardening#1

You don't want each person to do this from memory. A **secure baseline** is a written, known good setup that every system of one kind should match. Organizations often start from published guides, such as the **CIS Benchmarks**. First you **establish** the baseline, then **deploy** it, and then **maintain** it by checking for drift and updating it when things change.

## Hardening phones
**Mobile device management**, or MDM, lets a company control phones from one place. It can require a screen lock, install apps, separate work data from personal data, and wipe a phone that's been lost.

How much control is fair depends on who owns the phone. With **bring your own device** (BYOD), the employee owns it. With **corporate-owned, personally enabled** (COPE), the company owns it and allows private use. With **choose your own device** (CYOD), the employee picks from an approved list.

For Wi-Fi, use **WPA3**. In the older WPA2, an attacker could record a device joining the network and then guess the password offline for as long as they liked. WPA3 uses a method called **SAE**, which makes that recording useless.

## Setting a trap
**Deception technology** puts out bait. The idea is simple and clever. If something has no real purpose, then nobody has a good reason to touch it, so one touch is a reliable alarm.

Honeypot | A fake **system**, such as a server that looks easy to break into.
Honeynet | A fake **network** made of several honeypots.
Honeyfile | A fake **file** with a tempting name, such as passwords.xlsx.
Honeytoken | A fake **piece of data**, such as a false API key or database password, that alerts you when anyone uses it.
Canary account | A fake **user account** that no one should ever sign in to. Any attempt means that someone is testing stolen accounts.

@Deception#1

Traps do two jobs. They warn you that somebody is inside, and they let you watch how the attacker works while the attacker wastes time on something worthless.

? A team leaves a fake cloud key in an internal document. Two months later an alert says that someone tried to use it. What is the key called, and what have they learned? || It's a honeytoken. They've learned that someone who read that document is an attacker or a dishonest insider, and that an investigation should start with who had access to it.

! Look at what the bait **is**. A system: honeypot. Several: honeynet. A document: honeyfile. A password or key: honeytoken. A user account: canary account.

## What to take with you
- Segmentation divides. Isolation cuts off.
- An allow list blocks the unknown. A block list allows it.
- Harden to a baseline, and keep checking it.
- Any touch on bait is worth a look.
`, [['Canary account', 'A fake user account that nobody should use. Any sign-in attempt is a warning.'], ['Honeynet', 'A fake network made of several honeypots.'], ['Honeyfile', 'A fake file with a tempting name that raises an alert when opened.'], ['Application block list', 'Names programs that may not run. Everything else is allowed.'], ['BYOD', 'Bring your own device: employees use their own phones or laptops for work.'], ['Isolation', 'Cutting a system off from everything else.']]);

text('4-1b', `
This lesson is about the equipment that inspects traffic and the software that guards each device. There are many names, and they overlap. The way to keep them apart is to ask two questions: **where** does it sit, and **what** can it see?

## Firewalls, from simple to smart
A firewall decides which traffic may pass. They differ in how closely they look.

The simplest is a **rule-based** packet filter. It reads the outside of each packet, which is the address and the port, and compares it with a list of rules. This is called **layer 4**, and it's like checking the address on an envelope.

A **stateful** firewall also remembers conversations. If you ask a website for a page, it lets the reply in because it remembers that you asked. An unexpected packet from the same site is refused.

A **next-generation firewall** works at **layer 7**, the application layer. It opens the envelope and reads the letter. It can tell a video call from a file transfer even if both use port 443, and it can block one and allow the other.

A **web application firewall**, or WAF, is a specialist. It stands in front of a website and understands web attacks such as SQL injection and cross-site scripting. It protects your **web application** and not your whole network.

**Unified threat management**, or UTM, packs many tools into one box: a firewall, antivirus, web filter and VPN. It suits a small office. The drawbacks are that it may slow down with everything switched on, and that if it fails, everything in it fails.

@Firewalls#1

**Rate limiting** sets how many requests one source may send in a given time. It slows down password guessing and some flooding attacks without blocking ordinary visitors.

! Attacks on your **website's input**: WAF. Controlling **which app** may be used, whatever port it takes: next-generation firewall. **Everything in one box** for a small office: UTM.

## How firewall rules are read
Firewall rules, also called an **access control list**, are read from the top down, and **the first match wins**. Once a rule matches, the rest are ignored. At the very bottom is an **implicit deny**, which blocks anything that no rule allowed.

So order matters a great deal. If rule 1 denies all traffic and rule 2 allows web traffic, nothing gets through, because rule 2 is never reached. Put specific rules above general ones. The exam's hands-on questions often ask you to find exactly this kind of mistake.

@Firewalls#3

? A firewall has two rules. Rule 1 allows everyone to reach port 443. Rule 2 denies the address 203.0.113.9. Can that address reach port 443? || Yes. Rule 1 matches first, so rule 2 is never checked. To block the address, move its deny rule to the top.

## Detecting and preventing
You know that an IDS warns and an IPS blocks. The letters in front tell you **where** each one works.

NIDS and NIPS | On the **network**, watching traffic for many devices.
HIDS and HIPS | On one **host**, watching that computer's files, programs and logs.
WIPS | On the **wireless** network, looking for rogue access points and evil twins, and able to disrupt them.

They also find attacks in two ways. **Signature-based** detection compares traffic with known attacks. It's accurate, but it can't recognize a new one. **Anomaly-based** detection learns what's normal and flags what isn't. It can catch a brand-new attack, but it also raises more false alarms, because unusual isn't always bad.

## Filtering what people visit and send
A **content filter** blocks websites by category, address or reputation. It can work through an **agent**, which is software on each laptop, so it still works when the laptop is at home. Or it can work through a **centralized proxy**, a server that all web traffic passes through, so there's nothing to install but the traffic has to go that way.

**DNS filtering** works earlier. When any program asks for the address of a known bad site, the filter refuses to answer. It's easy to set up and covers every application.

**Data loss prevention**, or DLP, looks at what's going **out** and stops sensitive data, such as a file full of card numbers. It has the same two forms. An agent can stop copies to a USB drive, and a central one can stop emails and uploads.

## Protecting the device itself
**Antivirus** compares files with known malware. It's still useful, but you've seen that it misses attackers who bring no files.

**Endpoint detection and response**, or EDR, watches **behavior** on the device and keeps a record of it. It notices when a document starts a command line, and it lets an analyst cut off the laptop from far away while still examining it. **Extended detection and response**, or XDR, does the same and adds email, network and cloud, so one attack shows up as one story.

@On the endpoint#1

**File integrity monitoring** keeps hashes of important files and alerts you if one changes. If a system file changes outside a maintenance window, you want to know why.

## Who may join the network
**Network access control**, or NAC, checks a device before letting it in. It can ask who you are, using **802.1X**, and how healthy your device is. That second check is called **posture**: are the patches current, is antivirus on, is the disk encrypted? A device that fails goes to a **quarantine** network where it can only get updates.

A **captive portal** is the web page you see when you join hotel Wi-Fi, where you accept the terms or sign in before you get any further. It suits guests. It doesn't check device health or encrypt anything by itself.

@Letting devices in#1

? Laptops that have been offline for months come back to the office with missing patches. The company wants them kept away from the main network until they're updated. Which tool does that? || NAC with a posture check. It finds the missing patches when the laptop connects and places it in quarantine until it's fixed.
`, [['WIPS', 'Wireless intrusion prevention: finds rogue access points and evil twins and can disrupt them.'], ['Rate limiting', 'Restricting how many requests one source can send in a given time.'], ['Captive portal', 'A web page where you sign in or accept terms before using a network, as in a hotel.'], ['Device posture', 'How healthy a device is, such as its patches and antivirus. NAC checks it.'], ['NIDS and NIPS', 'Detection or prevention on the network, watching traffic for many devices.'], ['HIDS and HIPS', 'Detection or prevention on a single computer.'], ['Content filter', 'Blocks websites by category, address or reputation, with an agent or a central proxy.']]);

text('4-1c', `
This lesson brings together three separate areas: proving that email is genuine, writing software safely, and locking down the operating system. Email gets the most questions, so give it the most attention.

## Why email needs help
Email was designed when everyone on the internet knew each other. Anyone can write any name in the From line, just as anyone can write a false return address on an envelope. Three records, which a company publishes in its DNS, let the receiver check.

**SPF**, sender policy framework, is a **list of servers** that may send mail for your domain. When a message arrives, the receiver looks at which server sent it and checks the list. If you hire a service to send your newsletter and forget to add it to the list, the newsletter fails SPF.

**DKIM**, DomainKeys identified mail, is a **digital signature** on each message. It proves that the message came from your domain and that nobody changed it on the way. It works like the signatures you learned about in General Concepts. The public key is published in DNS so that anyone can check.

**DMARC** is the **policy** that ties them together. It tells the receiver what to do when the checks fail, and it sends you reports about who is using your name. There are three settings. **None** delivers the message and only reports. **Quarantine** sends it to spam. **Reject** refuses it.

Companies usually begin with none, read the reports to find any genuine senders they forgot, and then move up to reject.

@Email authentication#1
@Email authentication#2

**BIMI**, brand indicators for message identification, comes last. It shows your company's logo next to messages that passed DMARC with a strict policy. It's mostly about recognition and trust. It doesn't block anything by itself.

! Who may send: **SPF**. Was it changed: **DKIM**. What to do if it fails: **DMARC**. Show our logo: **BIMI**.

? A company's DMARC policy is set to none. Criminals are sending fake invoices in its name. Do customers still receive them? || Yes. With a policy of none, failing messages are delivered and the company only gets reports. It needs to move to quarantine or reject.

An **email gateway** is the other half of email defense. It sits in front of your mailboxes and filters spam, malware and suspicious links before people see them.

## Building safer software
Fixing a flaw while the code is being written costs minutes. Fixing it after release may cost a fortune. So testing is spread over the whole process.

**Static analysis** reads the source code without running it, like a teacher marking an essay. It can begin as soon as there's code. **Dynamic analysis** tests the program while it's running, from the outside, like a test drive. It finds problems that only appear in use. **Fuzzing** is a kind of dynamic test that throws huge amounts of random input at a program to see what breaks.

**Software composition analysis** checks the parts that other people wrote, since most programs contain many of them. **Secrets scanning** searches code repositories for passwords and keys that somebody left behind.

@Secure development#1

Some protections are built into the program itself. **Input validation** accepts only the kind of data that's expected, which stops most injection attacks. **Secure cookies** protect your session token. A cookie marked Secure is sent only over HTTPS, so it can't be read on an open network. **Code signing** puts a digital signature on the finished program, so that users know who made it and that it hasn't been changed.

? One test found a flaw by reading the code on the day it was written. Another found a flaw by sending strange input to the running website. Name both. || The first is static analysis, and the second is dynamic analysis. If the strange input was random and in large amounts, it's fuzzing.

Developers also work in separate places. They build in **development**, check in **test**, and then use **staging**, which is a close copy of the real system for a final rehearsal. Only then does the change go to **production**, which is what customers use. Never put real customer data in the early stages, because they're less protected.

## Locking down the operating system
Two tools are named in the objectives, and each belongs to one system.

**Group Policy** controls **Windows** computers from one place. An administrator sets a rule once, such as "lock the screen after five minutes", and every computer in the group follows it.

**SELinux** adds stricter control to **Linux**. Ordinarily, the owner of a file decides who can use it. SELinux adds labels and a central policy that even the administrator's programs have to obey. That's called mandatory access control. If a web server is hacked, SELinux can stop it from touching files that a web server has no business touching.

## Ports worth knowing
Port 22 | SSH and SFTP
Port 25 and 587 | SMTP for sending email. 587 is used with encryption.
Port 53 | DNS
Port 443 | HTTPS
Port 636 | LDAPS
Port 993 and 995 | IMAPS and POP3S, for reading email securely
Port 3389 | Remote desktop (RDP)

You don't have to learn them from this list. Two minutes a day in the Ports and acronyms drill will do it.
`, [['BIMI', 'Shows a company\'s logo next to email that passes a strict DMARC policy.'], ['Secure cookie', 'A cookie sent only over HTTPS, so a session token can\'t be read on an open network.'], ['Software composition analysis', 'Checks the third-party parts inside a program for known flaws.'], ['Staging environment', 'A close copy of the real system, used for a final check before release.'], ['Email gateway', 'Filters spam, malware and bad links before mail reaches the inbox.']]);

text('4-2', `
You can't protect something if you don't know that it exists. That sounds obvious, but many breaches begin on a server that everyone had forgotten. **Asset management** means knowing what you have, who's responsible for it, and what happens to it from the day it's planned to the day it's destroyed. It covers **hardware**, **software** and **data**.

## The life of an asset
Follow one laptop through CompTIA's five stages.

**Planning and scoping.** Before buying, someone asks what's needed, how it will be secured and how long it will be supported. Buying a cheap model that stops getting updates in a year isn't a saving.

**Acquisition and procurement.** The laptop is bought through an approved process from a trusted supplier. This protects against counterfeit or tampered equipment, and it stops departments from buying things that nobody knows about.

**Assignment and accounting.** It's recorded in the **inventory** with an **owner** and a **classification**. The owner is the person who answers for it. The classification shows how carefully it must be treated, based on the data it will hold. If it's found in a taxi, you can now tell whose it is and how worried to be.

**Monitoring and tracking.** The company keeps checking that the inventory matches reality. Scanning the network to list every device is called **enumeration**. If the scan finds 40 devices that aren't in the inventory, those are 40 devices that nobody is patching.

**Disposal and decommissioning.** At the end, the data is removed, the accounts and certificates are cancelled, the license is freed and the inventory is updated.

@Through its life#1

Software needs the same care. A software inventory shows which programs are installed, which licenses you're paying for, and which products no longer get updates. When a new flaw is announced, it answers the question "do we use that?" in seconds.

? A vulnerability is announced in a program, and the security team spends three days asking each department whether they have it. What's missing? || A software inventory. With an accurate one, they could look it up at once.

## Why deleting isn't enough
When you delete a file, the computer removes the entry that says where it is. The contents stay on the disk until something else is written over them, and free tools can bring them back. Before a device leaves your control, its data has to be **sanitized**, which means made unrecoverable.

The standard guide, from NIST, describes three levels. The right one depends on how sensitive the data is and whether you want to use the drive again.

**Clear** overwrites the data using ordinary commands. It stops someone with everyday recovery tools. Use it when the drive stays inside the company.

**Purge** uses stronger methods, so that even a laboratory can't recover the data. The drive can often be used again. Use it when the drive is leaving the company.

**Destroy** means that the drive can never be used again. It's shredded, crushed or burned. Use it for the most sensitive data, and for broken drives that can't be erased.

@Getting rid of data#1

## Choosing a method that works
**Degaussing** uses a powerful magnet to scramble the data. It works on hard disks and tapes, which store data magnetically. It does **nothing** to an SSD or a USB stick, because they don't use magnetism. That's a favorite exam trap.

**Cryptographic erase** works on a drive that was encrypted from the beginning. You destroy the key, and everything on the drive becomes meaningless at once. It takes seconds, and the drive can be used again. For SSDs, it's usually the best answer.

@Getting rid of data#2

? A company has 200 encrypted SSDs. It wants to erase them quickly and give them to a school. Degaussing, shredding or cryptographic erase? || Cryptographic erase. Degaussing doesn't work on SSDs, and shredding would leave nothing to give away. Destroying the key takes seconds and keeps the drives usable.

! Check two things in the question: the **type of drive** and whether it will be **used again**. Used again means wipe, purge or cryptographic erase. SSD means no degaussing. Broken, or top secret, means physical destruction.

## Proof and permission
If an outside company destroys your drives, ask for a **certificate of destruction**. It lists what was destroyed, when and how. Without it, you can't show an auditor that it really happened.

And before you destroy anything, check whether you're allowed to. A law may require you to keep certain records for years. A **legal hold** means that data must be kept because of a court case, even if its normal time is up. Destroying it then could be a crime, no matter how good your intentions were.

@Retention#1

## What to take with you
- Plan, buy, assign, track, dispose.
- Every asset needs an owner and a classification.
- Magnets don't erase SSDs.
- Get proof of destruction, and check for a legal hold first.
`, [['Asset owner', 'The person who answers for an asset and how it\'s used.'], ['Procurement', 'Buying through an approved process from trusted suppliers.'], ['Decommissioning', 'Taking a device out of service: removing data, accounts and certificates, and updating the inventory.'], ['Purge (data)', 'Erasing so strongly that even a lab can\'t recover the data.']]);

text('4-3', `
New flaws are announced every day, so vulnerability management never ends. It's a loop: find, decide what matters, fix, check, report, and begin again. Many questions describe one point in the loop and ask what comes next, so keep the order in your head.

@#1

## Finding flaws
A **vulnerability scan** is an automated check that compares your systems with a list of known flaws. It looks, but it doesn't break in.

What it can see depends on whether it signs in. A **credentialed** scan logs in to each system, so it can read the exact software versions and settings. It finds more and makes fewer mistakes. A **non-credentialed** scan stays outside, so it shows what an attacker without an account would see. Both are useful, and they answer different questions.

@Find#1

There are other ways to find weaknesses.

Source code review | People or tools read the program's code for mistakes.
IPAM | IP address management. It tracks every address on the network, so an address in use that nobody assigned points to an unknown device.
CSPM | Checks cloud settings for mistakes, such as a public storage bucket.
Penetration test | A person really tries to break in, with permission, and proves what an attacker could reach.

A scan tells you that a door is unlocked. A penetration test opens it, walks in and shows you what they could take.

## Is it real?
Scanners make mistakes, and there are two kinds.

A **false positive** is a false alarm. The scanner reports a flaw that isn't there, perhaps because it misread a version number. It wastes time. A **false negative** is a miss. The flaw is there and the scanner said nothing. It's more dangerous, because you believe you're safe.

@Analyze#1

? The scanner reports a flaw in a web server program. The team checks and finds that the program isn't installed on that machine. What kind of result is it, and what should they do? || It's a false positive. They should record it and adjust the scanner, so that it doesn't come up every month.

## Deciding what comes first
There are always more flaws than hours. Start with a **severity assessment**, which usually means the CVSS score, and then add what you know about your own systems. Is the flaw being used in real attacks? Can it be reached from the internet? What would break if this system were lost?

**Exposure factor** is one way to put a number on that last question. It's the share of something's value that would be lost in one incident. If a fire would destroy a quarter of a warehouse, the exposure factor is 25%.

Reading a **penetration test report** helps here too. It may show that three medium flaws, used one after another, lead straight to your customer database. A scanner would have listed them as three separate medium items.

## Fixing it
**Remediation** is the work of dealing with the flaw. The normal answer is to **patch**. Test the patch first and use your change process, because a bad patch can cause an outage too.

Sometimes you can't patch. A medical device may need the maker's approval. Then reduce the risk in another way, with segmentation or another **compensating control**, until the patch is possible.

And sometimes the cost of fixing is greater than the risk. In that case, the organization can grant an **exception**. Someone with authority accepts the risk in writing, with a reason and a date to look at it again. An exception is a decision. Ignoring a flaw isn't.

@Fix#1

## Checking that it worked
**Verification** is the step that gets forgotten. A patch can fail to install, need a restart, or miss three servers that were switched off. So you **scan again**. If the flaw is gone, close the item.

! If a patch has just been applied and the question asks what's next, the answer is **rescan**. It comes before reporting success and before moving on.

## Telling people, inside and outside
**Internal reporting** tells leaders what's still open, how long fixes take and whether things are getting better. A trend is more useful than one number.

**External reporting** works in both directions. Outsiders find flaws in your products too, and you want them to tell you rather than sell what they found. A **responsible disclosure policy** tells them how to report a flaw and promises fair treatment. In return, they give you time to fix it before they go public. A **bounty program** goes a step further and pays them.

? A stranger emails to say they found a flaw on your website and would like to know how to report it safely. Which policy should already exist? || A responsible disclosure policy. It gives them a safe way to report the flaw and gives you time to fix it. If you also pay for reports, that's a bounty program.

## What to take with you
- Find, decide, fix, verify, report.
- Credentialed scans see more. Non-credentialed scans show an outsider's view.
- A missed flaw is worse than a false alarm.
- If you can't patch, compensate. If you accept the risk, write it down.
`, [['IPAM', 'IP address management. Tracks addresses in use, which helps to find unknown devices.'], ['Vulnerability exception', 'A written decision to accept a flaw, with a reason, an approver and a review date.'], ['Non-credentialed scan', 'A scan that doesn\'t sign in, so it shows what an outsider sees.'], ['Verification (of a fix)', 'Checking, usually by scanning again, that a flaw is really gone.'], ['Remediation', 'The work of dealing with a flaw, usually by patching.']]);

text('4-4', `
Prevention fails sometimes, so you need to notice when it does. **Monitoring** is how you notice. The hard part isn't collecting information, because computers produce far too much of it. The hard part is finding the ten lines that matter among ten million.

## What to watch
CompTIA groups it into three. **Systems** are servers and laptops: who signed in, and is the processor busy? **Applications** are programs: errors, slow responses, strange requests. **Infrastructure** is the network equipment: traffic, failed devices, blocked connections.

Each of these keeps its own log. A single log rarely tells you much. One failed sign-in on a server means nothing. That same failure, together with a VPN connection from abroad and a large download five minutes later, is a story. So the first step is to bring the logs together.

## The daily activities
**Log aggregation** collects logs from everywhere into one place. **Alerting** tells a person when something matches a rule. **Scanning** checks systems on a schedule. **Reporting** turns the results into something that managers can use. **Archiving** keeps old logs, sometimes for years, because the law requires it and because you may discover an attack long after it began.

**Alert tuning** is the one that people underestimate. If the system sends 900 alerts a day and nearly all are false, analysts stop reading them. This is **alert fatigue**, and the real attack is then missed along with the rest. Tuning adjusts the rules so that normal activity doesn't trigger them.

@The activities#1

! When analysts are overwhelmed by false alarms, **tune** the rules. Answers such as "turn off the alerts" or "hire more analysts" don't solve the cause.

? Every night at 1 a.m. the backup job sets off a "large data transfer" alert, and the analysts have begun to ignore that alert completely. What's the danger, and what should they do? || A thief who copies data would trigger the same alert, and it would be ignored. Tune the rule so that it excludes the known backup job but still reports other large transfers.

## The main tools
The center of it all is a **SIEM**, which stands for security information and event management. It collects logs from everywhere, puts them in a common format and **correlates** them, which means that it connects related events. When a question wants several kinds of logs combined to find an attack, it's a SIEM.

**Orchestration** tools, often called **SOAR**, act on what was found. They follow a written **playbook**: open a ticket, block an address, isolate a laptop. A SIEM tells you. SOAR does something about it.

@The tools#1

A **dashboard** shows the current state at a glance. A **network management system** watches the health of network equipment from one screen and raises **automated alerts** when something fails. **Antivirus**, **data loss prevention** and **vulnerability scanners** send their findings to the SIEM too.

A **packet analyzer**, such as Wireshark, captures traffic and lets you read it packet by packet. To capture what passes through a switch, you set up **port mirroring**, which sends a copy of the traffic to your analyzer.

**Benchmarks** are published lists of secure settings, and tools compare your systems with them to find the ones that don't match.

## The protocols that carry the information
Syslog | The standard way for devices to **send** log messages to a central server.
SNMP | Checks the **health** of network devices. A device can also send a message on its own when something goes wrong, which is called a **trap**. Use SNMPv3, because it's encrypted.
NetFlow | A **summary** of traffic: who talked to whom, when and how much.
SCAP | A common language that lets security tools from different makers check settings and share results.

NetFlow and packet capture are easy to confuse. Think of the telephone. NetFlow is the phone bill. It shows who called whom and for how long. A packet capture is a recording of the call. It holds every word and takes up a great deal of space.

@The tools#2

? You see a strange spike in traffic at night. First you want to know which machine sent it, where it went and how much there was. Then you want to know what was inside. Which source do you use for each? || NetFlow for the first question, because it summarizes traffic between machines. A packet capture for the second, because it holds the contents, provided they weren't encrypted.

## With or without an agent
An **agent** is a small program installed on each device. It sees more, and it keeps working when the laptop is at home. You have to install it and keep it updated. **Agentless** monitoring checks the device over the network. There's nothing to install, but it sees only what it can reach at the moment it looks. Laptops that travel need an agent. A network printer, on which you can't install anything, has to be agentless.

## Clocks
It seems minor, but every device must agree on the time. If one server's clock is five minutes slow, the log may say that the files were stolen before the thief signed in. **NTP**, the network time protocol, keeps clocks in step. If events seem to be in an impossible order, check this first.

@Time matters#1

## What to take with you
- A SIEM connects events. SOAR acts on them.
- NetFlow is the phone bill, and a packet capture is the recording.
- Tune noisy alerts, and don't turn them off.
- Without matching clocks, logs can't tell a story.
`, [['Log aggregation', 'Collecting logs from many sources in one place.'], ['Port mirroring', 'A switch setting that sends a copy of traffic to a monitoring tool. Also called a SPAN port.'], ['Network management system', 'Watches the health of network equipment from one place.'], ['Agentless monitoring', 'Checking devices over the network, with nothing installed on them.'], ['Packet analyzer', 'A tool, such as Wireshark, that captures traffic and lets you read it.']]);

text('4-5a', `
Most attackers today don't break in. They log in. That makes accounts one of the most important things you protect. This lesson follows an account from its first day to its last, and then explains how one sign-in can open many systems.

## The life of an account
Before you create an account, make sure that the person is who they claim to be. That's **identity proofing**, such as checking a passport for a new employee. Get this wrong, and you hand a genuine account to an impostor.

**Provisioning** means creating the account and giving it the right access. **Permissions** should come from the job and not from a copy of a colleague's account. Copying "whatever Ana has" also copies everything that Ana has collected over the years.

When someone **changes jobs**, add the new access and **remove the old**. If you forget the second half, the person slowly gathers more and more. You met this earlier as **privilege creep**.

An **access review** catches what was missed. A few times a year, managers look at a list of who can open what and confirm that it's still needed.

**Deprovisioning** ends it. When someone leaves, **disable** the account the same day. Disable it first and don't delete it yet, because deleting can also destroy files and encryption keys that the company still needs.

@The life of an account#1

? An employee resigns this morning. An administrator wants to delete the account right away to be safe. What would you advise? || Disable it right away, which stops all sign-ins just as well. Delete it later, once the files, mailbox and keys have been handed over.

## Kinds of accounts
User | An ordinary person's account, with only the access that their job needs.
Local privileged | An administrator on **one** computer.
Global privileged | An administrator over **everything**, such as a whole cloud account. There should be very few of these, and they need the strongest protection.
Service | Used by a program and not by a person. No one should sign in with it at a keyboard.
Third-party | For a contractor or supplier. Give it an end date and as little access as possible.
Emergency access | A powerful account kept sealed for the day when normal sign-in is broken. It's sometimes called a break-glass account. Store its password safely, and send an alert whenever it's used.

An emergency account sounds like a risk, and it is. But imagine that the sign-in service fails and no administrator can get in to repair it. That's the day it's for.

## Signing in once
People with 20 passwords choose weak ones. **Single sign-on**, or SSO, lets you sign in once and then use many applications. It's easier for people, and the company can turn off everything in one place when someone leaves. The drawback is clear: one stolen login opens everything. So SSO should always be combined with MFA.

**Federation** takes the same idea across company borders. Your partner's employees can use your application with **their own** work accounts. You trust their company to check who they are, so you never have to create accounts or handle their passwords.

Two roles make this work. The **identity provider** checks who you are. The **service provider** is the application you want to use, and it trusts the identity provider's answer.

@One login for many things#1

SSO and federation are related but not the same. SSO is about signing in **once**. Federation is about trust **between organizations**.

## The protocols behind it
Learn what each one is **for**, since that's how the questions are written.

**SAML** carries proof of sign-in from the identity provider to web applications. It's common for work accounts. "Let our staff use their company login on a cloud application" points to SAML.

**OAuth** is about **authorization**. It lets one application use something of yours in another without knowing your password. When a photo printing site asks to see your online photos and you click Allow, that's OAuth. It was never meant to prove who you are.

**OpenID Connect** adds that missing part. It sits on top of OAuth and handles **authentication**. "Sign in with Google" uses it.

**LDAP** is the way to look things up in a **directory**, the central list of users and groups in an organization. Use LDAPS on port 636, which is encrypted.

**Kerberos** gives out **tickets** in a Windows network. You prove yourself once and receive a ticket, and you show the ticket to each server instead of your password. **RADIUS** handles sign-in for network access, such as Wi-Fi and VPN. **TACACS+** does the same for the administrators of routers and switches, and can control which commands each one may use.

@The protocols#1

! "May this app **use** my calendar?" is **OAuth**. "**Sign in** with Google" is **OpenID Connect**. "Company login for **web apps**" is **SAML**. "**Tickets**" means **Kerberos**.

? A fitness app asks to add workouts to your online calendar, and you don't have to give it your calendar password. Which standard makes that possible, and is it authentication or authorization? || OAuth, and it's authorization. You're giving the app permission to do one thing. You aren't proving your identity to it.
`, [['Emergency access account', 'A powerful account kept sealed for when normal sign-in fails. Any use should raise an alert.'], ['Global administrator', 'An account with control over everything in a system. Keep very few and protect them strongly.'], ['Access review', 'A regular check by managers that people still need the access they have.'], ['Third-party account', 'An account for a contractor or supplier, with little access and an end date.'], ['TACACS+', 'Central sign-in for administrators of network devices. Can control their commands.']]);

text('4-5b', `
Now look more closely at the two big questions of access. How do you prove who you are, and once you have, who decides what you may do?

## What counts as a second factor
There are a few **kinds** of proof.

Something you know | A password or PIN.
Something you have | A phone, a smart card or a security key.
Something you are | A fingerprint or your face.
Somewhere you are | Your location or network.

**Multifactor authentication**, or MFA, needs proof from at least **two different kinds**. A password and a PIN are two secrets, but both are things you know. A thief who tricks you out of one can trick you out of the other. A password and a fingerprint are two different kinds, so that's MFA.

@Factors#1

? A bank asks for a password and then for your mother's maiden name. Is that MFA? || No. Both are things you know. It's two steps, but only one factor.

## The ways to give a second factor
A **hard token** is a physical device, such as a small key that you plug in. A **soft token** is an app on your phone that does the same job. Both can produce a **one-time password**, or OTP, a code that works once and expires in seconds. **Backup codes** are printed codes for the day you lose your phone. Each one works once, and they should be kept somewhere safe and offline.

They aren't equally strong. A code by **text message** is the weakest, because in a **SIM swap** an attacker persuades the phone company to move your number to their phone. An **authenticator app** is better. A **security key or passkey** is the best, because it can't be tricked by a fake site.

Apps that only ask you to tap "Yes" can be worn down by sending prompt after prompt, which is called push fatigue or MFA fatigue. **Number matching** fixes this by making you type a number from the sign-in screen.

## Biometrics and their mistakes
A fingerprint reader compares what it sees with what it saved, and it can be wrong in two ways. **False acceptance** lets a stranger in. It's the dangerous mistake. **False rejection** keeps you out. It's the annoying one.

If you make the reader stricter, strangers are caught more often, and so are you. The point where the two error rates are equal is the **crossover error rate**. Use it to compare products. The lower it is, the better.

@Biometrics#2

## Passwords that hold up
Advice has changed, and the exam follows the newer thinking.

**Length** matters most. Each extra character multiplies the number of guesses, so a long phrase of ordinary words beats a short jumble of symbols. **Complexity**, meaning symbols and numbers, helps less than people think, because everyone makes the same changes.

**Reuse** is the most dangerous habit, because one leaked site opens all the others. A **password manager** solves it by making and remembering a different long password for each site.

**Expiration** used to be every 90 days. People then used Spring1, Summer1 and so on. Current advice is to change a password when there's a reason, such as a leak. **Age** rules also set a minimum time between changes, so that nobody can change it several times in a row to get back to the old one.

Organizations can also check. **Compromised credential monitoring** warns you when a staff password shows up in a leak. **Account auditing** looks for accounts that are unused, shared or too powerful. A **policy report** shows which accounts don't meet the password rules.

## Going passwordless
**Passwordless** sign-in removes the thing that gets stolen. A **passkey** is a key pair made for one website. The private key stays on your phone and never leaves it. The website gets only the public key. When you sign in, your phone unlocks the key with your face or fingerprint and signs a challenge from the site.

It resists phishing because the passkey belongs to the real site's address. A fake site has a different address, so the phone has nothing to offer it. And if the website is hacked, the thieves get only public keys, which are useless.

@Passwordless#1

## Who decides what you may do
An **access control model** is the rule for who decides. Look for the deciding factor in the question.

**Mandatory** access control uses labels. Files are marked, for example, secret, and people have clearances. The **system** compares them, and not even the file's creator can make an exception. Think of the military.

**Discretionary** access control leaves it to the **owner**. If you create a file and choose whom to share it with, that's discretionary. It's flexible, and it depends on everyone making good choices.

**Role-based** access control follows your **job**. Everyone in payroll gets the payroll rights. When someone moves, you change their role and the rights follow. Most companies use it.

**Rule-based** access control applies the same rules to everyone, such as a firewall rule. It doesn't care who you are.

**Time-based** access works only during set hours. **Just-in-time** access gives rights for a short approved period and then takes them back.

One more appears in practice. **Attribute-based** access combines many facts: your department, your device, your location and the time. It's used in Zero Trust designs.

@Access control models#1

! A **label** or clearance: mandatory. The **owner** chooses: discretionary. The **job** title: role-based. **The same rule for all**: rule-based. Role-based and rule-based can both be shortened to RBAC, so read the words and not the letters.

? Files in a company are shared by whoever created them, and sensitive files keep ending up with the wrong people. The company wants access to follow each person's job. Which model do they have, and which do they want? || They have discretionary access control, where the owner decides. They want role-based access control, where the job decides.

## Policies behind the technology
Access is managed by two kinds of policy. **Logical**, or technical, policies are settings that the system enforces, such as locking an account after five failures. **Administrative**, or business, policies are written rules that people follow, such as "managers must approve access to payroll". You need both. A written rule without a setting gets ignored, and a setting without a rule gets switched off by someone who doesn't know why it's there.
`, [['Hard token', 'A physical device that proves your identity, such as a security key.'], ['Soft token', 'An app that proves your identity, for example by showing one-time codes.'], ['One-time password (OTP)', 'A code that works once and expires quickly.'], ['Backup code', 'A single-use code for signing in when you\'ve lost your second factor.'], ['Rule-based access control', 'The same rules apply to everyone, such as firewall rules.'], ['Time-based access', 'Access that works only during set hours.'], ['Compromised credential monitoring', 'Watching for staff passwords in known leaks.']]);

text('4-6', `
A security team might face thousands of small tasks a day, and attackers move in minutes. People can't keep up by hand. This lesson is about letting machines do the repetitive work, and about knowing what can go wrong when they do.

**Automation** means that one task runs without a person, such as creating an account. **Orchestration** connects many automated tasks across different systems into one **workflow**. When an alert arrives, the workflow isolates the laptop, blocks the address, opens a ticket and tells the analyst. The links between tools are called **integrations**, and they usually work through **APIs**.

@#1

## What to automate
**User provisioning** gives a new employee the right accounts on the first morning and removes them all on the last day. The second part matters most. People forget, and scripts don't.

**Resource provisioning** builds servers and networks from a template, so that each one is secure from the start.

**Desired state management** describes how a system should look and keeps it that way. If someone opens a port by hand, the tool notices the difference and closes it again. This is how you enforce a baseline every day and not just once.

**Anomaly detection** learns what's normal and points out what isn't. **Ticket management** opens, assigns and **escalates** tickets, so that an alert nobody answers for 15 minutes reaches a manager.

? An administrator changes a setting on one server to fix a problem. By the next morning the setting has gone back. Nobody touched it. What's the likely cause? || Desired state management. The tool found that the server no longer matched its definition and put it back. The lasting fix is to change the definition through the change process.

## What you gain
The objectives list the intended outcomes, and questions may describe one.

- **Efficiency and time saving**, because a task that took an hour takes a second.
- **Enforcing baselines**, because every system gets the same settings every time.
- **Productivity**, because people are free for work that needs judgment.
- **Reduced downtime**, because problems are found and fixed sooner.
- **Increased proactivity**, because you deal with trouble before users notice.
- **Continuous improvement**, because each run can be measured and made better.

## What to think about first
Automation does exactly what you tell it, very fast, including your mistakes. A wrong script can lock out 10,000 users in a minute.

**Guardrails** are limits that stop an unsafe action before it happens. A guardrail in the cloud might refuse to create a public storage bucket, no matter who asks. **Automation logic** is the set of decisions in the script, and it needs testing for odd cases. What if the address it's about to block belongs to your biggest customer?

**Process engineering** means fixing the process before you automate it. If a process is confused, automating it only gives you confusion at high speed.

**Complexity** makes a system hard to understand and repair. The **financial** side includes the cost to build it and to look after it for years. **Process risks** include the **single point of failure**, where one broken script stops everything that depends on it. Plan the **deployment** too. Start small, perhaps with alerts only, and give the automation power to act once you trust it.

Two more are worth knowing. **Technical debt** is the future cost of taking a shortcut today. **Supportability** asks who will look after it when its author leaves.

! "If it breaks, everything stops" is a **single point of failure**. "Only one person understands it" is **supportability**. "We took a shortcut and now pay for it" is **technical debt**.

@Good uses#1

## Security inside software delivery
**SecOps** means that security and operations teams work as one. In software, their tool is the **CI/CD pipeline**.

**Continuous integration** means that developers merge their code often, and every merge is built and tested automatically. **Continuous delivery** means that the result is always ready to release, and a person presses the button. **Continuous deployment** goes the last step and releases it automatically.

For security, the pipeline is a gift. Put the code analysis and secrets scanning inside it, and every change gets checked without anyone having to remember. Moving checks earlier in this way is called **shifting left**, because on a timeline the earlier steps are on the left.

@CI/CD#2

? A company wants every code change scanned for hardcoded passwords, without relying on developers to remember. Where should the scan go? || In the CI/CD pipeline. It runs on every change automatically and can stop a release if it finds something.

## AI in operations
This version of the exam adds four uses of AI.

Agentic | An AI that takes steps by itself to reach a goal, such as investigating an alert. It's the most powerful kind and needs the tightest limits.
Chatbot | Answers questions in plain language, such as "summarize this incident".
Predictive analysis | Uses past data to say what's likely next, such as which server may fail.
AI-augmented baselines | Learns what's normal and keeps the picture up to date as things change, where a fixed rule would go stale.

Everything from the lesson on AI threats applies here too. It can be wrong, and it can be tricked by what it reads. So check its conclusions, give it little access, log what it does, and have a person approve anything serious.

? An AI agent can investigate alerts and is allowed to disable accounts on its own. What's the risk, and how would you limit it? || It could be wrong or be tricked into disabling accounts that matter, and so cause an outage. Let it investigate and recommend, have a person approve the action, and use a guardrail to protect critical accounts.
`, [['Desired state management', 'A tool that keeps systems matching a written definition and corrects any drift.'], ['Resource provisioning', 'Building servers and networks automatically from a template.'], ['Predictive analysis', 'Using past data to say what is likely to happen next.'], ['AI-augmented baseline', 'A picture of normal activity that AI keeps up to date.'], ['Process engineering', 'Designing and fixing a process before automating it.']]);

text('4-7', `
Every organization has an incident sooner or later. What separates a bad day from a disaster is usually whether people knew what to do. This lesson follows an incident from start to finish. Many questions give you a situation and ask for the **next** step, so pay attention to the order.

@#1

## Preparation
The most important work happens before anything goes wrong. Someone decides the **roles**: who leads, who talks to the press, who can order a server to be shut down. The team writes **playbooks**, which are step-by-step guides for one kind of incident, such as ransomware or a lost laptop. At 3 a.m. nobody thinks clearly, so the thinking has to be done already.

Then people practice. **Training** teaches the tasks. In a **tabletop exercise**, the team talks through a made-up incident around a table. A **simulation** acts it out with realistic tasks. **Testing** checks that the tools and contact lists really work.

## Identification
Now something happens, and you have to notice it. **Detection** may come from an alert or from a user who says, "My files look strange." An **internal advisory** is a warning from inside, such as another team reporting odd traffic. An **external advisory** comes from outside, such as a government agency or a vendor warning about a new attack.

**Threat hunting** doesn't wait for an alert. An analyst assumes that an attacker is already inside and goes looking. If a question says that there was no alert and someone searched anyway, it's threat hunting.

Then you **analyze**. Is it real? How serious is it? Which systems are affected? Plenty of alerts turn out to be nothing, and you don't want to shut down a hospital for a false alarm.

## Containment
Once you know it's real, **stop it from spreading**. That usually means **isolation** or **quarantine**: taking the infected laptop off the network while leaving it switched on.

Notice what you don't do. You don't wipe it, because that destroys the evidence. And you don't switch it off without thinking, because whatever is in its memory disappears.

! Malware is confirmed on a computer. What's next? **Contain** it by isolating it from the network. Wiping, restoring and writing the report all come later. "Wipe it at once" is the most common wrong answer.

## Investigation and evidence
To find out what happened, you need evidence, and if it may go to court, you have to handle it with great care. This work is **digital forensics**.

**Collect what disappears first.** That's the **order of volatility**. The contents of the processor and memory vanish when the power goes, so they come first. The disk comes later, and printed records last.

**Preservation** means that evidence isn't changed. You make an exact copy, work only on the copy, and use a **hash** to prove that the two match.

**Chain of custody** is the record of everyone who handled the evidence, when and why. If there's a gap in it, a lawyer can argue that somebody tampered with the evidence, and the court may refuse it.

@Forensics#1
@Forensics#2

Two legal terms belong here. A **legal hold** is an order to keep everything that might matter to a case, even if it would normally be deleted. **E-discovery** is the process of finding and handing over electronic records for a case.

? An investigator takes a laptop home overnight without writing it down. The data wasn't changed. Why does it still matter? || The chain of custody is broken. Nobody can prove that the evidence wasn't altered during that time, so a court may not accept it, even if nothing happened.

## Negotiation
In an extortion case, somebody may have to talk with the attackers. This isn't a job for the technician who found the ransom note. Leaders, lawyers, the insurer, law enforcement and often a professional negotiator make the decisions. Paying may be illegal, it doesn't guarantee that you'll get the files back, and it marks you as someone who pays.

## Eradication and recovery
**Eradication** removes the cause. Delete the malware, close the stolen accounts and, above all, fix the hole that let the attackers in. Skip that, and they'll be back next week.

**Recovery** returns things to normal. Restore from a clean backup, change passwords and bring systems back one at a time. Then watch them closely for a while, because attackers often leave a second way in.

The order matters. If you restore the data before you've removed the attacker, you've only given them fresh files.

## Notification
Some people must be told. **Stakeholders**, such as leaders and partners, need to know what it means for them. **Customers** must be told if their data was taken. **Law enforcement** may be able to help. **Mandatory** reporting is required by law, and it can have short deadlines. Under Europe's GDPR, for example, a company generally has 72 hours to tell the regulator about a breach of personal data. Decide in advance who speaks, so that everyone says the same thing.

## After it's over
**Lessons learned** is a meeting held soon afterward, while memories are fresh. What went well? What was slow? What will change? It isn't about blame, because people who fear blame hide the facts.

**Root cause analysis** keeps asking why until you reach something you can fix. The files were encrypted. Why? Someone used a stolen password. Why did that work? The VPN had no MFA. That's the root, and now you know what to change.

@Finding out more#1

The result is written up as a **post-incident report**, or PIR: what happened, when, what it cost and what will be done. It feeds straight back into preparation for the next one.

? A company cleaned its servers and restored its data after an attack. Two weeks later the same attackers returned through the same unpatched VPN. Which step was done badly? || Eradication. They removed the malware but not the cause. A root cause analysis would have led them to the VPN.

! Remember the order: prepare, identify, contain, eradicate, recover, learn. Investigation and notification run alongside them. CompTIA's list places investigation before containment, but when malware is confirmed and spreading, the best next step is still to contain it.
`, [['Playbook', 'A step-by-step guide for handling one kind of incident.'], ['Post-incident report (PIR)', 'A written account of an incident: what happened, the cost, and what will change.'], ['Mandatory reporting', 'Telling a regulator or others about an incident because the law requires it.'], ['Quarantine', 'Keeping an infected device or file apart so that it can\'t cause more harm.'], ['External advisory', 'A warning from outside, such as from a vendor or government agency.']]);

text('4-8', `
An investigation is a set of questions. Who signed in? Where did the file go? Which program did that? For each question there's a log that holds the answer, and the exam gives you the question and asks you to choose the log. It may also show you a few lines and ask what they mean.

## Matching the question to the log
Access log | Who got in. **Logical** access means signing in to systems. **Physical** access means badge readers and doors.
Authentication log | Successful and failed sign-ins. On one computer, they're in the operating system's security log, or OS security log.
Endpoint log | What happened on one computer: programs started, files changed.
Application log | What happened inside one program: errors, user actions, orders placed.
Server log | What one server did, such as which pages it delivered.
Network or device log | Connections through routers, switches and wireless, and what a firewall allowed or blocked.
Communication log | Calls, messages and email: who contacted whom, and when.
Audit log | Changes to important things, such as who changed a permission or a setting.

Don't try to memorize that as a list. Ask yourself **which system would have seen it happen**. If a program started on a laptop, the laptop saw it. If a connection was refused, the firewall saw it. If someone walked into the server room, the badge reader saw it.

@#1

? An employee says that they weren't in the building on Saturday, but their account was used at a desk in the office. Which two sources would you compare? || The physical access log from the badge readers, and the authentication log from the computer. If the account was used and the badge wasn't, somebody else may have their password. Surveillance footage could confirm who was there.

## Reading a line from a log
Log lines look frightening and aren't. Take them one piece at a time: when, what happened, from where, to where.

@#2

In this one, something outside tried to reach port 3389 on an inside computer, and the firewall refused. Port 3389 is remote desktop, so somebody was looking for an exposed remote login. One line is normal internet noise. Ten thousand lines that end in an ALLOW would be a serious problem.

## Metadata: data about data
**Metadata** describes something without being the thing itself. A photo's metadata may hold the place and time it was taken. A document's may hold the author's name. An email's **headers** list the servers it passed through.

Headers matter for spotting fakes. The From line can say anything. The headers show where the message really came from and whether it passed SPF, DKIM and DMARC.

@#3

! Did this computer visit a bad **domain**? DNS log. Who **signed in** at 2 a.m.? Authentication log. Which **program** started? Endpoint log. Was the traffic **blocked**? Firewall log. Where did this **email** really come from? The headers.

## Other sources
Logs aren't everything. **Vulnerability scans** show which weaknesses existed on the day of the attack. **Automated reports** and **dashboards** give an overview. **Surveillance footage** shows who was physically there. **Security tools**, such as EDR, keep detailed histories.

**NetFlow** and the similar standard **IPFIX** summarize who talked to whom and how much. **Packet captures** hold the traffic itself. NetFlow is small enough to keep for months, so it's often all you have from the time the attack began.

## Copying a system
Before you examine a computer, you make a copy, and there are three kinds.

A **memory dump** saves what's in memory at this moment: running programs, open connections and sometimes encryption keys. It's gone when the power goes, so take it first. Fileless malware may exist nowhere else.

A **bit-level copy** of the disk, also called a disk image, copies every single bit, including deleted files and empty space. An ordinary file copy would miss those, and that's where the evidence often is.

A **snapshot** saves the state of a virtual machine, and it's quick to take.

@Artifacts#1

Use a **write blocker** when you copy a disk. It lets you read the original but makes it impossible to change it, even by accident.

? An analyst suspects malware that runs only in memory. A colleague has already restarted the computer. What was lost, and what should have been done? || The contents of memory, which probably included the malware. A memory dump should have been taken before the restart, because memory is the most volatile evidence on the machine.

## Can you trust the evidence?
Attackers edit logs, and lawyers ask hard questions. So you need to show that nothing was changed. That's **file and log integrity**.

Take a **hash** of the original and of the copy. If they match, the two are identical. Send logs to a **central server** as they're written, so that an attacker on one machine can't erase them. Store important ones on **write once, read many** storage, where nothing can be altered afterward. And keep the clocks in step, or the timeline falls apart.

@Keeping it trustworthy#2

## Making logs searchable
Every vendor writes logs in its own way. One says "user", another "usr" and a third "account". **Log parsing** pulls out each piece and puts it under one common name, so that a single search finds Sam everywhere.

A few techniques come up. **Filtering** keeps only the lines you care about, such as failed sign-ins. **Searching with patterns** finds anything with a certain shape, such as an IP address. **Sorting by time** and matching events from several logs builds the story. On the exam, you'll do this by eye: find the odd one out, count how often it happens, and notice what comes just before and after.

## The people involved
An investigation touches people as well as machines. If it concerns an employee, bring in **HR** early. **Legal** tells you what you're allowed to look at and what must be kept. The team that manages **accounts** can confirm who owns a login and disable it. Reading an employee's messages because you're curious could be illegal, even if you turn out to be right about them.

## What to take with you
- Ask which system would have seen it happen.
- Memory first, then disk, and always work on a copy.
- Matching hashes prove that a copy is exact.
- Parsing gives every log the same field names.
`, [['Audit log', 'A record of changes to important things, such as permissions and settings.'], ['IPFIX', 'A standard for summarizing network traffic, similar to NetFlow.'], ['Physical access log', 'A record from badge readers and doors of who entered and when.'], ['Email headers', 'Hidden details that show which servers a message passed through and whether it passed its checks.'], ['Bit-level copy', 'A copy of every bit on a disk, including deleted files and empty space.']]);
