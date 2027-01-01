// Diagrams for Security Operations.
icons({
box:'Isolation,Sandboxing,Software composition analysis,Acquisition', ok:'Application allow list,Access review (attestation),Continuous integration and testing', ban:'Application deny list', fix:'Patching,Patch,Eradication',
server:'Honeypot', link:'Honeynet,APIs,Service provider (SP),Chain of custody', file:'Honeyfile,Application log', key:'Honeytoken,OAuth',
wall:'Packet filter (layer 4),Security groups,Firewall log,Segment', list:'SPF,Stateful,Log aggregation,Syslog', eye:'NGFW (layer 7),EDR,Threat hunting,Monitoring and tracking', globe:'WAF,Web filter,DNS filtering,DNS log,Web or proxy log,OpenID Connect (OIDC)', layers:'UTM,XDR',
finger:'Signature-based,Something you are', chart:'Anomaly-based,Reporting,NetFlow,Dashboards', bug:'Antivirus,Fuzzing', laptop:'HIDS and HIPS,Endpoint log', hash:'File integrity monitoring (FIM)', hand:'DLP',
pen:'DKIM,Code signing,Provisioning,Permission changes', sign:'DMARC,Group Policy', code:'Static analysis (SAST),22', play:'Dynamic analysis (DAST)', search:'Input validation,Scanning,Credentialed scan,Vulnerability scanner,Vulnerability scan,Analysis,Root cause analysis,E-discovery', lock:'Secure cookies,SELinux,MAC,443', book:'LDAP,53,636,Lessons learned', chat:'Chatbots', camera:'3389',
badge:'Assignment,Identity provider (IdP),RBAC,Something you have', trash:'Disposal,Deprovisioning,Destroy', undo:'Clear,Recovery', bolt:'Purge,Cryptographic erase,SOAR', loop:'Wiping', target:'Degaussing,Penetration test,Quarantine,False negative',
bell:'False positive,Alerting,Detection', swap:'Compensating control', clip:'Exception or exemption,Preparation', money:'Insurance,Bug bounty,Cost', folder:'Archiving', gear:'Alert tuning,Automation,Enabling and disabling services', heart:'SNMP', db:'SIEM,Disk image', copy:'Packet capture,Packet captures', star:'Benchmarks,Something you know', deal:'SCAP',
user:'Identity proofing,User provisioning', building:'SAML', shield:'Kerberos,DLP and antivirus,Guardrails', wifi:'RADIUS', router:'TACACS+,Network log',
pin:'Somewhere you are', hacker:'FAR', no:'FRR', scale:'CER', admin:'DAC', split:'Rule-based,Complexity', q:'ABAC,Ongoing supportability', clock:'Time of day,Memory dump', warn:'Single point of failure,IDS or IPS log', flame:'Technical debt', ai:'Agentic tools', fence:'Containment', users:'OS security log', img:'Metadata', cal:'Automated reports'
});
TERMIC['25, 587'] = 'mail'; TERMIC['993, 995'] = 'chat'; TERMIC['legal hold'] = 'lock'; TERMIC['preservation'] = 'hash'; TERMIC['simulation'] = 'play'; TERMIC['tabletop'] = 'clip'; TERMIC['ticket creation and escalation'] = 'clip'; TERMIC['vulnerability scans'] = 'search'; TERMIC['anomaly detection'] = 'chart'; TERMIC['non-credentialed scan'] = 'eyeoff'; TERMIC['cspm'] = 'cloud';
figs('4-1a', {
'Limit exposure': F.vs('The attacker has one laptop. How far can they go?', [['warn','Flat network','r',['- Every server','- Every printer','- The backups']],['box','Segmented','g',['+ Only that one room']]]) +
 F.net('**Sandboxing.** Open the suspicious file where it can\'t hurt anything.', { a:[45,62,'mail','Odd file','y'], b:[170,62,'box','Opened here','r'], c:[295,62,'laptop','Your PC','g'] }, [['a','b'],['b','c','','r','.x']], [[114,6,112,104,'Sandbox','y']]) +
 F.mat('A brand-new program tries to start.', ['','Known good','Known bad','Never seen'], [['Allow list','g:Runs','r:Blocked','r:Blocked'],['Deny list','g:Runs','r:Blocked','y:Runs!']]),
'Hardening': F.vs('The same server, before and after.', [['unlock','Out of the box','r',['- admin / admin','- 14 open ports','- Sample apps']],['lock','Hardened','g',['+ New password','+ 2 open ports','+ Extras removed']]]) +
 F.ring('A secure baseline is never finished.', [['pen','Establish'],['truck','Deploy','b'],['fix','Maintain','g']], 'Secure baseline') +
 F.mat('Who owns the phone, and who chooses it?', ['','Owner','Personal use'], [['BYOD','y:Employee','g:Yes'],['COPE','b:Company','g:Yes'],['CYOD','b:Company, usually','y:Varies']]),
'Deception': F.net('Nobody has a reason to touch the fake, so one touch is an alarm.', { h:[40,76,'hacker','Attacker','r'], r:[170,26,'server','Real server','g'], f:[170,126,'server','Honeypot','y'], t:[300,126,'bell','Security team','b'] }, [['h','f','looks easy','r'],['f','t','alert','y']])
});
figs('4-1b', {
'Firewalls': F.mat('How deep does each one look?', ['','Address, port','Connection','App'], [['Packet filter','g:Yes','r:No','r:No'],['Stateful','g:Yes','g:Yes','r:No'],['NGFW','g:Yes','g:Yes','g:Yes']]) +
 F.net('The WAF reads what people type into your website.', { a:[40,30,'hacker','\' OR 1=1','r'], b:[170,30,'search','WAF','g'], c:[300,30,'globe','Your web app','b',13] }, [['a','b','','r'],['b','c','blocked','r','.x']]) +
 F.doc('**Top to bottom, first match wins.** A web request on port 443 arrives.', 'Access control list', [['1  Deny   port 23','No match, keep reading'],['2  Allow  port 443','Match. Let it in and stop reading.','g'],['3  Deny   port 443','Never reached'],['   Deny   everything else','Implicit deny, always last','r']], true),
'IDS and IPS': F.vs('Something new arrives that nobody has seen before.', [['finger','Signature','b',['Knows the wanted list','+ Few false alarms','- Misses new attacks']],['chart','Anomaly','y',['Knows what is normal','+ Finds new attacks','- More false alarms']]]),
'Content filtering': F.seq('**DNS filtering.** The bad site is never found.', [['laptop','Laptop'],['globe','DNS filter']], [[0,1,'where is evil-site.example?'],[1,null,'On the bad list','r'],[1,0,'no answer, blocked','r']]),
'On the endpoint': F.rings('Each tool sees more than the one inside it.', [['XDR: devices + email + network + cloud','n'],['EDR: behavior on the device','b'],['Antivirus: known bad files','y']]),
'Letting devices in': F.net('**NAC.** A health check at the door.', { a:[40,76,'laptop','Laptop','b'], n:[160,76,'search','NAC check','y'], g:[295,26,'building','Healthy: network','g',9], q:[295,126,'box','Unhealthy: quarantine','r',11] }, [['a','n'],['n','g','','g'],['n','q','','r']])
});
figs('4-1c', {
'Email authentication': F.steps('What the receiving mail server does with a message that says it comes from you.', [['list','SPF: is this server on the list?','Your DNS lists the servers that may send for you.','b'],['pen','DKIM: is the signature good?','The public key is in your DNS too.','b'],['search','Does the From name match?','SPF or DKIM has to pass for the same domain people see.','b'],['sign','DMARC: if not, then what?','Your policy decides.','y']]) +
 F.vs('**DMARC policy.** Most companies move from left to right.', [['eye','None','n',['Deliver it, and report']],['folder','Quarantine','y',['Send it to spam']],['ban','Reject','g',['Refuse it']]], true),
'Secure development': F.line('Where each check fits.', [[5,'code','Write','n'],[36,'box','Build','n'],[66,'play','Test','n'],[94,'globe','Live','g']], [[5,36,'Static','b'],[5,66,'Library scan','y'],[66,94,'Dynamic','b']]) +
 F.net('Code moves one way. Real customer data stays at the end.', { a:[36,30,'code','Dev','n'], b:[125,30,'bug','Test','n'], c:[214,30,'copy','Staging','y'], d:[303,30,'globe','Live','g'] }, [['a','b'],['b','c'],['c','d']]),
'Ports worth knowing': F.vs('Swap the left one for the right one.', [['unlock','Readable by others','r',['Telnet **23**','HTTP **80**','LDAP **389**','IMAP **143**']],['lock','Encrypted','g',['SSH **22**','HTTPS **443**','LDAPS **636**','IMAPS **993**']]])
});
figs('4-2', {
'Through its life': F.ring('If it isn\'t in the inventory, nobody patches it.', [['money','Buy'],['badge','Assign owner','b'],['eye','Track','b'],['trash','Dispose','r']], 'One laptop'),
'Getting rid of data': F.stack('Further down is stronger, and harder to undo.', [['Clear','g','overwrite it, then reuse'],['Purge','y','even a lab can\'t read it'],['Destroy','r','shred it, nothing left']]) +
 F.mat('Which method works on which drive?', ['','Hard disk','SSD'], [['Degauss','g:Yes','r:No'],['Crypto-erase','g:If encrypted','g:If encrypted'],['Shred','g:Yes','g:Yes']]) +
 F.net('**Cryptographic erase.** Throw away the key, and the data is noise.', { a:[40,30,'db','Encrypted drive','b',10], b:[170,30,'key','Key destroyed','r',10], c:[300,30,'no','Unreadable','g'] }, [['a','b'],['b','c']]),
'Retention': F.net('Ask this before you shred anything.', { a:[50,76,'scale','Legal hold or law?','y',11], b:[290,26,'lock','Yes: keep it','r'], c:[290,126,'trash','No: destroy, keep proof','g',13] }, [['a','b','','r'],['a','c','','g']])
});
figs('4-3', {
'': F.ring('The loop never stops, because new flaws never stop.', [['search','Find'],['scale','Analyze'],['fix','Fix','g'],['ok','Verify','b'],['chart','Report','b']], 'Vulnerability loop'),
'Find': F.net('**What can the scan see?** Signing in shows much more.', { a:[40,76,'eyeoff','Without login','y',8], b:[300,76,'key','With login','g',6], s:[170,76,'server','Server','n'] }, [['a','s','open ports','y'],['b','s','all software','g']]) +
 F.vs('', [['search','Scan','b',['Finds unlocked doors','Automatic']],['hacker','Penetration test','r',['**Opens** them and walks in','A person']]]),
'Analyze': F.mat('The four possible results.', ['','Flaw is real','No flaw'], [['Scanner says yes','g:True positive','y:False positive (wastes time)'],['Scanner says no','r:False negative (dangerous)','g:True negative']]),
'Fix': F.net('Can you patch it?', { a:[45,122,'q','Can it be patched?','y',9], b:[285,24,'fix','Yes: patch it','g',14], c:[285,122,'wall','No: isolate or add a control','b',15], d:[285,228,'clip','Neither: accept, in writing','r',14] }, [['a','b','','g'],['a','c','','b'],['a','d','','r']]),
'Report': F.bars('Critical flaws still open. The trend matters more than one number.', [['October',90,'18','r'],['November',55,'11','y'],['December',20,'4','g']])
});
figs('4-4', {
'The activities': F.vs('**Tuning.** Same attacks, different noise.', [['bell','Before','r',['900 alerts a day','- The real one is buried']],['target','After','g',['20 alerts a day','+ The real one stands out']]]),
'The tools': F.net('Everything reports to the **SIEM**. Then **SOAR** acts on its own.', { a:[40,24,'wall','Firewall','n'], b:[40,112,'laptop','Laptops','n'], c:[40,200,'server','Servers','n'], s:[170,112,'db','SIEM: connects the dots','y',13], o:[300,112,'bolt','SOAR: acts','g'] }, [['a','s','logs'],['b','s','logs'],['c','s','logs'],['s','o','alert','y']]) +
 F.vs('Think of a phone bill and a recording.', [['chart','NetFlow','b',['Who called whom','How long','- Not what was said']],['copy','Packet capture','y',['+ Every word','- Takes huge space']]]),
'Agent or agentless': F.vs('', [['laptop','Agent','b',['Lives on the device','+ Sees more','+ Works anywhere','- Must be installed']],['search','Agentless','y',['Looks from outside','+ Nothing to install','- Only what it can reach']]]),
'Time matters': F.mat('One clock is 5 minutes slow, so the story comes out backward.', ['Event','Really','Log says'], [['Login','9:00','g:9:00'],['File stolen','9:02','r:8:57']])
});
figs('4-5a', {
'The life of an account': F.steps('From the first day to the last.', [['search','Proof of identity','Check the ID before making anything.','n'],['pen','Provision','Create the account with the right access.','g'],['swap','Change jobs','Add the new access **and remove the old**.'.replace(/\*/g,''),'y'],['ok','Review','Managers confirm who still needs what.','b'],['no','Deprovision','Disable it the day the person leaves.','r']]) +
 F.stack('**Privilege creep.** Three jobs later, nobody removed anything.', [['Help desk','y','2021, still has it'],['+ Finance','y','2023, still has it'],['+ Sales','g','today, needs only this']]),
'One login for many things': F.seq('**Federation.** The app never sees your password.', [['user','You'],['globe','App (SP)'],['badge','Your work (IdP)']], [[0,1,'let me in'],[1,0,'ask your employer'],[0,2,'password and MFA','b'],[2,0,'signed note: "It\'s Sam"','g'],[0,1,'here\'s the note','g']]),
'The protocols': F.vs('The word in the question tells you which.', [['building','SAML','b',['Work login for web apps']],['key','OAuth','y',['"May this app use my calendar?"']],['globe','OIDC','g',['"Sign in with Google"']],['router','RADIUS, TACACS+','n',['Wi-Fi and VPN, network gear']]]) +
 F.seq('**Kerberos.** Show ID once, then use tickets.', [['user','You'],['shield','Ticket office'],['server','File server']], [[0,1,'I\'m Sam'],[1,0,'ticket','g'],[0,2,'ticket (no password sent)','g']])
});
figs('4-5b', {
'Factors': F.mat('Two locks with the same kind of key are still one kind.', ['','Kinds','MFA?'], [['Password + PIN','Know + know','r:No'],['Password + phone','Know + have','g:Yes'],['Card + fingerprint','Have + are','g:Yes']]) +
 F.stack('Strongest at the top.', [['Security key or passkey','g','resists fake sites'],['Authenticator app','y','good'],['Text message code','r','SIM swapping']]),
'Biometrics': F.vs('Which mistake did the scanner make?', [['hacker','FAR','r',['A stranger gets **in**']],['user','FRR','y',['You are kept **out**']]]) + fsvg(196, '**Crossover error rate.** Make the scanner stricter and strangers drop, but so do you. The lines cross at the CER. A lower crossing is better.',
  '<path class="l n" d="M34 10V160H330"/><path class="l r" d="M44 20C100 120 200 145 320 152"/><path class="l y" d="M44 152C160 145 260 120 320 20"/><circle cx="182" cy="138" r="8" class="nd b"/>' +
  txt(182, 122, ['CER'], 'b halo') + txt(66, 24, ['FAR: strangers in'], 'b', 'start') + txt(306, 24, ['FRR: you locked out'], 'b halo', 'end') + txt(182, 180, ['stricter scanner →']) ),
'Access control models': F.net('Who decides if Sam can open the file?', { a:[50,30,'lock','MAC: the label','r',10], b:[130,30,'admin','DAC: the owner','y',10], c:[210,30,'badge','RBAC: the job','b',10], d:[290,30,'q','ABAC: many facts','g',10] }, []) +
 F.doc('**ABAC** checks every fact before it says yes.', 'Sam opens payroll', [['Job: finance','Pass','g'],['Device: company laptop','Pass','g'],['Place: coffee shop','Fail, so access is denied','r']]),
'Passwords': F.bars('Each extra letter multiplies the guesses. Length wins.', [['P@s5w!',12,'6 characters','r'],['Tr0ub4dor',30,'9 characters','y'],['purple-canoe-eats-rain',100,'22 characters','g']]),
'Passwordless': F.seq('**Passkey.** The private key never leaves your phone.', [['phone','Your phone'],['globe','Website']], [[1,0,'sign this random number'],[0,null,'Face or finger unlocks the key','b'],[0,1,'signed answer','g'],[1,null,'Check with the public key','g']])
});
figs('4-6', {
'': F.net('**Automation** is one step. **Orchestration** runs the whole chain.', { a:[36,62,'bell','Alert','r'], b:[125,62,'laptop','Isolate PC','y',8], c:[214,62,'ban','Block address','y',8], d:[303,62,'clip','Open ticket','y',7] }, [['a','b'],['b','c'],['c','d']], [[82,6,254,104,'One playbook, no hands','y']]),
'Good uses': F.seq('**Guardrail.** The mistake is stopped before it exists.', [['user','Engineer'],['shield','Guardrail'],['cloud','Cloud']], [[0,1,'make bucket public','r'],[1,0,'not allowed','r'],[0,1,'make it private','g'],[1,2,'done','g']]),
'Think before you automate': F.net('**Single point of failure.** One broken script, and everything waits.', { s:[170,28,'code','Script: broken','r',14], a:[50,132,'user','New accounts','n',8], b:[170,132,'copy','Backups','n'], c:[290,132,'bell','Alerts','n'] }, [['s','a','','r','.x'],['s','b','','r','.x'],['s','c','','r','.x']]),
'CI/CD': F.net('Security checks run every time, early.', { a:[36,30,'code','Write','n'], b:[125,30,'loop','Build and test','b',9], c:[214,30,'search','Security scan','y',8], d:[303,30,'globe','Release','g'] }, [['a','b'],['b','c'],['c','d']]) +
 F.mat('Continuous integration, delivery and deployment. Who presses the button to go live?', ['','Tested','Ready','Goes live'], [['CI','g:Auto','–','–'],['Delivery','g:Auto','g:Auto','y:A person'],['Deploy','g:Auto','g:Auto','g:Auto']]),
'AI in operations': F.net('AI suggests. A person decides the big things.', { a:[40,30,'chart','Odd pattern','n',8], b:[170,30,'ai','AI summary','y'], c:[300,30,'admin','Analyst checks','g',8] }, [['a','b'],['b','c']])
});
figs('4-7', {
'': F.ring('Lessons learned feed the next preparation.', [['clip','Prepare','b'],['bell','Detect and analyze'],['fence','Contain','r'],['fix','Eradicate','r'],['undo','Recover','g'],['book','Lessons learned','b']], 'Incident response') +
 F.mat('One infected laptop, step by step.', ['Phase','What the team does'], [['Detect','n:Alert from EDR'],['Analyze','n:It\'s real. One laptop.'],['Contain','y:Pull it off the network'],['Eradicate','y:Remove malware, close the hole'],['Recover','g:Restore, and watch it'],['Learn','b:Why did the email get through?']]),
'Practice': F.vs('', [['chat','Tabletop','b',['Around a table: "What would you do?"']],['play','Simulation','y',['Fake attack, real actions']]]),
'Finding out more': F.steps('**Root cause.** Keep asking why.', [['lock','Files were encrypted','Why?','r'],['key','A stolen password was used','Why did that work?','y'],['phone','The VPN had no MFA','There is the root. Fix this one.','g']]),
'Forensics': F.stack('**Order of volatility.** Collect from the top, because it vanishes first.', [['CPU and cache','r','gone in an instant'],['Memory','r','gone at power off'],['Disk','y','stays, can be overwritten'],['Backups, printouts','g','stay for years']]) +
 F.doc('**Chain of custody.** No gaps, or a court may not trust it.', 'Evidence #14: laptop', [['Jan 5, 09:10   Ana collected it','Hash recorded','g'],['Jan 5, 11:00   Ana gave it to Ben','Both signed','g'],['Jan 6   ???','Who had it? Evidence in doubt.','r']]),
'Telling people': F.net('Decide before the incident who calls whom.', { c:[170,28,'bell','Incident lead','y',14], a:[40,132,'building','Leaders','b'], b:[125,132,'scale','Legal','b'], d:[212,132,'sign','Regulator','b'], e:[298,132,'users','Customers','b'] }, [['c','a'],['c','b'],['c','d'],['c','e']])
});
figs('4-8', {
'': F.mat('Start from the question, not from the log.', ['You want to know','Open this'], [['Who signed in at 2 a.m.?','b:OS security log'],['Which site did it look up?','b:DNS log'],['Was the traffic blocked?','b:Firewall log'],['Which program started?','b:Endpoint log'],['Where is this email from?','b:Headers (metadata)']]) +
 F.doc('**Reading a firewall log line.**', 'firewall.log', [['02:14:07','When','y'],['DENY','What the firewall did','r'],['SRC 203.0.113.9 : 51514','Who started it','b'],['DST 10.0.0.5 : 3389','What they wanted. 3389 is RDP.','b']], true) +
 F.doc('**Email headers.** The display name lies. The path doesn\'t lie as easily.', 'Message source', [['From: "Your Bank" <info@bank.example>','Anyone can type this','r'],['Received: from mail.cheap-host.example','The server it really came from','y'],['spf=fail  dmarc=fail','Not allowed to send for the bank','r']], true),
'Artifacts': F.vs('', [['chip','Memory dump','r',['Running programs','Connections','Sometimes keys','Lost at power off']],['db','Disk image','b',['Every bit','Even deleted files','Stays']]]),
'Keeping it trustworthy': F.net('The original stays in the safe. All the work happens on the copy.', { a:[40,30,'db','Original','g'], b:[170,30,'lock','Write blocker','y',8], c:[300,30,'copy','Work on this','b',8] }, [['a','b','read only'],['b','c','copy']]) +
 F.mat('Do the hashes match?', ['','Hash',''], [['Original','7d2f…a1','n:—'],['Your copy','7d2f…a1','g:Same, trusted'],['Edited copy','c90e…4b','r:Changed']]),
'People and parsing': F.mat('**Parsing.** Different words for the same thing become one field.', ['Log','It says','Becomes'], [['Windows','Account: sam','g:user = sam'],['Firewall','usr=sam','g:user = sam'],['Web app','login "sam"','g:user = sam']])
});
