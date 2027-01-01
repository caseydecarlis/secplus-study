// Diagrams for General Concepts.
icons({
eyeoff:'Confidentiality', hash:'Integrity,Hashing', server:'Availability,HSM,High availability',
user:'Authentication,Subject', key:'Authorization,Symmetric,CSR,Key management system', list:'Accounting,Accounting logs,CRL',
lock:'Least privilege,Encryption,Full-disk', shield:'Zero Trust,Technical', layers:'Defense in depth,Partition or volume', users:'Separation of duties,Operational,Stakeholders', chart:'Gap analysis',
clip:'Managerial,Standard operating procedure', fence:'Physical,Preventive', sign:'Deterrent,Directive', camera:'Detective', fix:'Corrective', swap:'Compensating,Asymmetric',
ok:'Approval', badge:'Ownership', search:'Impact analysis', target:'Test results', undo:'Backout plan', clock:'Maintenance window,Downtime',
ban:'Restricted activities', wall:'Allow and deny lists', link:'Dependencies,Intermediate CA', factory:'Legacy applications',
mail:'Send a secret to Bob', pen:'Prove it came from me', file:'File', db:'Database', globe:'Transport,Wildcard', chip:'TPM,Secure enclave',
deal:'Diffie-Hellman', loop:'Ephemeral keys (ECDHE),Key stretching', scale:'Key length', building:'Key escrow,CA',
star:'Root CA', warn:'Self-signed', copy:'SAN', chat:'OCSP', cert:'OCSP stapling', bolt:'Salting', book:'HMAC'
});
figs('1-1a', {
'The CIA triad': F.net('Three goals around the same data. An attacker only has to break **one**.', {
  c:[170,26,'eyeoff','Confidentiality: kept private','b',16], d:[170,134,'file','Your data','y'], i:[56,190,'hash','Integrity: not changed','b',12], a:[284,190,'server','Availability: there when needed','b',14] },
  [['c','d'],['i','d'],['a','d']]) +
 F.vs('The same file, attacked three ways.', [['eye','Leaked','r',['**C** is lost']],['pen','Altered','r',['**I** is lost']],['no','Locked up','r',['**A** is lost']]]),
'Non-repudiation': F.vs('', [['users','Shared password','r',['Ana, Ben and Cy all know it','- Any of them can say "it wasn\'t me"']],['pen','Digital signature','g',['Only Ana holds her private key','+ Ana can\'t deny signing']]]),
'AAA': F.steps('Every sign-in follows this order.', [['user','Identification','"I\'m Sam." Just a claim.','n'],['finger','Authentication','Sam proves it with a password and a phone.','b'],['key','Authorization','Sam may open the sales folder, but not payroll.','y'],['list','Accounting','The log records what Sam opened, and when.','g']]),
'Big ideas': F.rings('**Defense in depth.** An attacker has to get through every layer to reach the data.', [['Fence, guards, locks'],['Firewall','b'],['Patched, protected devices','b'],['Sign-in with MFA','b'],['Encrypted data','y']]) +
 F.net('**Separation of duties.** One person can\'t pay a fake invoice alone.', { a:[40,28,'user','Clerk enters','b'], b:[170,28,'admin','Boss approves','b'], c:[300,28,'money','Paid','g'] }, [['a','b'],['b','c']]) +
 F.bars('**Gap analysis.** The distance between the two bars is the work to do.', [['Where you are',45,'45%','r'],['Where you need to be',90,'90%','g']])
});
figs('1-1b', {
'': F.mat('Two separate questions about every control. Pick the row, then the column.', ['','Stops it','Notices it','Fixes it'], [['Technical','b:Firewall','y:IDS alert','g:Auto-restore'],['Managerial','b:Hiring policy','y:Audit plan','g:New budget'],['Operational','b:Staff training','y:Log review','g:Response team'],['Physical','b:Door lock','y:Motion sensor','g:Sprinkler']]),
'Six types: what does it do?': F.vs('Where each type works, before, during and after an attack.', [['sign','Before','b',['**Directive** tells','**Deterrent** scares off','**Preventive** blocks']],['camera','During','y',['**Detective** notices']],['fix','After','g',['**Corrective** repairs']]], true),
'Compensating controls': F.net('The machine still has the hole. The firewall stands **in place of** the patch.', { a:[42,30,'hacker','Attacker','r'], b:[170,30,'wall','Firewall','g'], c:[298,30,'server','Old server, no patch','y',12] }, [['a','b','','r'],['b','c','blocked','n','.x']]),
'One thing, several types': F.vs('', [['camera','Visible camera','y',['+ Deters','+ Detects']],['eyeoff','Hidden camera','n',['- Doesn\'t deter','+ Detects']]])
});
figs('1-2', {
'The process': F.steps('The path of a planned change.', [['pen','Request','Say what, why, and who owns it.','n'],['search','Impact analysis','What could break, and who is affected?','b'],['target','Test','Try it somewhere safe and keep the results.','b'],['undo','Write the backout plan','Know how to undo it before you start.','r'],['ok','Approval','The change board says yes.','g'],['clock','Maintenance window','Do it at the agreed time.','y']]) +
 F.net('On the night, there are only two ways out.', { a:[60,92,'gear','Make the change','y'], g:[272,30,'file','Works: update documents','g',16], r:[272,122,'undo','Fails: use backout plan','r',16] }, [['a','g','','g'],['a','r','','r']]),
'Technical effects': F.net('**Dependencies.** Restart one database and three other services stop too.', { d:[170,28,'db','Restarted','r'], a:[50,126,'globe','Website','y'], b:[170,126,'money','Payroll','y'], c:[290,126,'phone','Phone app','y'] }, [['a','d','','n','.'],['b','d','needs','n','.'],['c','d','','n','.']]),
'Documentation': F.doc('**Version control.** You can see who changed what, and go back.', 'firewall-rules', [['v3  Ben  Opened port 8080','Broke something? Compare with v2.','r'],['v2  Ana  Added web server','Go back to this one.','g'],['v1  Ana  First version']], true),
'Emergency changes': F.mat('The paperwork moves. It never disappears.', ['','First','Then','Last'], [['Normal','Forms','y:Approval','g:Change'],['Urgent','y:Quick approval','g:Change','Forms']])
});
figs('1-3a', {
'Two kinds of encryption': F.net('**Symmetric.** The same key locks and unlocks.', { a:[40,30,'file','Readable','n'], b:[170,30,'lock','Scrambled','y'], c:[300,30,'file','Readable','n'] }, [['a','b','key A','b'],['b','c','key A','b']]) +
 F.net('**Asymmetric.** What one key locks, only its partner opens.', { a:[40,30,'file','Readable','n'], b:[170,30,'lock','Scrambled','y'], c:[300,30,'file','Readable','n'] }, [['a','b','public','g'],['b','c','private','r']]) +
 F.bars('Key sizes with about the same strength. This is why small devices use **ECC**.', [['RSA',100,'3072 bits','n'],['ECC',8,'256 bits','g']]),
'Which key do I use?': F.seq('**Secret message.** Lock it with Bob\'s public key.', [['user','You'],['user','Bob']], [[1,0,'Bob\'s public key (anyone can have it)','g'],[0,null,'Lock with Bob\'s public key','g'],[0,1,'scrambled message','n'],[1,null,'Open with Bob\'s private key','r']]) +
 F.seq('**Signed message.** Use your own private key.', [['user','You'],['user','Bob']], [[0,null,'Sign with your private key','r'],[0,1,'message and signature','n'],[1,null,'Check with your public key','g']]),
'Together': F.seq('What happens when you open an HTTPS page.', [['laptop','Browser'],['server','Website']], [[0,1,'Hello, let\'s talk safely'],[1,0,'my certificate and public key','g'],[0,1,'agree on a shared key (slow)','b','2'],[0,1,'page data, symmetric (fast)','y','2']]) +
 F.mat('**Perfect forward secrecy.** A thief steals today\'s key. What can they read?', ['','Mon','Tue','Today'], [['One key for all','r:Exposed','r:Exposed','r:Exposed'],['New key each time','g:Safe','g:Safe','r:Exposed']]),
'Where to encrypt': F.rings('Each level protects what is inside it.', [['Full disk'],['Partition or volume','b'],['Database or file','b'],['One column or record','y']]),
'Tools': F.vs('', [['laptop','TPM','b',['A chip on **one** computer','Holds its disk key']],['server','HSM','y',['A secure box for **many** systems','Holds the company\'s keys']]]) +
 F.net('**Steganography.** The message is hidden, so nobody knows to look.', { a:[40,30,'chat','Secret','r'], b:[170,30,'img','Holiday photo','y'], c:[300,30,'eye','Sees a photo','n'] }, [['a','b','hide in'],['b','c']])
});
figs('1-3b', {
'Hashing': F.doc('One digit changes, and the whole hash changes. These are real SHA-256 results, shortened.', 'SHA-256', [["Pay Ana $100","f6847ce6f1eb838e…","b"],["Pay Ana $900","4a25b4065579136c…","r"]], true) +
 F.net('**One way.** There is no key that turns a hash back.', { a:[40,30,'file','Any input','n'], b:[170,30,'hash','Fingerprint','y'], c:[300,30,'file','Any input','n'] }, [['a','b','easy','g'],['b','c','no way back','n','.x']]) +
 F.mat('**Salting.** Two people chose the same password, but the stored hashes don\'t match.', ['','Password','Salt','Stored'], [['Ana','sunny1','y:x7Q','b:9f2c…'],['Ben','sunny1','y:k2M','b:41ae…']]),
'Digital signatures': F.seq('If the two hashes match, it really came from Ana and nobody changed it.', [['user','Ana'],['user','Bob']], [[0,null,'1. Hash the message','b'],[0,null,'2. Lock the hash with Ana\'s private key','r'],[0,1,'message and signature'],[1,null,'3. Open it with Ana\'s public key','g'],[1,null,'4. Hash the message and compare','b']]),
'Certificates': F.steps('**Chain of trust.** Your phone trusts the root, so it trusts everything signed below it.', [['star','Root CA','Kept offline. Your phone already trusts it.','y'],['link','Intermediate CA','Signed by the root. Does the daily work.','b'],['globe','shop.example.com','Signed by the intermediate. Your browser shows no warning.','g']]) +
 F.seq('**Asking for a certificate.** The private key stays home.', [['server','Your server'],['building','CA']], [[0,null,'Make a key pair. Keep the private key.','r'],[0,1,'CSR: name and public key','g'],[1,null,'Check that you own the name','b'],[1,0,'signed certificate','g']]) +
 F.mat('What does a wildcard for *.example.com cover?', ['Address','Covered?'], [['shop.example.com','g:Yes'],['mail.example.com','g:Yes'],['example.com','r:No'],['a.shop.example.com','r:No, two levels']]),
'Is it still good?': F.vs('Three ways to ask whether a certificate was revoked.', [['list','CRL','n',['Download the **whole list**','- Can be old']],['chat','OCSP','b',['Ask the CA about **one**','+ Live']],['server','Stapling','g',['The **website** brings proof','+ Fast, private']]]) +
 F.net('**Blockchain.** Each block carries the hash of the one before. Change block 1 and block 2 no longer fits.', { a:[45,30,'box','Block 1','r'], b:[170,30,'box','Block 2: hash of 1','b'], c:[295,30,'box','Block 3: hash of 2','b'] }, [['b','a','','n'],['c','b','','n']])
});
