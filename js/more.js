// Extra practice questions. One per line: question | right answer | three wrong answers | why
const MORE = {};
const more = (id, text) => MORE[id] = text.trim().split('\n').map(l => { const p = l.split(' | '); return [p[0], p.slice(1, 5), p[5]]; });

more('1-1a', `
A flood destroys a server room and staff can't reach their files for two days. Which goal of the CIA triad was affected most? | Availability | Confidentiality | Integrity | Accountability | The files weren't exposed or changed. They simply couldn't be reached.
A laptop with unencrypted patient files is left on a train. Which security goal is most at risk? | Confidentiality | Availability | Integrity | Non-repudiation | A stranger could read the files. Encryption would have protected confidentiality.
A company wants proof that a file hasn't been altered since it was approved. Which method gives this? | Comparing its hash with the approved one | Encrypting it with a strong shared key | Limiting who can open the shared folder | Backing it up to another site each night | A matching hash shows the content is the same. Encryption alone hides content but doesn't prove it is unchanged.
How do devices usually prove their identity to a company network? | With a certificate installed on each one | With the answer to a security question | With a guest password shared by everyone | With a CAPTCHA shown at each connection | A device can't type a password, so a certificate is the usual way to authenticate it.
An intern can read, edit and delete every folder in the company. Which principle has been ignored? | Least privilege | Non-repudiation | Defense in depth | Accounting | An intern needs access only to what the job requires.
After buying a smaller firm, a company measures it against the company's own security standard and lists every shortfall. What is this list called? | A gap analysis | A penetration test | A business impact analysis | A root cause analysis | A gap analysis compares where you are with where you need to be.
Two firewalls from different makers stand one behind the other, backed by endpoint protection. What is the main benefit? | One failure doesn't expose everything | Traffic passes through twice as fast | Fewer firewall rules have to be written | Staff no longer need security training | Layers of different kinds mean an attacker must beat each one.
Three administrators share one admin account. What is lost as a result? | Knowing who performed each action | Encryption of the password | Availability of the server | The ability to sign in remotely | Accounting depends on each person having their own account.
A user types a username before entering a password. Which step is typing the username? | Identification | Authentication | Authorization | Accounting | Claiming a name is identification. Proving it with the password is authentication.
Which action best supports availability? | Adding a second power supply | Hashing stored passwords | Requiring longer passwords | Labeling files as confidential | Redundant parts keep a system running when one fails.
`);
more('1-1b', `
A guard dog kept behind a fence barks at anyone who comes near. Which control type is the barking mainly? | Deterrent | Corrective | Directive | Compensating | It discourages people from trying. The fence itself is preventive.
An intrusion detection system sends an alert about odd traffic but takes no other action. Which type is it? | Detective | Preventive | Corrective | Directive | It notices and reports. A system that blocked the traffic would be preventive.
Which of these is a managerial control? | An annual risk assessment | A biometric lock on a door | An antivirus program | A fence around the building | Risk assessments are leadership decisions and planning, which makes them managerial.
A company can't afford a separate reviewer for payments, so the owner checks each bank statement. What kind of control is the check? | Compensating | Deterrent | Preventive | Directive | It stands in for separation of duties, which isn't possible here.
A sprinkler puts out a small fire in a storage room. Which control type is the sprinkler at that moment? | Corrective | Detective | Deterrent | Directive | It limits the damage after the event has begun. The smoke sensor that noticed the fire would be detective.
Encryption on a database belongs to which control category? | Technical | Managerial | Operational | Physical | Encryption is carried out by technology.
A badge reader keeps the public out of a lab. Which pair describes it best? | Physical and preventive | Managerial and detective | Operational and corrective | Technical and directive | You can touch it, so it is physical. It stops entry, so it is preventive.
A hidden camera records a storeroom that nobody knows is watched. Which control type does NOT fit it? | Deterrent | Detective | Physical | Technical | People can't be discouraged by something they don't know about.
Which item is a directive control? | A rule that visitors must sign in | A motion sensor in the lobby | A file restored from last night's backup | A locked cabinet for spare keys | A directive control tells people what they must do.
Staff are trained to check links before opening them. How should this training be classified? | Operational and preventive | Technical and corrective | Physical and deterrent | Managerial and compensating | People carry it out, and it aims to stop an incident from happening.
`);
more('1-2', `
Before approving a change, the board asks for evidence that it worked in a lab. What are they asking for? | Test results | A backout plan | A stakeholder list | A maintenance window | Test results show how the change behaved before it reaches production.
A server change is approved for Sunday from 2 to 4 a.m. What is that period called? | A maintenance window | A retention period | A recovery time objective | A change freeze | It is the agreed time when the change causes the least disruption.
A new web filter works, but a payroll site is now blocked. What should have been updated as part of the change? | The allow list | The asset inventory | The certificate authority | The data classification | Changes to filtering often need matching updates to allow and deny lists.
Who should be told before a change that will take email offline for an hour? | Everyone who depends on email | Only the person doing the work | Only the mail software vendor | Nobody, since it is brief | Stakeholders are all those affected by the change.
An urgent patch is needed tonight, before the board can meet. What is the right approach? | Use the emergency change process | Install it and say nothing about it | Wait for the next monthly meeting | Ask one of the users for permission | Emergency changes get a fast approval and full paperwork afterward.
Why does each change need a named owner? | Someone is responsible for the result | The owner pays for the new hardware | It removes the need to test the change | It makes every change easy to reverse | Ownership means there is one clear person accountable for the result.
A team stores firewall settings so that every edit shows who made it and can be undone. What are they using? | Version control | A honeypot | Key escrow | Load balancing | Version control keeps a history that can be compared and restored.
Which risk comes from restarting an application during a change? | Users may lose unsaved work | The change log is erased | Encryption keys are published | The software license becomes invalid | Restarts interrupt service, so they need planning and notice.
A change was approved for one server. The engineer finds the same issue on five more. What comes next? | Request approval for the other servers | Fix all six at once to save time | Fix them now and report it next week | Roll back the change on the first server | The approval covered one server. More work needs its own approval.
`);
more('1-3a', `
A sales team's laptops are often stolen while powered off. Which control best protects the stored data? | Full-disk encryption | TLS | A digital signature | A reverse proxy | Full-disk encryption makes the drive unreadable without the key.
Which pairing is correct? | AES is symmetric and RSA is asymmetric | AES is asymmetric and RSA is symmetric | Both are symmetric | Both are hashing algorithms | AES uses one shared key. RSA uses a public and private pair.
A maker of small medical sensors needs asymmetric encryption that uses little power. What fits best? | ECC | RSA with a 4096-bit key | SHA-256 | A one-time pad | Elliptic curve keys are much shorter for the same strength, so they need less work.
Why does HTTPS use asymmetric encryption only at the start of a connection? | It is slow, so it sets up a faster shared key | It can't encrypt text, only numbers and dates | It works only once a day for each visitor | It doesn't involve a certificate or a key pair | The asymmetric step sets up a symmetric key, which then protects the data.
An attacker records encrypted traffic for a year, then steals the server's private key. What keeps the old traffic safe? | Perfect forward secrecy | Key escrow | A wildcard certificate | Salting | Each session used a temporary key, so the stolen key can't open past sessions.
What does a TPM do in a laptop? | Stores keys in a chip on the board | Filters web traffic | Backs up files to the cloud | Creates public certificates for others | The chip holds keys such as the one used for disk encryption.
A message is hidden inside the pixels of a holiday photo. What is this called? | Steganography | Tokenization | Key stretching | Hashing | Steganography hides the existence of the message.
Two people want to use symmetric encryption but have never met. What is their main problem? | Sharing the key safely | Finding a fast enough computer | Proving the file size | Choosing a wildcard | Anyone who gets the shared key can read everything, so it must be exchanged safely.
A phone keeps fingerprint data in a separate protected part of its processor. What is that part called? | A secure enclave | A screened subnet | A virtual machine | A jump server | An enclave keeps secrets apart from the main operating system.
Which statement about encryption keys is true? | A longer key is harder to guess | A public key must be kept secret | A key can never be changed once it is made | A symmetric key always comes as a pair | Each added bit doubles the number of possible keys.
`);
more('1-3b', `
Which property makes hashing suitable for storing passwords? | It can't be reversed to show the password | It can be decrypted by an administrator | It makes passwords shorter to type | It hides the username as well | A hash works one way, so a stolen list doesn't directly reveal passwords.
Why should SHA-1 and MD5 be avoided for signatures? | Two inputs can be made to share a hash | They need a private key before they work | They produce hashes too long to store | They work only on plain text files | Practical collisions have been found in both.
A company wants one certificate to cover shop.example.com, example.net and example.org. What should it request? | A certificate with alternative names | A wildcard for *.example.com | A self-signed certificate for each site | A root certificate for the company | Different domain names can be listed as subject alternative names. A wildcard covers one domain only.
Why is a root certificate authority usually kept offline? | Its compromise would break trust in every certificate under it | Browsers would slow down if they had to contact it for each page | It can sign only one certificate each day when it is connected | Its public key has to be kept secret from everyone who uses it | Intermediate authorities do the daily work so the root stays protected.
A browser warns that an internal test site's certificate isn't trusted. What is the most likely reason? | It is self-signed | It uses a strong key | It was issued by a public authority | It has a long hash | No trusted authority vouched for it.
What does a digital signature NOT provide? | Secrecy of the message | Proof of who sent it | Proof that it wasn't changed | Non-repudiation | Signing doesn't hide the content. Encryption is needed for that.
A password system hashes each password 600,000 times before storing it. What is the purpose? | To slow down guessing attacks | To make sign-in faster | To let staff recover passwords | To save disk space | This is key stretching. Each guess costs the attacker far more time.
How does OCSP stapling help a website's visitors? | The server supplies the revocation proof itself | The browser downloads the full revocation list | The certificate never expires | The site no longer needs a private key | Visitors don't have to contact the certificate authority, which is faster and more private.
What is created first when an organization wants a new certificate? | A key pair | A revocation list | An OCSP response | A root authority | The key pair comes first. The public half goes into the signing request.
Each record in a shared ledger includes the hash of the record before it. What does this make easy to spot? | Changes to older records | Slow links between sites | Weak passwords on accounts | Certificates about to expire | Altering one record changes its hash and breaks every link after it.
`);

more('3-1a', `
A customer's SaaS email is breached because a former employee's account was never removed. Who was responsible for that account? | The customer | The SaaS provider | The internet provider | The software's original author | Managing users is always the customer's job.
A developer wants to deploy code without managing the operating system or web server. Which service model fits? | PaaS | IaaS | SaaS | Colocation | The platform provider looks after the operating system and runtime.
Who is responsible for guards and door locks at a public cloud data center? | The cloud provider | The customer | The customer's auditor | Both, in equal parts | Physical security belongs to the provider in every cloud model.
A bank wants cloud features on hardware that no other company uses. Which model is that? | Private cloud | Public cloud | Community cloud | Multicloud | A private cloud serves one organization only.
Before moving to a provider, which document should a security team read to see who handles each task? | The responsibility matrix | The acceptable use policy | The change log | The CVE list | It sets out which duties belong to the provider and which to the customer.
A company links its on-premises servers to a public cloud. What is a common security problem? | Different security settings on each side | Losing all encryption between the two | Having no way to create new user accounts | The provider taking ownership of the building | Joining two environments often leaves gaps where policies don't match.
`);
more('3-1b', `
An attacker inside one container wants to reach the others on the same host. Which weakness would help most? | A flaw in the shared kernel | A strong API key in the container | An expired internet domain name | A log file that has become full | Containers share the host's kernel, so a kernel flaw can affect them all.
An IaC template has a mistake that leaves a port open. What is the likely effect? | Every system built from it has the same open port | Only the first server built from it is affected | The cloud provider finds and closes the port itself | The port closes by itself when each server restarts | Templates repeat mistakes as faithfully as good settings.
In software-defined networking, which part decides where traffic should go? | The control plane | The data plane | The screened subnet | The endpoint agent | The control plane decides and the data plane forwards.
Which system would an electric utility use to watch and control substations across a region? | SCADA | SIEM | SMTP | SASE | SCADA supervises industrial equipment over long distances.
What is a typical security weakness of embedded devices such as smart thermostats? | They rarely receive updates | They have too much memory | They can't connect to networks | They require long passwords | Many are never patched after they are sold.
`);
more('3-2a', `
Which device sits in front of a company's web servers, receives outside requests and hides the servers' addresses? | A reverse proxy | A forward proxy | A jump server | A SPAN port | A reverse proxy acts for the servers. A forward proxy acts for the users.
A company wants to inspect a copy of traffic without any risk of slowing the network. Which setup fits? | A passive tap | An inline firewall | A forward proxy | A load balancer | A tap only copies traffic, so a fault in the monitor doesn't affect the flow.
Why should management interfaces be placed on their own network? | Ordinary users and malware can't easily reach them | The devices run faster on a network of their own | It removes the need for administrator passwords | It makes them easier to reach from the internet | Keeping admin interfaces apart reduces who can attack them.
In an active/passive pair of load balancers, what does the passive one do? | Takes over if the active one fails | Handles half of the traffic all day | Stores the backups of the web servers | Blocks malicious traffic for the other | The passive unit waits. In an active/active pair both would carry traffic.
Visitors plug a laptop into a wall port and get no access until they authenticate. Which pair makes this work? | 802.1X and a RADIUS server | DKIM and a mail gateway | NTP and a syslog server | SNMP and a collector | 802.1X controls the port, and RADIUS usually checks the credentials.
A team removes unused services and closes spare ports on a web server. What have they reduced? | The attack surface | The risk appetite | The recovery point | The key length | Fewer services and ports mean fewer places to attack.
`);
more('3-2b', `
Remote staff complain that video calls are slow because all traffic goes through the office first. Which change would help? | Split tunneling | A full tunnel | A cold site | An air gap | Split tunneling sends only company traffic through the VPN. The trade-off is that other traffic isn't inspected.
Which protocol should replace Telnet for managing a switch? | SSH | FTP | HTTP | SNMPv1 | SSH encrypts the session, including the password.
An IPsec VPN hides the original packet's addresses as well as its contents. Which mode is used? | Tunnel mode | Transport mode | Promiscuous mode | Split mode | Tunnel mode wraps the entire original packet inside a new one.
Why do many remote access VPNs use TLS? | It uses port 443, which most networks allow | It needs no certificates or encryption keys | It keeps working when the internet is down | It hides the traffic without encrypting it | Hotels and public networks rarely block port 443.
Which version of SNMP adds encryption and authentication? | SNMPv3 | SNMPv1 | SNMPv2c | SNMP traps | Earlier versions send their community strings in the clear.
`);
more('3-2c', `
In Zero Trust, a user inside the office asks for a file. How should the request be treated? | Checked the same way as one from outside | Trusted, because it is internal | Sent to the cold site | Allowed if the office door was locked | Location alone never earns trust.
A login is allowed from a known laptop but needs extra proof from a new country. What is this called? | Adaptive identity | Threat scope reduction | Key escrow | Port security | The checks change with the risk of each request.
An application signs in to a database with an account nobody uses in person. How should that account be limited? | Only the rights the app needs, and no interactive sign-in | Full administrator rights, so that the app never stops working | The same password as the administrator, so it is easy to recall | Membership in every group, so that access requests aren't needed | A service account with broad rights is valuable to an attacker.
Admin passwords are checked out from a secured system and changed after each use. What is this feature called? | Password vaulting | Identity federation | Password spraying | Data masking | Vaulting means nobody keeps or knows a long-lived admin password.
Why should an administrator have a separate everyday account? | A phishing click won't run with admin rights | Email opens faster without the extra rights | Several people can then share the admin account | MFA is no longer needed on the admin account | Malware gets only the rights of the account in use.
`);
more('3-3a', `
A secret recipe is never registered with any government office, because that would make it public. What is it? | A trade secret | A patent | Regulated data | Metadata | A trade secret keeps its value by staying secret.
Losing one database would stop all production, although its contents aren't private. Which label fits? | Critical | Confidential | Public | Archived | Critical describes how much the business depends on the data being available.
Who carries out the daily backups and applies the permissions that were decided by the owner? | The custodian | The controller | The data subject | The processor | The custodian does the hands-on work. The owner makes the decisions.
A clinic's appointment record shows a patient's name and diagnosis. Which type of data is this? | PHI | Public data | A trade secret | Open-source intelligence | Health information tied to a person is protected health information.
Files sit on a storage server that nobody is using at night. Which state is the data in, and what protects it? | At rest, protected by disk encryption | In transit, protected by TLS | In use, protected by a VPN | In transit, protected by 802.1X | Stored data is at rest. TLS and VPNs protect data that is moving.
`);
more('3-3b', `
Why is a stolen payment token of little use to a thief? | It can't be turned back into the card number without the vault | It is too long to be typed into any payment page on the web | It is the card number in reverse order, so it looks unfamiliar | It can be decrypted only by the customer who owns the card | The real number exists only in the vault.
A streaming service blocks viewers outside one country. What kind of control is it? | A geographic restriction | A data retention policy | Data masking | Tokenization of the address | Access depends on location.
A form asks for a birth date that the business never uses. Which principle says to remove the question? | Data minimization | Data sovereignty | Data replication | Data masking | Collect only what you need. Data you don't hold can't be stolen.
What is the main difference between encryption and hashing? | Encryption can be reversed with a key | Hashing needs a longer key than encryption | Encryption only proves that data is unchanged | Hashing hides only part of the original value | Hashing is one way. Encryption is meant to be undone by someone with the key.
Which place should a company install DLP to stop files being copied to USB drives? | On the endpoints | On the web server | On the DNS server | On the generator | Copying to USB happens on the device and never crosses the network.
A company keeps tax records for seven years and then shreds them. What sets that period? | The retention policy | The recovery time objective | The risk register | The key length | Retention says how long data must be kept before disposal.
`);
more('3-4a', `
A company backs up its database once a day at midnight. What is the most data it could lose? | About 24 hours | About 1 hour | None | About a week | A failure just before midnight loses nearly a full day. If that is too much, back up more often.
Which pair of figures describes how reliable and how fixable a device is? | MTBF and MTTR | RPO and RTO | SLE and ARO | CVE and CVSS | MTBF shows how long it runs between failures. MTTR shows how long repairs take.
Both of a company's data centers are on the same flood plain. Which idea was ignored? | Geographic dispersion | Platform diversity | Load balancing | Capacity planning | One disaster could take out both sites.
A tax service hires temporary staff and adds servers before April. What is it doing? | Capacity planning | Penetration testing | Parallel processing | Data classification | Capacity planning covers people, technology and infrastructure.
Power at a remote site fails for three days. What keeps it running that long? | A generator | A UPS | A surge protector | A second power supply | A UPS lasts minutes. A generator runs as long as it has fuel.
`);
more('3-4b', `
A company takes a full backup on Sunday and a differential each night. The server fails on Friday morning. What is needed to restore? | Sunday's full and Thursday's differential | Sunday's full and every differential | Thursday's differential only | Every backup since Sunday in order | Each differential holds all changes since the full, so only the latest is needed.
A user deletes a folder, and the deletion is copied to the second site within seconds. What does this show? | Replication isn't a replacement for backups | Snapshots are always stored at another site | The second site must have been a cold site | Journaling has failed on the first server | Replication copies mistakes as well as good data.
Before updating a virtual machine, an administrator wants a quick way to return to this exact state. What should be taken? | A snapshot | A tape backup | A certificate | A packet capture | A snapshot saves a point in time and can be restored quickly.
A database loses power halfway through a transaction and recovers it on restart. What made this possible? | Journaling | Tokenization | Load balancing | Geofencing | The journal recorded the change so it could be finished or undone.
Backup tapes are collected by a courier each week. What protects the data if a tape is lost on the way? | Encryption | Replication | Compression | Labeling | A lost encrypted tape can't be read.
Which test gives the strongest proof that a recovery site works? | Switching live operations to it | Reading the recovery plan aloud | Checking the emergency contact list | Counting the servers stored there | A failover test uses the site for real. It also carries the most risk.
`);
more('2-1', `
A weakness in a mail server is listed under "CVE", a year and a number. What is that label? | A public ID for the flaw | A severity score | The name of an attacker | A patch number from the vendor | CVE names the flaw. CVSS would rate how severe it is.
Which detail would raise a flaw's CVSS score? | It can be attacked over the network with no login | It can be attacked only with the device in hand | It works only if an administrator approves it first | It affects a setting that few customers turn on | Easy, remote attacks with no privileges score higher.
What is the difference between a threat and an exploit? | A threat could cause harm, and an exploit is the method | A threat is a weakness, and an exploit is its patch | A threat is always an insider, and an exploit an outsider | A threat is a score, and an exploit is its public ID | The exploit is the method or code used against the weakness.
An analyst reads public forums and news sites to learn about a new ransomware group. What is this source called? | OSINT | A proprietary feed | A credentialed scan | A dark web market | Public sources are open-source intelligence.
Why do attacks often rise just after a patch is released? | The patch reveals the flaw, and many systems aren't updated yet | The patch usually contains malware added by the attackers | The vendor switches off security while the patch is being installed | The patch removes the CVE entry, so nobody knows about the flaw | Attackers compare old and new code to find the flaw, then look for systems without the fix.
Two companies want their tools to exchange threat data automatically. Which pair would help? | STIX and TAXII | SPF and DKIM | RPO and RTO | SAML and LDAP | STIX describes the data and TAXII delivers it.
`);
more('2-2', `
Before an election, skilled attackers with large budgets break into government email. Who is most likely behind it? | A nation-state | An unskilled attacker | Shadow IT | A competitor's sales team | The skill, money and political goal point to a government.
What most clearly separates an insider from other attackers? | They already have legitimate access | They always work alone and at night | They have more funding than any other group | They depend on malware bought from others | Insiders start inside the defenses.
A group takes down a store's website, then offers to stop for a fee. Which motivation fits? | Blackmail | Espionage | Ethical testing | Political belief | Demanding money to stop an attack is extortion or blackmail.
A paid tester breaks into a company with written permission. Which motivation applies? | Ethical | Revenge | Chaos | War | Authorized testers act to improve security.
Which pair best describes a typical unskilled attacker? | Low resources and ready-made tools | High funding and custom malware | Long-term access and patience | Legitimate access and job knowledge | They rely on tools built by others.
A laboratory finds that research was copied over eight months by attackers who erased their tracks. What was probably their goal? | Espionage | Service disruption | Financial fraud | Website defacement | Quiet, long-term theft of information is espionage.
`);
more('2-3a', `
A text message says a parcel is held and gives a link to pay a small fee. What is this? | Smishing | Vishing | Whaling | Pretexting only | Phishing by text message is smishing.
A caller claims to be from IT, says there is an outage, and asks for a password "to fix it quickly". Which pressure is used most? | Urgency | Scarcity | Consensus | Familiarity | The rush is meant to stop the person from thinking.
An attacker registers examp1e.com, using the number 1 in place of the letter l. What is this? | Typosquatting | DNS poisoning | A watering hole | Domain hijacking | The look-alike address catches people who mistype or don't look closely.
Someone carrying a clipboard says they are there to check the fire alarms and asks to enter the server room. Which technique is this? | Pretexting | Password spraying | Steganography | Typosquatting | The invented story gives a reason for the request.
An ad on a real news site sends visitors to malware. What is this called? | Malvertising | Quishing | Whaling | Disinformation | Malicious advertising uses trusted sites to reach victims.
`);
more('2-3b', `
Which device is most likely to give an attacker a way in because nobody thinks to update it? | A network printer | A patched laptop | A hardware security module | A managed firewall | Printers, cameras and similar devices are often left off the patch list.
A plugged-in USB stick acts as a keyboard and types commands. Why might antivirus miss it? | The computer sees a keyboard, not a file | The stick is encrypted, so it can't be read | Antivirus programs ignore every USB port | The commands run before the computer has power | It presents itself as an input device, so there may be no file to scan.
Which step best limits the harm if a maintenance vendor is hacked? | Giving the vendor limited access, only when needed | Sharing one admin password with all vendor staff | Letting the vendor connect at any time of day | Turning off logs while the vendor is working | Limited, timed access keeps a supplier's breach from becoming yours.
A company buys network gear at a very low price from an unknown seller. What is the main concern? | Counterfeit or altered hardware | A higher electricity bill | Equipment with too many features | A warranty that lasts too long | Hardware supply chains can carry fake or tampered devices.
Visitors can join the office Wi-Fi with no password and reach staff systems. What is the best fix? | A separate guest network with its own rules | A longer and less obvious network name | A stronger signal in the meeting rooms | A printed notice asking guests to be careful | An open wireless network shouldn't lead to internal systems.
Which step helps confirm that downloaded software really came from its publisher? | Checking its digital signature | Checking the size of the file | Reading the reviews of the product | Renaming the file before opening it | A valid signature shows who published it and that it wasn't changed.
`);
more('2-4a', `
A comment left on a blog runs code in the browser of everyone who reads it. Which flaw does the blog have? | Cross-site scripting | SQL injection | A race condition | Server-side request forgery | The script runs in other visitors' browsers, which is stored XSS.
Two withdrawals made at the same instant both succeed, although the account had money for only one. What is the flaw? | A race condition | A buffer overflow | Directory traversal | Resource reuse | Both checks passed before either withdrawal was recorded.
What is the best coding defense against SQL injection? | Parameterized queries | Longer session times | Disk encryption | Hidden form fields | Parameters keep what the user types apart from the command itself.
A cloud customer finds another customer's old data in newly assigned storage. Which weakness is this? | Resource reuse | Shadow IT | Side loading | A logic bomb | The storage wasn't cleared before it was given to someone else.
A hospital must keep a scanner that runs on an unsupported system. What is the best plan? | Isolate it and limit who can connect | Connect it to the internet for updates | Ignore it, since it still works | Give everyone admin rights to it | No patches are coming, so reduce who and what can reach it.
Which type of code is often forgotten when patches are planned? | Firmware | The web browser | The email app | The office suite | Firmware runs below the operating system and needs its own updates.
`);
more('2-4b', `
An app that only reads reports has been given full admin rights in the cloud. What is the weakness? | Excessive permissions | A race condition in the app | Weak encryption of the reports | An open port on the server | If the app is compromised, the attacker gets everything the app can do.
An employee uses the same password at work and on a hobby forum. The forum is breached. What is the risk? | The password can be tried on the work account | The forum gains access to the office building | The work password changes by itself | There is none, because the sites differ | Reused passwords turn one breach into many.
A user installs a phone app from a website instead of the official store. What is this called? | Sideloading | Jailbreaking | Tethering | Federation | The app skipped the store's checks. Jailbreaking removes the phone's built-in limits.
A deleted file containing an API key is still a concern in a public repository. Why? | The key remains in the repository's history | Deleted files are emailed to every user | API keys can never be revoked or changed | The file comes back when the code is built | Old versions stay visible, so the key has to be revoked.
Which practice would best catch accounts that are no longer needed? | Regular access reviews | Longer password requirements | Full backups of the directory | Faster sign-in servers | Reviews ask managers to confirm who still needs access.
`);
more('2-5a', `
A free game works as promised but also gives an attacker remote control. What is it? | A Trojan | A worm | A logic bomb | Bloatware | It hides something harmful inside something useful.
A new laptop arrives with a dozen trial programs nobody asked for. Why does security care? | Each one adds attack surface | They are always spyware | They block updates | They change the serial number | Unneeded software can have flaws and needs patching.
An infected machine contacts the same unknown address every 60 seconds. What is this pattern called? | Beaconing | Tailgating | Fuzzing | Pivoting | Regular check-ins suggest the malware is asking its controller for orders.
Scans find nothing, yet files and processes seem to be hidden from the operating system itself. What is the likely cause? | A rootkit | A worm | Adware | A keylogger | A rootkit changes what the system reports, so it is hard to see from inside.
Passwords are stolen from a shared computer even though they were never saved. What could have captured them? | A keylogger | A logic bomb | A botnet | Bloatware | A keylogger records what is typed.
Which tool gives the best chance of spotting an attacker who uses only built-in system tools? | EDR that watches behavior | Signature-based antivirus | A spam filter | A vulnerability scanner | There's no malicious file to match, so behavior is what gives it away.
`);
more('2-5b', `
Users are repeatedly dropped from the office Wi-Fi, then reconnect to a stronger network with the same name. What is likely happening? | Deauthentication, followed by an evil twin | A DNS outage at the internet provider | ARP poisoning on the office's wired network | A full disk on one of the access points | The attacker forces people off so they join the fake network.
An employee plugs a home router into an office wall port to get better signal. What is this device? | A rogue access point | An evil twin access point | A reflector | A jump server | It is unauthorized, but it isn't pretending to be another network.
Which defense works best against replayed login messages? | One-time values and timestamps | Longer and more complex usernames | A faster connection to the server | Changing the password once a year | A message that is valid once, for a short time, can't be reused.
A card reader at a fuel pump has a thin device fitted over it. What is the purpose? | Skimming card data | Jamming the signal | Cloning a badge remotely | Measuring fuel | A skimmer copies the card as it is used.
An employee holds the door for someone they know has forgotten a badge. What is this? | Piggybacking | Tailgating | Shoulder surfing | Vishing | The employee agreed to let them in. Tailgating happens without the person knowing.
A connection is forced to use an old, weak version of TLS. What attack is this? | A downgrade attack | A replay attack | A birthday attack | A DDoS attack | The attacker pushes both sides to a version that can be broken.
`);
more('2-5c', `
Logs show 9,000 failed logins for one account in an hour. What is this? | A brute force attack | Password spraying | Credential stuffing | A replay attack | Many passwords against one account is brute force.
A signed-in user opens a malicious page, and their bank receives a transfer request they never made. Which attack is this? | CSRF | SSRF | SQL injection | Directory traversal | The attack used the browser's existing session to send the request.
A web server is tricked into fetching a page from an internal-only address. What is this? | SSRF | CSRF | XSS | Spraying | The server itself makes the request on the attacker's behalf.
A standard user finds a way to run commands as an administrator. What happened? | Vertical privilege escalation | Horizontal privilege escalation | A collision | A downgrade | Moving up to a higher level is vertical. Reaching another user's data at the same level is horizontal.
Which control does the most to stop stolen passwords from being used? | MFA | A longer lockout message | Password hints | A new login page color | A stolen password alone is no longer enough.
An attacker has a table of precomputed hashes for common passwords. What makes it useless? | A unique salt for each password | A shorter hash for each password | Storing every hash in two places | Using a faster hashing processor | The salt changes every hash, so the table no longer matches.
`);
more('2-5d', `
At 3 a.m. on a holiday, a server's processor runs at 100% for hours with no scheduled jobs. Which indicator is this? | Resource consumption | Impossible travel | Account lockout | Blocked content | Unexplained load may be cryptomining or files being encrypted.
One account is active in the Boston office and in Madrid at the same moment. Which indicator fits best? | Concurrent session usage | Missing logs | Out-of-cycle logging | Resource inaccessibility | The same account is in use in two places at once.
Dozens of staff call to say they can't sign in because their accounts are locked. What should security suspect? | Someone is guessing passwords | The office printers are offline | A server certificate was renewed | Last night's backup has finished | Many lockouts at once suggest an attack on the accounts.
A log shows software updates being installed on a day when none are scheduled. Which indicator is it? | Out-of-cycle logging | Concurrent sessions | Blocked content | Published data | Activity outside its normal schedule deserves a look.
Why does detecting attacker behavior last longer than blocking IP addresses? | Addresses change easily, but habits don't | Addresses are always hidden by encryption | Behavior is exactly the same for every attacker | Blocking an address needs a court order | Attackers can switch addresses in minutes.
`);
more('2-6', `
Which control should a company set before staff use public AI tools? | A policy on what data may be entered | A ban on all web browsers | A longer password for the chatbot | A faster internet link | Staff need to know which information must never be pasted in.
A finance worker joins a video call where the "CFO" orders a transfer, but the video is AI-made. What is the best defense? | Confirming through a separate known channel | Asking for the order in chat on the same call | Checking the video quality | Recording the call | A known phone number or in-person check can't be faked by the caller.
Why is indirect prompt injection hard to spot? | The instructions hide in content the AI is asked to read | The attack changes the hardware that the AI runs on | The attacker has to sign in with the user's own password | The attack can happen only while the model is being trained | The user sees a normal page or file, while the AI sees the hidden commands.
An AI tool suggests a code library that doesn't exist. An attacker then publishes one with that name. Which AI weakness made this possible? | Hallucination | Bias | Explainability | Data masking | The model made up a name, and the attacker filled the gap.
Who should approve an AI agent's request to delete customer records? | A person with the right authority | The AI agent that made the request | A second copy of the same AI agent | Nobody, because it would take too long | Keep a human in the loop for actions that are hard to undo.
A company trains a model on data from an unknown website. What should it worry about most? | Poisoned training data | Short battery life | Slow typing | Expired certificates | Data that isn't checked could teach the model something harmful.
`);

more('4-1a', `
A new server is built from an approved image, then checked monthly for differences. What is the approved image called? | A secure baseline | A honeynet | A snapshot schedule | A risk register | A baseline is the known good setup that systems are compared with.
Which mobile plan gives staff a company-owned phone that they can also use personally? | COPE | BYOD | CYOD | MDM | Corporate-owned, personally enabled. With BYOD the employee owns the phone.
What makes WPA3 safer than WPA2 for a network with a shared password? | Captured traffic can't be used to guess the password offline | The network's name is hidden from everyone who isn't a member | Devices can join without any password or certificate at all | The signal stops at the walls, so outsiders can't receive it | WPA3 uses SAE, which stops offline guessing.
An attacker spends hours exploring a fake file server while the team watches. What is the fake server? | A honeypot | A sandbox | A jump server | A reverse proxy | It is a decoy system made to attract and study attackers.
A program isn't on the block list, but nobody has approved it. What happens with a deny list? | It runs | It is blocked | It is deleted | It is sent to the vendor | A deny list stops only what is named. An allow list would have blocked it.
Which step should come first when hardening a new router? | Changing the default password | Adding a guest network | Naming it after the office | Increasing its signal | Default passwords are public knowledge.
A critical machine is infected and must be cut off from every network at once. What is this action? | Isolation | Segmentation | Tuning | Federation | Isolation removes one system completely. Segmentation divides a network into zones.
`);
more('4-1b', `
A firewall allows a reply because it remembers the request that went out. What kind of firewall is it? | Stateful | Stateless packet filter | Implicit deny | Signature-based | A stateful firewall keeps track of connections.
A rule near the top of an access list denies all traffic. A later rule allows web traffic. What happens to web traffic? | It is denied | It is allowed | It is logged and allowed | It is sent to both rules | The first match wins, so the later rule is never reached.
Which detection method can notice a brand-new attack but may raise more false alarms? | Anomaly-based | Signature-based | Hash-based | List-based | It flags anything unusual, so new attacks show up, along with harmless oddities.
A company wants to stop staff from reaching known malicious domains in any app, with little setup. What fits? | DNS filtering | A WAF | A host firewall on one server | File integrity monitoring | If the name can't be looked up, no app can connect to it.
An alert says that a system file changed outside the maintenance window. Which tool sent it? | File integrity monitoring | A network load balancer | A DNS filter | A NetFlow collector | FIM compares files with their known hashes.
A small office wants a firewall, antivirus, web filter and VPN in one box. What should it buy? | A UTM device | An HSM device | A SIEM server | A WAF device | Unified threat management puts several tools in one device.
A laptop is behaving strangely, and the team wants to cut it off remotely but keep examining it. Which tool can do that? | EDR | DKIM | A UPS | SCAP | Endpoint detection and response can isolate a device while staying connected to it.
`);
more('4-1c', `
A company's DMARC policy is set to none. What happens to mail that fails the checks? | It is delivered, and reports are sent | It is rejected, and the sender is told | It is moved to the spam folder | It is encrypted before it is delivered | None is for watching only. It is a common first step before quarantine or reject.
A new marketing service sends email for a company, and the messages fail SPF. What is missing? | The service's servers in the SPF record | A shorter subject line on each message | A new root certificate for the company | A web application firewall for the service | SPF lists every server allowed to send for the domain.
Testers send huge amounts of random input to a program to see if it crashes. What is this? | Fuzzing | Static analysis | Code signing | Peer review | Unexpected input can reveal flaws that normal tests miss.
A website flags its session cookie as Secure. What does that do? | Sends it over HTTPS only | Encrypts the database | Makes it last forever | Hides it from the server | It keeps the cookie off unencrypted connections.
Which tool tells developers that a library in their app has a known flaw? | Software composition analysis | A network packet analyzer | A forward proxy with filtering | A mail gateway | It checks third-party parts against lists of known vulnerabilities.
Where should changes be tried just before they go live? | Staging | Production | The developer's email | The backup site | Staging mirrors production, so problems appear before users see them.
An administrator needs to force a screen lock on 800 Windows PCs. What is the simplest way? | Group Policy | SELinux | Visiting each PC | An MX record | Group Policy pushes settings from one place.
`);
more('4-2', `
Why might a strong magnet fail to erase a modern laptop's drive? | SSDs don't store data magnetically | The magnet has to be heated first | Laptop cases block every magnetic field | The drive is protected by its password | Degaussing works on hard disks and tape, but not on SSDs.
Which step should happen when a new laptop is given to an employee? | Record its owner in the inventory | Degauss it before it is used | Remove its serial number label | Turn off disk encryption to save time | Assigning an owner means someone is accountable for it.
A failed drive that held top secret data can't be wiped. What is the right choice? | Physically destroy it | Sell it for parts | Return it under warranty | Keep it in a desk drawer | A drive that can't be wiped must be destroyed.
A software inventory shows a program whose vendor closed two years ago. Why does it matter? | It will get no more security patches | It can no longer be listed in an inventory | It will stop running after two years | It automatically becomes open source | Unsupported software keeps any new flaw forever.
A lawsuit covers data on old drives that are due for destruction. What should happen? | Keep them until legal says otherwise | Destroy them on the planned date | Wipe them, but keep the empty drives | Sell them before the case begins | A legal hold comes before the disposal schedule.
Which method is the quickest way to make an encrypted drive's data unreadable but leave the drive usable? | Destroying the encryption key | Shredding the whole drive | Burning it in an incinerator | Drilling holes through it | Without the key, the encrypted data can't be read.
`);
more('4-3', `
A scan reports no problems, but an attacker later uses a flaw the scanner should have found. What was the scan result? | A false negative | A false positive | A true positive | An exception | The flaw was there and was missed.
Two flaws have the same score. One is on the public website, the other on an isolated lab machine. Which should be fixed first? | The one on the public website | The one on the lab machine | Both at next year's audit | Neither, since they match | Exposure to the internet raises the real risk.
A business formally decides not to fix a flaw, records why, and sets a review date. What is this? | An exception | A rescan | A false positive | A bug bounty | An approved, documented exception keeps the risk visible.
What is the main difference between a vulnerability scan and a penetration test? | The test tries to exploit flaws | The scan needs more people | The test is always automatic | The scan is illegal without a contract | A scan lists possible flaws. A tester proves what can be done with them.
Which scan best shows what an outside attacker could see? | A non-credentialed external scan | A credentialed internal scan | A code review | A tabletop exercise | It runs from outside with no login, like a stranger.
Patching a database needs an outage that would cost a great deal this week. What should the team do first? | Reduce exposure until a planned window | Ignore the flaw until next year's scan | Patch at noon without telling anyone | Delete the database to remove the risk | Business impact is part of the decision, and other controls can lower the risk meanwhile.
What should a monthly vulnerability report show leaders? | What is still open and how long fixes take | The password age of each employee's account | The full source code of affected programs | Only the flaws that were already fixed | Leaders need to see remaining risk and the trend.
`);
more('4-4', `
An alert opens a ticket, blocks an address and tells the analyst, all without human action. Which tool did this? | SOAR | NetFlow | SCAP | NTP | SOAR runs automatic playbooks. A SIEM mainly collects, correlates and alerts.
Events on two servers appear to happen in the wrong order. What should be checked first? | Whether their clocks are in sync | Whether their disks are nearly full | Whether their passwords are the same | Whether their fans are working | Without NTP, time stamps can't be compared.
A switch sends a message by itself when a power supply fails. What is that message? | An SNMP trap | A DNS query | A DMARC report | A SAML token | A trap is sent without being asked for.
A company checks 500 servers against a secure settings guide, using tools from two vendors. Which standard helps them share results? | SCAP | SMTP | STIX | SSO | SCAP gives tools a common language for configuration checks.
Laptops often leave the office. Which monitoring method keeps working when they are away? | An agent installed on each laptop | An agentless scan of the office network | A SPAN port on the office switch | A camera in the lobby | An agent runs on the device wherever it goes.
Why do teams keep logs in an archive for years? | For investigations and legal requirements | To help the SIEM search recent events faster | To tune the alerts that arrive each day | To replace backups of the same servers | Some breaches are found months later, and laws may set how long to keep records.
An email attachment looks suspicious, so a tool moves it somewhere it can't run. What is this action? | Quarantine | Archiving | Aggregation | Enumeration | The file is kept apart until someone decides what to do.
`);
more('4-5a', `
A partner company's staff can use your app with their own work accounts. In this setup, what is the partner's login system? | The identity provider | The service provider | The certificate authority | The data processor | It checks who the users are. Your app, the service provider, trusts the answer.
Which protocol gives out tickets so that users sign in once to a Windows domain? | Kerberos | SAML | OAuth | LDAP | Kerberos tickets prove who you are to each service.
A website offers "Sign in with Google". Which standard handles the sign-in part? | OpenID Connect | OAuth alone | RADIUS | LDAPS | OpenID Connect adds authentication on top of OAuth, which only handles authorization.
What is the biggest risk of single sign-on? | One stolen login opens many systems | Users must remember more passwords | It can't be used with MFA | It stops all logging | That is why SSO should always be paired with MFA.
A new employee starts on Monday. When should identity proofing take place? | Before the account is created | After the first month of work | When the employee leaves the company | During the next yearly audit | You need to know who the person is before giving access.
Which system is often used to control who can sign in to routers and switches, and what commands they can run? | TACACS+ | SMTP | SAML | DNSSEC | TACACS+ was built for managing network devices.
A worker moves from finance to sales. What should happen to the finance access? | It is removed when the role changes | It stays, in case it is useful | It is shared with the new hire | It is removed at the next audit | Permissions should follow the current job.
`);
more('4-5b', `
A user gets a code by text message. An attacker moves the phone number to another SIM and receives it. What is this? | SIM swapping | MFA fatigue | Password spraying | Jailbreaking | This is why text codes are weaker than an app or a security key.
A fingerprint scanner at a vault sometimes lets in the wrong person. Which rate must be lowered? | False acceptance rate | False rejection rate | Annual loss rate | Click rate | Letting in strangers is a security failure. Rejecting staff is only annoying.
Two biometric systems are compared. One has a crossover error rate of 1% and the other 4%. Which is more accurate? | The one with 1% | The one with 4% | They are equal | It can't be known | A lower crossover error rate means better accuracy.
A file's creator chooses who else can open it. Which access control model is this? | Discretionary | Mandatory | Role-based | Rule-based | In DAC, the owner decides.
Systems can be used only between 8 a.m. and 6 p.m. What kind of control is this? | Time-of-day restriction | Mandatory access control | Federation | Attestation | Access depends on the clock.
Which password advice matches current guidance? | Use a long passphrase, and change it if exposed | Change every password at the end of each month | Use six characters with as many symbols as possible | Reuse one strong password on every account | Length helps most. Forced changes lead to weak patterns.
Which addition best stops users from approving sign-in prompts by mistake? | Number matching | Louder alerts | Shorter passwords | More prompts | The user has to type a number shown on the real sign-in screen.
`);
more('4-6', `
What is the difference between automation and orchestration? | Orchestration links many automated tasks | Automation needs a person at every step | Orchestration works only inside one program | Automation is for networks, not for security | Automation handles one task. Orchestration runs them as one process.
When an employee resigns, a script disables the account everywhere within minutes. Which benefit matters most? | Access ends quickly and nothing is missed | The employee can keep reading old email | The network runs faster for other staff | The remaining passwords become longer | Leaving accounts open is a common way in.
A team skips documentation to finish a script sooner, then struggles to change it a year later. What is this called? | Technical debt | Workforce multiplier | Guardrail | Baseline | A shortcut now costs more later.
An AI tool flags a server that suddenly talks to a new country. Which use of AI is this? | Anomaly detection | Secure code signing | Data masking | Tokenization | It noticed something that differs from normal.
Code is merged several times a day, and tests run each time. What is this practice? | Continuous integration | Continuous monitoring | Parallel processing | Change freezing | Frequent merging with automatic tests is continuous integration.
Why should an AI summary of an incident be checked by an analyst? | It may be wrong or leave something out | It can't include any times or dates | It may not legally be used as a draft | It always takes longer than writing by hand | AI output can sound sure and still be mistaken.
An alert isn't answered in 15 minutes, so the system pages a manager. What is this? | Automatic escalation | Alert tuning | Deprovisioning | Continuous integration | Escalation makes sure that an ignored alert reaches someone.
`);
more('4-7', `
Which activity belongs to the preparation phase? | Writing contact lists and playbooks | Removing malware from a server | Restoring servers from a backup | Isolating a laptop from the network | Preparation happens before any incident.
An analyst checks whether an alert is real and how far it has spread. Which phase is this? | Analysis | Eradication | Recovery | Lessons learned | Analysis confirms the incident and its scope before action is taken.
Systems were restored after an attack, and the team watches them closely for two weeks. Which phase is this? | Recovery | Containment | Preparation | Detection | Watching for signs of return is part of recovery.
Why should an infected computer usually be left powered on until an expert sees it? | Evidence in memory would be lost | The malware would spread when it is off | The screen could break | The warranty would end | Memory is lost when the power goes off. Disconnect it from the network instead.
A ransomware gang demands payment. Who should decide how to respond? | Leaders, with legal advice | The help desk, by phone | The employee who saw the note first | The backup administrator on duty | It is a business and legal decision, not a technical one.
What is the purpose of a lessons learned meeting? | To improve the response next time | To find the person who should be punished | To delete evidence that isn't needed | To restart the servers that were affected | It looks at what worked and what should change.
A copy of a drive is made for court. What shows that it wasn't changed afterward? | Its hash | Its file name | Its color label | Its size on disk | The hash would be different if even one bit had changed.
`);
more('4-8', `
A manager asks which outside addresses tried to connect and were blocked last night. Which log answers this? | The firewall log | The application log | The badge log | The print log | Firewalls record allowed and blocked connections by address and port.
An email claims to be from a bank. Where can an analyst see which servers it passed through? | In the message headers | In the attachment | In the signature block | In the recycle bin | Headers are metadata that show the path and the real source.
An analyst wants to know which program started just before a file was encrypted. Which source is best? | The endpoint log | The DNS log | The firewall log | The vulnerability scan | Endpoint logs show processes and file changes on the device.
Why is a write blocker used when copying a suspect's drive? | It stops the original from being changed | It makes the copying finish much sooner | It encrypts the copy as it is being made | It removes files that the suspect deleted | Even connecting a drive can change it without one.
An investigation involves an employee's possible misconduct. Who should be included early? | HR and legal | The marketing team | The employee's friends | The software vendor | They guide what may be looked at and how the person is treated.
Logs from four vendors use different field names for the user. What makes them searchable together? | Parsing them into a common format | Printing them in order of time | Deleting the fields that don't match | Encrypting them with the same key | Parsing puts the same information in the same field.
`);

more('5-1', `
A document states that all company data must be protected according to its value. It gives no technical detail. What is it? | A policy | A standard | A procedure | A runbook | A policy gives the overall requirement. Standards add the specific rules.
Which document would a new administrator follow to create a user account, click by click? | A procedure | A guideline | A policy | A charter | Procedures give the steps in order.
Which plan would a team use to bring its servers back after a fire? | Disaster recovery plan | Acceptable use policy | Business partners agreement | Change log | Disaster recovery restores IT. Business continuity keeps the business working meanwhile.
Each branch office sets its own security rules. What kind of governance is this? | Decentralized | Centralized | Regulatory | Automated | Decisions are made in each unit instead of one central group.
A new privacy law takes effect. What should happen to the company's policies? | They are reviewed and revised | They stay until the next audit | They are deleted | They become guidelines | Policies need review when laws or the business change.
A document lists the minimum settings every database server must have. What is it called? | A baseline | A guideline | A memorandum | A questionnaire | A baseline sets the minimum for a type of system.
`);
more('5-2', `
A device worth $10,000 would lose 30% of its value in a power surge. What is the SLE? | $3,000 | $30,000 | $7,000 | $300 | SLE is asset value times exposure factor: 10,000 × 0.3.
A company loses two laptops a year, and each loss costs $1,500. What is the ALE? | $3,000 | $750 | $1,500 | $15,000 | ALE is SLE times ARO: 1,500 × 2.
An event is expected once every five years. What is its ARO? | 0.2 | 5 | 0.5 | 20 | Divide one event by five years.
A control costs $20,000 a year and would prevent an expected yearly loss of $4,000. What does this suggest? | The control costs more than it saves | The control must be required by law | The expected loss can't be measured | The risk has already been removed | Compare the yearly cost with the ALE. Other reasons, such as safety or law, could still justify it.
Leaders accept a small risk because fixing it costs more than the harm. What should they do? | Document the acceptance | Hide it from auditors | Buy the control anyway | Delete it from the register | Accepted risks are recorded, with an owner and a review date.
Which number would warn that the risk of account theft is rising? | A growing count of failed logins | The office's electricity use | The number of printers | The age of the building | A key risk indicator gives an early sign that risk is changing.
A start-up is willing to take large risks to grow fast. How is its risk appetite described? | Expansionary | Conservative | Neutral | Residual | Expansionary means willing to take on more risk for more reward.
What is the risk that exists before any controls are added? | Inherent risk | Residual risk | Transferred risk | Accepted risk | Residual risk is what is left after controls.
`);
more('5-3', `
Two universities state in writing that they hope to work together, with no firm duties. What is the document? | An MOU | An SLA | An SOW | An NDA | A memorandum of understanding records intent and is less formal.
A manager choosing a supplier owns shares in one of the bidders. What is the problem? | A conflict of interest | A case of vendor lock-in | A missing right to audit | A gap in the SLA | Personal interest could affect the decision.
Before signing, a company checks a supplier's finances, past breaches and references. What is this? | Due diligence | Due care | Offboarding | Attestation | Due diligence is looking into it properly before committing.
A contract with a supplier has ended. What should be done first about its access? | Remove it | Extend it for a year | Share it with the new supplier | Leave it, since the contract ended | Access should end with the contract, and data should be returned or destroyed.
Testers need to know which systems are off limits and what hours they may work. Where is this written? | In the rules of engagement | In the privacy notice | In the service level agreement | In the risk register | Rules of engagement set the limits of a test.
A supplier was checked once, five years ago. What is missing? | Ongoing monitoring | A longer contract | A lower price | A new logo | A supplier's security can change, so it needs regular review.
`);
more('5-4', `
Employees click a box to confirm that they have read the security policy. What is this? | Acknowledgment | Due diligence | A legal hold | Data masking | The record shows that each person accepted the policy.
A US company sells to customers in Germany. Does GDPR apply to their personal data? | Yes, because it protects people in the EU | No, because the company is in the US | Only if the company has a German office | Only for payments in euros | GDPR follows the people whose data it is, not the company's address.
Which law protects patients' health information in the United States? | HIPAA | SOX | PCI DSS | GLBA | HIPAA covers health information. SOX covers the finances of public companies.
A company fixes known problems, trains staff and patches on time every day. What does this show? | Due care | A conflict of interest | Risk avoidance | Right to be forgotten | Due care is acting reasonably, day after day.
What does a company need first in order to answer a request about what data it holds on a person? | A data inventory | A bigger server | A new password policy | A penetration test | You can't report or erase data you can't find.
A company that broke a data law loses many customers after the news reports it. Which consequence is this? | Reputational damage | Loss of license | A contractual fine | A sanction | Lost trust can cost more than the fine.
`);
more('5-5', `
An outside firm checks a company's controls and publishes its opinion. Why is this trusted more than a self-assessment? | The firm is independent | It costs less | It takes no time | It needs no evidence | Outsiders have less reason to overlook problems.
A tester sends packets to a company's servers to see which ports are open. What kind of reconnaissance is this? | Active | Passive | Physical | Integrated | It touches the target, so it could be noticed.
After breaking into one web server, a tester uses it to attack an internal database. What is this? | Pivoting | Attestation | Passive reconnaissance | Scoping | The first system becomes a stepping stone to others.
Attackers and defenders sit together and improve detections as each attack is tried. What is this team called? | Purple team | Red team | Blue team | Audit committee | Purple teaming combines offense and defense.
Which step comes first in the Cyber Kill Chain? | Reconnaissance | Delivery | Installation | Command and control | The attacker learns about the target before building and sending anything.
What must a tester have before starting a penetration test? | Written permission that sets the scope | A list of passwords used by the staff | A certificate from the company's website | A copy of last year's audit report | Without authorization, the same actions would be a crime.
`);
more('5-6', `
An employee finds a USB drive in the lobby. What should training teach them to do? | Hand it to security without plugging it in | Plug it in to find out who the owner is | Take it home and check it on a family computer | Leave it where it is in case the owner returns | Dropped drives are a known trick for spreading malware.
Which training should software developers receive in addition to the basics? | Secure coding | Fire safety only | Payroll fraud | Forklift safety | Role-based training fits the risks of the job.
A user copies thousands of files at night, shortly before leaving the company. What should coworkers be trained to see this as? | A possible insider threat | Normal overtime before leaving | A scheduled backup job | A company phishing test | Unusual access before someone leaves is a warning sign.
Staff are afraid of being punished for clicking a bad link. What is the likely result? | Incidents are reported late or not at all | Fewer phishing emails arrive at the company | People start to choose longer passwords | Reports of bad links come in much faster | Blame makes people hide mistakes, which gives attackers more time.
Which advice fits someone working on a laptop in a café? | Use the VPN and a privacy screen | Share the Wi-Fi password with others | Leave it unlocked for short breaks only | Take confidential calls on speaker | The VPN protects traffic, and the screen filter stops people from looking.
A worker accidentally emails a client list to the wrong person. Which kind of behavior is this? | Unintentional | Malicious | Authorized | Automated | It was a mistake, but it still needs to be reported.
`);
