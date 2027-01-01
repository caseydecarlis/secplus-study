// Lesson data. q = [question, [correct answer first, then wrong ones], why]. The app shuffles the answers.
const LESSONS = [];
// YouTube ids of Professor Messer's videos, key = name + 8 (SY0-801) or 7 (SY0-701)
const VID = {'endpoint-threat-vectors8':'G6XFkjAYriY', 'operational-technology-threat-vectors8':'HwVvonoWEHY', 'physical-threat-vectors8':'JLetBAEmaCA', 'cloud-infrastructures7':'8qpQ8Q6xxiU', 'network-infrastructure-concepts7':'jd001Hj7XWM', 'other-infrastructure-concepts7':'HDiNPPrGhzE', 'infrastructure-considerations7':'Ap3Z_0ZdqpQ', 'secure-infrastructures7':'l64La1xYXL4', 'network-appliances7':'WlOslEy3ztg', 'firewall-types7':'mq1HRM-zGtQ', 'port-security7':'QhLQ6J4satw', 'secure-communication7':'uU3e_ntg-3g', 'intrusion-prevention7':'7QuYupuic3Q', 'zero-trust8':'JQo9OBdKJsw', 'data-types-and-classifications7':'R0W0_gZCVzk', 'states-of-data7':'71RQaYQ4QSw', 'data-roles-and-responsibilities7':'gxNi-04yP8Q', 'protecting-data7':'leX_Qa7wqB4', 'obfuscation8':'OZsjwZTAjUM', 'resiliency7':'sb0dRaQbuBA', 'capacity-planning7':'WGlT6-gNwqY', 'power-resiliency7':'-EY45MimSBM', 'business-impact-analysis7':'myI-v3mj7Kc', 'backups7':'8mGSwRScqIM', 'recovery-testing7':'IhT7Odu4xHc', 'threat-intelligence8':'CbPscRvoOJg', 'analyzing-vulnerabilities8':'VcjEJScs-Rg', 'threat-actors8':'KQjXBidMuKY', 'advanced-persistent-threats8':'p03_RAwWgcI', 'message-threat-vectors8':'uJ8VQs5NPCk', 'image-threat-vectors8':'iMvuT2aBTR0', 'attachment-threat-vectors8':'rUrvTQ7sL0Q', 'human-threat-vectors8':'tVp7ItDVY80', 'browser-threat-vectors8':'DTY3wIrdZXc', 'supply-chain-threat-vectors8':'3D6EoXLLaCI', 'network-threat-vectors8':'5LdDHYU7oh4', 'remote-access-threat-vectors8':'P7EZIszP2Vs', 'external-media-threat-vectors8':'YA4Fad6eCzs', 'iot-threat-vectors8':'AJzFzAB6QWc', 'signal-threat-vectors8':'MMM9mazuNPg', 'system-vulnerabilities8':'y49Sx8SFFFc', 'race-conditions8':'RPTUj7PVCQA', 'malicious-updates8':'ZYmw4LZEnNg', 'code-vulnerabilities8':'5nzEH57xMbM', 'virtualization-vulnerabilities8':'Ar3zTLbNj3c', 'zero-day-vulnerabilities8':'PL8598HiNXY', 'an-overview-of-malware7':'-eZs8wjjGGE', 'viruses-and-worms7':'Su8ANmAoerU', 'spyware-and-bloatware7':'-VmI3xFJw78', 'other-malware-types7':'nu27ovJ5rqw', 'denial-of-service7':'Z7OntvK--PQ', 'dns-attacks7':'BoxeL5ybOXI', 'wireless-attacks7':'tSLqrKhUvts', 'on-path-attacks7':'M_Af6_8JTuo', 'replay-attacks7':'ai6qS13gKRo', 'physical-attacks7':'oIpOuTX2HRs', 'application-attacks7':'yRSqIGjeb7s', 'malicious-code7':'xDhUBQ_lnUA', 'password-attacks7':'-ZfbifHwEVE', 'cryptographic-attacks7':'7aJaEQy6Yoc', 'indicators-of-compromise7':'x72hG9GvkaQ', 'segmentation-and-access-control7':'yDeDGCh_PDs', 'mitigation-techniques7':'Fc8ZJfmapbI', 'hardening-techniques7':'wXoC46Qr_9Q', 'hardening-targets7':'YQKbs0ug0XQ', 'secure-baselines7':'BWPJD9Eb9iE', 'firewalls7':'VgNyh4HEqSU', 'web-filtering7':'I_c0D49uCwQ', 'endpoint-security7':'83pCkSSj1IQ', 'monitoring-data7':'ZDJ-BLPLWq4', 'operating-system-security7':'4dpTyRM6BU8', 'email-security7':'v6ht9efsnRI', 'application-security7':'fFvXy3WkLpA', 'secure-protocols7':'9NAKCyOtFH0', 'asset-management7':'BJ2UMB4a04g', 'vulnerability-scanning7':'9B0mtWk_AM0', 'vulnerability-remediation7':'P9xakfmX70c', 'penetration-testing7':'-LevHAzXgFs', 'security-monitoring7':'np2WI_rM-Ok', 'security-tools7':'nNiNTviiacU', 'identity-and-access-management7':'ZoOyyqhptik', 'access-controls7':'9ANHcZwJfdQ', 'multifactor-authentication7':'MpIzA4fNWew', 'password-security7':'eMOe-PLBy1k', 'scripting-and-automation7':'R9ojg881dLs', 'incident-response7':'X2UiMLxRdhE', 'incident-planning7':'CYFe16lCRMk', 'digital-forensics7':'UtDWApdO8Zk', 'log-data7':'EDru1LTYDJw', 'the-cia-triad8':'dtxmcv1lBKk', 'defense-in-depth8':'wBTMyD_lp_A', 'authentication-authorization-and-accounting8':'MwEY32PWy0c', 'non-repudiation8':'CYaG_clGRgU', 'security-controls8':'yrE0fEEChu4', 'change-management8':'ZVpqdcbDC0Y', 'technical-change-management8':'xTfMWuvoRCA', 'encrypting-data8':'dx_UYePRdZY', 'key-exchange8':'4URhGAVRfqQ', 'hashing-and-digital-signatures8':'x_yGRSG3q4A', 'public-key-infrastructure8':'2byIgTsN4xw', 'certificates8':'95NEPMw5ghc', 'security-policies7':'5kY9kvzeWjA', 'security-standards7':'jBvdRpXaomk', 'security-procedures7':'vJINnOZyQNg', 'risk-management7':'cLhUMoQS1a8', 'risk-analysis7':'Ykx7t54y-oo', 'risk-management-strategies7':'pmyuWY7Pbag', 'third-party-risk-assessment7':'13KNjPexnEI', 'agreement-types7':'HSZxjj1YAh8', 'compliance7':'IjJf4jLtONQ', 'privacy7':'WGXrbAh0LUI', 'audits-and-assessments7':'uo2Yw720mv4', 'penetration-tests7':'wEMzVfwBiWY', 'security-awareness7':'W_Npxwk4fbI', 'user-training7':'WQRZMMLUkGE'};
const M8 = (slug, title) => [title, 'https://www.youtube.com/watch?v=' + VID[slug + 8], 'V8'];
const M7 = (slug, title) => [title, 'https://www.youtube.com/watch?v=' + VID[slug + 7], 'V7'];
const YT = (id, title) => [title, 'https://www.youtube.com/watch?v=' + id, 'YouTube'];

LESSONS.push(
{ id:'3-1a', o:'3.1', d:3, t:'Cloud and shared responsibility', v:[M7('cloud-infrastructures','Cloud infrastructures')],
body:`In the cloud, the provider secures some layers and you secure the rest. Most exam questions here come down to one thing: **who is responsible for this layer?**

## The three service models
IaaS | You rent virtual hardware. The provider runs the building, physical servers and hypervisor. **You patch the operating system**, apps and everything above.
PaaS | You rent a platform to run code on. The provider also patches the OS and runtime. You secure your code, settings and data.
SaaS | You rent finished software, like web email. The provider runs nearly everything. You still own your data, your users and their access.

## What never moves to the provider
Your **data**, your **accounts and identities**, and **how you configure access** are always yours. A public storage bucket leaking files is the customer's mistake, even in SaaS.

What never moves to you is **physical security** of the data center.

! If a virtual machine (IaaS) gets hacked through a missing OS patch, the customer is at fault. If a PaaS database has an unpatched OS, the provider is.

## Who the cloud is shared with
- **Public**: open to any customer, lowest upfront cost.
- **Private**: one organization only, most control, most expense.
- **Community**: shared by organizations with common needs, such as hospitals.
- **Hybrid**: public and private (or on-premises) joined together. Watch for mismatched security settings and data crossing between them.
- **Multicloud**: two or more providers at once. It avoids lock-in, but each has its own tools and logs, so consistent policy is harder.

## The responsibility matrix
A **responsibility matrix** is the written table of who does what. Read it before signing, and include outside vendors that connect to your cloud.`,
terms:[['IaaS','Infrastructure as a Service. You rent virtual hardware and must patch the operating system yourself.'],['PaaS','Platform as a Service. The provider patches the OS and runtime; you secure your code and data.'],['SaaS','Software as a Service. The provider runs the app; you manage your data and user access.'],['Responsibility matrix','A table showing which security tasks belong to the cloud provider and which belong to the customer.'],['Hybrid cloud','A mix of public cloud with private cloud or on-premises systems.'],['Multicloud','Using two or more cloud providers at the same time.']],
q:[['A company runs a web server on a virtual machine it rents from an IaaS provider. A critical operating system patch is released. Who should install it?',['The company','The cloud provider','The hypervisor vendor','The internet service provider'],'In IaaS the provider stops at the hypervisor. The guest operating system belongs to the customer.'],
['Which task stays with the customer in IaaS, PaaS and SaaS alike?',['Managing user access to its data','Patching the operating system','Replacing failed hard drives','Updating the hypervisor'],'Data and identities are always the customer\'s. The OS only belongs to the customer in IaaS.'],
['A firm uses two different public cloud providers so that it can move if one raises prices. What is the main security drawback?',['Keeping policies consistent across both','Losing all control of its data','Having to patch the providers\' hypervisors','Being unable to encrypt stored data'],'Multicloud means different tools, logs and permission models, which makes consistent policy harder.']]},

{ id:'3-1b', o:'3.1', d:3, t:'Other architecture models', v:[M7('network-infrastructure-concepts','Network infrastructure concepts'),M7('other-infrastructure-concepts','Other infrastructure concepts'),M7('infrastructure-considerations','Infrastructure considerations')],
body:`Each way of building systems trades one risk for another. Learn the main weakness of each.

## Ways to run software
Virtualization | Many virtual machines on one physical host. The big risk is **VM escape**, where an attacker breaks out into the host.
Containers | Lightweight packages that **share the host's OS kernel**. Faster than VMs, but a kernel flaw affects them all.
Microservices | One app split into small services that talk through **APIs**. Each API is another thing to secure.
Serverless | You upload functions and the provider runs them on demand. No server to patch, but permissions and code are still yours.
Infrastructure as code (IaC) | Servers and networks defined in files. Consistent and repeatable, but one bad template copies its mistake everywhere.

## Ways to build networks
- **On-premises**: full control, and full responsibility.
- **Air-gapped**: physically disconnected from other networks. USB drives are the usual way in.
- **Software-defined networking (SDN)**: splits the **control plane** (decides) from the **data plane** (moves traffic).
- **Centralized vs decentralized**: one place to manage and one place to fail, or the opposite.

## Operational technology
**OT** runs physical things such as pumps, power and factory lines. You will see **ICS** (industrial control systems) and **SCADA** (the system that supervises them over distance). **Embedded systems** and **RTOS** devices do one job on strict timing.

They are old, hard to patch and must not stop. So the answer is usually **segmentation**, not patching.

! For legacy or OT equipment that can't be updated, look for the answer that isolates it on its own network segment.

## What to weigh
Designs are compared on availability, resilience, cost, responsiveness, scalability, ease of deployment, ease of recovery, patch availability, **inability to patch**, power, compute and whether risk can be transferred. **Data sovereignty** matters too: data is subject to the laws of the country where it sits.`,
terms:[['VM escape','Breaking out of a virtual machine to reach the host or other virtual machines.'],['Container','A lightweight package holding an app and its dependencies that shares the host OS kernel.'],['Microservices','An app built as small, separate services that communicate through APIs.'],['Serverless','Running code as functions the cloud provider executes on demand, with no server for you to manage.'],['Infrastructure as code (IaC)','Defining servers and networks in files so they can be built the same way every time.'],['Air gap','Physical separation of a system from all other networks.'],['SDN','Software-defined networking. Separates the control plane, which decides, from the data plane, which forwards.'],['SCADA','A system that monitors and controls industrial equipment, often over long distances.'],['RTOS','Real-time operating system. Runs tasks on strict, predictable timing.']],
q:[['A factory controller runs software that can no longer be patched, and replacing it would stop production. What is the best protection?',['Place it on an isolated network segment','Install the latest desktop operating system','Move it to a SaaS platform','Increase its password length to 20 characters'],'When a system can\'t be patched, segmentation limits who can reach it.'],
['Several containers run on one host. Why could one kernel vulnerability put all of them at risk?',['They share the host\'s kernel','They share one IP address','They each contain a hypervisor','They are stored in one IaC file'],'Containers share the host operating system kernel. Virtual machines each have their own.'],
['A team wants every new server built with exactly the same secure settings. Which approach fits best?',['Infrastructure as code','An air-gapped network','A community cloud','A real-time operating system'],'IaC builds from the same definition every time, which prevents drift between servers.']]},

{ id:'3-2a', o:'3.2', d:3, t:'Zones, placement and failure modes', v:[M7('secure-infrastructures','Secure infrastructures'),M7('network-appliances','Network appliances'),M7('firewall-types','Firewall types'),M7('port-security','Port security')],
body:`Where you put a device matters as much as which one you buy.

## Security zones
Group systems by how much you trust them, and filter traffic between groups.
- **Untrusted**: the internet.
- **Screened subnet** (once called the DMZ): public-facing servers such as web and mail. It sits between the internet and the inside.
- **Trusted**: internal staff systems.
- **Management**: admin interfaces only, kept away from ordinary users.

Your **attack surface** is every place an attacker could try. Fewer open ports and services means a smaller one.

## Devices and where they go
Jump server | A hardened machine admins sign in to first, then hop to sensitive systems. Gives one controlled, logged way in.
Forward proxy | Sits in front of **users** going out. Filters and caches web traffic.
Reverse proxy | Sits in front of **servers**. Hides them and can absorb attacks.
Load balancer | Spreads traffic over several servers. Can be active/active or active/passive.
IDS | Watches a **copy** of traffic and alerts. It can't block.
IPS | Sits **inline** and can block.
Sensors and collectors | Gather traffic and logs for a central tool.

## Passive or inline
A **tap** or **SPAN port** copies traffic to a monitor (passive). If the monitor breaks, traffic still flows. An **inline** device has traffic passing through it, so its failure matters.

## Failure modes
- **Fail-open**: if it breaks, traffic keeps flowing. Protects **availability**.
- **Fail-closed**: if it breaks, traffic stops. Protects **confidentiality and integrity**.

Doors that people need to escape through should **fail open** (fail-safe) because lives come first.

! Read the question for its priority. "Must stay available" points to fail-open. "Must never pass uninspected traffic" points to fail-closed.

## Port security
**802.1X** makes a device authenticate before its switch port works. It uses **EAP** messages and usually a **RADIUS** server behind the scenes.`,
terms:[['Screened subnet','A zone between the internet and the internal network for public-facing servers. Formerly DMZ.'],['Jump server','A hardened, monitored system that admins must go through to reach sensitive systems.'],['Forward proxy','Sits between users and the internet, making and filtering requests for the users.'],['Reverse proxy','Sits in front of servers and receives requests from the internet for them.'],['Fail-open','When a device fails, traffic or access is allowed. Favors availability.'],['Fail-closed','When a device fails, traffic or access is blocked. Favors confidentiality and integrity.'],['802.1X','Port-based network access control. A device must authenticate before its port is usable.'],['SPAN port','A switch port that receives a copy of traffic for passive monitoring.'],['Attack surface','All the points where an attacker could try to get in or take data out.']],
q:[['A bank wants traffic to stop completely if its inline inspection device crashes. Which setting should it use?',['Fail-closed','Fail-open','Active/active','Passive tap'],'Fail-closed blocks traffic on failure, which favors security over availability.'],
['Administrators must connect to one hardened, logged machine before reaching the database servers. What is that machine?',['A jump server','A reverse proxy','A load balancer','A collector'],'A jump server gives a single controlled path into a sensitive zone.'],
['Where should a public web server be placed?',['In a screened subnet','On the management network','On the internal user network','Behind a forward proxy on the staff LAN'],'The screened subnet lets the public reach it without giving a path straight to internal systems.']]},

{ id:'3-2b', o:'3.2', d:3, t:'Secure communication and access', v:[M7('secure-communication','Secure communication'),M7('intrusion-prevention','Intrusion prevention'),YT('WSCpnThBYuI','SASE vs. SSE: what\'s the difference?')],
body:`This lesson covers how traffic is protected on its way between people, sites and clouds.

## VPNs
A **VPN** is an encrypted tunnel over a network you don't trust.
Remote access VPN | One user to the office.
Site-to-site VPN | One office to another, always on, between two gateways.
Full tunnel | All of the user's traffic goes through the company.
Split tunnel | Only company traffic does. Faster, but the rest isn't inspected.

## Tunneling protocols
- **TLS**: used by HTTPS and by many remote access VPNs. Works almost anywhere because it uses port 443.
- **IPsec**: common for site-to-site. **AH** gives integrity only. **ESP** gives encryption **and** integrity.
- IPsec **tunnel mode** wraps the whole packet. **Transport mode** protects only the payload.

## Modern wide-area access
SD-WAN | Software that picks the best path between sites and clouds. It's about **networking**.
SSE | Security service edge: cloud-delivered security (web gateway, cloud access broker, zero trust access). It's about **security**.
SASE | Both together. **SASE = SD-WAN + SSE.**

! Remote staff who use mostly cloud apps, with security delivered from the cloud instead of the office, points to SASE or SSE.

## Secure replacements for old protocols
Telnet (23) | SSH (22)
HTTP (80) | HTTPS (443)
FTP (21) | SFTP (22) or FTPS (990)
LDAP (389) | LDAPS (636)
SNMPv1/v2c | SNMPv3

## Choosing controls
Pick what fits the need, and don't overspend. An inline IPS blocks known attacks. A tunnel protects data in transit but doesn't check whether the traffic is malicious.`,
terms:[['VPN','Virtual private network. An encrypted tunnel across an untrusted network.'],['Split tunnel','Only company traffic goes through the VPN; everything else goes straight to the internet.'],['IPsec','A suite that secures IP traffic. Common for site-to-site VPNs.'],['ESP','The IPsec protocol that gives encryption and integrity.'],['AH','The IPsec protocol that gives integrity and authentication but no encryption.'],['SD-WAN','Software-defined WAN. Chooses the best path between sites and clouds.'],['SSE','Security service edge. Security functions delivered from the cloud, without the networking part.'],['SASE','Secure access service edge. Combines SD-WAN networking with SSE security.']],
q:[['Two branch offices need a permanent encrypted link over the internet. What should be set up?',['A site-to-site IPsec VPN','A split-tunnel remote access VPN for each user','A forward proxy at each office','An 802.1X deployment'],'Site-to-site VPNs connect whole networks through gateways, usually with IPsec.'],
['Which IPsec protocol should you choose when the contents must be encrypted?',['ESP','AH','EAP','RADIUS'],'ESP encrypts and protects integrity. AH only protects integrity.'],
['A company wants both optimized connections between sites and cloud-delivered security in one service. Which is it?',['SASE','SSE','SD-WAN','SNMPv3'],'SSE is the security half only, and SD-WAN is the networking half only. SASE combines them.']]},

{ id:'3-2c', o:'3.2', d:3, t:'Zero Trust and identity in the design', v:[M8('zero-trust','Zero Trust'),YT('jHVe_SoQ7q0','Security service edge vs VPN')],
body:`**Zero Trust** means no one is trusted just for being on the inside. Every request is checked.

## Two planes
Control plane | Where the **decision** is made.
Data plane | Where the decision is **carried out** and the traffic moves.

## The pieces
Policy engine | Decides: grant, deny or revoke.
Policy administrator | Carries the decision to the gate, for example by issuing a token.
Policy decision point (PDP) | The engine and administrator together. Control plane.
Policy enforcement point (PEP) | The gate that lets traffic through or blocks it. Data plane.

Follow one request: the user asks, the **PEP** stops them, the **PDP** decides, the **PEP** opens or stays shut.

- **Adaptive identity**: the check gets stricter with risk, such as a new country or device.
- **Threat scope reduction**: give access to less, so a break-in reaches less.
- **Microsegmentation**: tiny zones, even around one workload, to stop **lateral movement**.

! "Engine decides, enforcement point enforces." Mixing those two is the classic trap.

## Accounts that need extra care
Service account | Used by software, not a person. Give it only what the app needs, no interactive sign-in, and rotate its secret.
Privileged account | An admin. Keep it separate from that person's everyday account.
Shared account | Avoid it. You can't tell who did what.

**Privileged access management (PAM)** controls admin access:
- **Password vaulting**: admin passwords are stored and checked out, so people don't keep them.
- **Just-in-time (JIT)**: rights are granted for a short window, then removed.
- **Ephemeral credentials**: created for one use and then gone.`,
terms:[['Zero Trust','Never trust by location. Verify every request.'],['Control plane','The part that makes access decisions.'],['Data plane','The part that carries traffic and enforces decisions.'],['Policy engine','The Zero Trust part that decides to grant, deny or revoke access.'],['Policy enforcement point','The gate that allows or blocks the traffic, acting on the decision it is given.'],['Adaptive identity','Adjusting authentication checks to the risk of each request.'],['Microsegmentation','Very small security zones that stop an attacker moving sideways.'],['Service account','An account used by an application or service instead of a person.'],['PAM','Privileged access management. Controls, records and limits admin access.'],['Just-in-time access','Elevated rights granted only when needed, for a limited time.']],
q:[['In Zero Trust, which component actually blocks or allows the user\'s connection?',['Policy enforcement point','Policy engine','Policy administrator','Identity provider'],'The engine decides and the administrator passes it on. The enforcement point acts.'],
['Admins should have elevated rights only during an approved two-hour window. What meets this need?',['Just-in-time access','A shared admin account','A service account','Federation'],'Just-in-time access grants rights temporarily and removes them afterward.'],
['An attacker has compromised one server. Which design choice best stops them from reaching the others?',['Microsegmentation','A load balancer','A split tunnel','Password vaulting for users'],'Small zones with filtering between them stop lateral movement.']]},

{ id:'3-3a', o:'3.3', d:3, t:'Data types, states and roles', v:[M7('data-types-and-classifications','Data types and classifications'),M7('states-of-data','States of data'),M7('data-roles-and-responsibilities','Data roles and responsibilities')],
body:`You can't protect data until you know what it is, where it is and who answers for it.

## Types
- **Regulated**: a law covers it, such as health or card data.
- **PII**: identifies a person. **PHI**: health information about a person.
- **Intellectual property** and **trade secrets**: ideas the business owns. Trade secrets are kept secret rather than registered.
- **Legal** and **financial** records.
- **Human-readable** (a document) and **non-human-readable** (a barcode, a binary file).

## Classification
Labels set how carefully to handle data. Common ones are **public**, **private**, **sensitive**, **confidential**, **restricted** and **critical**. "Critical" is about availability: the business stops without it.

## Three states
At rest | Stored on a disk or in a database. Protect with disk, file or database encryption.
In transit | Moving across a network. Protect with TLS or a VPN.
In use | In memory, being processed. The hardest to protect, because it is usually decrypted. Secure enclaves help.

## Roles
Owner | A senior person accountable for the data. **Decides** classification and who gets access.
Controller | Decides **why and how** personal data is processed.
Processor | Handles it **on the controller's behalf**, such as a payroll company.
Subprocessor | A company the processor hires to help.
Custodian or steward | Does the daily work: labels, backups, permissions.
Subject | The person the data is about.

! Owner decides, custodian does. Controller sets the purpose, processor follows instructions.`,
terms:[['Data at rest','Data stored on a disk, tape or database.'],['Data in transit','Data moving across a network. Protect it with TLS or a VPN.'],['Data in use','Data in memory being processed. Usually decrypted, so hardest to protect.'],['Data owner','The senior person accountable for data who decides its classification and access.'],['Data controller','Decides why and how personal data is processed.'],['Data processor','Processes personal data on behalf of the controller.'],['Data custodian','Carries out daily handling such as backups, labels and permissions.'],['Data subject','The person that personal data is about.'],['PHI','Protected health information.']],
q:[['A retailer hires a payroll firm to pay its staff. What is the payroll firm?',['A data processor','A data controller','A data owner','A data subject'],'The retailer decides the purpose, so it is the controller. The payroll firm processes on its behalf.'],
['An encrypted database file is opened and its records are loaded into memory for a report. Which state are those records in?',['In use','At rest','In transit','Archived'],'Data being processed in memory is in use, and is usually decrypted there.'],
['Who should decide whether a data set is labeled "confidential"?',['The data owner','The data custodian','The backup administrator','The data subject'],'The owner is accountable and sets classification. The custodian applies it.']]},

{ id:'3-3b', o:'3.3', d:3, t:'Protecting data through its life', v:[M7('protecting-data','Protecting data'),M8('obfuscation','Obfuscation')],
body:`Many techniques hide data. The exam wants you to tell them apart.

Encryption | Scrambles data. **Reversible with the key.**
Hashing | A fixed-length fingerprint. **One way.** Proves integrity.
Masking | Hides part of it on display, such as •••• •••• •••• 1234.
Tokenization | Swaps it for a stand-in. The real value sits in a **separate vault**. The token has no mathematical link to it.
Obfuscation | Makes something hard to read or understand.
Segmentation | Stores sensitive data apart from the rest.
Permission restrictions | Limits who can open it.
Geographic restrictions | Blocks access by location.

! "Customer service sees only the last four digits" is masking. "The store keeps a substitute value instead of the card number" is tokenization.

## Location
- **Data sovereignty**: data follows the laws of the country where it is stored.
- **Geolocation**: finding where a device is.
- **Geofencing**: a rule triggered by crossing a boundary, such as blocking access outside the country.

## The data life cycle
Create, store, use, share, archive, destroy. Each stage needs its own controls.
- **Retention**: keep data as long as law and policy require.
- **Minimization**: collect only what you need. You can't leak what you never had.
- **Disposal**: destroy it securely at the end, and keep proof.

## Data loss prevention
**DLP** looks for sensitive data leaving and blocks it. It can sit on endpoints, the network or the cloud. Emailing out a file full of card numbers is the typical case.`,
terms:[['Masking','Hiding part of a value when it is shown, such as all but the last four digits.'],['Tokenization','Replacing sensitive data with a stand-in value. The original is kept in a separate vault.'],['Hashing','A one-way function that makes a fixed-length fingerprint of data.'],['Data sovereignty','Data is subject to the laws of the country where it is stored.'],['Geofencing','Applying a rule based on whether a device is inside a set boundary.'],['DLP','Data loss prevention. Detects and blocks sensitive data leaving.'],['Data minimization','Collecting and keeping only the data you need.'],['Data retention','How long data must be kept, set by law or policy.']],
q:[['A shop stores a random substitute for each card number, and the real number is kept in a payment provider\'s vault. Which technique is this?',['Tokenization','Masking','Hashing','Steganography'],'A stand-in value with the original stored elsewhere is tokenization.'],
['A company must keep German customers\' records under German law. Which concept drives this?',['Data sovereignty','Data masking','Geofencing','Data in use'],'Data sovereignty ties stored data to the laws of the country it is in.'],
['Which tool is designed to stop an employee emailing a spreadsheet of customer ID numbers outside the company?',['DLP','IDS','SD-WAN','Load balancer'],'DLP inspects outgoing content for sensitive data and can block it.']]},

{ id:'3-4a', o:'3.4', d:3, t:'Recovery targets and staying up', v:[M7('resiliency','Resiliency'),M7('capacity-planning','Capacity planning'),M7('power-resiliency','Power resiliency'),M7('business-impact-analysis','Business impact analysis (RTO, RPO)')],
body:`Four measurements appear again and again. Two are targets you set. Two describe how equipment behaves.

## Two targets
RPO | Recovery **point** objective. How much **data** you can afford to lose, measured back in time. It sets how often you back up.
RTO | Recovery **time** objective. How long you can be **down**. It sets how fast you must restore.

Picture a line with the disaster in the middle. **RPO looks back** to the last backup. **RTO looks forward** to being up again.

## Two measurements
MTTR | Mean time to **repair**. Average time to fix it.
MTBF | Mean time **between failures**. Average time it runs before failing. Higher is better.

! "We can lose at most one hour of transactions" is RPO, so back up at least hourly. "We must be back in four hours" is RTO.

## Recovery sites
Hot | Running, equipped, data current. Ready in minutes. Most expensive.
Warm | Equipment there, data must be loaded. Hours to days.
Cold | Space and power only. Days to weeks. Cheapest.

Use **geographic dispersion** so that one storm can't hit both sites.

## Staying up
- **High availability**: designed to keep running with almost no downtime.
- **Load balancing**: many servers share the work, all active.
- **Clustering**: servers act as one system, and another takes over if one fails.
- **Platform diversity**: different vendors, so one flaw doesn't hit all.
- **Capacity planning**: enough **people, technology and infrastructure** for demand.
- **Continuity of operations**: keeping essential work going, even by hand.

## Power
**UPS** is a battery that covers the first minutes. A **generator** covers long outages. You want both: the UPS bridges the gap while the generator starts.`,
terms:[['RPO','Recovery point objective. The most data, measured in time, you can afford to lose. Sets backup frequency.'],['RTO','Recovery time objective. The longest a system can be down before it must be restored.'],['MTTR','Mean time to repair. Average time to fix a failed system.'],['MTBF','Mean time between failures. Average running time between breakdowns.'],['Hot site','A fully equipped backup site with current data, ready almost at once.'],['Warm site','A backup site with equipment, but data must be loaded first.'],['Cold site','An empty backup space with power. Cheapest and slowest.'],['UPS','Uninterruptible power supply. A battery for short outages.'],['Platform diversity','Using different vendors or systems so that one flaw can\'t affect everything.'],['Geographic dispersion','Placing sites far apart so one disaster can\'t hit both.']],
q:[['A business says it can lose no more than 15 minutes of orders. Which measure is it describing?',['RPO','RTO','MTTR','MTBF'],'RPO is about how much data, in time, can be lost. Backups or replication must run at least every 15 minutes.'],
['A company wants a backup site with servers already installed, but it can accept a day to restore data. Which fits at the lowest cost?',['Warm site','Hot site','Cold site','Cloud access broker'],'A warm site has equipment but not current data. A hot site would cost more than needed.'],
['Power fails and the generator needs 40 seconds to start. What keeps the servers running until then?',['A UPS','A warm site','A load balancer','A second generator'],'The UPS battery covers the gap before the generator takes over.']]},

{ id:'3-4b', o:'3.4', d:3, t:'Backups and recovery testing', v:[M7('backups','Backups'),M7('recovery-testing','Recovery testing')],
body:`Backups are the last defense against ransomware. Attackers know it, so they go for the backups too.

## Types of backup
Full | Everything. Slowest to make, simplest to restore.
Incremental | Changes since the **last backup of any kind**. Fast to make. Restore needs the full plus **every** incremental.
Differential | Changes since the **last full**. Grows daily. Restore needs the full plus the **latest** differential.
Snapshot | A point-in-time picture of a system, common with virtual machines.
Replication | Near real-time copy to another place. It also copies mistakes and encryption, so it is **not a backup** by itself.
Journaling | Records each change so that work in progress can be replayed after a crash.

## Keeping backups safe
- **Immutable**: can't be changed or deleted for a set time, even by an admin. The best answer for ransomware.
- **Offline or air-gapped**: not connected, so malware can't reach it.
- **Offsite**: a fire in the building doesn't take both copies.
- **Encrypted**: a stolen tape is useless.

! Ransomware that deletes backups with a stolen admin account calls for **immutable** backups. Encrypting the backups wouldn't stop deletion.

## Testing
A backup you haven't restored is only a hope. From least to most disruptive:
Tabletop exercise | People talk through a scenario. Nothing is touched.
Simulation | A practice event, such as a fake phishing email.
Parallel processing | The recovery system runs alongside the real one.
Failover test | You really switch over. Most realistic, most risk.

Also run **restore tests** on a schedule, and check the restored data is complete.

## Plans
**Disaster recovery plan (DRP)** brings IT systems back. **Business continuity plan (BCP)** keeps the whole business working meanwhile.`,
terms:[['Immutable backup','A backup that can\'t be changed or deleted for a set time, even by an admin.'],['Incremental backup','Copies changes since the last backup of any kind. Restore needs the full and every incremental.'],['Differential backup','Copies changes since the last full backup. Restore needs the full and the latest differential.'],['Snapshot','A point-in-time image of a system.'],['Replication','Copying data to another location in near real time.'],['Journaling','Recording changes as they happen so they can be replayed after a failure.'],['Tabletop exercise','Talking through a scenario without touching any systems.'],['Parallel processing','Testing by running the recovery system beside the live one.'],['Failover test','Actually switching to the backup system to prove it works.']],
q:[['Ransomware used a stolen administrator account to delete a company\'s backups. What would have prevented the loss?',['Immutable backups','Encrypted backups','Differential backups','More frequent snapshots'],'Immutable storage refuses deletion even from an administrator.'],
['A full backup ran Sunday, with incrementals on Monday, Tuesday and Wednesday. The server dies Thursday. What is needed to restore?',['Sunday\'s full and all three incrementals','Sunday\'s full and Wednesday\'s incremental','Wednesday\'s incremental only','Sunday\'s full only'],'Each incremental holds only the changes since the one before, so all are needed in order.'],
['Managers want to check roles in the disaster plan without any risk to live systems. What should they run?',['A tabletop exercise','A failover test','A penetration test','A parallel cutover'],'A tabletop is discussion only, so no systems are touched.']]}
);
