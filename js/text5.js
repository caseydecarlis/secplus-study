// The written lessons for Program Management. Format notes are in text1.js.
text('5-1', `
This last area is about running security as an organization and not only as a set of tools. It can feel dry, but the questions are very fair. Most ask you to tell a few similar documents or terms apart, and a little understanding goes a long way.

**Governance** is how an organization sets its direction and makes sure that people follow it. It does that largely through documents. The trick is to know which document does what.

## Four documents, from broad to exact
Say that a company wants to protect its accounts.

A **policy** states **what** is required and why, in broad terms, and leaders approve it. "All accounts must be protected against misuse." It names no technology, so it can stay the same for years.

A **standard** makes that exact and measurable. "Passwords must have at least 15 characters." You can check whether it's been met.

A **procedure** explains **how**, step by step. "1. Open Settings. 2. Choose Security..." A new employee could follow it without asking anyone.

A **guideline** is advice. "Consider using a passphrase." You should follow it, but nobody is in trouble if you don't.

@#1

The first three are mandatory. Only the guideline is optional.

! Look at the wording. "**Recommended**" or "should consider": guideline. **Numbers** or a named technology: standard. **Numbered steps**: procedure. A broad statement of **intent**: policy.

? A document says, "All laptops must use AES-256 disk encryption." Is that a policy, a standard or a procedure? || A standard. It names exact requirements that you can check. A policy would say something like "company data on portable devices must be protected", and a procedure would show how to switch the encryption on.

## More about each kind
Several other documents in the objectives belong to these four families.

**Guidelines** include **benchmarks**, which are recommended secure settings from expert groups such as CIS. **Advisories** are warnings about a current threat, along with what to do. **Implementation guides** explain how to set up a product well. A **reference architecture** is a model design that you can copy and adapt, like the plans for a house.

**Standards** include **baselines**, the minimum setup for one kind of system. Companies also write standards for **passwords**, **physical security** and **encryption**. On the internet, the technical standards are published as numbered documents called **requests for comments**, or RFCs. The name sounds like an invitation to discuss, but many of them are the actual rules for how email and web traffic work.

**Procedures** include the **standard operating procedure**, or SOP, for routine work, such as setting up a new employee. A **runbook** gives the steps for a particular technical job or event, such as restarting a failed service.

## Policies to recognize
Questions describe a situation and ask which policy covers it.

Acceptable use policy (AUP) | What staff may and may not do with company technology. People sign it when they join.
Bring your own device | The rules for using personal phones and laptops at work.
Clean desk | No sensitive papers, passwords or unlocked screens left lying around.
Information security | The main policy that the others follow from.
Incident response | Who does what when something goes wrong.
Data classification and retention | How data is labeled and how long it's kept.
Access control | Who gets access and who approves it.
Data disposal | How data and devices are destroyed.
Vulnerability disclosure | How outsiders can report a flaw safely.
Privacy | How personal information is collected, used and protected.

? A cleaner finds a printed list of customer account numbers on an employee's desk at night. Which policy was ignored? || The clean desk policy. Sensitive papers should be locked away when nobody is using them.

## Two plans that people confuse
A **business continuity** plan keeps the organization working while something is broken. A **disaster recovery** plan brings the technology back. If fire destroys the server room, continuity means taking orders on paper, and recovery means starting the servers somewhere else. Continuity is the larger of the two, and recovery is one part of it.

@Policies to know#1

## Who decides, and how it stays current
A **board** or a **committee** sets the direction. In a **centralized** organization, one group decides for everyone. That's consistent, and it can be slow to react to local needs. In a **decentralized** one, each office decides for itself. That's flexible, and it leads to different levels of protection.

Policies must be **reviewed** on a schedule and after big changes, such as a new law, a merger or a serious incident. A policy that describes how the company worked five years ago is worse than it looks, because people learn to ignore it.

## What to take with you
- Policy is what and why. Standard is exactly what. Procedure is how. Guideline is advice.
- Only guidelines are optional.
- Continuity keeps the business going. Recovery brings IT back.
`, [['Reference architecture', 'A model design that others can copy and adapt.'], ['RFC', 'Request for comments: the numbered documents that define internet standards.'], ['Clean desk policy', 'Requires sensitive papers and screens to be put away or locked when unattended.'], ['Security advisory', 'A warning about a current threat or flaw, with advice on what to do.'], ['Implementation guide', 'Instructions for setting up a product or control well.']]);

text('5-2', `
No organization can remove every risk, and trying would bankrupt it. **Risk management** is the way to decide which risks deserve money and attention. You'll also learn three short calculations in this lesson. They need nothing harder than multiplication, and they're easy points once you've practiced.

## Finding and describing risks
**Risk identification** asks what could go wrong. It starts with your **assets**, because you can't judge a risk to something that you don't know you have. For each one, find the stakeholder who **owns** it, because that person will have to make decisions about it.

**Risk assessment** then puts risks in **categories**, such as financial, legal or technical, and gives each one a **score** so that they can be compared.

Everything is written in the **risk register**. This is a living list of the risks, each with its owner, its score, what's already being done about it and its current status. It gets **reviewed** regularly and is used to **communicate** with leaders. If a question asks where a company keeps track of its risks and who owns them, this is the answer.

## Two ways to analyze
Both methods look at **likelihood** and **impact**, and take into account the protections you already have, called **current mitigations**.

**Qualitative** analysis uses words, such as high, medium and low. It's quick and it works without exact data, but two people may not agree on what "high" means. **Quantitative** analysis uses numbers, usually money. It's easier to compare with the cost of a fix, but you need reliable figures.

@Analysis#1

To remember which is which, **quality** is something you describe, and **quantity** is something you count.

## The three calculations
Take a server worth $20,000. A flood would destroy half of it, and floods come once in ten years.

**First: what does one flood cost?** This is the **single loss expectancy**, or SLE. Multiply the asset's value by the **exposure factor**, which is the share that would be lost. $20,000 × 0.5 = **$10,000**.

@The math#1

**Second: how often does it happen in a year?** This is the **annualized rate of occurrence**, or ARO. Once in ten years is 1 ÷ 10 = **0.1**. Twice a year would be 2.

**Third: what does it cost per year on average?** This is the **annualized loss expectancy**, or ALE. Multiply the two. $10,000 × 0.1 = **$1,000 a year**.

@The math#2

Now you can make a decision. A flood barrier that costs $5,000 a year would prevent a yearly loss of $1,000. It isn't worth it. If it cost $300 a year, it would be.

! An event that happens **once every ten years** has an ARO of **0.1** and not 10. Nearly every wrong answer comes from this mistake. Divide the number of events by the number of years.

? A building is worth $400,000. A fire would destroy a quarter of it, and one is expected every 20 years. What are the SLE, ARO and ALE? || SLE: $400,000 × 0.25 = $100,000. ARO: 1 ÷ 20 = 0.05. ALE: $100,000 × 0.05 = $5,000 a year.

## Four ways to treat a risk
Once you understand a risk, there are only four things you can do. Imagine that you own a car and might crash it.

**Mitigate**: drive carefully and keep good brakes. You lower the likelihood or the impact with controls. This is the most common choice.

**Transfer**: buy insurance. Someone else pays if it happens. Notice that the crash is just as likely as before. You've only moved the cost. Hiring another company to run a risky service can also transfer part of a risk.

**Avoid**: sell the car. You stop doing the risky thing altogether.

**Accept**: drive and live with it. This is sensible if fixing the risk would cost more than the harm. It has to be a decision that someone with authority makes and writes down. Not knowing about a risk isn't the same as accepting it.

@Treating risk#1

? A company decides to close its old online forum because keeping it secure is too much trouble. Which treatment is that? || Avoidance. It stopped doing the risky thing. If it had added protection to the forum, that would have been mitigation.

## The words that leaders use
**Risk appetite** is how much risk the organization is willing to take in pursuit of its goals. A start-up may be **expansionary** and take big risks to grow. A hospital is more likely to be **conservative**. **Neutral** is in between.

**Inherent risk** is the risk before you do anything. **Residual risk** is what remains after your controls. It's never zero, so somebody has to accept what's left. A question that says "after the firewall and MFA were added, some risk remains" is describing residual risk.

@Words leaders use#1

A **key risk indicator** is a number that gives early warning, such as a rising count of failed sign-ins.

**Management oversight** and **stakeholder involvement** keep the decisions honest. Security staff can explain a risk, but the business owns it. **Regulatory** and **legal** duties set limits too. You can't simply accept a risk if the law says that you have to fix it.

## Business impact analysis
A **business impact analysis**, or BIA, asks what would happen if each part of the business stopped. It finds the most important functions, what they depend on, and how long the organization could manage without them. That's where the **RTO** and **RPO** from the Architecture lessons come from. So the BIA comes first, and the recovery plans are built on it.

@Business impact analysis#1

## What to take with you
- SLE is the cost of one event. ARO is how many per year. ALE is the two multiplied.
- Mitigate, transfer, avoid, accept.
- Residual risk is what's left after controls.
- A BIA shows what has to come back first.
`, [['Risk mitigation', 'Lowering the likelihood or impact of a risk with controls.'], ['Risk acceptance', 'A written decision, by someone with authority, to live with a risk.'], ['Inherent risk', 'The risk that exists before any controls are added.'], ['Key risk indicator', 'A number that gives early warning that a risk is growing.']]);

text('5-3', `
Every company depends on others: for software, payroll, cleaning and cloud storage. When you give a supplier your data or a way into your network, their weaknesses become yours. Many large breaches began at a small supplier. This lesson follows a supplier from the first conversation to the last day.

## Finding and choosing
Companies use a few formal requests, and their names tell you what's being asked.

Expression of interest (EOI) | "Who would like to be considered?" It comes first and isn't binding.
Request for information (RFI) | "Tell us what you offer and how it works." You're still learning.
Request for proposal (RFP) | "Here's our problem. How would you solve it, and for how much?" You compare full answers, including on security.
Request for quote (RFQ) | "We know exactly what we want. What's your price?"

Before you sign, do your **due diligence**. That means looking into the supplier properly: its finances, its past breaches, its references and its security. Watch for a **conflict of interest**, such as a manager who owns shares in one of the bidders. That person shouldn't be making the choice, even if they'd be fair.

? A company knows that it needs exactly 50 laptops of one model and wants to compare prices. Which request fits? || A request for quote. Nothing is left to design or discuss except the price. A request for proposal would suit a problem that could be solved in different ways.

## The agreements
The documents that follow look alike, and the exam often asks you to match one to a situation.

A **service-level agreement**, or SLA, contains **measurable promises** with consequences. "The service will be up 99.9% of the time, or you get money back." A **service-level objective**, or SLO, is the **target itself**, such as the 99.9%. You can think of the SLO as the goal and the SLA as the contract that makes it binding.

A **memorandum of understanding**, or MOU, says that two sides **intend** to work together. It's friendly and usually not binding. A **memorandum of agreement**, or MOA, is firmer and sets out what each side **will do**.

A **master services agreement**, or MSA, sets the **general terms** for a long relationship: payment, liability and confidentiality. Then each job gets a **statement of work**, or SOW, with the tasks, dates and price for that one job. You negotiate the hard part once.

A **non-disclosure agreement**, or NDA, obliges people to **keep information secret**. It often comes first, before you share anything.

@Agreements#2

! **Uptime or response time**: SLA. **General terms for years**: MSA. **One project's tasks and dates**: SOW. **Good intentions**: MOU. **Each side's duties**: MOA. **Secrecy**: NDA.

? A hospital and a supplier agreed on general terms two years ago. Now the supplier will install a new phone system by June for a fixed price. Which document describes that work? || A statement of work. The master services agreement already covers the general terms, and the SOW covers this job.

## Keeping an eye on them
Signing isn't the end. A supplier that was safe five years ago may not be today.

A **vendor registry** is a list of all your suppliers, with what data and access each one has. Without it, you can't know whom to call when a supplier is hacked. **Vendor assessments** repeat the security check at regular times. **Service-level monitoring** checks whether they deliver what they promised.

A **right to audit** clause allows you to inspect them yourself. It only exists if it's in the contract, so you have to ask for it before you sign. Large suppliers often won't let every customer in. They offer a **compliance attestation** instead, which is a statement, usually backed by an independent auditor, that they meet a standard. **Penetration test** results are another form of evidence.

CompTIA calls these **assurance mechanisms**, meaning anything that gives you good reason to trust a claim. Ask how independent each one is. An outside auditor's report is stronger than the supplier's own questionnaire.

@After signing#1

## What limits your choices
The ideal supplier may not be possible. The objectives list the reasons.

Staffing and resources | You may not have enough people or time to manage a supplier well.
Environment | The supplier's conditions may not suit yours.
Legal and regulatory factors | Some data may not be shared with outsiders at all.
Geography and jurisdiction | The supplier's country decides which laws apply to your data.
Financial | Is the benefit greater than the cost? That's the return on investment, or ROI.
Vendor lock-in | How hard would it be to leave? If your data is in a format that only they can read, they can raise the price and you can't do much about it.

Plan the exit before you enter. Ask how you'd get your data back, and in what format.

## Rules of engagement
If someone is going to test or work on your systems, the **rules of engagement** set the limits: which systems, what hours, which methods, and whom to call if something breaks. Without them, a tester could take down your online store on the busiest day of the year, and both sides would have a point in the argument that follows.

## Saying goodbye
When a contract ends, **remove the supplier's access** first. Then get your data back, or proof that it was destroyed. Old supplier accounts are favorites of attackers, because nobody is watching them.

? A contract with a maintenance company ended last month. Its VPN account still works. What's the risk, and which step was missed? || Anyone who has or steals that login can still get in, and nobody is watching it. Removing access should have been the first step when the contract ended.
`, [['SLO', 'Service-level objective: the target itself, such as 99.9% uptime.'], ['MOA', 'Memorandum of agreement: sets out what each side will do. Firmer than an MOU.'], ['RFI', 'Request for information: asks suppliers what they offer, early in the process.'], ['RFQ', 'Request for quote: asks for a price when you know exactly what you want.'], ['Expression of interest (EOI)', 'An early, non-binding step to find out which suppliers want to be considered.'], ['Vendor registry', 'A list of all suppliers, with the data and access each one has.'], ['Conflict of interest', 'When a person choosing a supplier could gain personally from the choice.'], ['Return on investment (ROI)', 'How much benefit you get compared with what you spend.']]);

text('5-4', `
**Compliance** means following the laws, contracts and rules that apply to you, and being able to **prove** it. Doing the right thing isn't enough if you can't show it. This lesson covers the rules, the proof, and the rights that people have over their own information.

## Training that the law expects
Some training isn't just good practice. It's required, and the objectives name three kinds.

**Data handling** teaches people how to treat sensitive information. **Anti-money laundering** and **counterterrorism financing** rules, often written AML/CTF, apply mainly to banks and similar businesses. Staff learn to notice and report unusual payments. **Anti-bribery** training explains which gifts and favors are not allowed.

## Proving it
Two words sound alike. An **acknowledgement** is when someone confirms that they've **received and read** something, such as by clicking a box under the security policy. An **attestation** is when someone formally states that something is **true**, such as a manager who signs that all accounts were reviewed. If it turns out to be false, they can be held responsible.

**Compliance monitoring** is the regular checking in between. Your own staff can do it, outsiders can do it, and tools can do it all day long.

Two more words get swapped on purpose. **Due diligence** is looking into something **before** you act, such as checking a supplier's past. **Due care** is acting sensibly **every day**, such as patching on time. Diligence is the homework. Care is the daily work.

@Showing it#1

? Employees click "I have read and understood this policy" once a year. Is that an acknowledgement or an attestation? || An acknowledgement. They confirm that they read it. An attestation would be a formal statement that something is true, such as "all of my team's access has been reviewed".

## What happens if you don't
The results can be worse than the fine.

Financial | Fines, and the cost of putting things right.
Legal | Lawsuits, or even criminal charges.
Contractual | Partners may end their contracts. A store can lose the right to accept cards.
Sanctions | Official penalties that limit what you can do.
Loss of license | A bank or clinic may no longer be allowed to operate.
Reputational damage | Customers leave because they no longer trust you.

## Privacy and people's rights
**Security** protects data from the wrong people. **Privacy** is about whether you should have it at all, and what you're allowed to do with it. You can have perfect security and still break privacy law, for example by selling customer data without asking.

Europe's **GDPR** is the best-known privacy law, and many others follow its ideas. It protects people in the European Union, so it applies to an American company that sells to customers in Germany. These are the rights to know.

Right to be forgotten | A person can ask you to erase their data.
Data correction | A person can have wrong information fixed.
Processing restriction | A person can ask you to keep the data but stop using it for now, for example while a dispute is settled.
Processing prevention | A person can object to a use, such as marketing, and make you stop it.
Opt-in | You may not use the data **until** the person says yes.
Opt-out | You may use it **unless** the person says no.

Opt-in is stronger for the person, because silence means no. Under GDPR, a box that's already ticked doesn't count as consent.

To respect any of these rights, you have to know what you hold. A **data inventory** lists what personal data you have, where it is and why. Without one, you can't honestly say that you've erased everything.

You've already met the roles. The **controller** decides why and how personal data is used, and the **processor** works on the controller's instructions. Hiring a processor doesn't hand over the responsibility. **Ownership** asks who has the rights to the data and the final say, and that should be written into every contract.

@Privacy#1

? A customer says that the address you hold is wrong, and a second customer wants to stop receiving your marketing but keep the account. Which right does each one use? || The first uses data correction. The second uses processing prevention, which is an objection to one use of the data. Neither is asking to be forgotten.

## Rules to recognize
GDPR | Personal data of people in the EU. Breaches generally have to be reported to the regulator within 72 hours.
HIPAA | Health information in the US.
PCI DSS | Payment cards, anywhere. It's an industry standard that's enforced by contract, and it isn't a law.
SOX | The financial records of public companies in the US.
GLBA | Customer information held by US financial companies.

@Privacy#3

## Legal duties that override the rest
A **data retention requirement** is a law that says how long you must keep certain records. **Legal orders**, such as a court order, can require you to hand over information. A **legal hold** orders you to keep everything that relates to a case, even if your own rules say that it's time to delete it.

Sometimes two duties pull in opposite directions. A customer asks to be forgotten, and the same records are under a legal hold. The hold comes first. Keep the data, get legal advice, and tell the customer as much as you're allowed to.

@Legal duties#1

! When a deletion schedule or an erasure request meets a **legal hold**, the legal hold wins. The first action is to **suspend the deletion**.
`, [['Opt-in', 'You may not use a person\'s data until they say yes.'], ['Opt-out', 'You may use a person\'s data unless they say no.'], ['Acknowledgement', 'Confirming that you\'ve received and read something, such as a policy.'], ['AML/CTF', 'Anti-money laundering and counterterrorism financing rules, mainly for financial companies.'], ['Data correction', 'A person\'s right to have wrong information about them fixed.'], ['Processing restriction', 'A person\'s right to have their data kept but not used for now.']]);

text('5-5', `
How do you know that your security really works? You let someone check. This lesson covers two ways to do that, audits and penetration tests, and then three models that help you understand how attacks unfold.

## Setting up an audit
An **audit** compares what you do with what you're supposed to do. It begins with agreement. The **audit charter** is the document that gives the auditors their authority and sets out what they may look at. The **scope** says which systems and departments are included, and the **frequency** says how often it happens.

Who does it makes a difference. An **internal** audit is done by your own people. It includes compliance checks and **self-assessments**, and an **audit committee** from the board usually oversees it. It's good for finding problems early. An **external** audit is done by outsiders, such as an **independent third party** or a **regulator** who carries out an official **examination**. It costs more, and people trust it more, because the auditor has nothing to gain from a good result.

? A company tells a large customer, "We checked ourselves and everything is fine." The customer isn't satisfied. What would be more convincing? || A report from an independent third-party audit. The customer has no reason to doubt an outsider who gains nothing from the answer.

Two other comparisons are useful. A **gap analysis** compares you with a standard and lists what's missing. **Benchmarking** compares you with similar organizations or with your own past results.

## Gathering evidence
Auditors don't take your word for it. They use **interviews** with staff, **questionnaires** and surveys, and documents. They can't check everything, so they use **sampling**, which means examining a smaller number, such as 50 accounts out of 5,000, and drawing a conclusion from those. An **assertion** is a claim that management makes, such as "all departing staff lose access within a day". The auditor then looks for evidence that it's true.

Tests come in two kinds as well. **Functional testing** asks whether a control does what it should. Does the door lock when it closes? **Behavioral testing** asks how people or systems act in practice. Do staff prop that door open?

## Standards to measure against
An **international standard** applies everywhere. The best known is **ISO 27001**, for managing information security. An **industry-based** standard covers one type of business, such as **PCI DSS** for payment cards. A **region-specific** one applies in one area, such as GDPR in Europe. In the US, many organizations use the **NIST Cybersecurity Framework**.

## Penetration testing
In a **penetration test**, skilled people attack you with your permission to show what a real attacker could do. Before they start, they need **written permission** and agreed rules of engagement. Without permission, it's simply a crime.

Tests differ in how much the testers know at the start.

**Known environment** means that they get full information, such as diagrams and passwords. It's thorough and it saves time. **Unknown environment** means that they get nothing, like a real outsider. It's realistic, but they may miss things. **Partially known** is in between, such as a tester with an ordinary employee's login.

They also differ in who takes part.

Offensive | Attacks. Often called the red team.
Defensive | Detects and responds. Often called the blue team.
Integrated | Both work together and share what they learn. Often called a purple team.
Physical | Tries to get into the building, past doors, locks and guards.

## Looking before attacking
The first step is **reconnaissance**, which means gathering information. **Passive** reconnaissance never touches the target. Reading job ads, staff profiles and public records is passive, and the target has no way to notice. **Active** reconnaissance makes contact, for example with a port scan or a phone call to the front desk. It finds out more, and it can be detected.

@Reconnaissance#1

! Ask whether the target **could possibly notice**. If it couldn't, the reconnaissance is passive. If anything was sent to the target's systems or staff, it's active.

Once inside, a tester may use one machine to reach another that can't be reached from outside. That's called **pivoting**.

@Penetration tests#2

? A tester reads on a job website that the company is hiring someone who knows a certain firewall brand, and then scans the company's network to find it. Which part is passive and which is active? || Reading the job ad is passive, because the company can't notice. The scan is active, because it sends traffic to the company's systems.

## Three ways to describe an attack
All three models describe attacks, and each one answers a different question.

The **Cyber Kill Chain** answers, "**How far** did they get?" It lists seven steps in order: reconnaissance, weaponization, delivery, exploitation, installation, command and control, and actions on objectives. Like a real chain, it fails if you break any link. Block the email, and the later steps never happen.

@Models of attack#1

**MITRE ATT&CK** answers, "**Which techniques** do attackers use, and could we detect them?" It's a large public library of real attacker behavior, sorted by goal. Teams use it as a checklist to find out what they'd miss. It isn't a fixed order of steps.

The **Diamond Model** answers, "**How are these things connected?**" It links four points: the **adversary**, their **capability**, the **infrastructure** they use and the **victim**. If you know two points, you can look for the others. Find the malware, and it may lead you to the server and then to the group behind it.

@Models of attack#2

! **Steps in order**: Kill Chain. **Library of techniques**: ATT&CK. **Four corners**: Diamond Model.

? An analyst finds the same unusual server used in attacks on three companies and wants to work out whether one group is behind them all. Which model fits best? || The Diamond Model. It connects the infrastructure, which is the shared server, with the victims and the likely adversary.
`, [['Audit charter', 'The document that gives auditors their authority and describes what they may examine.'], ['Sampling', 'Checking a smaller number of items and drawing a conclusion about all of them.'], ['Assertion', 'A claim made by management that an auditor then tests.'], ['Benchmarking', 'Comparing yourself with similar organizations or with your own past results.'], ['Functional testing', 'Checks whether a control does what it should.'], ['Behavioral testing', 'Checks how people or systems act in practice.'], ['ISO 27001', 'An international standard for managing information security.'], ['Independent third-party audit', 'A check by outsiders with nothing to gain. More trusted than a self-assessment.'], ['Partially known environment', 'A penetration test where the testers get some information, such as an ordinary login.']]);

text('5-6', `
Filters stop most bad emails, and one always gets through. At that moment, your protection is a person deciding whether to click. Awareness training is how you prepare that person, and the exam treats it as a real control and not as a formality.

@#1

## The right training at the right time
**Initial** training, also called onboarding, happens when someone joins, before they get access to sensitive systems. **Ongoing** training repeats through the year, because people forget and attacks change. **Targeted** training fits the job. Finance staff learn about fake invoices, and developers learn to write safe code. **Corrective** training follows a mistake, such as clicking on a test message. It should be short and helpful and never feel like punishment.

? The finance team keeps receiving convincing requests to change suppliers' bank details. Everyone at the company already did the yearly training. What should be added? || Targeted training for the finance team on payment fraud, along with a rule to confirm every change by phone.

## Ways to deliver it
A **learning management system**, or LMS, is a website that delivers courses and records who finished them, which is useful when an auditor asks. **Self-service portals** let people look up help when they need it. **One-to-one** coaching suits an executive or someone who's struggling. **One-to-many** sessions, such as a class or a video call, reach a lot of people cheaply.

## What people need to know
**Social engineering** comes first: how to recognize phishing in all its forms, and what to do next. Three steps work for almost everything. Stop, and don't click or reply. Check, by contacting the sender in a way you already know. Report it, and don't just delete it.

**Business email compromise** deserves its own lesson for anyone who moves money. If an email asks for new bank details or an urgent payment, call the person on a number that you already have. Don't use the number in the message, because the attacker wrote that too.

**Password and credential management** means a different long password for every site, kept in a password manager, and MFA.

**Removable media and cables** surprises people. A USB stick found in the parking lot may be bait, and so may a charging cable, because some contain a tiny computer. Hand found items to security, and use your own charger.

**Remote, hybrid and telework** covers using the VPN, securing the home Wi-Fi, and using a privacy screen in a café. **Bring your own device** covers what's allowed on a personal phone. **Emerging topics** change each year and now include deepfake calls and what may be typed into an AI chatbot.

**Situational awareness** means noticing what's around you: someone without a badge, a door propped open, a stranger reading over your shoulder. **Operational security** means not giving away useful details. A photo of your new desk can show a password on a note or a badge design. A post about your vacation tells an attacker when to impersonate you.

@Topics#1

? An employee posts a cheerful photo from their first day at work. Their badge is clearly visible. What's the concern? || Operational security. An attacker could copy the badge design and use the name and job title in a convincing message. The photo is fine with the badge out of sight.

## Noticing unusual behavior
Sometimes the danger is inside. Staff should recognize three kinds of behavior. **Risky** behavior breaks safety rules, such as turning off antivirus. **Unexpected** behavior is out of character, such as copying thousands of files at night. **Unintentional** behavior is an honest mistake, such as sending a file to the wrong person. They call for different responses, and only some of them suggest bad intentions.

## Is it working?
You need **metrics**, which means measurements over time. Many companies send **simulated phishing** messages. The **click rate** shows how many were fooled. The **report rate** shows how many told the security team, and it's often the better number. If one person reports a real attack in two minutes, the team can protect everybody else.

@Measuring it#1

**Managerial reports** show each department's results to its manager. **Personnel behavior risk scoring** gives people or teams a score based on what they do, such as how often they click on test messages or ignore updates. It helps you to aim training where it's needed. Use it to help people, and be open about it, because secret scoring destroys trust.

! If a question asks for the best sign that training works, look for **more people reporting** suspicious messages. Completing the course only shows that people attended.

## How you react decides what happens next
Someone clicks on a bad link and realizes it a second later. If they expect to be shamed, they'll stay quiet, and you'll find out in three weeks. If they expect thanks for speaking up, you'll know in three minutes. The attack is the same. The damage isn't.

So thank people who report, even when it was a false alarm, and even when they caused the problem themselves. And tell them not to delete the message, because the security team needs to look at it.

@If someone clicks#1

? A user clicks on a link, enters their password, and then realizes that the page was fake. What should they do first, and what should the security team do? || The user should report it immediately. The team should reset the password, end the account's active sessions, check what was done with it, and look for others who got the same message.

## What to take with you
- Initial, ongoing, targeted, corrective.
- Confirm payment changes on a number that you already have.
- Report rate tells you more than click rate.
- Make it safe to admit a mistake.

That was the last lesson. You've now covered every objective on the exam. From here, practice questions will show you what to reread, and the weak spots page keeps track of it for you.
`, [['Learning management system (LMS)', 'A website that delivers courses and records who finished them.'], ['Situational awareness', 'Noticing what\'s happening around you, such as a stranger without a badge.'], ['Targeted training', 'Training that fits one job or group, such as payment fraud for finance.'], ['Corrective training', 'Short, helpful training after someone makes a mistake.'], ['Behavior risk scoring', 'Scoring people or teams by risky habits, so training goes where it\'s needed.']]);
