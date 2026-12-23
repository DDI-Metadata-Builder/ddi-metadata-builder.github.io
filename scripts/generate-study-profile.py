#!/usr/bin/env python3
"""Build the Studio Simple Study profile; cardinality stays in generated XSD metadata."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
NS='ddi:codebook:2_6'
SCHEMA=json.loads((ROOT/'assets/ddi-codebook-2.6-schema.json').read_text())
LANG=['xml:lang']
AGENT=['affiliation','abbr','agentIdentifier','typeOfAgentIdentifier','isPersistentIdentifier','agentType']
VOCAB=['vocab','vocabURI','vocabInstanceURI','vocabInstanceCodeTerm']
rows=[]
def add(parent, definitions):
 for name,label,req,widget,attrs in definitions:
  rows.append(dict(path='/codeBook/stdyDscr/'+parent+'/'+name,label=label,requirement=req,widget=widget,selectedAttributes=LANG+attrs,repeatability='from-schema',visibility='expandable' if req=='MAY' else 'default'))
add('citation/titlStmt', [('titl','Study title','MUST','text',[]),('subTitl','Subtitle','MAY','text',[]),('altTitl','Alternative title','MAY','text',[]),('parTitl','Parallel title','MAY','text',[]),('IDNo','Study identifier','SHOULD','text',['agency'])])
add('citation/rspStmt',[('AuthEnty','Creator / principal investigator','SHOULD','agent',AGENT),('othId','Other contributor','MAY','agent',AGENT+['role','type'])])
add('citation/prodStmt',[(n,l,r,w,a) for n,l,r,w,a in [('producer','Producer','SHOULD','agent',AGENT),('prodDate','Production date','MAY','date',['date']),('prodPlac','Production place','MAY','text',[]),('fundAg','Funding agency','MAY','agent',AGENT),('grantNo','Grant number','MAY','text',['agency','role']),('copyright','Copyright','MAY','multiline',[])]])
add('citation/distStmt',[('distrbtr','Distributor / publisher','SHOULD','agent',AGENT),('contact','Contact person','SHOULD','agent',[x for x in AGENT if x!='abbr']+['email']),('depositr','Depositor','MAY','agent',AGENT),('depDate','Deposit date','MAY','date',['date']),('distDate','Distribution / publication date','SHOULD','date',['date'])])
add('citation/serStmt',[('serName','Series name','MAY','text',[]),('serInfo','Series description','MAY','multiline',[])])
add('citation/verStmt',[('version','Study version','SHOULD','text',['date','type'])])
add('citation',[('biblCit','Bibliographic citation','SHOULD','multiline',[]),('holdings','Study landing page','SHOULD','holdings',['URI'])])
add('stdyInfo/subject',[('keyword','Keyword','SHOULD','vocabulary',VOCAB),('topcClas','Topic classification','SHOULD','vocabulary',VOCAB)])
add('stdyInfo',[('abstract','Abstract','SHOULD','multiline',[])])
add('stdyInfo/sumDscr',[('timePrd','Time period covered','SHOULD','period',['event','date']),('collDate','Data collection period','SHOULD','period',['event','date']),('nation','Country','SHOULD','text',['abbr']),('geogCover','Geographic coverage','SHOULD','multiline',[]),('geogUnit','Geographic unit','MAY','text',[]),('anlyUnit','Unit of analysis','SHOULD','concept',[]),('universe','Universe / population','SHOULD','multiline',['clusion']),('dataKind','Kind of data','SHOULD','concept',[])])
add('method/dataColl',[('timeMeth','Time method','SHOULD','concept',[]),('dataCollector','Data collector','MAY','agent',AGENT),('sampProc','Sampling procedure','SHOULD','concept',[]),('collMode','Mode of collection','SHOULD','concept',[])])
add('method/dataColl/sources',[('dataSrc','Data sources','SHOULD','multiline',[])])
add('dataAccs',[('typeOfAccess','Type of access','SHOULD','access',VOCAB),('license','Licence','SHOULD','multiline',['URI','type','scope']),('notes','Additional access notes','MAY','multiline',['type','subject','level'])])
add('dataAccs/useStmt',[('restrctn','Access restrictions','SHOULD','multiline',[]),('citReq','Citation requirements','MAY','multiline',[]),('conditions','Conditions of use','SHOULD','multiline',[])])
add('othrStdyMat',[('relPubl','Related publication','SHOULD','related',[]),('relStdy','Related study','MAY','related',[]),('relMat','Related material','MAY','related',[])])
rows.append(dict(path='/codeBook/stdyDscr/notes',label='Study notes',requirement='MAY',widget='multiline',selectedAttributes=LANG+['type','subject','level'],repeatability='from-schema',visibility='expandable'))
usage={'titl':[100,29],'subTitl':[.9,18],'altTitl':[.7,17],'parTitl':[12,6],'IDNo':[100,29],'AuthEnty':[100,29],'othId':[10,16],'producer':[49.9,24],'prodDate':[41.1,22],'prodPlac':[48.5,20],'fundAg':[4.4,3],'grantNo':[6.3,21],'copyright':[12.2,4],'distrbtr':[96.2,28],'contact':[73.2,23],'depositr':[64.5,23],'depDate':[69.1,22],'distDate':[92.5,28],'serName':[3.3,17],'serInfo':[1.7,16],'version':[91.8,27],'biblCit':[73.6,23],'holdings':[59.8,22],'abstract':[100,29],'keyword':[84.4,27],'topcClas':[30.1,24],'timePrd':[34.8,21],'collDate':[56.8,25],'nation':[53.3,24],'geogCover':[55.4,22],'geogUnit':[13,15],'anlyUnit':[16.9,16],'universe':[15.4,16],'dataKind':[28.5,25],'timeMeth':[16.3,14],'dataCollector':[5.5,11],'sampProc':[19.9,17],'collMode':[21.6,17],'dataSrc':[1.2,16],'restrctn':[21.3,15],'citReq':[4.4,15],'conditions':[8.5,11],'notes':[78.4,24],'relPubl':[20.4,26],'relStdy':[.7,18],'relMat':[7.1,18]}
labels={'stdyDscr':'Study description','citation':'Study citation','titlStmt':'Title statement','rspStmt':'Responsibility statement','prodStmt':'Production statement','distStmt':'Distribution statement','serStmt':'Series information','verStmt':'Version statement','stdyInfo':'Study information','subject':'Subject information','sumDscr':'Summary description','method':'Methodology','dataColl':'Data collection','sources':'Data sources','dataAccs':'Data access and use','useStmt':'Use conditions','othrStdyMat':'Other study-related materials'}
def key(a):return '{http://www.w3.org/XML/1998/namespace}lang' if a=='xml:lang' else '{}'+a
def verify(path, attrs):
 parts=path.strip('/').split('/')
 for parent,child in zip(parts,parts[1:]):
  assert any(r.get('element')=='{'+NS+'}'+child for r in SCHEMA['elements']['{'+NS+'}'+parent]['children']),(path,parent,child)
 rules=SCHEMA['elements']['{'+NS+'}'+parts[-1]]['attributes']
 for a in attrs:assert any(r['name']==key(a) for r in rules),(path,a)
for r in rows:
 verify(r['path'],r['selectedAttributes'])
 name=r['path'].split('/')[-1];stat=usage.get(name,[None,None])
 r['group']=labels.get(r['path'].split('/')[3],'Study notes')
 r['evidence']={'sources':['User-selected Studio profile','Wenzig and Han (2024), Table 5 — statistics supplied in request'],'rationale':'Selected by the requested repository-oriented application profile.','empiricalUsage':{'aggregation':'element-name','recordPercentage':stat[0],'repositoryCount':stat[1],'repositoryTotal':29},'repositoryExamples':'Named in request; source files not supplied in workspace.'}
 preferred={'keyword':'ELSST','topcClas':'CESSDA Topic Classification','anlyUnit':'DDI Analysis Unit','timeMeth':'DDI Time Method','sampProc':'DDI Sampling Procedure','collMode':'DDI Mode of Collection','typeOfAccess':'COAR Access Rights'}
 if name in preferred:r['preferredVocabulary']=preferred[name]
assert len(rows)==49
profile={'id':'studio-study-simple-2.6','version':1,'namespace':NS,'fields':rows,'containerLabels':labels,'containerAttributes':{'serStmt':['URI','xml:lang']},'supportingAttributes':{'concept':LANG+VOCAB},'notes':['Statistics describe element names, not paths or attributes. Null usage means not reported.','Vocabulary attributes follow final local 2.6 XSD: vocabInstanceURI, vocabInstanceCodeTerm.','Legacy personalID/typeOfPersonalID are preserved on import, not generated or silently migrated.'],'references':{'schema':'ddi-c_2-6_2026-04-15/schemas/codebook.xsd','cessda':'https://cmv.cessda.eu/profiles/cdc/ddi-2.6/2.1.0/profile.html','empirical':'https://doi.org/10.29173/iq1116'}}
text=json.dumps(profile,ensure_ascii=False,indent=2)+'\n'
(ROOT/'assets/study-simple-profile.json').write_text(text)
(ROOT/'assets/study-simple-profile.js').write_text('/* Generated by scripts/generate-study-profile.py. */\nwindow.DdiStudySimpleProfile = '+text.rstrip()+';\n')
print('Verified and generated 49 principal fields.')
