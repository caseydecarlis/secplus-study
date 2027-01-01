// Diagrams for Program Management.
icons({
flag:'Policy,Risk appetite,Cyber Kill Chain', fix:'Mitigate', scale:'Standard,Qualitative,Jurisdiction,Regulatory,Conflict of interest', layers:'Baseline', list:'Procedure,Risk register', chat:'Guideline,Questionnaires', book:'Runbook or playbook,MITRE ATT&CK',
pen:'Acceptable use (AUP),Attestation and acknowledgment,NDA', shield:'Information security policy,Defensive (blue)', phone:'BYOD', bell:'Incident response,Key risk indicator,After an incident', building:'Business continuity,MSA,External reporting', server:'Disaster recovery', gear:'Change management', code:'Software development life cycle (SDLC)',
chart:'Quantitative,Internal reporting', money:'SLE,ALE,Transfer', cal:'ARO,Recurring', ban:'Avoid', ok:'Accept,Due care', target:'Risk tolerance,Role-based,Right-to-audit clause', warn:'Inherent risk,Risky', arrowdown:'Residual risk',
mail:'RFP', search:'Due diligence,Passive,Internal monitoring', link:'Supply chain analysis', lock:'Vendor lock-in', clock:'SLA', deal:'MOU,MOA,BPA', clip:'SOW or WO,Data inventory',
eye:'External monitoring,Unknown environment', loop:'Automation', user:'Data subject,New hire', trash:'Right to be forgotten', badge:'Internal', users:'External,Integrated (purple)', unlock:'Known environment', eyeoff:'Partially known',
hacker:'Offensive (red)', door:'Physical', bolt:'Active', star:'Diamond Model', key:'Passwords', usb:'Removable media', mask:'Social engineering', globe:'Remote and hybrid work', ai:'AI', pin:'Unexpected', hand:'Unintentional'
});
TERMIC['operational security'] = 'eyeoff'; TERMIC['insider threat'] = 'user';
figs('5-1', {
'': F.stack('From broad to exact. Passwords as the example.', [['Policy','b','"Accounts must be protected."'],['Standard','b','"At least 15 characters."'],['Procedure','y','"1. Open Settings. 2. …"'],['Guideline','g','"Try a passphrase." (optional)']]),
'Policies to know': F.vs('A fire destroys the server room.', [['building','Business continuity','y',['Take orders on paper','Keep **working**']],['server','Disaster recovery','b',['Start servers elsewhere','Bring **IT** back']]]),
'Who decides': F.net('**Centralized.** One group decides for all.', { h:[170,28,'building','Head office','y'], a:[60,128,'pin','Denver','n'], b:[170,128,'pin','Dallas','n'], c:[280,128,'pin','Boston','n'] }, [['h','a'],['h','b','rules'],['h','c']]) +
 F.net('**Decentralized.** Each office makes its own rules.', { a:[60,30,'pin','Denver: own rules','y',11], b:[170,30,'pin','Dallas: own rules','y',11], c:[280,30,'pin','Boston: own rules','y',11] }, [])
});
figs('5-2', {
'The steps': F.ring('Risk work never ends.', [['search','Identify'],['scale','Assess'],['chart','Analyze'],['fix','Treat','g'],['eye','Monitor','b']], 'Risk'),
'Analysis': F.vs('The same risk, described two ways.', [['chat','Qualitative','y',['"Flood risk is **high**"','+ Quick','- An opinion']],['money','Quantitative','b',['"**$1,000** a year"','+ Easy to compare','- Needs real data']]]),
'The math': F.net('A flood would ruin half of a $20,000 server.', { a:[40,30,'server','Value $20,000','n',8], b:[170,30,'water','Half is lost: 0.5','b',10], c:[300,30,'money','SLE $10,000','r',8] }, [['a','b','×','n','-'],['b','c','=','n']]) +
 F.net('It happens once in ten years, so spread the cost over ten years.', { a:[40,30,'money','SLE $10,000','r',8], b:[170,30,'cal','ARO 0.1 a year','b',8], c:[300,30,'money','ALE $1,000 a year','y',10] }, [['a','b','×','n','-'],['b','c','=','n']]) +
 F.bars('Is the fix worth it? Not at this price.', [['Expected loss per year',20,'$1,000','y'],['Cost of the fix per year',100,'$5,000','r']]),
'Treating risk': F.vs('You own a car, and it might crash.', [['fix','Mitigate','g',['Good brakes']],['money','Transfer','b',['Buy insurance']],['ban','Avoid','r',['Don\'t drive']],['ok','Accept','y',['Drive, and live with it']]]),
'Words leaders use': F.bars('Controls lower the risk, but never to zero.', [['Inherent: before controls',90,'High','r'],['Residual: after controls',25,'Low','g']]),
'Business impact analysis': F.mat('What has to come back first?', ['System','RTO','RPO'], [['Online shop','r:1 hour','r:5 minutes'],['Email','y:8 hours','y:4 hours'],['Training site','g:5 days','g:1 day']])
});
figs('5-3', {
'Choosing one': F.net('Your supplier has suppliers too.', { a:[36,30,'building','You','b'], b:[125,30,'deal','Payroll company','y',8], c:[214,30,'cloud','Their cloud','y',6], d:[303,30,'hacker','Weakest link','r',8] }, [['a','b'],['b','c'],['c','d','','r']]),
'Agreements': F.mat('Find the clue, name the document.', ['Clue','Document'], [['99.9% uptime, or we pay','b:SLA'],['"We intend to work together"','y:MOU'],['"Each side will do this"','y:MOA'],['Terms for every future job','b:MSA'],['This job, this date, this price','g:SOW'],['"Tell nobody"','r:NDA'],['Partners split the profit','n:BPA']]) +
 F.rings('One **MSA** covers many jobs, each with its own **SOW**.', [['MSA: terms for all the work','b'],['SOW 1: new website.   SOW 2: new app.','y']]),
'After signing': F.ring('From first look to last goodbye. At the end, take back access and data.', [['search','Check'],['pen','Sign','b'],['eye','Monitor','b'],['no','End','r']], 'One supplier')
});
figs('5-4', {
'Showing it': F.vs('Two words the exam likes to swap.', [['search','Due diligence','b',['**Look** before you act','Checking a supplier\'s past']],['ok','Due care','g',['**Act** sensibly every day','Patching on time']]]),
'What happens if you don\'t': F.net('One breach, five kinds of harm.', { c:[170,92,'warn','Broke the rules','r',9], a:[45,28,'money','Fine','y'], b:[295,28,'ban','Sanctions','y'], d:[45,160,'badge','License lost','y'], e:[170,202,'chat','Reputation','y'], f:[295,160,'deal','Contracts end','y',9] }, [['c','a'],['c','b'],['c','d'],['c','e'],['c','f']]),
'Privacy': F.net('Who is who under GDPR.', { s:[40,30,'user','Subject: the person','n',12], c:[170,30,'building','Controller: decides why','b',13], p:[300,30,'server','Processor: does the work','y',10] }, [['s','c','data'],['c','p','orders']]) +
 F.line('**72 hours.** The clock starts when you find out.', [[5,'bell','Found','r'],[94,'sign','Tell regulator','g']], [[5,94,'72 hours under GDPR','y']]) +
 F.vs('Spot the rule from the data.', [['heart','HIPAA','r',['US health records']],['card','PCI DSS','b',['Card payments','Not a law']],['chart','SOX','y',['US public company finances']],['building','GLBA','g',['US banks']]]),
'Legal duties': F.net('Two orders clash. The legal hold wins.', { a:[45,76,'mail','"Erase my data"','y',9], b:[170,76,'q','Legal hold?','n'], c:[300,26,'lock','Yes: keep it','r',8], d:[300,126,'trash','No: erase it','g',8] }, [['a','b'],['b','c','','r'],['b','d','','g']])
});
figs('5-5', {
'Audits': F.steps('How an audit runs.', [['target','Agree the scope','What is in, and what is out.','n'],['chat','Gather evidence','Interview, observe, read, test samples.','b'],['chart','Compare with the rules','A gap analysis shows what\'s missing.','y'],['pen','Attest','A signed statement of the result.','g']]),
'Penetration tests': F.bars('How much does the tester know at the start?', [['Known environment',100,'Everything','g'],['Partially known',50,'Some','y'],['Unknown environment',3,'Nothing','r']]) +
 F.net('**Pivoting.** The first machine becomes a stepping stone.', { a:[40,30,'hacker','Tester','r'], b:[170,30,'globe','Web server','y'], c:[300,30,'db','Inside database','b',8] }, [['a','b','1','r'],['b','c','2','r']]),
'Reconnaissance': F.vs('Does the target have any way to notice?', [['eye','Passive','g',['Reads job ads','Reads public records','**They can\'t tell**']],['bolt','Active','r',['Scans ports','Calls the front desk','**They might notice**']]]),
'Models of attack': F.steps('**Cyber Kill Chain.** Break any link and the attack stops.', [['search','1. Reconnaissance','Finds staff names online.','n'],['fix','2. Weaponization','Builds a bad document.','n'],['mail','3. Delivery','Emails it.','y'],['unlock','4. Exploitation','Someone opens it.','y'],['bug','5. Installation','Malware settles in.','r'],['call','6. Command and control','It calls home for orders.','r'],['db','7. Actions on objectives','Steals the data.','r']]) +
 F.net('**Diamond Model.** Know one corner, then look for the others.', { a:[170,28,'hacker','Adversary: who','r',16], c:[45,122,'code','Capability: malware','y',11], i:[295,122,'server','Infrastructure: servers','y',15], v:[170,216,'building','Victim: you','b',12] }, [['a','c','','n','-'],['a','i','','n','-'],['c','v','','n','-'],['i','v','','n','-']]) +
 F.mat('**ATT&CK** is a grid. Columns are goals, and boxes are ways to reach them. Green means you would notice, yellow means maybe, and red means you wouldn\'t.', ['Get in','Stay in','Move around','Steal'], [['Phishing','g:New account','r:Remote desktop','g:Upload'],['Stolen login','y:Startup task','g:Shared drive','r:Via DNS']]).replace(/<th scope="row">(Phishing|Stolen login)<\/th>/g, (m, t) => `<td class="${t === 'Phishing' ? 'g' : 'y'}">${t}</td>`).replace('fm w', 'fm')
});
figs('5-6', {
'': F.net('The last filter is a person who knows what to do.', { a:[40,30,'mail','100 bad emails','r',8], b:[170,30,'wall','Filter stops 99','g',10], c:[300,30,'user','One gets to you','y',10] }, [['a','b','','r'],['b','c','1','r']]),
'Kinds of training': F.line('Training repeats all year.', [[5,'user','First day','b'],[36,'mail','Fake phish','y'],[66,'book','Refresher','b'],[94,'mail','Fake phish','y']], []),
'Topics': F.steps('**A suspicious message?** Do this every time.', [['hand','Stop','Don\'t click, reply or open anything.','r'],['search','Check','Call the sender on a number you already know.','y'],['flag','Report','Use the report button. Don\'t delete it.','g']]),
'Measuring it': F.bars('**Good news.** Fewer people click, and more people tell you.', [['Clicked, January',30,'30%','r'],['Clicked, June',8,'8%','g'],['Reported, January',12,'12%','r'],['Reported, June',61,'61%','g']]),
'If someone clicks': F.vs('What the reaction teaches everyone else.', [['no','Blame','r',['- People hide it','- You find out in weeks']],['heart','Thanks for telling us','g',['+ Reported in minutes','+ Damage stays small']]])
});
