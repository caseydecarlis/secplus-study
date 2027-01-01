// Diagrams for Security Architecture.
icons({
server:'IaaS,Virtualization,On-premises,Service account,Hot', code:'PaaS,Infrastructure as code (IaC),Infrastructure as code', globe:'HTTP (80),SaaS,Public,Untrusted,Remote access VPN', lock:'Encrypted,TLS,Private,Full tunnel,Trade secrets', users:'Community,Shared account', link:'Hybrid,Site-to-site VPN', cloud:'Multicloud,SSE,Serverless',
box:'Containers,Segmentation,Microsegmentation', split:'Microservices,Load balancer,Load balancing,Split tunnel,SD-WAN', ban:'Air-gapped,Offline or air-gapped', gear:'Software-defined networking (SDN),Software-defined networking,Management,Policy administrator', scale:'Centralized vs decentralized,Controller',
wall:'Screened subnet,Policy enforcement point (PEP),Policy enforcement point', building:'Trusted,Owner,Intellectual property', admin:'Jump server,Privileged account', user:'Forward proxy', shield:'IPsec,Reverse proxy,IPS,SASE', eye:'IDS,In use', chart:'Sensors and collectors,Capacity planning,Adaptive identity',
unlock:'Fail-open', no:'Fail-closed', ai:'Policy engine', target:'Policy decision point (PDP),Policy decision point,RPO,Threat scope reduction', list:'Control plane,Journaling', truck:'Data plane,In transit,Offsite',
key:'Password vaulting', clock:'Just-in-time (JIT),RTO,Just-in-time,Retention', bolt:'Ephemeral credentials', clip:'Regulated,Continuity of operations,Tabletop exercise', badge:'PII', deal:'Processor,Subprocessor', file:'Human-readable', folder:'FTP (21)', book:'LDAP (389)', router:'SNMPv1/v2c', qr:'Non-human-readable',
db:'At rest,Full', fix:'Custodian or steward,MTTR', mask:'Masking', card:'Tokenization', eyeoff:'Obfuscation', hand:'Permission restrictions', pin:'Geographic restrictions,Data sovereignty,Geolocation', fence:'Geofencing', arrowdown:'Minimization', trash:'Disposal',
heart:'MTBF,High availability', sign:'Warm', door:'Cold', copy:'Clustering,Replication', swap:'Platform diversity,Parallel processing,Failover test', layers:'Incremental,Differential', camera:'Snapshot', star:'Immutable', play:'Simulation', undo:'Restore tests',
money:'Financial', laptop:'Telnet (23)'
});
figs('3-1a', {
'The three service models': F.mat('**Who looks after each layer?** Yellow is you, blue is the provider. Your part shrinks as you move right.', ['','IaaS','PaaS','SaaS'], [['Your data','y:You','y:You','y:You'],['Accounts','y:You','y:You','y:You'],['App','y:You','y:You','b:Provider'],['OS patches','y:You','b:Provider','b:Provider'],['Hardware','b:Provider','b:Provider','b:Provider'],['Building','b:Provider','b:Provider','b:Provider']]) +
 F.vs('Think of food.', [['box','IaaS','y',['Rented kitchen','You cook everything']],['truck','PaaS','y',['Meal kit','You finish the cooking']],['ok','SaaS','b',['Restaurant','You just eat']]]),
'What never moves to the provider': F.net('The provider\'s building was safe. The customer left the bucket open.', { a:[40,30,'user','Customer','y'], b:[170,30,'cloud','Bucket set to public','r'], c:[300,30,'hacker','Anyone can read it','r'] }, [['a','b','wrong setting','r'],['b','c','files','r']]),
'Who the cloud is shared with': F.net('**Hybrid** joins your own servers to a public cloud.', { a:[75,58,'building','On-premises','n'], b:[265,58,'cloud','Public cloud','b'] }, [['a','b','link to secure','y','2']], [[15,4,120,106,'Your settings','n'],[205,4,120,106,'Their settings','b']]) +
 F.vs('', [['globe','Public','b',['Many customers share it']],['lock','Private','y',['Only you']],['users','Community','g',['A few with shared needs']]]),
'The responsibility matrix': F.doc('Each job has one named owner, so nothing is left to "I thought you did that".', 'Who does what', [['Patch the servers','Provider','b'],['Set who can log in','You','y'],['Back up the data','You','y'],['Guard the building','Provider','b']])
});
figs('3-1b', {
'Ways to run software': F.stack('**Virtual machines.** Each one has its own operating system.', [['App A   |   App B','y'],['OS A   |   OS B','b','one each'],['Hypervisor','n','VM escape breaks through here'],['Physical server','n']]) +
 F.stack('**Containers.** Lighter, but everyone shares one kernel.', [['App A   |   App B   |   App C','y'],['Container engine','n'],['One shared OS kernel','r','a flaw here hits all'],['Server','n']]) +
 F.net('**Microservices.** One shop app, cut into pieces. Every arrow is an API to protect.', { w:[40,76,'phone','Shop app','n'], g:[170,76,'code','API','y'], a:[300,26,'user','Accounts','b'], b:[300,126,'money','Payments','b'] }, [['w','g'],['g','a'],['g','b']]),
'Ways to build networks': F.net('**Software-defined networking.** The brain decides, and the switches just move traffic.', { c:[170,46,'ai','Controller decides','y',20], a:[60,160,'router','Switch','b'], b:[170,160,'router','Switch','b'], d:[280,160,'router','Switch','b'] }, [['c','a','','y'],['c','b','rules','y'],['c','d','','y']], [[4,2,332,88,'Control plane','y'],[4,116,332,84,'Data plane','b']]) +
 F.net('**Air gap.** No cable crosses it, but a person with a USB stick can.', { a:[45,30,'globe','Internet','n'], b:[170,30,'usb','USB stick','r'], c:[295,30,'factory','Air-gapped','g'] }, [['a','b','','r'],['b','c','','r']]),
'Operational technology': F.net('You can\'t patch the plant, so put a wall around it.', { a:[60,62,'laptop','Office PC','b'], f:[170,62,'wall','Only what\'s needed','g',11], c:[280,62,'factory','Pumps and power','y'] }, [['a','f'],['f','c','','g']], [[6,6,108,112,'Office (IT)','b'],[226,6,108,112,'Plant (OT)','y']]),
'What to weigh': F.net('**Data sovereignty.** The server\'s location decides whose law applies.', { a:[50,30,'building','US company','n'], b:[285,30,'server','Server in Germany','y',16] }, [['a','b','German and EU law applies here','n']])
});
figs('3-2a', {
'Security zones': F.net('The public can reach the web server, but not the inside.', { i:[170,46,'globe','Internet','r'], w:[115,164,'server','Web','y'], m:[225,164,'mail','Mail','y'], s:[75,282,'users','Staff','b'], d:[170,282,'db','Database','b'], a:[265,282,'admin','Admins','b'] }, [], [[4,2,332,88,'Untrusted','r'],[4,120,332,88,'Screened subnet','y'],[4,238,332,88,'Trusted and management','g']]).replace('</svg>', arrow(170,91,170,119,'y') + arrow(170,209,170,237,'g') + txt(180,109,['firewall'],'','start') + txt(180,227,['firewall'],'','start') + '</svg>'),
'Devices and where they go': F.net('**Forward proxy** works for the users. It checks what goes out.', { a:[40,30,'users','Staff','b'], b:[170,30,'eye','Forward proxy','y',16], c:[300,30,'globe','Internet','n'] }, [['a','b'],['b','c']]) +
 F.net('**Reverse proxy** works for the servers. Visitors never see them.', { a:[40,30,'globe','Visitors','n'], b:[170,30,'shield','Reverse proxy','y',16], c:[300,30,'server','Web servers','b'] }, [['a','b'],['b','c']]) +
 F.net('**Jump server.** One guarded, logged door for admins.', { a:[40,30,'admin','Admin','b'], b:[170,30,'door','Jump server','y'], c:[300,30,'db','Critical systems','r'] }, [['a','b','sign in'],['b','c','hop']]) +
 F.net('**Load balancer.** If one server dies, the others carry on.', { a:[40,76,'users','Visitors','n'], b:[160,76,'split','Load balancer','y'], c:[300,26,'server','Server 1','g'], d:[300,126,'server','Server 2','r'] }, [['a','b'],['b','c','','g'],['b','d','','r','.x']]),
'Passive or inline': F.net('**IDS (passive).** It gets a copy, so it can only shout.', { a:[40,30,'globe','Traffic','n'], b:[170,30,'router','Switch','n'], c:[300,30,'server','Server','b'], d:[170,130,'bell','IDS: alert!','y'] }, [['a','b'],['b','c'],['b','d','copy','y','.']]) +
 F.net('**IPS (inline).** Traffic passes through it, so it can block.', { a:[40,30,'hacker','Attack','r'], b:[170,30,'shield','IPS','y'], c:[300,30,'server','Server','b'] }, [['a','b','','r'],['b','c','blocked','r','.x']]),
'Failure modes': F.vs('The device has crashed. What happens to traffic?', [['unlock','Fail-open','y',['+ Traffic flows','- Nothing is checked','Choose for **availability**']],['lock','Fail-closed','b',['- Traffic stops','+ Nothing slips by','Choose for **secrecy**']]]),
'Port security': F.seq('**802.1X.** The port stays shut until the device proves itself.', [['laptop','Laptop'],['router','Switch'],['server','RADIUS']], [[0,1,'let me in (EAP)'],[1,2,'is it OK?'],[2,1,'yes','g'],[1,0,'port open','g']])
});
figs('3-2b', {
'VPNs': F.net('**Full tunnel.** Everything goes through the office and gets checked.', { a:[40,30,'laptop','You','b'], b:[170,30,'building','Office','y'], c:[300,30,'globe','Websites','n'] }, [['a','b','tunnel','g'],['b','c']]) +
 F.net('**Split tunnel.** Work goes through the tunnel. The rest goes direct.', { a:[40,76,'laptop','You','b'], b:[290,26,'building','Office','y'], c:[290,126,'globe','Websites','n'] }, [['a','b','tunnel','g'],['a','c','not checked','r']]) +
 F.net('**Site-to-site.** Two gateways keep one tunnel up all day.', { a:[60,62,'router','Gateway','y'], b:[280,62,'router','Gateway','y'] }, [['a','b','always on','g','2']], [[6,6,108,92,'Denver','n'],[226,6,108,92,'Dallas','n']]),
'Tunneling protocols': F.mat('**IPsec** has two choices to make.', ['','What is protected'], [['AH','y:Integrity only'],['ESP','g:Integrity and secrecy'],['Transport mode','y:Payload. The address still shows'],['Tunnel mode','g:The whole packet, in a new one']]),
'Modern wide-area access': F.net('Two halves make one.', { a:[50,30,'split','SD-WAN: best path','b',10], b:[170,30,'cloud','SSE: cloud security','b',11], c:[290,30,'shield','SASE: both','y',10] }, [['a','b','+','n','-'],['b','c','=','n']]),
'Secure replacements for old protocols': F.vs('What someone listening on the network sees.', [['eye','Telnet','r',['login: admin','password: Blue42']],['eyeoff','SSH','g',['x9$kQ…7f#aa','z!p0…Lm2&e']]]),
'Choosing controls': F.net('A tunnel hides bad traffic just as well as good traffic.', { a:[40,30,'laptop','Infected laptop','r'], b:[170,30,'lock','VPN tunnel','g'], c:[300,30,'server','Malware arrives','r'] }, [['a','b','','r'],['b','c','','r']])
});
figs('3-2c', {
'The pieces': F.net('Follow one request from left to right.', { u:[40,164,'user','User asks','b'], p:[170,164,'wall','PEP: the gate','y'], r:[300,164,'db','Payroll','g'], d:[170,46,'ai','PDP: the brain','y',16] }, [['u','p','1'],['p','d','2. May they?','b','2'],['p','r','3','g']], [[4,2,332,88,'Control plane: decides','b'],[4,120,332,90,'Data plane: does it','n']]) +
 F.steps('The brain looks at more than a password.', [['user','Who is asking?','Right person, signed in with MFA.','b'],['laptop','From what device?','Company laptop, patched.','b'],['pin','From where, and when?','New country at 3 a.m.? Ask for more proof.','y'],['ok','Smallest access that works','Only payroll, only for now.','g']]) +
 F.net('**Microsegmentation.** The attacker is in one box and stuck there.', { a:[60,62,'hacker','Broken into','r'], b:[170,62,'server','Safe','g'], c:[280,62,'db','Safe','g'] }, [['a','b','','r','.x']], [[8,6,104,92,'','r'],[118,6,104,92,'','g'],[228,6,104,92,'','g']]),
'Accounts that need extra care': F.line('**Just-in-time access.** Admin rights exist for one hour, not all year.', [[5,'user','9:00','n'],[40,'key','Ask','y'],[85,'no','Ends','r']], [[40,85,'Admin for 1 hour','y']]) +
 F.seq('**Password vault.** Nobody keeps the admin password.', [['admin','Admin'],['lock','Vault'],['server','Server']], [[0,1,'check out'],[1,0,'password','g'],[0,2,'do the work'],[1,2,'change password after use','y']])
});
figs('3-3a', {
'Types': F.vs('Which type is it?', [['badge','PII','b',['Name, ID number']],['heart','PHI','r',['Name + diagnosis']],['lock','Trade secret','y',['Secret recipe']],['clip','Regulated','n',['Card numbers']]]),
'Classification': F.stack('The more harm a leak would do, the higher it sits. Names and order differ between companies.', [['Restricted','r','a few named people'],['Confidential','r','only with approval'],['Sensitive','y','handle with care'],['Private','b','staff only'],['Public','g','on the website']]),
'Three states': F.net('The same file in three states.', { a:[45,30,'db','At rest: disk encryption','b',12], b:[170,30,'truck','In transit: TLS or VPN','b',12], c:[295,30,'chip','In use: secure enclave','y',12] }, [['a','b','send'],['b','c','open']]),
'Roles': F.net('A shop, its customer and the payroll company.', { o:[170,28,'building','Controller: why and how','y',16], s:[45,28,'user','Subject: the person','n',12], p:[295,28,'deal','Processor: follows orders','b',14], u:[295,142,'users','Subprocessor','b'], w:[120,142,'star','Owner decides','y'], c:[205,142,'fix','Custodian does','y',10] }, [['s','o','data'],['o','p','orders'],['p','u','hires']])
});
figs('3-3b', {
'': F.mat('One card number, four treatments.', ['','Result','Undo?'], [['Encrypt','x8#Kq!9…','y:With the key'],['Hash','3fa9c1…','r:Never'],['Mask','••••1234','n:Full one is still stored'],['Token','TK-88213','y:Only in the vault']]) +
 F.net('**Tokenization.** A thief who robs the shop gets only tokens.', { a:[40,30,'card','Card','n'], b:[170,30,'lock','Vault keeps it','g'], c:[300,30,'building','Shop keeps token','y',11] }, [['a','b','real','g'],['b','c','token','y']]),
'Location': F.net('**Geofencing.** Crossing the line triggers the rule.', { a:[90,66,'laptop','Allowed','g'], b:[285,66,'laptop','Blocked','r'], c:[185,66,'db','Data','b'] }, [['a','c','','g'],['b','c','','r','.x']], [[10,6,225,104,'Inside the country','g']]),
'The data life cycle': F.ring('Every stage needs its own protection.', [['pen','Create'],['db','Store'],['user','Use'],['users','Share'],['box','Archive'],['trash','Destroy','r']], 'One file\'s life'),
'Data loss prevention': F.net('DLP reads what is leaving and knows a card number when it sees one.', { a:[40,30,'mail','4111 1111…','r'], b:[170,30,'search','DLP','y'], c:[300,30,'globe','Outside','n'] }, [['a','b','send'],['b','c','stopped','r','.x']])
});
figs('3-4a', {
'Two targets': F.line('**RPO looks back. RTO looks forward.**', [[6,'copy','Last backup','b'],[46,'flame','Disaster','r'],[94,'ok','Running','g']], [[6,46,'RPO: data lost','b'],[46,94,'RTO: time down','y']]),
'Two measurements': F.line('The same machine over a year.', [[6,'no','Fails','r'],[28,'ok','Fixed','g'],[94,'no','Fails','r']], [[6,28,'MTTR','r'],[28,94,'MTBF: running','g']]),
'Recovery sites': F.vs('You pay for speed.', [['flame','Hot','r',['Minutes','Data current','Cost: **$$$**']],['server','Warm','y',['Hours to days','Load the data','Cost: **$$**']],['door','Cold','b',['Days to weeks','Empty room','Cost: **$**']]]),
'Staying up': F.net('**Clustering.** The spare notices the silence and takes over.', { a:[40,76,'users','Users','n'], b:[285,26,'server','Main: failed','r',14], c:[285,126,'server','Spare: takes over','g',12] }, [['a','b','','r','.x'],['a','c','','g']]) +
 F.net('**Platform diversity.** One flaw stops brand A, but not brand B.', { a:[40,30,'hacker','Attacker','r'], b:[170,30,'wall','Brand A: broken','r',10], c:[300,30,'wall','Brand B: holds','g',10] }, [['a','b','','r'],['b','c','','r','.x']]),
'Power': F.line('The battery covers the gap until the generator is running.', [[6,'bolt','Power out','r'],[36,'gear','Gen. ready','g'],[94,'ok','Power back','g']], [[6,36,'UPS','y'],[36,94,'Generator','b']])
});
figs('3-4b', {
'Types of backup': F.mat('What each nightly backup holds. Full on Sunday, and one new file a day.', ['','Sun','Mon','Tue','Wed'], [['Full each day','b:All','b:All','b:All','b:All'],['Increm.','b:All','y:Mon','y:Tue','y:Wed'],['Differ.','b:All','y:Mon','y:Mon Tue','y:Mon Tue Wed']]) +
 F.mat('**Crash on Thursday.** What do you load?', ['','You need','Pieces'], [['Full','b:Wed full','1'],['Incremental','y:Sun + Mon + Tue + Wed','r:4'],['Differential','y:Sun + Wed','g:2']]) +
 F.net('**Replication isn\'t backup.** The damage is copied too.', { a:[60,30,'db','Encrypted by ransomware','r',14], b:[280,30,'db','Copy: also encrypted','r',14] }, [['a','b','copied in seconds','r']]),
'Keeping backups safe': F.net('Ransomware with an admin password tries to delete every backup.', { h:[170,28,'hacker','Attacker as admin','r',18], a:[50,142,'db','Normal: deleted','r',10], b:[170,142,'lock','Immutable: safe','g',11], c:[290,142,'usb','Offline: safe','g',10] }, [['h','a','','r'],['h','b','','r','.x'],['h','c','','r','.x']]),
'Testing': F.bars('More realistic tests also carry more risk.', [['Tabletop: talk',10,'No risk','g'],['Simulation: act it out',30,'Low','g'],['Parallel: run both',60,'Some','y'],['Failover: really switch',100,'Most','r']]),
'Plans': F.vs('The office has flooded.', [['server','DRP','b',['Get the **servers** back']],['building','BCP','y',['Keep **selling** meanwhile, even on paper']]])
});
