// The written lessons for Architecture. Format notes are in text1.js.
text('3-1a', `
Architecture questions ask you to think like the person who designs a system, before anything goes wrong. Cloud comes first because so much runs there, and because it changes a basic question: when something isn't secured, whose job was it?

"The cloud" means using someone else's computers over the internet and paying for what you use. The provider looks after some of it and you look after the rest. That split is called the **shared responsibility model**, and most cloud questions are really about where the line falls.

## The three service models
Think about getting dinner. You could rent a kitchen and cook everything yourself. You could buy a meal kit, where the hard preparation is done and you finish it. Or you could go to a restaurant and just eat. The more the other side does, the less you control and the less you have to look after.

**Infrastructure as a service**, or IaaS, is the rented kitchen. The provider supplies virtual computers, storage and networks. You install the operating system and everything above it, so **you patch the operating system**, secure your applications and set up the firewall rules.

**Platform as a service**, or PaaS, is the meal kit. The provider also runs the operating system and the tools that your code needs. You bring your own code and data. It suits developers who want to run an app without looking after servers.

**Software as a service**, or SaaS, is the restaurant. You use finished software through a browser, such as web email. The provider runs nearly everything. You decide who gets an account and what they can see.

@The three service models#1

## What always stays with you
Look at the top of that picture. In every model, you're responsible for your **data**, for your **accounts**, and for **how you set up access**. Paying a provider doesn't hand those over.

That's why so many cloud breaches are the customer's fault. A company stores files in a cloud folder and sets it to public by mistake. The provider's buildings, servers and software all worked perfectly. The files still leaked. The same goes for a former employee whose web email account was never closed.

The reverse is true for **physical security**. You'll never visit the data center, so guards, locks and the hardware itself always belong to the provider.

? A company runs its website on a rented virtual machine. Attackers get in through an operating system flaw that had a patch available for two months. Who was responsible for that patch? || The company. A rented virtual machine is IaaS, so the customer patches the operating system. If the same site had run on a PaaS platform, the provider would have been responsible.

! First find the service model, then find the layer. If the layer is data, accounts or access settings, it's the customer. If it's the building or hardware, it's the provider. Only the layers in between change.

The written version of all this is a **responsibility matrix**, a table that names who does each task. Read it before signing with a provider. "I thought you were doing the backups" is a bad thing to find out after a failure.

## Who shares the cloud with you
Service models describe **what** you rent. **Deployment models** describe **who else** uses it.

Public | Open to any customer. It costs little to start and grows easily, but you share the underlying hardware.
Private | Used by one organization only. It gives the most control at the highest cost, and suits a bank with strict rules.
Community | Shared by a few organizations with the same needs, such as several hospitals under the same privacy law.
Hybrid | Public cloud joined to a private cloud or to your own servers.

Hybrid is popular because a company can keep sensitive systems at home and use the public cloud for the rest. The weak point is the join. The two sides have different tools and settings, so a rule that's strict on one side may be loose on the other.

**Multicloud** means using two or more providers, perhaps so that you aren't stuck if one raises its prices or has an outage. Don't confuse it with hybrid. Hybrid mixes **kinds** of environment. Multicloud uses several **providers**. Its security cost is consistency, because every provider has its own controls and logs and your team has to keep them all to the same standard.

## Serverless
With **serverless** computing you upload small pieces of code called functions, and the provider runs them only when something triggers them. There are still servers, but you never see or patch them. You're still responsible for the code itself and for what it's allowed to touch. A function with far more permission than it needs is the typical mistake.

## What to take with you
- IaaS: you patch the operating system. PaaS: you look after code and data. SaaS: you look after data and users.
- Data, accounts and access settings are always yours. The building never is.
- Hybrid joins different kinds of environment. Multicloud uses several providers.
`, [['Shared responsibility model', 'The split of security work between a cloud provider and its customer.'], ['Public cloud', 'Cloud services open to any customer, on shared hardware.'], ['Private cloud', 'A cloud used by one organization only. Most control, highest cost.'], ['Community cloud', 'A cloud shared by organizations with the same needs, such as hospitals.']]);

text('3-1b', `
Not everything lives in the cloud, and the cloud itself is built in different ways. In this lesson you'll meet the main designs. For each one, look for two things: what problem it solves, and what new weakness it brings. Exam questions nearly always sit on the weakness.

## Virtual machines and containers
**Virtualization** runs several virtual computers on one physical machine. Each has its own operating system and behaves as if it were alone. Software called a **hypervisor** sits underneath and keeps them apart. If an attacker in one virtual machine breaks through the hypervisor and reaches the host or its neighbors, it's called **VM escape**. It's rare and very serious.

**Containers** are lighter. They package one application with what it needs, but they all share the operating system **kernel** of the host, which is its core. That makes them quick to start and cheap to run. It also means that one flaw in the kernel can expose every container on the machine.

@Ways to run software#1
@Ways to run software#2

**Microservices** split one large application into small parts that work on their own. An online shop might have one service for accounts, one for payments and one for search. Each can be updated without touching the others. They talk to each other through **APIs**, and every API is another door that needs its own lock.

## Infrastructure as code
Setting up servers by hand leads to small differences, and small differences lead to holes. **Infrastructure as code**, or IaC, describes servers and networks in text files. A tool reads the file and builds exactly what it says, so the tenth server matches the first.

The same strength is also the danger. If the file leaves a port open, every system built from it has that port open. So these files get reviewed and version controlled like any other code.

## Your own building, and no connection at all
**On-premises** means that the equipment is yours and sits in your building. You control everything and you're responsible for everything, including power, cooling, locks and replacing broken parts.

An **air-gapped** network goes further and has no connection to any other network. It's used where a break-in could be disastrous, such as a power plant. An air gap isn't perfect, because people still carry things across it. An infected USB stick is the usual way in.

## Segmentation: dividing a network
**Segmentation** splits a network into parts so that trouble in one doesn't spread to the rest. There are two ways to do it.

**Physical segmentation** uses separate switches and cables. It's the strongest and the most expensive. **Logical segmentation** uses settings on shared equipment, such as virtual LANs, to keep groups apart. It's cheaper and easy to change, but a wrong setting can undo it.

You may also see **software-defined networking**, where a central controller decides where traffic should go and the switches carry it out. The deciding part is the **control plane** and the moving part is the **data plane**. Those two names come back in the Zero Trust lesson.

## Operational technology
**Operational technology**, or OT, is the computing that runs physical things: pumps, power lines, traffic lights and factory robots. A related name is **SCADA**, a system that watches and controls equipment spread over a wide area, such as an electric grid. Many of the devices inside are **embedded systems**, small computers built to do one job.

OT turns normal security advice upside down. In an office, confidentiality often comes first and a restart is a small nuisance. In a water plant, availability and safety come first. Equipment may be 20 years old, updates may not exist, and stopping it to patch could stop production or hurt someone.

So you can't protect it from the inside. You protect it from the outside, by placing it on its own network segment and letting through only the traffic that it needs.

@Operational technology#1

? A factory's controller runs software that can no longer be updated, and replacing it would stop production for a month. What should the security team do? || Put it on an isolated network segment with strict rules about what can reach it. The flaw stays, but attackers can't get to it. This is a compensating control from the General Concepts lessons.

! When you see "legacy", "industrial" or "can't be patched", look for **segmentation** or **isolation**. Answers such as "install the patch" or "replace it right away" ignore what the question told you.

## Weighing a design
The objectives also list the factors that a designer compares. You won't be asked to recite them, but a question may describe one and ask what it is. The technical ones are these.

Availability and resilience | Availability is whether it's up. Resilience is how well it copes with and recovers from trouble.
Proprietary or open source | Proprietary products come with a vendor's support, but only the vendor can see and fix the code. Anyone can inspect open source, but you may have to support it yourself.
Usability | If security makes work too hard, people find a way around it.
Responsibility | Who runs it, who patches it and who answers when it breaks.
Compute and power | Whether there's enough processing power and electricity. A small battery sensor may be too weak for heavy encryption.
Ease of recovery | How quickly you can rebuild it. IaC helps here.

The rest are business questions. **Cost** includes running a system for years as well as buying it. **Scalability** is how easily it grows. **Ownership** is who's accountable for it. **Environmental requirements** are things such as cooling, humidity and space. **Risk** is what the organization is willing to accept.

**Data sovereignty** deserves extra care. Data is subject to the laws of the country where it's stored. If an American company keeps data on a server in Germany, German and EU law apply there, so choosing a cloud region is partly a legal decision. **Data classification** matters for the same reason, because very sensitive data may not be allowed in some places at all.

## What to take with you
- Virtual machines are separated by a hypervisor. Containers share one kernel.
- IaC makes systems identical, including their mistakes.
- For OT and legacy systems, isolate what you can't patch.
`, [['Operational technology (OT)', 'Computing that controls physical equipment such as pumps, power and factory lines.'], ['Hypervisor', 'Software that runs virtual machines and keeps them apart.'], ['Physical segmentation', 'Separating networks with their own switches and cables.'], ['Logical segmentation', 'Separating groups on shared equipment with settings such as VLANs.'], ['On-premises', 'Equipment you own and run in your own building.']]);

text('3-2a', `
Security equipment only helps if it's in the right place. A good lock on the wrong door protects nothing. This lesson is about arranging a network so that the things attackers can reach are separated from the things you care about.

## Security zones
Start by sorting systems according to how much you trust them and who needs to reach them. Each group becomes a **security zone**, and traffic between zones has to pass a firewall.

The internet is the **untrusted** zone. Your staff computers and internal servers are in the **trusted** zone. The problem is the systems that belong to you but must be open to strangers, such as your website. If the web server sits with your internal systems and gets hacked, the attacker is already inside.

The answer is a zone in between, called a **screened subnet**. Older material calls it the DMZ. Visitors from the internet can reach the web server there, but the web server can't freely reach the inside. If it falls, there's still a firewall between the attacker and your database.

Many networks add a **management** zone that holds the admin pages for switches, servers and firewalls. Ordinary users and the malware on their computers shouldn't be able to reach those pages.

@Security zones#1

? A company is setting up a public web server and the database that feeds it. Where does each one go? || The web server goes in the screened subnet, because the public has to reach it. The database goes inside the trusted zone, and only the web server is allowed to talk to it.

Your **attack surface** is every point where someone could try to get in: open ports, running services, user accounts and forgotten test pages. Turning off what you don't use makes it smaller, and it costs nothing. **Diversity** helps as well. If your outer and inner firewalls come from different makers, one flaw can't open both.

## Devices that stand in the middle
Several devices pass traffic along for someone else. The trick is to ask whom each one serves.

A **forward proxy** serves your **users**. Staff computers send web requests to it, and it goes out to the internet for them. It can block bad sites and keep a record. A **reverse proxy** serves your **servers**. Visitors from outside talk to it, and it passes requests to the real web servers, which stay hidden.

A **load balancer** sits in front of several identical servers and shares out the work. If one server dies, the rest carry on. Load balancers often come in pairs. In **active/active** both work at once. In **active/passive** one waits and takes over if the other fails.

A **jump server** serves your **administrators**. Instead of letting admins connect to critical systems from anywhere, you make them sign in to one hardened machine first and continue from there. That gives you one door to guard and one log to check.

@Devices and where they go#2
@Devices and where they go#3

## Watching traffic or standing in its way
An **intrusion detection system**, or IDS, looks for attacks and raises an alarm. An **intrusion prevention system**, or IPS, can also block them. Where you connect each one explains the difference.

An IDS is **passive**. It receives a **copy** of the traffic, from a device called a tap or from a switch's **SPAN port**, which is also known as port mirroring. Because the real traffic goes past without touching it, an IDS can't slow the network, and nothing stops if it breaks. But it also can't block anything.

An IPS is **inline**, meaning that all traffic passes through it. That lets it drop an attack on the spot. It can also cause trouble, by blocking something legitimate or by becoming a bottleneck.

@Passive or inline#1
@Passive or inline#2

## When a device fails
If traffic passes through a device and the device crashes, something has to happen to the traffic. You choose which.

**Fail-open** lets everything through unchecked. You keep **availability** and lose protection. **Fail-closed** stops everything. You keep protection and lose availability.

Neither one is always right. It depends on what would hurt more. An online store may prefer to fail open, because every minute offline costs money. A bank's or the military's inspection device should fail closed, because unchecked traffic is worse than none.

One case has a fixed answer. Doors on an escape route must **fail open** so that people can get out in a fire. Human safety beats everything else.

! Find the priority in the question. "Must stay available" means **fail-open**. "No traffic may pass without inspection" means **fail-closed**. People's lives always mean doors that open.

## Port security
Zones don't help if a visitor can plug a laptop into a socket in the meeting room. **802.1X** closes that gap. The switch port stays blocked until the device proves who it is. The switch passes the sign-in to an authentication server, usually **RADIUS**, using a set of messages called **EAP**. If RADIUS approves, the port opens. Business Wi-Fi works in the same way.

@Port security#1

## What to take with you
- Public servers go in the screened subnet. Databases stay inside.
- A forward proxy works for users, and a reverse proxy works for servers.
- An IDS gets a copy and can only warn. An IPS is inline and can block.
- Fail-open favors availability. Fail-closed favors protection.
`, [['Security zone', 'A group of systems with the same level of trust, separated from others by a firewall.'], ['Load balancer', 'Shares incoming work across several servers, so that one failure doesn\'t stop the service.'], ['Inline device', 'A device that traffic passes through, so it can block. An IPS is inline.'], ['RADIUS', 'A server that checks sign-ins for network devices, often used with 802.1X.']]);

text('3-2b', `
People work from home, branch offices link to headquarters, and admins fix servers from far away. All of that crosses networks you don't control. This lesson is about making those connections private, and about choosing the right kind for each situation.

## VPNs
A **virtual private network**, or VPN, is an encrypted **tunnel** through an untrusted network. Your traffic is wrapped inside other traffic, so someone watching the hotel Wi-Fi sees that you're sending something but can't read it.

There are two arrangements. A **remote access VPN** connects one person to the office, and that person starts it when needed. A **site-to-site VPN** connects two whole offices. The gateways at each end keep it up all the time, and staff don't even know it's there.

A remote access VPN then has a choice to make. With a **full tunnel**, everything from your laptop goes through the company, including your web browsing. The company can inspect it all, but video calls may crawl. With a **split tunnel**, only company traffic goes through and the rest goes straight to the internet. That's faster, but the company no longer sees or checks that part.

@VPNs#1
@VPNs#2

? Remote staff complain that video meetings are slow because all their traffic travels through headquarters first. What change helps, and what does it cost? || Split tunneling lets the video traffic go straight to the internet. The cost is that the company's security tools no longer inspect that traffic.

## How the tunnels are built
**TLS** is the same protection that HTTPS websites use. Many remote access VPNs use it because it runs over port 443, which almost every hotel and café network allows.

**IPsec** is the usual choice between offices. It has two parts to remember. **AH**, the authentication header, proves that a packet wasn't changed but doesn't hide it. **ESP**, the encapsulating security payload, encrypts it as well. When a question needs the contents kept secret, the answer is ESP.

IPsec also has two modes. **Transport mode** protects only the contents, so the original addresses can still be seen. **Tunnel mode** wraps the entire packet inside a new one, addresses included. Site-to-site links use tunnel mode.

Remember what a tunnel doesn't do. It keeps traffic private, but it doesn't check whether the traffic is safe. If a remote laptop is infected, the malware travels through the encrypted tunnel like everything else.

## Remote access done safely
**Remote access** tools let you control a computer from a distance. Exposing them directly to the internet is a common way for ransomware to get in. Put them behind a VPN or a jump server, and require a second factor.

**User management** matters as much as the tunnel. Each person gets their own account with **least privilege**, which means only the systems they need. Accounts are removed as soon as someone leaves.

**Out-of-band management** is a separate path to your equipment that doesn't use the main network. If an attack or a mistake takes the network down, you can still reach the switches and servers to fix them. Without it, you can be locked out of the very device you need to repair. In-band management uses the same network as everyone else, so it fails along with it.

## Messages and files
**End-to-end encrypted messaging** means that only the sender and the receiver can read a message. Even the company that runs the service can't. Ordinary TLS protects a message only as far as the server, where it could be read.

Files need the same care. Plain FTP sends files and passwords in readable form. **SFTP** sends files over SSH, and **FTPS** is FTP protected with TLS. Either is a good replacement.

Many older protocols have this problem, and the exam expects you to know the secure version of each and its port.

Telnet, port 23 | Use **SSH**, port 22, for remote command lines.
HTTP, port 80 | Use **HTTPS**, port 443, for web pages.
FTP, port 21 | Use **SFTP**, port 22, or **FTPS**, port 990, for files.
LDAP, port 389 | Use **LDAPS**, port 636, for directory lookups.
SNMP version 1 or 2 | Use **SNMPv3**, which adds encryption and authentication, for monitoring devices.

@Secure replacements for old protocols#1

The Ports and acronyms drill is the quickest way to make these stick.

## Security delivered from the cloud
The old design sent everyone's traffic through the office, because the security equipment was there. That makes little sense when your staff are at home and your applications are in the cloud.

**Security service edge**, or SSE, moves those checks into the cloud. Users connect to the nearest SSE location, which filters their web traffic, controls their use of cloud apps and gives Zero Trust access to company systems.

Two related names get mixed up with it. **SD-WAN** is software that picks the best network path between sites. It's about networking and speed. **SASE** combines the two, so SASE is SD-WAN plus SSE.

! Security only, from the cloud: **SSE**. Best path between sites: **SD-WAN**. Both in one service: **SASE**. If the question mentions only protecting remote users of cloud apps, don't reach for SASE just because it sounds bigger.

## What to take with you
- Remote access VPNs serve one person. Site-to-site VPNs join two offices.
- ESP encrypts. AH only proves that nothing changed.
- A tunnel hides traffic but doesn't make it safe.
- Out-of-band management still works when the main network doesn't.
`, [['Site-to-site VPN', 'An always-on encrypted tunnel between two offices.'], ['Remote access VPN', 'An encrypted tunnel from one person\'s device to the company.'], ['Out-of-band management', 'A separate path to manage equipment, which works even when the main network is down.'], ['End-to-end encryption', 'Only the sender and receiver can read the message, not even the service that carries it.'], ['SFTP', 'File transfer over SSH, port 22. Replaces plain FTP.']]);

text('3-2c', `
In the first lesson you learned the idea behind Zero Trust: being inside the network earns you nothing, and every request is checked. Now you'll see how that's built, and how to handle the accounts that an attacker wants most.

## Following one request
Suppose that Maya, who works in HR, wants to open the payroll system. In an old network she could connect simply because her laptop was plugged in at the office. In a Zero Trust network, this happens instead.

Her request reaches a gate that won't let anything through by itself. This gate is the **policy enforcement point**, or PEP. It doesn't decide. It asks.

The decision is made by the **policy decision point**, or PDP. It has two parts. The **policy engine** weighs the facts and says yes or no. The **policy administrator** passes that answer on, for example by issuing a token that lets the connection open.

If the answer is yes, the gate opens for Maya, for payroll only and for this session only. Next time, she's checked again.

@The pieces#1

You can think of a nightclub. The manager in the office decides who gets in. The doorman carries out the decision. The doorman doesn't make the rules, and the manager doesn't stand at the door.

The parts that decide are called the **control plane**. The parts that carry the traffic, including the gate, are the **data plane**.

! The policy **engine** decides. The policy **enforcement point** blocks or allows. Both names start with "policy", and wrong answers swap them on purpose.

## What the decision is based on
A password alone isn't enough to go on, so the policy engine looks at several things.

**User authentication** asks who this is and how sure we are. A sign-in with a second factor counts for more than a password.

**Device management** asks what they're using. Two facts matter here. **Inventory** tells you whether this is a known company device or a stranger. **Health** tells you whether it's patched, encrypted and running its protection software. A correct password on an infected laptop should still be refused.

**Application access control** limits what the person reaches. Maya gets the payroll application and not the whole network behind it. A traditional VPN often does the opposite and puts the user on the network, where they can look around.

Checks that get stricter as risk rises are called **adaptive identity**. Maya signing in from her usual laptop gets in quickly. The same account from a new country at 3 a.m. is asked for more proof.

? Maya's password is correct and her second factor works, but her laptop hasn't been patched in four months. Should a Zero Trust system let her into payroll? || Probably not until the laptop is updated. Zero Trust checks the device's health as well as the person. The likely result is no access, or limited access, until it's fixed.

## Microsegmentation
Most serious breaches have a second act. The attacker gets into one ordinary machine and then moves from system to system looking for something valuable. That's called **lateral movement**.

**Microsegmentation** puts a small zone around each server or application, with its own rules. Breaking into one gets you that one and nothing else. Making less reachable in this way is called threat scope reduction.

@The pieces#3

## Accounts that software uses
Programs sign in too. A backup program needs an account on every server, for example. These **service accounts** are easy to forget. Nobody uses them in person, so nobody notices when one is misused, and their passwords often stay the same for years because people fear breaking something.

Give a service account only the rights its program needs, and don't allow anyone to sign in with it at a keyboard. In a Windows network, a better choice is a **group managed service account**, or gMSA. Windows creates a long random password for it and changes it automatically, and several servers can share the account. No person ever knows the password, so nobody can leak it or forget to change it.

## Accounts that people use
Admins are the best target of all, so their power needs limits. An administrator should have two accounts: an ordinary one for email and browsing, and a separate **privileged** one for admin work. If they click on a bad link while reading email, it runs with ordinary rights.

Problems also build up slowly. Sam starts in support, moves to sales and then to finance, and keeps the access from each job. This is **privilege creep**, and after ten years Sam can open almost anything. The cure is a regular **access review**, where a manager confirms what each person still needs, and removing old rights whenever someone changes jobs.

**Privileged access management**, or PAM, is the set of tools for controlling admin power.

Password vaulting | Admin passwords stay in a secure store. An admin checks one out, and it's changed after use.
Just-in-time access | Admin rights are granted for a short, approved period and then removed.
Ephemeral credentials | A sign-in that's created for one use and stops working afterward.

@Accounts that need extra care#1

The thinking is the same for all three. An admin right that exists for one hour can be stolen only during that hour.

? An employee who moved from finance to marketing two years ago can still approve payments. What is this called, and what should have caught it? || Privilege creep. Removing the old rights at the job change should have prevented it, and a regular access review should have caught it.

## What to take with you
- The policy engine decides, and the enforcement point acts.
- Zero Trust checks the person, the device and the application every time.
- Microsegmentation stops an attacker from moving around.
- gMSAs change their own passwords. Privilege creep is fixed with access reviews.
`, [['Group managed service account (gMSA)', 'A Windows service account whose long password is created and changed automatically.'], ['Privilege creep', 'Access that builds up as a person changes jobs and keeps old rights. Fixed by access reviews.'], ['Lateral movement', 'An attacker moving from one system to others inside the network.'], ['Password vault (admin)', 'A secure store where admins check out passwords, which change after use.'], ['Device health', 'Whether a device is patched, encrypted and protected. Zero Trust checks it before giving access.']]);

text('3-3a', `
A company can't protect all its data equally. It would be slow, expensive and annoying, and the truly valuable things would get no special care. So the first step is to understand what data you have, how sensitive it is, where it is right now, and who answers for it.

## Structured and unstructured
**Structured** data fits neatly into rows and columns, such as a customer database. You know exactly which column holds the card numbers, so it's easy to search, protect and delete.

**Unstructured** data is everything else: emails, documents, photos, recordings and chat messages. Most of a company's data is unstructured, and it's much harder to control, because a customer's ID number could be hiding in any of a million emails.

## What the law and the business care about
Some kinds of data need special handling because a law, a contract or the business says so.

Personal information | Anything that identifies a person, such as a name with an address or ID number. Often called PII.
Health data | Medical information tied to a person. Often called PHI. In the US it's covered by HIPAA.
Financial data | Bank details, account records and payment cards. Card data falls under the PCI DSS standard.
Child or minor data | Information about children. The rules are stricter, and a parent often has to consent. In the US, COPPA covers children under 13 online.
Intellectual property | Ideas that the business owns, such as designs, patents and source code. A trade secret, such as a recipe, is protected by never publishing it.
Legal data | Contracts, court papers and conversations with lawyers.

Questions often describe a record and ask what it is. A patient's name next to a diagnosis is health data, even though a name alone would be ordinary personal information.

## Classification
**Classification** puts a label on data to show how carefully it must be handled. The label then drives everything else: who can open it, whether it must be encrypted and how it's destroyed.

Businesses often use levels such as **public**, **sensitive**, **confidential** and **restricted**. Public data would do no harm if everyone saw it. Restricted data goes only to a few named people. Governments use **confidential**, **secret** and **top secret**, in order of rising harm.

@Classification#1

**Critical** measures something else. It means that the business can't run without the data. A production schedule may contain no secrets at all, but if losing it stops the factory, it's critical. So critical is about **availability**, while the others are mostly about **confidentiality**.

? A database of machine settings holds nothing private, but the factory stops if it's lost. What label fits? || Critical. Secrecy isn't the issue. Losing it would stop the business.

## The three states of data
The same file needs different protection depending on what's happening to it.

**Data at rest** is stored somewhere, such as on a disk, in a database or on a backup tape. The danger is that someone steals the device or the file, so you encrypt the disk, the file or the database.

**Data in transit** is moving across a network. The danger is that someone listens in, so you encrypt the connection with TLS or a VPN.

**Data in use** is open in memory while a program works on it. This is the hardest to protect, because it usually has to be decrypted to be used. Secure enclaves, strict access control and screen locks help.

@Three states#1

! Match the protection to the state. Disk encryption does nothing for a file crossing the internet, and TLS does nothing for a file sitting on a stolen laptop. Wrong answers often offer good encryption for the wrong state.

## Who is responsible
Two sets of roles get mixed up here. The first set is about running data inside an organization.

The **data owner** is a senior person who's accountable for the data. The owner **decides**: how it's classified and who may use it. An owner is usually a business leader, such as the head of HR for staff records, and not someone in IT.

The **data custodian** carries out those decisions. Custodians run the backups, set the permissions and apply the encryption. Most often this is the IT team.

The **data steward** looks after the quality and meaning of the data. Is it accurate, labeled correctly and used the way the rules say? The **data operator** works with the data day to day, entering and handling records within the rules that others set.

The second set comes from privacy law, and it's about personal data shared between companies.

The **data controller** decides **why and how** personal data is used. The **data processor** handles it on the controller's instructions. A **data subprocessor** is another company that the processor brings in to help. The person the data describes is the **data subject**.

Picture a store that hires a payroll company to pay its staff, and the payroll company stores its records with a cloud provider. The store is the controller, the payroll company is the processor, the cloud provider is the subprocessor, and the employees are the data subjects.

@Roles#1

? The head of HR says that salary records are confidential and only three people may see them. An IT administrator sets the folder permissions to match. Name each role. || The head of HR is the data owner, because they made the decision. The administrator is the custodian, because they carried it out.

! Look at the verb. **Decides** the classification: owner. **Applies** or **backs up**: custodian. **Checks quality**: steward. Decides the **purpose** for personal data: controller. Works **on behalf of** someone: processor.
`, [['Structured data', 'Data in rows and columns, such as a database. Easy to search and protect.'], ['Unstructured data', 'Data without a fixed layout, such as emails, documents and photos. Harder to control.'], ['Data steward', 'Looks after the quality, labels and proper use of data.'], ['Data operator', 'Works with data day to day within the rules that others set.'], ['Data subprocessor', 'A company that a data processor brings in to help.'], ['Critical data', 'Data the business can\'t run without. The label is about availability.']]);

text('3-3b', `
Now you know what your data is and who answers for it. This lesson covers the ways to protect it, and then follows a piece of data from the day it's created to the day it's destroyed.

## Ways to hide or change data
Several techniques make data useless to the wrong person. They look alike, so learn each one by what happens to the original value. Imagine the card number 4111 1111 1111 1234.

**Encryption** scrambles the number, and anyone with the key can get it back. It's the general answer for secrecy.

**Hashing** turns the number into a fixed fingerprint that can't be turned back. It's useful for checking that something matches or hasn't changed. It's no good if you need the number again later.

**Masking** shows only part of it, such as •••• 1234. The full number still exists in the system. A support agent sees enough to confirm the card and not enough to misuse it.

**Tokenization** replaces the number with a random stand-in, such as TK-88213. The real number sits in a separate, heavily guarded vault, often at the payment company. A token has no mathematical link to the card, so a thief who steals a store's database of tokens has nothing to crack.

@#1

? A store wants to charge returning customers without keeping card numbers on its own systems. Which technique fits? || Tokenization. The store keeps only the tokens, and the payment company swaps them for real numbers when a charge is made. Masking wouldn't work, because the store would still hold the full number somewhere.

Four more appear in the objectives.

Filtering | Removes sensitive fields or records before data is shared or displayed, such as leaving out salaries from a staff report.
Data transpose | Shuffles or rearranges the characters or values, so that the real one isn't obvious. It's weak on its own.
Deidentification | Removes the details that point to a person, such as names and birth dates, so that records can be used for research.
Obfuscation | The general word for making data hard to understand. Masking and tokenization are forms of it.

Deidentified data isn't always anonymous. Someone may be able to work out who a person is by combining it with other data. A rare illness plus a small town may be enough.

! "Shows the last four digits" is **masking**. "A substitute value" and a "vault" mean **tokenization**. "Can't be reversed" means **hashing**. "With the key" means **encryption**.

## Handling data day to day
Protection has to follow the data to wherever people work.

**Endpoints** are laptops, phones and other devices at the edge, and they're where most leaks begin. Encrypt them, and limit what can be copied to a USB drive.

**Marking and labeling** puts the classification where people and software can see it, such as "Confidential" in a document's header and in its hidden properties. Software can then act on the label, for example by refusing to email the file outside the company.

**Data loss prevention**, or DLP, is the software that does this. It examines data that's leaving and stops what shouldn't go. Where you put it matters. DLP on a laptop can stop a copy to a USB drive. DLP on the network can stop an email or an upload.

## Where the data is
Location matters for law and for safety. **Data location** is where the data physically is, and under **data sovereignty** that country's laws apply. So a cloud customer chooses a region for legal reasons as well as speed. **Data placement** is the choice of which system should hold it. Very sensitive records may belong on a separate, well-guarded server and not on a shared drive.

**Geofencing** uses location as a rule. A virtual boundary is drawn, and something happens when a device crosses it. A hospital tablet might lock itself when it leaves the building, or sign-ins from outside the country might be refused.

@Location#1

## The life of a piece of data
CompTIA describes five stages. At each one, ask what could go wrong.

1. **Creation.** Data is collected or made. This is the time to classify and label it. It's also the time to ask whether you need it at all. Collecting only what you need is called **data minimization**, and you can't leak what you never collected.
2. **Management.** Data is stored, used and kept accurate. Access control, encryption and backups apply here.
3. **Distribution.** Data is shared with other people or companies. Check that they're allowed to have it, and protect it on the way.
4. **Retention.** Data is kept for as long as a law or policy requires. Keeping it too briefly can break the law. Keeping it forever means there's more to steal.
5. **Disposal.** Data is destroyed so that it can't be recovered, and you keep proof. Deleting a file isn't enough, as you'll see in the asset management lesson.

? A company still has the job applications of people it turned down 15 years ago, and they're stolen in a breach. At which stage did it fail? || Retention and then disposal. Nobody set or followed a limit for how long to keep them, so they were still there to steal.

## What to take with you
- Work out what happens to the original: scrambled, fingerprinted, partly shown or swapped.
- Labels let people and DLP software treat data correctly.
- Stored data follows the laws of the country it's in.
- Creation, management, distribution, retention, disposal.
`, [['Deidentification', 'Removing the details that point to a person, so that records can be used more safely.'], ['Data transpose', 'Shuffling or rearranging characters or values to hide the real one. Weak on its own.'], ['Data labeling', 'Marking data with its classification so that people and software handle it correctly.'], ['Data life cycle', 'Creation, management, distribution, retention and disposal.'], ['Data filtering', 'Removing sensitive fields before data is shared or shown.']]);

text('3-4a', `
Sooner or later something fails. A disk dies, a storm cuts the power or an attack takes systems down. **Resilience** is the ability to keep going, or to come back quickly. This lesson begins with the numbers that set the goal, and then covers the ways to reach it.

## Two targets you choose
Imagine that an online store's database is destroyed at 3 p.m. Two separate questions follow.

The first looks **back**. When was the last good copy? If backups run at midnight, everything since midnight is gone. How much data the business can afford to lose, measured in time, is the **recovery point objective**, or RPO. It tells you how often to back up. If you can lose no more than one hour of orders, you have to copy the data at least every hour.

The second looks **forward**. How long until the store is running again? The longest the business can wait is the **recovery time objective**, or RTO. It tells you how fast your recovery has to be, and so how much to spend on spare equipment.

@Two targets#1

They're independent. A news site might accept losing a day of comments but must be back in minutes, so it has a long RPO and a short RTO. A research archive might accept a week offline but can't lose a single record, so it's the other way around.

! "We can **lose** no more than..." is **RPO**. "We must be **back** within..." is **RTO**. Both are given in hours or minutes, so read what the time is measuring.

## Two measurements you observe
The next two aren't goals. They describe how equipment behaves.

**Mean time between failures**, or MTBF, is how long something runs, on average, before it breaks. Higher is better. **Mean time to repair**, or MTTR, is how long a repair takes, on average. Lower is better. MTBF helps you choose reliable equipment. MTTR tells you whether your RTO is realistic. If repairs take nine hours and the RTO is four, you need a spare.

@Two measurements#1

## Recovery sites
If the whole building is unusable, you need somewhere else to work.

A **hot site** is a running copy of your systems with current data. You can switch to it in minutes, and you pay for two of everything. A **warm site** has the equipment in place, but you have to load recent data first, which takes hours or a few days. A **cold site** is a room with power and space. You have to bring in the equipment, so it takes days or weeks, and it's the cheapest.

Choose by the RTO. If a hospital can be down for only minutes, only a hot site will do. If a business can wait a week, paying for a hot site is a waste.

**Environmental** conditions matter when you pick the place. If both sites are on the same flood plain, one storm takes out both. Spreading them far apart is called **geographic dispersion**.

? A company can be offline for one day at most, and it wants to spend as little as possible. Hot, warm or cold? || Warm. A cold site would take too long, and a hot site is faster than needed and costs much more. The best answer meets the target without overspending.

## Avoiding downtime in the first place
Sites are for disasters. For everyday failures, you build in **redundancy**, which means having more than one of whatever might break. The goal is **high availability**: a service that stays up almost all the time.

**Load balancing** shares the work among several servers that all run at once. If one fails, the others take its share. **Clustering** ties servers together so that they act as one, and a healthy member takes over from a failed one. The difference is that load-balanced servers don't need to know about each other, while cluster members constantly check on each other.

**Autoscaling** adds servers automatically when demand rises and removes them when it falls. It's common in the cloud and it helps with sudden crowds.

**Platform diversity** means not relying on one vendor, one type of hardware or one virtualization product. If everything you own comes from one maker, one flaw can stop it all. **Multicloud systems** use the same thinking across cloud providers.

**Storage** needs redundancy too. **RAID** spreads data over several disks so that the system survives a disk failure. It isn't a backup, though. If you delete a file, it's gone from every disk at once.

## Power
Electricity has its own set of tools, and each covers a different problem.

Surge protector | Absorbs sudden spikes that would burn out equipment.
Redundant power supply | A second power supply inside one server, so it survives if the first one fails.
Uninterruptible power supply (UPS) | A battery that takes over at once and lasts for minutes.
Generator | Makes electricity from fuel and can run for days, but needs time to start.

A UPS and a generator work as a team. When the power goes out, the battery carries the load during the minute it takes the generator to start.

@Power#1

? A server room lost power for two seconds, and every server restarted. The building has a generator. What was missing? || A UPS. The generator needs time to start, so only a battery can cover the first seconds.

## Planning ahead
**Capacity planning** makes sure there's enough of everything for what's coming: **people**, **technology** and **infrastructure**. A tax service that hires temporary staff and adds servers before its busy season is doing it.

Two plans cover the worst days. **Business continuity** keeps the essential work of the organization going while things are broken, even if it means taking orders on paper. **Disaster recovery** brings the technology back. One is about the business, and the other is about IT.

## What to take with you
- RPO is about lost data, and RTO is about lost time.
- Hot is fast and costly, cold is slow and cheap, and warm is in between.
- A UPS covers seconds to minutes, and a generator covers hours to days.
- Redundancy handles failures. Recovery sites handle disasters.
`, [['High availability', 'Designing a service so that it stays up almost all the time.'], ['Autoscaling', 'Adding servers automatically when demand rises and removing them when it falls.'], ['Redundant power supply', 'A second power supply in one device, in case the first fails.'], ['Load balancing', 'Sharing work among several servers that all run at once.'], ['Clustering', 'Servers that act as one and check on each other, so a healthy one takes over from a failed one.'], ['Capacity planning', 'Making sure there are enough people, technology and infrastructure for expected demand.'], ['RAID', 'Storing data across several disks so that one disk failure loses nothing. Not a backup.']]);

text('3-4b', `
When everything else fails, the backup is what saves you. Attackers know that too, so modern ransomware looks for the backups and destroys them first. In this lesson you'll learn how to make backups, how to keep them safe from someone with an administrator's password, and how to know that they'll work.

## Three ways to back up
The simplest is a **full** backup, which copies everything. It's easy to restore, but it's slow to make and takes a lot of space. To save time, most organizations take one full backup a week and smaller ones in between. There are two kinds of smaller one, and the exam likes the difference.

An **incremental** backup copies what changed since the **last backup of any kind**. Each night's copy is small and quick. The price comes at restore time, when you need the full backup and **every** incremental after it, in order. If Tuesday's is damaged, you can't get past Tuesday.

A **differential** backup copies everything that changed since the **last full** backup. Each night's copy is larger than the last, but you need only two pieces to restore: the full one and the **latest** differential.

@Types of backup#1

? A full backup runs on Sunday and the server dies on Thursday morning. What do you restore if the nightly backups were incremental? What if they were differential? || Incremental: Sunday, Monday, Tuesday and Wednesday. Differential: Sunday and Wednesday only. Incremental is faster to make, and differential is faster to restore.

## Other copies, and what they're for
A **snapshot** saves the exact state of a system at one moment, most often a virtual machine. Take one before an update and you can return in seconds. Snapshots are usually kept on the same storage as the system, so they can be lost along with it. Use them for quick undo and not as your only backup.

**Replication** copies data to another place almost immediately. It gives you a very short RPO, because hardly anything is lost if the first site burns down. But it copies mistakes just as quickly. If someone deletes a folder, or ransomware encrypts it, the second copy is damaged seconds later. That's why replication doesn't replace backups.

**Journaling** writes down each change before it's made. If the power fails halfway through a database transaction, the system reads the journal and finishes or undoes it, so that the data isn't left half-changed.

## Deciding what to back up, and for how long
**Scope** is what you include. People remember the main database and forget the settings, encryption keys and cloud data, and then find that they can't rebuild. Being in the cloud doesn't mean that someone is backing it up for you. Check the responsibility matrix.

**Retention** is how long you keep each copy. Attackers often wait for weeks before they strike. If you keep only the last seven days, every copy may already be infected.

## Keeping backups out of reach
Think about what could destroy the originals, and then make sure it can't also destroy the copies.

An **immutable** backup can't be changed or deleted for a set time, by anyone, including an administrator. That makes it the best answer to ransomware, because the attacker usually has a stolen admin account by then.

**Offline** backups aren't connected to the network, so malware can't reach them. **Offsite** backups are in another location, so a fire doesn't take both. **Encrypted** backups are useless to a thief who steals the tape.

@Keeping backups safe#1

These solve different problems, so match the answer to the threat. Encrypting a backup keeps people from **reading** it. It doesn't keep anyone from **deleting** it.

! An attacker with admin rights deleted the backups: **immutable**. A tape was lost in the mail: **encryption**. The building burned down: **offsite**. Malware spread over the network to the backup server: **offline**.

## Will it actually work?
A backup that you've never restored is only a hope. **Restoration testing** means regularly restoring real data, checking that it's complete and timing how long it takes. That's the only honest way to know whether you can meet your RTO.

You also have to test the people and the plan. The methods below go from calm to risky, and they give you more certainty as you go.

A **tabletop exercise** is a discussion. People sit around a table and talk through what they'd do if the data center flooded. Nothing is touched, and it's good at showing that nobody knows who makes the call.

A **simulation** acts out an event in a controlled way, so that people practice their real tasks.

**Parallel processing** starts the recovery system and runs it alongside the real one. You can compare the two without putting the live service at risk.

A **failover** test really switches the work to the backup system. It's the best proof, and it's also the only one that can cause an outage if something is wrong.

? Managers want to check that everyone knows their role in a disaster, with no risk to live systems. Later they want the strongest proof that the recovery site works. Which test fits each? || A tabletop exercise for the first and a failover test for the second.

## Two plans
A **disaster recovery plan** describes how to bring the technology back: which systems first, who does it and how. A **business continuity plan** is wider and describes how the organization keeps working in the meantime. If the office floods, the recovery plan restores the servers, and the continuity plan tells staff where to work and how to take orders on paper.

## What to take with you
- Incremental needs every piece. Differential needs two.
- Replication copies mistakes too, so it isn't a backup.
- Immutable beats ransomware with a stolen admin account.
- Restore regularly, or you don't really know that you can.
`, [['Full backup', 'A copy of everything. Slow to make, simple to restore.'], ['Backup scope', 'What is included in a backup. Settings, keys and cloud data are often forgotten.'], ['Restoration testing', 'Regularly restoring data to prove that backups are complete and fast enough.'], ['Simulation', 'Acting out an event in a controlled way so that people practice their real tasks.'], ['Disaster recovery plan', 'How to bring IT systems back after a disaster.'], ['Business continuity plan', 'How the whole organization keeps working while systems are down.'], ['Offsite backup', 'A copy kept in another location, so one disaster can\'t destroy both.']]);
