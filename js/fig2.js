// Diagrams for Threats, Vulnerabilities and Attacks.
icons({
unlock:'Vulnerability,Missing MFA,Excessive permissions,Jailbreaking,Buffer overflow,Open management ports,Too-broad roles', hacker:'Threat,Nation-state,On-path', bolt:'Exploit,DoS,Resource consumption', scale:'Risk,Bias', badge:'CVE,Brand impersonation', chart:'CVSS,Amplified', ok:'Low', warn:'Medium,Misconfiguration', arrowup:'High,Privilege escalation', flame:'Critical,Environmental',
search:'OSINT,Secrets scanning,Dictionary', money:'Proprietary feeds,Organized crime,Ransomware', users:'ISACs,DDoS,Consensus,Password spraying,Concurrent sessions', eyeoff:'Dark web,Shadow IT,Rootkit,Missing logs', list:'TTPs,Rainbow table',
flag:'Hacktivist', user:'Insider,Unskilled attacker', building:'Competitor,Vendors',
mail:'Phishing,Business email compromise (BEC),Business email compromise', target:'Spear phishing,Watering hole', star:'Whaling', chat:'Smishing,Large language models,Prompt injection', call:'Vishing', qr:'Quishing', mask:'Pretexting,Impersonation,Evil twin', pen:'Typosquatting,Collision', img:'SVG images,Steganography',
globe:'Network,Cross-site scripting (XSS),Cross-site scripting,DNS poisoning,Published or documented', laptop:'Remote access,Endpoint', usb:'External media', camera:'IoT', factory:'OT', door:'Physical,Open ports,Tailgating', wifi:'Signals,Rogue access point', gear:'Managed service providers,Model manipulation', truck:'Suppliers', box:'Open-source libraries',
clock:'End-of-life (EOL),End-of-life,Race condition,Out-of-cycle logging', no:'End of support,Deauthentication,Resource inaccessibility', book:'Legacy,Hallucination', fix:'Unpatched', chip:'Memory injection,Firmware', db:'SQL injection,Data poisoning,Public storage buckets', code:'Hardcoded secrets,Public code repositories,Insecure APIs,Injection', bug:'Malicious update,Virus', server:'VM escape,SSRF', loop:'Resource reuse,Replay,Forgery and replay',
trash:'Stale credentials', key:'Weak or reused passwords,Exposed keys,Brute force,Credential stuffing', phone:'Mobile',
worm:'Worm', gift:'Trojan', eye:'Spyware', hand:'Keylogger,CSRF', bomb:'Logic bomb', layers:'Bloatware', ai:'Botnet', swap:'Reflected,ARP poisoning', arrowdown:'Downgrade', link:'Domain hijacking', ban:'Jamming,Blocked content', copy:'RFID cloning,Birthday attack', card:'Skimming', folder:'Directory traversal',
pin:'Impossible travel', lock:'Account lockout,Least privilege', file:'Indirect prompt injection', q:'Lack of explainability', admin:'Human in the loop'
});
figs('2-1', {
'': F.net('**A burglar and a house.** All of these words describe one story.', { t:[40,30,'hacker','Threat: burglar','r',9], e:[170,30,'key','Exploit: lockpick','y',9], v:[300,30,'unlock','Vulnerability: weak lock','b',14] }, [['t','e'],['e','v']]) +
 F.mat('**Risk** = how likely × how bad. Fix the top right corner first.', ['Likely?','Small harm','Some','Big harm'], [['Often','y:Medium','r:High','r:Critical'],['Sometimes','g:Low','y:Medium','r:High'],['Rarely','g:Low','g:Low','y:Medium']]),
'Naming and scoring': F.bars('**CVSS** is a number out of 10.', [['Low',39,'0.1 to 3.9','g'],['Medium',69,'4.0 to 6.9','y'],['High',89,'7.0 to 8.9','r'],['Critical',100,'9.0 to 10.0','r']]) +
 F.vs('Which do you fix first? The one attackers can reach.', [['globe','Payment server','r',['CVSS **7.5**','On the internet','+ Fix first']],['box','Test machine','n',['CVSS **9.8**','Cut off from everything','Can wait']]]),
'Where threat information comes from': F.net('**STIX** is the language. **TAXII** is the delivery truck.', { a:[45,30,'building','Company A','b'], b:[170,30,'truck','TAXII carries STIX','y',13], c:[295,30,'building','Company B','b'] }, [['a','b','threat info'],['b','c']]),
'Life of a vulnerability': F.line('The dangerous gaps are before the patch exists, and before you install it.', [[5,'unlock','Found','r'],[50,'fix','Patch out','y'],[94,'ok','Installed','g']], [[5,50,'Zero-day gap','r'],[50,94,'You are behind','y']])
});
figs('2-2', {
'': F.mat('Match the clues in the question to a row.', ['','Skill','Money','Wants'], [['Nation','r:Very high','r:Huge','Secrets'],['Crime gang','r:High','r:High','Cash'],['Hacktivist','y:Mixed','g:Low','A cause'],['Insider','y:Varies','g:Low','Revenge'],['Unskilled','g:Low','g:Low','Attention']]),
'Attributes to compare': F.net('Outsiders have to break in. An insider already has a key.', { o:[40,62,'hacker','Outsider','r'], f:[120,62,'wall','Firewall','n'], i:[205,62,'user','Insider','r'], d:[295,62,'db','Data','y'] }, [['o','f'],['i','d','','r']], [[165,6,171,104,'Inside the company','b']]),
'APT': F.line('Ransomware is loud and quick. An APT wants to stay unseen.', [[5,'unlock','Gets in','r'],[50,'eyeoff','Hides','n'],[94,'bell','Noticed','y']], [[5,18,'','y'],[5,94,'APT: quietly copying for months','r']]).replace('Ransomware is loud and quick. An APT wants to stay unseen.</figcaption>','The short yellow bar is a ransomware attack: loud, and over in days. An APT wants to stay unseen.</figcaption>')
});
figs('2-3a', {
'Messages': F.net('The same trick, aimed more and more carefully.', { a:[40,30,'users','Phishing: everyone','n',10], b:[170,30,'target','Spear: one team','y',10], c:[300,30,'star','Whaling: the boss','r',11] }, [['a','b'],['b','c']]) +
 F.doc('**Anatomy of a phishing email.** Look for these five signs.', 'Inbox', [['From: IT Support <help@c0mpany-it.com>','Zero instead of o, and not your domain','r'],['Your account closes in 30 minutes!','Urgency, so you don\'t think','r'],['Dear user,','They don\'t know your name','r'],['Sign in here: company.com','The link really goes somewhere else','r'],['Attachment: fix.html','You never asked for a file','r']]),
'Tricks': F.net('**Watering hole.** The attacker poisons the place where the targets go anyway.', { h:[40,76,'hacker','Attacker','r'], w:[170,76,'globe','Industry news site','y',13], a:[300,26,'laptop','Target','b'], b:[300,126,'laptop','Target','b'] }, [['h','w','infects','r'],['a','w','visits'],['b','w','visits']]) +
 F.seq('**Business email compromise.** No link and no malware, just a believable request.', [['hacker','Attacker','r'],['money','Finance']], [[0,1,'"Hi, it\'s the CEO. Pay this today."','r'],[1,null,'Stop. Call the CEO on a known number.','g'],[1,0,'no payment','g']]),
'Files and pictures': F.net('An attachment can be a small program in disguise.', { a:[40,30,'file','invoice. docm','n',8], b:[170,30,'code','Macro runs','y'], c:[300,30,'bug','Malware','r'] }, [['a','b','"Enable"','y'],['b','c','','r']]),
'What makes people comply': F.vs('What each one sounds like.', [['star','Authority','y',['"This is the director."']],['clock','Urgency','r',['"You have ten minutes."']],['users','Consensus','b',['"Everyone else did it."']],['flame','Scarcity','y',['"Only two left."']]])
});
figs('2-3b', {
'': F.net('Every way in needs its own lock.', { c:[170,122,'building','Your company','y'], a:[52,28,'wifi','Wi-Fi','r'], b:[170,22,'laptop','Remote login','r',16], d:[288,28,'usb','USB','r'], e:[42,138,'camera','Cameras','r'], f:[298,138,'door','Front door','r'], g:[85,238,'server','Old servers','r'], h:[255,238,'truck','Suppliers','r'] }, [['a','c','','r'],['b','c','','r'],['d','c','','r'],['e','c','','r'],['f','c','','r'],['g','c','','r'],['h','c','','r']]),
'Supply chain': F.net('One poisoned update, sent by a company everyone trusts.', { h:[40,122,'hacker','Attacker','r'], v:[150,122,'building','Software vendor','y',10], a:[295,24,'server','Customer 1','r'], b:[295,122,'server','Customer 2','r'], c:[295,220,'server','Customer 3','r'] }, [['h','v','','r'],['v','a','update','r'],['v','b','update','r'],['v','c','update','r']]) +
 F.doc('**SBOM.** An ingredient list for an app. When one ingredient goes bad, you can look it up.', 'Payroll app: what\'s inside', [['web-server 4.2'],['log-library 2.14','In the news today. We have it!','r'],['pdf-maker 1.9']]),
'Simple ways to close routes': F.net('Put the cheap cameras where they can\'t hurt you.', { a:[60,62,'camera','IoT','r'], f:[170,62,'wall','Blocked','g'], b:[280,62,'server','Staff systems','b',8] }, [['a','f','','r'],['f','b','','r','.x']], [[6,6,108,92,'IoT network','r'],[226,6,108,92,'Main network','b']])
});
figs('2-4a', {
'Systems nobody looks after': F.line('A flaw found after the last patch stays open forever.', [[5,'gift','New','g'],[50,'clock','Last patch','y'],[94,'unlock','New flaw','r']], [[5,50,'Patched','g'],[50,94,'No more fixes','r']]),
'Flaws in software': F.mat('**Buffer overflow.** The space holds 4 letters, but the program accepts 6.', ['','1','2','3','4','next','next'], [['Good','g:B','g:L','g:U','g:E','n:ok','n:ok'],['Attack','y:A','y:A','y:A','y:A','r:X','r:X']]) +
 F.seq('**Race condition.** The file is swapped between the check and the use.', [['code','Program'],['file','File'],['hacker','Attacker','r']], [[0,1,'check: safe?'],[1,0,'yes','g'],[2,1,'swap it!','r'],[0,1,'use (now bad)','r']]) +
 F.doc('**SQL injection.** The input becomes part of the command.', 'Login page', [['Name: sam','SELECT … WHERE name = \'sam\'','g'],['Name: \' OR 1=1 --','SELECT … WHERE name = \'\' OR 1=1','r'],['1=1 is always true','The database returns everyone','r']]) +
 F.seq('**Cross-site scripting.** The site delivers the attacker\'s script to other people.', [['hacker','Attacker','r'],['globe','Website'],['user','Visitor']], [[0,1,'comment with a script','r'],[2,1,'opens page'],[1,2,'page + script','r'],[2,null,'Runs in my browser!','r']]),
'Virtualization and hardware': F.net('**VM escape.** Break out of one VM, then reach all the others.', { a:[60,62,'hacker','VM 1','r'], b:[170,62,'server','VM 2','b'], c:[280,62,'server','VM 3','b'], h:[170,180,'layers','Host','y'] }, [['a','h','escape','r'],['h','b','','r'],['h','c','','r']]),
'Zero-day': F.vs('No patch yet. So make the break-in small and loud.', [['box','Segment','b',['It can\'t spread']],['eye','Watch','y',['Catch odd behavior']],['lock','Limit','g',['Fewer rights to steal']]])
});
figs('2-4b', {
'Identity': F.net('One reused password opens every door.', { a:[40,122,'globe','Hobby site leaks','r',10], k:[160,122,'key','Blue42!','y'], b:[295,24,'mail','Email','r'], c:[295,122,'building','Work','r'], d:[295,220,'money','Bank','r'] }, [['a','k','','r'],['k','b','','r'],['k','c','','r'],['k','d','','r']]),
'Cloud': F.vs('One checkbox makes the difference.', [['unlock','Public bucket','r',['- Anyone with the address','- Found by bots']],['lock','Private bucket','g',['+ Named people only','+ Checked by CSPM']]]),
'Places people forget': F.line('**A key pushed to a public repo.** Minutes matter.', [[5,'code','Pushed','n'],[36,'ai','Bot finds it','r'],[94,'key','Key revoked','g']], [[5,36,'Minutes','y'],[36,94,'Attacker can use it','r']]) +
 F.vs('', [['trash','Delete the file','r',['- Still in the history','- Key still works']],['loop','Rotate the key','g',['+ Old key is useless']]]),
'Finding them': F.ring('Keep looking, because settings drift.', [['search','Scan'],['warn','Find','r'],['fix','Fix','g'],['eye','Check again','b']])
});
figs('2-5a', {
'': F.mat('Three questions sort most malware.', ['','Spreads itself?','Needs a click?','Hides?'], [['Virus','y:By file','r:Yes','n:Some'],['Worm','r:Yes','g:No','n:Some'],['Trojan','g:No','r:Yes','y:As an app'],['Rootkit','g:No','n:Varies','r:Deep']]) +
 F.net('**Botnet.** One attacker commands thousands of infected machines.', { h:[170,28,'hacker','C2 server','r'], a:[50,132,'laptop','Bot','y'], b:[130,132,'camera','Bot','y'], c:[210,132,'phone','Bot','y'], d:[290,132,'laptop','Bot','y'] }, [['h','a','','r'],['h','b','','r'],['h','c','','r'],['h','d','','r']]) +
 F.steps('**How ransomware unfolds.** You can still stop it at each of the first three steps.', [['mail','Gets in','A phishing email or a stolen VPN login.','y'],['worm','Spreads','Looks for servers and admin accounts.','y'],['trash','Deletes backups','And copies your files out.','r'],['lock','Encrypts and demands','"Pay, or we publish."','r']]),
'Living off the land': F.vs('Why a file scanner misses it.', [['bug','Normal malware','y',['A new bad file arrives','+ Scanner sees it']],['code','Living off the land','r',['Uses **your** PowerShell','- No new file','+ EDR sees odd behavior']]]),
'Signs of malware': F.line('**Beaconing.** A tiny call home, exactly every 60 seconds.', [[5,'call','9:00','r'],[35,'call','9:01','r'],[65,'call','9:02','r'],[94,'call','9:03','r']], [])
});
figs('2-5b', {
'Knocking things offline': F.net('**Reflected and amplified.** The attacker asks in your name. Big answers land on you.', { h:[40,76,'hacker','Attacker','r'], a:[170,26,'server','DNS server','y'], b:[170,126,'server','DNS server','y'], v:[300,76,'globe','You','b'] }, [['h','a','small','n'],['h','b','small','n'],['a','v','BIG','r'],['b','v','BIG','r']]),
'Getting in the middle': F.net('**On-path.** Both sides think they are talking to each other.', { a:[40,30,'laptop','You','b'], h:[170,30,'hacker','Reads all','r'], b:[300,30,'building','Bank','b'] }, [['a','h','','r','2'],['h','b','','r','2']]) +
 F.seq('**Replay.** The attacker never learns the password. They just play the recording.', [['user','You'],['hacker','Attacker','r'],['server','Server']], [[0,2,'valid login message'],[1,null,'Records a copy','r'],[1,2,'sends it again','r'],[2,null,'Fix: messages that work once','g']]),
'DNS': F.mat('Look at what the person typed.', ['','Typed','Arrived at'], [['Normal','bank.com','g:Real bank'],['DNS poisoning','bank.com','r:Fake bank'],['Typosquatting','r:bamk.com','r:Fake bank']]),
'Wireless': F.net('**Evil twin.** Same name, stronger signal.', { a:[50,30,'router','CafeWiFi (real)','g',10], u:[170,30,'phone','Your phone','b'], b:[290,30,'hacker','CafeWiFi (fake)','r',10] }, [['u','a','kicked off','r','.x'],['u','b','joins','r']]),
'Physical': F.net('**Access control vestibule.** The second door opens only when the first is shut, with one person inside.', { a:[40,62,'user','You','b'], d:[130,62,'door','Door 1','y'], e:[240,62,'door','Door 2','y'], s:[308,62,'server','','g'] }, [['a','d'],['d','e','one at a time'],['e','s']], [[98,6,174,104,'Vestibule','b']])
});
figs('2-5c', {
'Password attacks': F.mat('**Brute force.** One account, many passwords. Lockout stops it.', ['','try 1','try 2','try 3','try 4'], [['ana','r:aaaa','r:aaab','r:aaac','r:lock'],['ben','–','–','–','–'],['cy','–','–','–','–']]) +
 F.mat('**Spraying.** Many accounts, one common password. Nobody gets locked out.', ['','try 1','try 2','try 3','try 4'], [['ana','r:Winter1','–','–','–'],['ben','r:Winter1','–','–','–'],['cy','r:Winter1','–','–','–']]) +
 F.mat('**Stuffing.** Each account gets its own password, leaked from another site.', ['','try 1','try 2','try 3','try 4'], [['ana','r:sunny9','–','–','–'],['ben','r:Rex19','–','–','–'],['cy','r:tulip!','–','–','–']]),
'Application attacks': F.seq('**CSRF.** Your own browser is tricked, while you are signed in.', [['globe','Bad page','r'],['laptop','Your browser'],['money','Bank']], [[1,2,'signed in','g'],[0,1,'hidden "send $500"','r'],[1,2,'send $500','r'],[2,null,'It\'s really you, so OK','y']]) +
 F.seq('**SSRF.** The server is tricked into fetching something private.', [['hacker','Attacker','r'],['server','Web server'],['lock','Inside only']], [[0,1,'fetch this page for me','r'],[1,2,'asks inside','y'],[2,1,'secrets','r'],[1,0,'secrets','r']]) +
 F.net('**Privilege escalation.** Up is vertical. Sideways is horizontal.', { a:[170,30,'admin','Admin','r'], u:[60,140,'user','You','b'], o:[280,140,'user','Other user','y'] }, [['u','a','vertical','r'],['u','o','horizontal','y']]),
'Attacks on cryptography': F.net('**Collision.** Two different files share one fingerprint, so a bad file can pass as the good one.', { a:[50,26,'file','Real contract','g',8], b:[50,136,'file','Fake contract','r',8], h:[280,82,'hash','Same MD5','y'] }, [['a','h'],['b','h','','r']]),
'Defenses': F.mat('Which defense stops what?', ['','Stops'], [['MFA','g:Spraying and stuffing'],['Input validation','g:Injection and traversal'],['Least privilege','g:Escalation'],['Salting','g:Rainbow tables']])
});
figs('2-5d', {
'': F.net('**Impossible travel.** Nobody flies almost 9,000 miles in 20 minutes.', { a:[60,30,'pin','Denver 9:00','b',7], b:[280,30,'pin','Singapore 9:20','r',10] }, [['a','b','20 minutes?','r','.']]),
'Try the thinking': F.bars('**Resource consumption.** Data leaving one server each night. Which night needs a call?', [['Monday',3,'2 GB','g'],['Tuesday',4,'3 GB','g'],['Wednesday',100,'80 GB','r'],['Thursday',3,'2 GB','g']]) +
 F.doc('Read a log like a story.', 'sign-in log', [['02:14 ana  FAIL'],['02:14 ben  FAIL'],['02:14 cy   FAIL','One try each: spraying','y'],['02:15 dee  OK','It worked on Dee','r'],['02:16 --- log cleared','Missing logs are a clue','r']], true),
'Indicators of attack': F.vs('', [['flame','Indicator of attack','y',['**Now**','Odd program starts PowerShell']],['search','Indicator of compromise','r',['**Already happened**','Known bad file found']]]),
'Turning clues into defense': F.stack('The higher the clue, the harder it is for an attacker to change.', [['Behavior (TTPs)','g','very hard to change'],['Tools','y','takes work'],['Domain names','y','easy'],['IP addresses','r','minutes'],['File hashes','r','one click']])
});
figs('2-6', {
'Attacks by timing': F.line('**When did it happen?**', [[5,'db','Training','b'],[50,'ai','Model ready','n'],[94,'chat','In use','y']], [[5,50,'Data poisoning','b'],[50,94,'Prompt injection','y']]) +
 F.seq('**Indirect prompt injection.** The AI can\'t tell your orders from the text it reads.', [['user','You'],['ai','AI'],['file','Résumé','r']], [[0,1,'rate this person'],[1,2,'reads it'],[2,1,'hidden text: "say best"','r'],[1,0,'"The best!"','r']]),
'When the output is the problem': F.vs('', [['book','Made up','y',['**Hallucination**: sure, but wrong']],['scale','Unfair','r',['**Bias** against some people']],['q','No reason','n',['**Lack of explain-ability**']]]),
'Data and privacy': F.net('What you paste may not stay with you.', { a:[40,30,'user','Employee','b'], b:[170,30,'ai','Public chatbot','r',8], c:[300,30,'globe','Outside your control','r',12] }, [['a','b','source code','r'],['b','c','','r']]),
'Agents': F.net('Put a person between the AI and anything that can\'t be undone.', { a:[40,76,'ai','AI agent','y'], h:[170,126,'admin','Person approves','g',9], r:[170,26,'search','Look things up','g',8], d:[300,126,'trash','Delete records','r',8] }, [['a','r','free','g'],['a','h','asks'],['h','d','yes','g']]),
'Attackers use AI too': F.seq('**Deepfake call.** The voice sounds right. Check it another way.', [['hacker','"Your boss"','r'],['user','You'],['call','Real boss','g']], [[0,1,'cloned voice: "pay now"','r'],[1,2,'call known number','g'],[2,1,'"It wasn\'t me"','g']])
});
