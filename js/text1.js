// The written lessons for General Concepts. These replace the short first drafts in d1d5.js.
// Format: ## heading, paragraphs, "Term | meaning" rows, - lists, ! exam tip, ? question || answer (tap to reveal), @Heading#n picture.
const TEXT = {}, text = (id, body, terms = []) => { const l = LESSONS.find(x => x.id === id); l.body = body.trim(); l.terms.push(...terms.filter(t => !LESSONS.some(x => x.terms.some(y => y[0].toLowerCase() === t[0].toLowerCase())))); TEXT[id] = 1; };

text('1-1a', `
Almost everything on this exam comes back to a handful of ideas. When a question asks for the "best" control, it's really asking what you are trying to protect and which idea protects it. Learn these well and a lot of later questions answer themselves.

## The CIA triad
Security has three goals: **confidentiality**, **integrity** and **availability**. Together they're called the CIA triad. Every attack damages at least one of them, and every control exists to protect at least one of them.

**Confidentiality** means that only the right people can see the information. If a stranger reads your medical record, confidentiality is lost, even though the record still exists and is still correct. Encryption and access permissions protect it.

**Integrity** means that the information is correct and hasn't been changed without permission. If someone edits your bank balance, you can still see it and nobody else has, but you can't trust it. Hashing and digital signatures protect integrity, because they reveal any change. They don't stop the change, they make it obvious.

**Availability** means that the information and systems work when people need them. A hospital that can't open its records during an emergency has a security problem, even if nothing was stolen. Backups, spare equipment and patching protect availability.

@The CIA triad#1

To work out which one a question is about, ask what the victim lost. Could someone **see** it, could someone **change** it, or could nobody **use** it?

? An employee emails a customer list to the wrong company. The list is accurate and the original file is fine. Which goal was broken? || Confidentiality. The wrong people can see it. Nothing was changed, and the company can still use its own copy.

! Ransomware locks files so that nobody can use them, so the first answer is **availability**. If the question adds that the attackers also copied the files and threaten to post them, **confidentiality** is lost too.

## AAA: who, what, and what happened
Every time you sign in to something, the system goes through the same steps. First you claim an identity by typing a username. That's **identification**, and on its own it proves nothing, because anyone can type your username.

Next comes **authentication**, where you prove the claim. You might use a password, a fingerprint or a code from your phone. Computers and network devices have to prove who they are too. They can't type a password, so they usually hold a digital **certificate**.

Then comes **authorization**, which decides what you're allowed to do. Being signed in doesn't mean you can open everything. Finally, **accounting** records what you did and when, so that there's a trail to follow later.

Picture a hotel. Showing your ID at the desk is authentication. The key card that opens your room but not the one next door is authorization. The lock's record of each time the door opened is accounting.

@AAA#1

! If someone signs in fine but **can't open** something, the problem is **authorization**. If they can't sign in at all, it's **authentication**. These two words look alike, so slow down when you see them.

## Non-repudiation
To repudiate something is to deny it. **Non-repudiation** means that a person can't believably deny what they did. It needs proof that only that person could have produced.

A **digital signature** gives that proof, because it's made with a private key that only the signer holds. A shared password gives you the opposite. If three administrators all use one account, the log says "admin deleted the file" and any of the three can say it wasn't them. This is why shared accounts are a problem even when everyone is honest.

## Least privilege and separation of duties
**Least privilege** means giving each person, program and device only the access its job needs, and nothing more. The point is to limit the damage. If an intern who can read one folder is tricked by a phishing email, the attacker gets one folder. If the intern can edit everything, the attacker gets everything.

**Separation of duties** splits one risky task between two people. One clerk enters a payment and a different person approves it. Neither can steal money alone, so fraud now takes two people who agree to do it.

The two are easy to confuse. Least privilege is about **how much** access one person has. Separation of duties is about **how many people** it takes to finish something sensitive.

## Defense in depth
No control is perfect, so you don't rely on one. **Defense in depth** puts several layers between the attacker and the data: a locked building, a firewall, patched computers, sign-in with a second factor, and encrypted files. When one layer fails, the next is still there.

The layers should be of different kinds. Two identical firewalls share the same weaknesses, so one flaw can open both. Two firewalls from different makers, with protection on the computers behind them, give you real depth.

@Big ideas#1

## Zero Trust
The old way of building a network was like a castle. Everything outside the wall was dangerous and everything inside was trusted. The trouble is that once an attacker gets inside, perhaps through one stolen laptop, nothing stops them from moving around.

**Zero Trust** drops the idea of a trusted inside. It rests on three principles:
- **Verify explicitly.** Check every request, using who the user is, which device they have and whether it's healthy. Being in the office earns no trust.
- **Use least privilege.** Give access to one application at a time, for as long as it's needed.
- **Assume breach.** Design as if an attacker is already inside, so divide the network up and watch it closely.

You'll see how a Zero Trust network is built in the Architecture lessons. For now, remember the short version: never trust, always verify.

## Gap analysis
Before improving security you need to know where you stand. A **gap analysis** compares how things are today with how they should be, usually measured against a published standard. The result is a list of what's missing, and that list becomes the work plan. If a question describes comparing the current state with a desired state, this is the answer.

## What to take with you
- Work out what was lost: seen, changed or unusable.
- Authentication proves who you are. Authorization decides what you can do. Accounting records what you did.
- Least privilege limits access. Separation of duties takes two people. Defense in depth uses several layers. Zero Trust checks every time.
`, [['Zero Trust principles', 'Verify explicitly, use least privilege, and assume breach.']]);

text('1-1b', `
A **control** is anything that lowers risk. A lock is a control, and so are a training course and a written policy. CompTIA sorts controls in two ways, and the exam loves to test whether you know which way it's asking about.

The **category** says what kind of thing the control is, or who carries it out. The **type** says what the control does about an attack. Every control has both, so a door lock is physical by category and preventive by type.

## The four categories
**Technical** controls are carried out by technology. A firewall, encryption and antivirus software all do their job without a person making each decision. You may also see these called logical controls.

**Managerial** controls are the decisions and oversight of the people who run security. Risk assessments, security policies and plans belong here. They steer the program rather than block anything directly. Another name for them is administrative controls.

**Operational** controls are carried out by people as part of daily work. Awareness training, guards on patrol and someone reviewing logs are operational.

**Physical** controls protect the building and equipment, and you could touch most of them. Fences, locks, badge readers and lighting count, and so do environmental protections such as fire suppression.

Managerial and operational are the hardest pair to separate. Ask whether the item is **deciding** or **doing**. Writing the rule that staff must be trained each year is managerial. Running the training is operational.

? A company's security director reviews the risks to the business every year and signs the report. Which category is that? || Managerial. It's oversight and decision-making. Nobody is being trained and no technology is doing the work.

## The six types
Think about when each type acts in the story of an attack.

**Before** the attack, three types are at work. A **directive** control tells people what to do, such as a policy or an "Authorized staff only" sign. It works only if people follow it. A **deterrent** control makes an attacker think twice, such as a warning sign or a visible camera. It doesn't physically stop anyone. A **preventive** control does stop them, such as a locked door or a firewall rule.

**During** the attack, a **detective** control notices that something is happening and records it or raises an alarm. Motion sensors, log reviews and intrusion detection systems are detective. They don't stop anything by themselves.

**After** the attack, a **corrective** control repairs the damage or limits it. Restoring from a backup is the classic example.

@Six types: what does it do?#1

The sixth type, **compensating**, doesn't fit on that timeline. It's a substitute, used when the control you really want isn't possible.

## Compensating controls
Suppose a hospital scanner runs on a system that the maker no longer updates. The right control is a patch, but there isn't one, and the hospital can't throw the scanner away. So the team blocks all network traffic to the scanner except from one computer. The weakness is still there, but it's much harder to reach. That firewall rule stands in for the patch, so it's compensating.

It can be used the same way with people. A three-person office can't split payment duties, so the owner checks every bank statement instead. The check makes up for the missing separation of duties.

Question writers give this one away with the situation. Look for a normal control that "can't" be used, something done "instead", or a measure that's in place "until" a fix arrives.

@Compensating controls#1

## One control can have several types
A visible camera outside a store **deters** thieves who see it and **detects** the ones who try anyway. Both are true, so the question has to tell you which effect matters. If it says "to discourage", choose deterrent. If it says "to review what happened", choose detective.

Small changes in the description change the answer. A hidden camera can't deter anyone, because nobody knows it's there, so it's only detective. A fake camera can't detect anything, so it's only deterrent. A guard can deter, prevent and detect, depending on what the question has them doing.

? A firewall blocks an attack, and its log later shows an analyst where the attack came from. Is the firewall preventive or detective? || Both, in different moments. Blocking the traffic is preventive. The log that the analyst reads is detective. The question will describe one of them.

! Underline the word the question uses. "**Category**" wants technical, managerial, operational or physical. "**Type**" wants preventive, deterrent, detective, corrective, compensating or directive. Wrong answers are often correct descriptions from the other list.

## A way to solve these questions
1. Check whether you're asked for the category or the type.
2. For a category, ask who or what does the work: technology, leaders, staff, or a physical object.
3. For a type, ask what it does in this story: tells, scares off, stops, notices, repairs, or stands in.

Try it on this one. A server can't be patched for 60 days, so the team blocks access to it at the firewall. The work is done by technology, so the category is technical. It stands in for a patch that can't be used yet, so the type is compensating, even though blocking usually sounds preventive.
`);

text('1-2', `
Many outages aren't caused by attackers. They're caused by someone making a reasonable change without knowing what else it would touch. **Change management** is the agreed way to plan, approve, carry out and record changes, so that the surprises happen on paper instead of in production.

It's also a security topic. A change made in a hurry can open a firewall port, switch off logging or undo an earlier fix, and if nobody wrote it down, nobody will know to look.

## Following one change from start to finish
Imagine that Priya wants to update the software on the server that runs the company's online store.

She begins with a request that says what she wants to change and why. Priya is the **owner**, which means that one named person is responsible for the result. Without an owner, everyone assumes that someone else is handling it.

Next she lists the **stakeholders**, the people who will be affected. Sales, customer support and the warehouse all depend on the store, so they need to know and may have a say in the timing.

Then comes the **impact analysis**. What could go wrong, how bad would it be, and who would feel it? This is also the moment to consider the risk of **not** changing anything, such as leaving a known hole open.

She tries the update on a test copy of the server and saves the **test results** as evidence. She also writes a **backout plan**, the exact steps to put things back the way they were if the update fails. The plan has to exist before the change starts. In the middle of an outage at 3 a.m. is no time to work it out.

The request goes to the **change advisory board**, usually shortened to CAB, a group from different departments that approves, delays or rejects changes. Once it's approved, the work is scheduled in a **maintenance window**, an agreed time when disruption will hurt least, such as Sunday from 2 to 4 a.m.

During the work she follows a **standard operating procedure**, or SOP. That's a written set of steps for a routine task, so that it's done the same way no matter who does it.

@The process#1

## When a change goes wrong: back out or fail forward
If the update breaks the store, there are two honest choices. The team can **back out**, returning to the last version that worked. Or it can **fail forward**, which means fixing the problem in the new version and carrying on instead of going back.

Backing out is the safer default. Failing forward makes sense when going back is impossible or would take longer than the fix, for example when a database has already been converted to a new format. What matters is that the team chose it in advance and isn't just improvising.

? An update fails at 2:30 a.m. The team wants to return to the old version, but nobody saved it or wrote down how. Which part of change management was skipped? || The backout plan. Testing might have caught the failure earlier, but the thing that would let them return to the old state is the backout plan.

## What a change can touch
CompTIA calls these the technical implications. Each one is a question to ask before approving a change.

**Allow lists and deny lists** decide which programs or addresses are permitted. A new program may be blocked until it's added to the allow list. A new filter may block a site that people need, such as the payroll provider.

**Restricted activities** are about staying within what was approved. If Priya is approved to update one server and notices that a second one has the same problem, she doesn't fix both. She files another request. It feels slow, but nobody has checked what the second change would break.

**Downtime** is the time that a service is unavailable. Even a small update may need a **service restart** or an **application restart**, and anyone using it at that moment could lose unsaved work.

**Dependencies** are systems that rely on other systems. Restart one database and the website, payroll and phone app that use it may all stop too. This is the reason that small changes cause large outages.

@Technical effects#1

**Legacy applications** are old programs that the business still needs. They may run only on an old system version, and the people who built them may be long gone, so an update that's harmless elsewhere can break them for good.

## Keeping the records true
A change isn't finished when the server works. It's finished when the paperwork matches reality. Network **diagrams** have to show the new layout, and **policies and procedures** have to describe the new way of working. Out-of-date diagrams hurt most during an incident, when people trust them and have no time to check.

**Version control** keeps every version of a file, along with who changed it and when. It's used for program code, but it's just as useful for firewall settings and documents. You can compare today's version with last week's and return to the old one if you need to.

## Emergency changes
Sometimes a fix can't wait for the board's next meeting, for example when attackers are already using a hole that you need to patch tonight. Organizations plan for this with an **emergency change process**: a small group gives quick approval, the work is done, and the full paperwork follows afterward.

The exam's view is that the process gets shorter but never disappears. An answer that says to make the change now and tell no one is always wrong, even when the change itself is a good idea.

! Match the missing piece to the symptom. Couldn't go back: **backout plan**. Other systems broke: **impact analysis** or **dependencies**. Users were surprised: **stakeholders** weren't told or there was no **maintenance window**. Nobody knows who changed it: **version control** or **ownership**.
`, [['Fail forward', 'Fixing the problem in the new version and carrying on, instead of returning to the old one.'], ['Stakeholder', 'Anyone affected by a change or decision, who should be told and may have a say.'], ['Legacy application', 'An old program that the business still needs and that may break when things around it change.']]);

text('1-3a', `
Encryption scrambles information so that only someone with the right key can read it. The exam won't ask you to do the math. It will ask you to choose the right kind of encryption for a situation, and to know which key does what. That takes understanding more than memory, so take this lesson slowly.

Three words first. The readable message is **plaintext**. The scrambled version is **ciphertext**. The **algorithm** is the recipe for scrambling, and it's public. The **key** is the secret ingredient, and keeping it safe is what matters.

## Symmetric encryption: one shared key
**Symmetric** encryption uses the same key to lock and unlock, like a house key. It's fast, so it's used for large amounts of data: whole disks, backups, and the contents of web pages. The standard you need to know is **AES**.

Its weakness is sharing the key. If you want to send a locked box to someone you've never met, how do you get them the key? Send it along with the box and anyone who intercepts the package can open it. This is called the key exchange problem, and it's the reason the second kind exists.

## Asymmetric encryption: a pair of keys
**Asymmetric** encryption gives each person two keys that belong together. You share the **public key** with the whole world. You never share the **private key**. What one key locks, only the other can open.

Think of the public key as an open padlock that you hand out freely. Anyone can snap your padlock onto a box, but only you have the key that opens it. Now strangers can send you secrets without ever meeting you.

It's much slower than symmetric encryption, so it isn't used for large files. Its jobs are sharing keys safely and signing. The algorithms to know are **RSA** and **ECC**, elliptic curve cryptography. ECC gives the same strength with far smaller keys, which suits phones, smart cards and small sensors that have little power to spare.

@Two kinds of encryption#1
@Two kinds of encryption#2

## Which key do I use?
This is the part people mix up, and it comes up often. Start from what you want to achieve.

**You want secrecy.** Only Bob should be able to read the message, so it has to be locked with something that only Bob can open. Bob's private key opens what Bob's public key locks, so you encrypt with **Bob's public key**.

**You want to prove it came from you.** You need to use something that only you have, and that's **your private key**. This is called signing. Anyone can check the signature with your public key. Signing doesn't hide the message, because everyone has the key that checks it.

@Which key do I use?#1

? Alice sends Bob a message that must be secret, and Bob must be sure it came from Alice. Which two keys does Alice use? || She signs with her own private key and encrypts with Bob's public key. Bob then opens it with his private key and checks the signature with Alice's public key.

! For a secret, use the **receiver's public** key. For a signature, use the **sender's private** key. An answer where someone uses another person's private key is always wrong, because nobody else should ever have it.

## Using both together
Real systems combine the two kinds to get the best of each. When you open a website with HTTPS, your browser and the site use slow asymmetric methods to agree on a fresh symmetric key. Then they switch to fast symmetric encryption for the page itself. The protocol that does this is **TLS**.

**Diffie-Hellman** is a method that lets two sides create the same secret key over an open network, without ever sending the key itself. It does **key exchange** only. It doesn't encrypt your data.

The best setups create a new temporary key for every session and then throw it away. These are called **ephemeral keys**, and you'll see them written as ECDHE. They give you **perfect forward secrecy**. Say that an attacker records your traffic for a year and then steals the server's private key. With ephemeral keys, the old recordings stay locked, because the keys that protected them no longer exist.

@Together#2

## Key length and key escrow
A longer key has more possible values, so it takes longer to guess. Each extra bit doubles the work. Compare lengths only within the same algorithm, though. A 256-bit ECC key is about as strong as a 3072-bit RSA key, so the bigger number isn't automatically stronger.

If an employee leaves and nobody has their key, their encrypted files are lost. **Key escrow** solves that by having a trusted third party keep a copy of the key under strict rules. The price is that one more party could misuse or lose it.

## How much should you encrypt?
CompTIA lists several levels, and the right one depends on what you're worried about.

Full disk | Everything on the drive. This is the answer for a lost or stolen laptop that's switched off.
Partition or volume | One section of a drive, or one logical drive.
File | One file or folder, which stays protected even when the computer is on and in use.
Database | The whole database.
Record or column | Just the sensitive part, such as card numbers, so the rest stays quick to search.
Transport | Data that's moving across a network, protected by TLS or a VPN.

Full-disk encryption has a limit that questions like to test. Once you've started the computer and signed in, the disk is unlocked. It does nothing against malware running while you work, and nothing for a file you email to somebody.

? Staff laptops use full-disk encryption. One employee emails a file of customer data to a private account. Did the encryption protect it? || No. The disk was unlocked while the employee was working, so the file left in readable form. Full-disk encryption protects a powered-off device that's lost or stolen.

## Where the keys live
A key stored in an ordinary file can be copied by malware, so there's special hardware for it.

A **TPM**, or trusted platform module, is a chip built into one computer. It holds that computer's keys, including the one for its disk. An **HSM**, or hardware security module, is a much stronger device that handles the keys of a whole organization, such as a bank. A **key management system** is the central place where keys are created, replaced and retired. A **secure enclave** is a separate, protected area inside a processor, such as the part of a phone that stores your fingerprint data.

To choose between the first two, count the computers. One laptop means a TPM. Thousands of keys in a data center means an HSM.

## Obfuscation: hiding instead of locking
**Obfuscation** makes information hard to understand or notice, without the strength of real encryption. Three forms matter here.

**Steganography** hides a message inside something ordinary, such as a holiday photo. Encryption hides what a message says. Steganography hides that there is a message. **Tokenization** swaps a real value, such as a card number, for a meaningless stand-in and keeps the real one in a guarded vault. **Data masking** shows only part of a value, such as the last four digits on a receipt.

! Obfuscation alone is never enough to protect something valuable. If a question wants strong secrecy, choose encryption.
`, [['Plaintext and ciphertext', 'Readable data before encryption, and scrambled data after it.'], ['Public key', 'The half of a key pair you share. Others use it to encrypt to you or check your signature.'], ['Private key', 'The half of a key pair you never share. You use it to decrypt or to sign.'], ['Obfuscation', 'Making information hard to understand or notice. Includes steganography, tokenization and masking.'], ['Key management system', 'A central place to create, replace and retire keys.']]);

text('1-3b', `
Encryption keeps secrets. This lesson is about a different need: trust. How do you know a file wasn't changed, that a message really came from your bank, or that the website you opened is the real one? The answers build on each other, from hashes to signatures to certificates.

## Hashing: a fingerprint for data
A **hash** function takes any input, from one word to a whole film, and produces a short result of a fixed length. The same input always gives the same hash. Change a single letter and the hash looks completely different.

It only works in one direction. You can't turn a hash back into the original, and there's no key that would let you. That's the main difference from encryption, which is meant to be reversed by someone with the key.

@Hashing#1

Say that a software maker publishes the hash of its installer. You download the file, hash it yourself and compare. If the two match, the file is exactly what the maker published. So hashing proves **integrity**. It doesn't hide anything.

Use **SHA-256** or another member of the SHA-2 or SHA-3 families. **MD5** and **SHA-1** are broken, because attackers can build two different files that share the same hash. That's called a **collision**, and it means the fingerprint can no longer be trusted.

## Hashing passwords
A well-run website never stores your password. It stores a hash. When you sign in, it hashes what you typed and compares the two. If the database is stolen, the thief has only hashes.

Attackers respond by hashing millions of common passwords in advance and looking for matches. That ready-made list is a **rainbow table**. Two defenses make it fail.

A **salt** is random data added to each password before it's hashed. Two people who both chose "sunny1" now get different hashes, and a ready-made table is useless. The salt isn't secret. Its job is to make every hash unique.

**Key stretching** runs the hash many thousands of times, using tools such as **bcrypt** or **PBKDF2**. You won't notice a fraction of a second when you sign in, but someone making billions of guesses will.

@Hashing#3

? Two users have the same password, but the stored hashes are different. Is the system broken? || No, it's working well. Each password was given its own salt, so the hashes differ. If the hashes were the same, an attacker who cracked one would know both.

An **HMAC** mixes a shared secret key into the hash. An ordinary hash tells you that a message didn't change. An HMAC also tells you that it came from someone who has the key.

## Digital signatures
Now put hashing together with the key pairs from the last lesson. Ana wants to sign a contract.

1. Her computer hashes the contract.
2. It locks that hash with Ana's **private** key. The result is the signature.
3. Bob's computer unlocks the signature with Ana's **public** key, hashes the contract itself, and compares.

If the hashes match, Bob knows three things. The contract wasn't changed, which is **integrity**. Ana's key made the signature, which is **authentication**. And Ana can't deny it, because nobody else has her private key, which is **non-repudiation**.

What he doesn't get is secrecy. Anyone could read that contract on its way to him. If it must be private as well, Ana has to encrypt it too.

@Digital signatures#1

! "What does a digital signature **not** provide?" The answer is **confidentiality**.

## Certificates: whose key is this?
There's one hole left. If someone hands you a public key and says "this belongs to your bank", why would you believe it? An attacker could hand you their own.

A **certificate** solves this. It's a small file that ties a public key to a name, signed by someone you already trust. It works like a passport. You believe the name in it because you trust the country that issued it. The full system of keys, certificates and the organizations that issue them is called **public key infrastructure**, or PKI.

The issuer is a **certificate authority**, or CA. Your phone and browser come with a list of CAs they trust. At the top of each chain sits a **root CA**, the **root of trust**. If it were ever stolen, every certificate beneath it would be worthless, so it's kept offline, and **intermediate CAs** do the daily signing.

@Certificates#1

## Getting a certificate
An organization first creates a key pair. It then sends the CA a **certificate signing request**, or CSR, which holds its name and its **public** key. The CA checks that the requester really controls that name, signs the certificate and returns it. The private key never leaves the organization's server, and any answer that sends it to the CA is wrong.

Not every certificate is the same, and questions describe a need and ask which kind fits.

Third-party | Issued by a public CA that browsers already trust. Use it for any public website.
Self-signed | You vouch for yourself. It's fine in a lab, but browsers show a warning because nobody they trust signed it.
Wildcard | Covers every name at one level, such as shop.example.com and mail.example.com with one certificate for *.example.com.
Subject alternative name (SAN) | Lists several different names in one certificate, such as example.com, example.net and example.org.

Wildcards are convenient, but they have a cost. If the one private key is stolen, every site that uses it is exposed.

## Is the certificate still good?
Certificates have an end date, but sometimes you can't wait for it. If a private key is stolen, the thief can pretend to be you until the certificate is **revoked**, which means cancelled early. Browsers have three ways to find out.

A **certificate revocation list**, or CRL, is a list of cancelled certificates that the browser downloads. It's simple, but it can be long and out of date. **OCSP**, the online certificate status protocol, asks the CA about one certificate at that moment. It's fresher, but it's an extra trip, and the CA can see which sites you visit. With **OCSP stapling**, the website fetches the CA's signed answer itself and hands it to you along with the certificate. That's faster and more private.

? A company's web server was hacked and its private key was copied. The certificate expires in eight months. What should happen? || Revoke the certificate, create a new key pair, and get a new certificate. Renewing with the same key wouldn't help, because the thief still has it.

## Blockchain
A **blockchain** is a shared record book with copies on many computers. Each block contains the hash of the block before it. If someone changes an old entry, its hash changes, the next block no longer matches, and everyone can see it. For the exam, connect it with **integrity** and a public record that's hard to change.

## Telling them apart
Encryption | Two-way, with a key. Gives confidentiality.
Hashing | One-way, no key. Gives integrity.
HMAC | A hash with a shared key. Gives integrity and shows that the sender has the key.
Digital signature | A hash locked with a private key. Gives integrity, authentication and non-repudiation.
Certificate | A public key tied to a name by someone you trust.
`, [['Collision', 'Two different inputs that give the same hash. The reason MD5 and SHA-1 are no longer trusted.'], ['Rainbow table', 'A ready-made list of passwords and their hashes. Salting defeats it.'], ['HMAC', 'A hash made with a shared secret key. Shows that data is unchanged and that the sender has the key.'], ['Self-signed certificate', 'A certificate that no outside CA vouches for. Fine for a lab, but browsers warn.'], ['PKI', 'Public key infrastructure: the keys, certificates and authorities that tie public keys to names.'], ['Subject alternative name', 'A certificate field that lists several different names covered by one certificate.']]);
