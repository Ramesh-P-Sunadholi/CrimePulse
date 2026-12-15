-- CrimePulse full database setup: schema + seed data in one file.
-- For a FRESH, empty PostgreSQL database only. Run: psql "$DATABASE_URL" -f drizzle/setup/full-setup.sql

-- ===== 0000_absent_the_santerians.sql =====
CREATE TABLE "filing_documents" (
	"id" text PRIMARY KEY NOT NULL,
	"offence_id" text NOT NULL,
	"name" text NOT NULL,
	"purpose" text NOT NULL,
	"filing_route" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "offences" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"act" text NOT NULL,
	"section" text NOT NULL,
	"summary" text NOT NULL,
	"keywords" text DEFAULT '' NOT NULL,
	"punishment" text NOT NULL,
	"is_punishable" boolean DEFAULT true NOT NULL,
	"cognizable" boolean DEFAULT false NOT NULL,
	"bailable" boolean DEFAULT false NOT NULL,
	"court_can_consider" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
ALTER TABLE "filing_documents" ADD CONSTRAINT "filing_documents_offence_id_offences_id_fk" FOREIGN KEY ("offence_id") REFERENCES "public"."offences"("id") ON DELETE no action ON UPDATE no action;
--> statement-breakpoint
INSERT INTO "offences" ("id","title","act","section","summary","keywords","punishment","is_punishable","cognizable","bailable","court_can_consider") VALUES
('theft','Theft','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 303','Dishonestly taking movable property out of another person''s possession without consent.','theft,stole,stolen,steal,took,snatched,pickpocket,phone stolen,wallet,bag,shoplifting','Imprisonment up to 3 years, or fine, or both.',true,true,true,true),
('murder','Murder','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 103(1)','Causing death with intention, or with knowledge that the act is likely to cause death, in the cases set out in the Act.','murder,killed,kill,death,homicide,shot,stabbed,murdered','Death or imprisonment for life, and fine.',true,true,false,true),
('hurt','Voluntarily causing hurt','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 115(2)','Causing bodily pain, disease or infirmity to another person without grave provocation.','hurt,beat,beaten,slap,punch,assault,injured,fight,attacked,violence','Imprisonment up to 1 year, or fine up to Rs 10,000, or both.',true,false,true,true),
('cheating','Cheating','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 318(4)','Deceiving a person to dishonestly induce delivery of property or to make them do something they would not otherwise do.','cheat,cheated,fraud,scam,fake,money taken,deceived,online fraud,fraudulent','Imprisonment up to 7 years, and fine.',true,true,false,true),
('breach-of-trust','Criminal breach of trust','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 316(2)','Dishonest misappropriation or conversion of property that was entrusted to a person.','breach of trust,misappropriated,entrusted,embezzle,embezzlement,funds misused,employee took money','Imprisonment up to 5 years, or fine, or both.',true,true,false,true),
('intimidation','Criminal intimidation','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 351(2)','Threatening a person with injury to body, reputation or property to cause alarm or make them act against their will.','threat,threatened,intimidation,blackmail,threatening messages,warn,kill you','Imprisonment up to 2 years, or fine, or both.',true,true,true,true),
('defamation','Defamation','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 356(2)','Making or publishing imputations about a person intending to harm, or knowing it will harm, their reputation.','defamation,defame,false statement,reputation,insult,social media post,slander,libel','Simple imprisonment up to 2 years, or fine, or both.',true,false,true,true),
('cruelty-by-husband','Cruelty by husband or relatives','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 85','Subjecting a woman to cruelty by her husband or his relatives, including harassment linked to dowry.','dowry harassment,husband harassment,cruelty,in-laws,domestic cruelty,husband beats wife,498a','Imprisonment up to 3 years and fine.',true,true,false,true),
('assault-on-woman','Assault on woman to outrage modesty','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 74','Assaulting or using criminal force on a woman intending to outrage, or knowing it is likely to outrage, her modesty.','molest,modesty,harass woman,touched,eve teasing,woman assaulted','Imprisonment from 1 to 5 years, and fine.',true,true,false,true),
('dowry-death','Dowry death','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 80','Death of a woman within seven years of marriage in unnatural circumstances, where dowry harassment or demand is linked to the death.','dowry death,dowry,bride burning,married woman died,dowry demand','Imprisonment not less than 7 years, which may extend to life imprisonment.',true,true,false,true),
('hacking','Computer-related offences (hacking)','Information Technology Act, 2000','Section 66','Dishonestly or fraudulently doing an act covered by Section 43, such as unauthorised access, deletion or damage to a computer system.','hacking,hacked,account hacked,unauthorised access,password stolen,computer virus,data theft,phishing','Imprisonment up to 3 years, or fine up to Rs 5 lakh, or both.',true,true,true,true),
('obscene-electronic','Publishing obscene material electronically','Information Technology Act, 2000','Section 67','Publishing or transmitting obscene material in electronic form.','obscene,morphed photo,sending nude,explicit message,obscene video,obscene whatsapp','First conviction: imprisonment up to 3 years and fine up to Rs 5 lakh. Repeat offences attract higher terms.',true,true,false,true);
--> statement-breakpoint
INSERT INTO "filing_documents" ("id","offence_id","name","purpose","filing_route") VALUES
('theft-1','theft','Written complaint or FIR application','Records the incident and the property taken','Police station (FIR under BNSS Section 173)'),
('theft-2','theft','Proof of ownership or purchase','Establishes ownership and value of the stolen item','Attach to complaint'),
('theft-3','theft','Identity and address proof','Identifies the complainant','Attach to complaint'),
('murder-1','murder','FIR application','Reports the death and the suspects','Police station (FIR under BNSS Section 173)'),
('murder-2','murder','Post-mortem and medical reports','Establishes the cause of death','Obtained through police; copy for complainant'),
('murder-3','murder','List of eyewitnesses','Identifies people who saw the incident','Attach to FIR'),
('hurt-1','hurt','Written complaint','Describes the injury and the accused','Police station or magistrate (BNSS Section 223)'),
('hurt-2','hurt','Medical certificate','Proves the nature and extent of the injury','Government hospital or registered doctor'),
('hurt-3','hurt','Photographs of injuries','Provides visual evidence','Attach to complaint'),
('cheating-1','cheating','Written complaint with transaction details','Describes the deception and the loss','Police station or cybercrime.gov.in for online fraud'),
('cheating-2','cheating','Bank statements and receipts','Proves the money or property transferred','Attach to complaint'),
('cheating-3','cheating','Chats, emails or agreement copies','Shows the false representation made','Attach to complaint'),
('breach-of-trust-1','breach-of-trust','Written complaint','Describes the entrusted property and its misuse','Police station or magistrate'),
('breach-of-trust-2','breach-of-trust','Proof of entrustment (agreement, ledger, receipts)','Shows the property was entrusted to the accused','Attach to complaint'),
('breach-of-trust-3','breach-of-trust','Demand notice copy, if sent','Shows the accused refused to return property','Attach to complaint'),
('intimidation-1','intimidation','Written complaint with threat details','Records the threat and its date','Police station'),
('intimidation-2','intimidation','Screenshots or recordings of the threat','Preserves evidence of the threat','Attach to complaint'),
('intimidation-3','intimidation','List of witnesses who heard the threat','Identifies people who can confirm the threat','Attach to complaint'),
('defamation-1','defamation','Private complaint','Sets out the defamatory statement and the harm caused','Magistrate court (BNSS Section 223)'),
('defamation-2','defamation','Copies or screenshots of the statement','Proves publication','Attach to complaint'),
('defamation-3','defamation','Affidavit','Sworn statement supporting the complaint','Attach to complaint'),
('cruelty-by-husband-1','cruelty-by-husband','FIR or written complaint','Reports cruelty by husband or relatives','Police station (FIR under BNSS Section 173)'),
('cruelty-by-husband-2','cruelty-by-husband','Medical report','Documents any injuries','Government hospital'),
('cruelty-by-husband-3','cruelty-by-husband','Marriage certificate or proof of marriage','Establishes the marriage','Attach to complaint'),
('assault-on-woman-1','assault-on-woman','FIR application','Reports the assault','Police station (FIR under BNSS Section 173)'),
('assault-on-woman-2','assault-on-woman','Medical examination report','Records injuries and forensic details','Hospital or police-requested examination'),
('assault-on-woman-3','assault-on-woman','Statement before magistrate, if recorded','Records the victim''s account under BNSS procedure','Magistrate court'),
('dowry-death-1','dowry-death','FIR application','Reports the death and dowry demands','Police station (FIR under BNSS Section 173)'),
('dowry-death-2','dowry-death','Post-mortem report','Establishes cause and circumstances of death','Obtained through police'),
('dowry-death-3','dowry-death','Dowry-related evidence (messages, receipts)','Shows the dowry demand or harassment','Attach to FIR'),
('hacking-1','hacking','Complaint on cybercrime.gov.in or at a police station','Records the unauthorised access','Online portal or police station'),
('hacking-2','hacking','Logs, screenshots and account activity records','Shows the unauthorised access','Attach to complaint'),
('hacking-3','hacking','Bank or platform loss reports','Shows financial or data loss','Attach to complaint'),
('obscene-electronic-1','obscene-electronic','Complaint on cybercrime.gov.in or at a police station','Reports the obscene content','Online portal or police station'),
('obscene-electronic-2','obscene-electronic','Screenshots with URLs and timestamps','Preserves the content and its source','Attach to complaint'),
('obscene-electronic-3','obscene-electronic','Identity proof','Identifies the complainant','Attach to complaint');


-- ===== 0001_ambitious_the_executioner.sql =====
CREATE TABLE "incident_cases" (
	"id" text PRIMARY KEY NOT NULL,
	"owner_email" text NOT NULL,
	"description" text NOT NULL,
	"offence_ids" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);


-- ===== 0002_appeal_against_acquittal.sql =====
INSERT INTO "offences" ("id","title","act","section","summary","keywords","punishment","is_punishable","cognizable","bailable","court_can_consider") VALUES
('appeal-acquittal','Victim appeal against acquittal','Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)','Section 413 (proviso)','A victim can appeal an order acquitting the accused, convicting for a lesser offence, or awarding inadequate compensation. The appeal goes to the court that would hear an appeal from a conviction by the court that passed the order: the Sessions Court for a Magistrate''s order, and the High Court for a Sessions Court''s order.','appeal,acquittal,acquitted,acquit,victim appeal,lesser offence,inadequate compensation,sessions court,high court,forum','Not a criminal punishment. This is a right to ask a higher court to review the order.',false,false,false,true)
ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "filing_documents" ("id","offence_id","name","purpose","filing_route") VALUES
('appeal-acquittal-1','appeal-acquittal','Memorandum of appeal','Sets out the grounds on which the order should be reviewed','Filed in the court that would hear an appeal from a conviction by the court that passed the order'),
('appeal-acquittal-2','appeal-acquittal','Certified copy of the judgment and order','Shows the decision being challenged','Obtained from the court that passed the order'),
('appeal-acquittal-3','appeal-acquittal','Copies of the FIR, charge sheet and evidence relied on','Lets the appellate court review the case record','Obtained from the trial court or the police station')
ON CONFLICT ("id") DO NOTHING;


-- ===== 0003_cuddly_microchip.sql =====
CREATE TABLE "lawyers" (
	"email" text PRIMARY KEY NOT NULL,
	"added_by_email" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);


-- ===== 0004_normal_rattler.sql =====
CREATE TABLE "case_filings" (
	"id" text PRIMARY KEY NOT NULL,
	"owner_email" text NOT NULL,
	"offence_id" text NOT NULL,
	"complainant_name" text NOT NULL,
	"phone" text NOT NULL,
	"address" text NOT NULL,
	"incident_date" text NOT NULL,
	"police_station" text NOT NULL,
	"description" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);


-- ===== 0005_common_case_types.sql =====
INSERT INTO "offences" ("id","title","act","section","summary","keywords","punishment","is_punishable","cognizable","bailable","court_can_consider") VALUES
('robbery','Robbery','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 309','Theft accompanied by force or threat of immediate force, or committed while causing or attempting to cause death, hurt or wrongful restraint.','robbery,robbed,snatched,threatened,knife,gunpoint,forcibly took,mugged,mugging','Rigorous imprisonment up to 10 years and fine; aggravated forms carry more.',true,true,false,true),
('dacoity','Dacoity','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 310','Robbery or attempted robbery committed by five or more persons together.','dacoity,gang,group of men,armed gang,looted,loot','Imprisonment for life or rigorous imprisonment up to 10 years, and fine.',true,true,false,true),
('extortion','Extortion','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 308','Intentionally putting a person in fear of injury so as to dishonestly obtain property or valuable security.','extortion,extort,blackmail,ransom,threatened to pay,money demand,forced to pay','Imprisonment up to 2 years, or fine, or both; aggravated forms carry more.',true,false,true,true),
('snatching','Snatching','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 304(2)','Suddenly and forcibly taking movable property from a person''s possession, such as a chain, phone or bag.','snatching,snatched,chain snatching,phone snatched,bag snatched,grabbed','Imprisonment up to 3 years, and fine.',true,true,false,true),
('kidnapping','Kidnapping or abduction','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 137','Taking or enticing a person away, or forcing a person to go, against their will or a minor from lawful guardianship.','kidnap,kidnapped,abduct,abducted,missing,taken away,child taken,minor taken','Imprisonment up to 7 years, and fine; higher for some forms.',true,true,true,true),
('rape','Rape','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 64','Sexual intercourse with a woman against her will, or without consent, or in the other circumstances set out in Section 63.','rape,raped,sexual assault,forced sex,non consensual,molested,sexually assaulted','Rigorous imprisonment of not less than 10 years, which may extend to life, and fine.',true,true,false,true),
('sexual-harassment','Sexual harassment','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 75','Unwelcome physical contact or advances, demands for sexual favours, showing pornography against will, or sexually coloured remarks.','harassment,sexual harassment,unwanted touch,lewd,remarks,advances,eve teasing,groped','Up to 1 year or fine for some forms; up to 3 years or fine, or both, for others.',true,true,true,true),
('voyeurism','Voyeurism','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 77','Watching or capturing images of a woman engaged in a private act, or circulating such images, without consent.','voyeurism,hidden camera,spy camera,private video,watched,recorded in bathroom,secretly filmed','Imprisonment of 1 to 3 years for a first conviction, and more for repeat offences; fine.',true,true,true,true),
('stalking','Stalking','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 78','Repeatedly following, contacting or monitoring a woman, including online, against her wishes.','stalking,stalked,following me,monitoring,repeated calls,cyberstalking,followed','Up to 3 years and fine for a first conviction; up to 5 years for repeat offences.',true,true,true,true),
('insult-modesty','Insulting modesty of a woman','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 79','Uttering words, making sounds or gestures, or showing objects intended to insult the modesty of a woman.','insult,modesty,gesture,obscene remark,whistle,eve teasing','Imprisonment up to 3 years, and fine.',true,true,true,true),
('grievous-hurt','Grievous hurt','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 117','Causing serious injuries such as fracture, loss of a limb or sight, or injury endangering life.','grievous,fracture,broken bone,serious injury,hospitalised,lost eye,permanent injury','Imprisonment up to 7 years, and fine.',true,false,true,true),
('acid-attack','Acid attack','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 124(1)','Voluntarily causing grievous hurt by using acid, or throwing or attempting to throw acid on a person.','acid,acid attack,acid thrown,burnt by acid','Imprisonment of 10 years to life, and fine.',true,true,false,true),
('rash-driving','Rash or negligent driving','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 281','Driving or riding a public way rashly or negligently so as to endanger human life or cause harm.','rash driving,reckless,negligent driving,speeding,accident,drunk driving','Imprisonment up to 6 months, or fine up to Rs 1,000, or both.',true,true,true,true),
('hit-and-run','Causing death by negligence and hit-and-run','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 106','Causing death by rash or negligent act, and failing to report a road accident to the police or magistrate after causing death.','accident,hit and run,ran away,died in accident,knocked down,fled scene','Imprisonment up to 5 years and fine for negligence; up to 10 years and fine where the driver flees.',true,true,true,true),
('abetment-suicide','Abetment of suicide','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 108','Instigating, aiding or conspiring with another person to commit suicide.','suicide,abetment,pushed to suicide,drove to suicide,harassed to death','Imprisonment up to 10 years, and fine.',true,true,false,true),
('criminal-trespass','Criminal trespass','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 329','Entering or remaining on property in possession of another with intent to intimidate, insult or annoy, or to commit an offence.','trespass,entered my house,illegal entry,encroachment,land grab,forcibly entered','Imprisonment up to 3 months, or fine up to Rs 5,000, or both.',true,false,true,true),
('forgery','Forgery','Bharatiya Nyaya Sanhita, 2023 (BNS)','Section 336','Making a false document or electronic record with intent to cause damage or injury, or to commit fraud.','forgery,forged,fake document,false signature,fake certificate,tampered','Imprisonment up to 2 years, or fine, or both; aggravated forms carry more.',true,false,true,true),
('identity-theft','Identity theft','Information Technology Act, 2000','Section 66C','Fraudulently or dishonestly using another person''s electronic signature, password or other unique identification feature.','identity theft,password stolen,otp,account hacked,fake id,aadhaar misuse,someone used my id','Imprisonment up to 3 years, and fine up to Rs 1 lakh.',true,true,true,true),
('cheating-personation','Cheating by personation online','Information Technology Act, 2000','Section 66D','Cheating by using a computer resource or communication device while pretending to be another person.','online fraud,fake website,phishing,impersonation,fake call,pretending to be bank,upi fraud,online scam','Imprisonment up to 3 years, and fine up to Rs 1 lakh.',true,true,true,true),
('sexually-explicit-electronic','Publishing sexually explicit material electronically','Information Technology Act, 2000','Section 67A','Publishing or transmitting sexually explicit material in electronic form.','explicit,sexual video,morphed,leaked video,intimate images,revenge porn,private photos','Imprisonment up to 5 years and fine up to Rs 10 lakh on first conviction; more for repeat offences.',true,true,false,true),
('pocso-sexual-assault','Penetrative sexual assault on a child (POCSO)','Protection of Children from Sexual Offences Act, 2012 (POCSO)','Section 4','Penetrative sexual assault on a child below 18 years of age.','child abuse,minor,child sexual,pocso,child raped,girl child,boy abused','Rigorous imprisonment of not less than 10 years, which may extend to life, and fine.',true,true,false,true),
('pocso-sexual-harassment','Sexual harassment of a child (POCSO)','Protection of Children from Sexual Offences Act, 2012 (POCSO)','Section 11','Sexual harassment of a child, including sexual gestures, showing pornography, or stalking a child.','child harassment,minor harassed,pocso,child touched,school child harassed','Imprisonment up to 3 years, and fine.',true,true,true,true),
('domestic-violence','Domestic violence','Protection of Women from Domestic Violence Act, 2005','Section 3 and 12','Physical, sexual, verbal, emotional or economic abuse of a woman by a domestic relation. Relief is sought from a magistrate through a protection order.','domestic violence,husband beats,in-laws,abuse at home,dv act,protection order,economic abuse','Breach of a protection order: up to 1 year, or fine up to Rs 20,000, or both.',true,false,true,true),
('atrocities','Atrocities against Scheduled Castes or Scheduled Tribes','Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989','Section 3','Specified acts of humiliation, violence, property damage or harassment committed against a member of a Scheduled Caste or Scheduled Tribe because of their caste or tribe.','caste,dalit,scheduled caste,tribal,casteist,caste abuse,atrocity','Imprisonment for periods set out in Section 3, generally from 6 months to life depending on the act.',true,true,false,true),
('cheque-bounce','Dishonour of cheque','Negotiable Instruments Act, 1881','Section 138','A cheque is returned unpaid because the account has insufficient funds or the amount exceeds the arrangement with the bank.','cheque bounce,cheque returned,insufficient funds,dishonoured cheque,bounced cheque','Imprisonment up to 2 years, or fine up to twice the cheque amount, or both.',true,false,true,true)
ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "filing_documents" ("id","offence_id","name","purpose","filing_route") VALUES
('robbery-1','robbery','FIR application','Reports the robbery, the property taken and the accused','Police station with jurisdiction (FIR under BNSS Section 173)'),
('robbery-2','robbery','Medical report, if injured','Records any injuries caused during the robbery','Government hospital or doctor'),
('robbery-3','robbery','List of stolen property with value','Helps police trace and value the property','Attached to the FIR application'),
('dacoity-1','dacoity','FIR application','Reports the armed group and the loot','Police station with jurisdiction (FIR under BNSS Section 173)'),
('dacoity-2','dacoity','Names or descriptions of the group members','Helps identify the accused','Attached to the FIR application'),
('dacoity-3','dacoity','Medical report, if injured','Records injuries suffered','Government hospital or doctor'),
('extortion-1','extortion','Written complaint with threat messages or call records','Records the demand and the threat','Police station with jurisdiction, or magistrate court for a private complaint'),
('extortion-2','extortion','Bank or payment records of money paid','Proves the money handed over','Obtained from bank or payment app'),
('extortion-3','extortion','Screenshots or recordings of threats','Preserves evidence of the threat','Attached to the complaint'),
('snatching-1','snatching','FIR application','Reports the snatching and the property lost','Police station with jurisdiction (FIR under BNSS Section 173)'),
('snatching-2','snatching','Proof of ownership of the item','Establishes the value and ownership','Attached to the FIR application'),
('snatching-3','snatching','CCTV footage or witness details, if any','Helps identify the accused','Submitted to the investigating officer'),
('kidnapping-1','kidnapping','FIR application','Reports the kidnapping or missing person immediately','Police station with jurisdiction (FIR under BNSS Section 173)'),
('kidnapping-2','kidnapping','Recent photograph and description of the person','Helps police trace the person','Attached to the FIR application'),
('kidnapping-3','kidnapping','Birth certificate or school record, for a minor','Proves age and guardianship','Attached to the FIR application'),
('rape-1','rape','FIR application or statement to police','Reports the offence; a woman can record it at any police station (zero FIR)','Any police station, or the victim''s chosen police station'),
('rape-2','rape','Medical examination report','Records injuries and forensic evidence','Government hospital, promptly after the incident'),
('rape-3','rape','Statement before magistrate, if recorded','Records the victim''s statement in a protected setting','Magistrate court'),
('sexual-harassment-1','sexual-harassment','Written complaint or FIR application','Describes the conduct, date and place','Police station with jurisdiction, or the workplace internal committee for workplace harassment'),
('sexual-harassment-2','sexual-harassment','Messages, call records or CCTV','Proves the conduct and its date','Attached to the complaint'),
('sexual-harassment-3','sexual-harassment','List of witnesses','Identifies people who saw the incident','Attached to the complaint'),
('voyeurism-1','voyeurism','FIR application','Reports the hidden recording or sharing','Police station with jurisdiction or cyber crime cell (FIR under BNSS Section 173)'),
('voyeurism-2','voyeurism','Screenshots of the content and the link where it is posted','Preserves evidence before it is removed','Attached to the FIR application'),
('voyeurism-3','voyeurism','Written request to platform to remove content','Shows efforts to stop further sharing','Sent to the platform or website'),
('stalking-1','stalking','Written complaint with dates and incidents','Records the repeated conduct','Police station with jurisdiction or cyber crime cell'),
('stalking-2','stalking','Call logs, messages and screenshots','Proves the repeated contact','Attached to the complaint'),
('stalking-3','stalking','Witness statements','Confirms the stalking','Attached to the complaint'),
('insult-modesty-1','insult-modesty','Written complaint','Describes the words, gestures or objects used','Police station with jurisdiction'),
('insult-modesty-2','insult-modesty','Witness details','Identifies people who heard or saw the incident','Attached to the complaint'),
('insult-modesty-3','insult-modesty','Screenshots or recordings, if any','Preserves digital evidence','Attached to the complaint'),
('grievous-hurt-1','grievous-hurt','Written complaint or FIR application','Reports the serious injury and the accused','Police station with jurisdiction'),
('grievous-hurt-2','grievous-hurt','Medical certificate from a government doctor','Establishes the nature of the injury','Government hospital'),
('grievous-hurt-3','grievous-hurt','Photographs of injuries','Provides visual evidence','Attached to the complaint'),
('acid-attack-1','acid-attack','FIR application','Reports the attack immediately','Police station with jurisdiction (FIR under BNSS Section 173)'),
('acid-attack-2','acid-attack','Medical examination and burn report','Records the injuries and treatment','Government hospital, promptly'),
('acid-attack-3','acid-attack','Dying declaration, if recorded','Preserves the victim''s account where possible','Recorded by magistrate'),
('rash-driving-1','rash-driving','Written complaint with vehicle number','Identifies the vehicle and the incident','Police station with jurisdiction'),
('rash-driving-2','rash-driving','Accident report or FIR copy','Records the accident officially','Police station'),
('rash-driving-3','rash-driving','Photographs or dashcam footage','Shows the scene and the vehicle','Attached to the complaint'),
('hit-and-run-1','hit-and-run','FIR application','Reports the accident and the vehicle','Police station with jurisdiction (FIR under BNSS Section 173)'),
('hit-and-run-2','hit-and-run','Post-mortem report, if death occurred','Establishes the cause of death','Hospital or police'),
('hit-and-run-3','hit-and-run','Vehicle number and witness details','Helps trace the vehicle and driver','Attached to the FIR application'),
('abetment-suicide-1','abetment-suicide','FIR application or written complaint','Reports the instigation and the persons involved','Police station with jurisdiction (FIR under BNSS Section 173)'),
('abetment-suicide-2','abetment-suicide','Suicide note, messages and call records','Shows the instigation','Attached to the FIR application'),
('abetment-suicide-3','abetment-suicide','Post-mortem report','Establishes the cause of death','Hospital or police'),
('criminal-trespass-1','criminal-trespass','Written complaint','Describes the trespass and its date','Police station with jurisdiction, or magistrate court for a private complaint'),
('criminal-trespass-2','criminal-trespass','Property documents or land records','Proves possession of the property','Obtained from the revenue or land office'),
('criminal-trespass-3','criminal-trespass','Photographs or CCTV of the trespass','Shows the entry and the persons involved','Attached to the complaint'),
('forgery-1','forgery','Written complaint with the forged document','Identifies the false document','Police station with jurisdiction, or magistrate court'),
('forgery-2','forgery','Original genuine document','Helps compare with the forged copy','Attached to the complaint'),
('forgery-3','forgery','Expert or handwriting report, if obtained','Supports the claim that the document is false','Forensic laboratory'),
('identity-theft-1','identity-theft','Written complaint or FIR application','Reports the misuse of identity','Cyber crime portal (cybercrime.gov.in) or nearest police station'),
('identity-theft-2','identity-theft','Bank or account statements showing misuse','Shows the unauthorised use','Obtained from bank'),
('identity-theft-3','identity-theft','Screenshots of messages or transactions','Preserves digital evidence','Attached to the complaint'),
('cheating-personation-1','cheating-personation','Complaint on the cyber crime portal','Reports the online fraud quickly','cybercrime.gov.in or helpline 1930'),
('cheating-personation-2','cheating-personation','Bank transaction details and reference numbers','Traces the money','Obtained from bank'),
('cheating-personation-3','cheating-personation','Screenshots of the fake website, message or call','Preserves evidence of the fraud','Attached to the complaint'),
('sexually-explicit-electronic-1','sexually-explicit-electronic','FIR application or complaint on the cyber crime portal','Reports the publication of explicit content','Cyber crime cell or cybercrime.gov.in'),
('sexually-explicit-electronic-2','sexually-explicit-electronic','Screenshots and links of the content','Preserves evidence before removal','Attached to the complaint'),
('sexually-explicit-electronic-3','sexually-explicit-electronic','Request to platform to remove content','Shows efforts to stop further circulation','Sent to the platform'),
('pocso-sexual-assault-1','pocso-sexual-assault','FIR or report by parent or guardian','Reports the offence against the child; any person can report','Police station with jurisdiction or Child Welfare Committee'),
('pocso-sexual-assault-2','pocso-sexual-assault','Medical examination report of the child','Records injuries and forensic details','Government hospital'),
('pocso-sexual-assault-3','pocso-sexual-assault','Birth certificate or school record','Proves the child''s age','Attached to the FIR application'),
('pocso-sexual-harassment-1','pocso-sexual-harassment','FIR or report by parent or guardian','Reports the harassment of the child','Police station with jurisdiction or Child Welfare Committee'),
('pocso-sexual-harassment-2','pocso-sexual-harassment','School or witness statements','Corroborates the incident','Attached to the FIR'),
('pocso-sexual-harassment-3','pocso-sexual-harassment','Messages or recordings, if any','Preserves digital evidence','Attached to the FIR'),
('domestic-violence-1','domestic-violence','Application for protection order','Requests relief such as protection, residence and maintenance','Magistrate court under the Domestic Violence Act'),
('domestic-violence-2','domestic-violence','Medical report and photographs of injuries','Proves physical abuse','Government hospital'),
('domestic-violence-3','domestic-violence','Proof of relationship and shared household','Establishes the right to relief','Marriage certificate or household documents'),
('atrocities-1','atrocities','FIR application stating caste of victim and accused','Reports the atrocity under the Act','Police station with jurisdiction (FIR under BNSS Section 173); Deputy Superintendent of Police reviews'),
('atrocities-2','atrocities','Caste certificate of the victim','Establishes membership of a Scheduled Caste or Tribe','Issued by the competent government authority'),
('atrocities-3','atrocities','Medical report and witness statements','Proves the harm and the caste-based motive','Attached to the FIR application'),
('cheque-bounce-1','cheque-bounce','Original cheque and bank return memo','Proves the dishonour','Bank that returned the cheque'),
('cheque-bounce-2','cheque-bounce','Demand notice sent within 30 days of the bank memo','Mandatory step; the drawer then has 15 days to pay','Sent by registered post to the drawer'),
('cheque-bounce-3','cheque-bounce','Complaint with proof of notice and non-payment','Starts the case for the cheque amount','Magistrate court where the cheque was presented')
ON CONFLICT ("id") DO NOTHING;


-- ===== 0006_civil_cases.sql =====
ALTER TABLE "offences" ADD COLUMN "category" text DEFAULT 'criminal' NOT NULL;
--> statement-breakpoint
INSERT INTO "offences" ("id","title","act","section","summary","keywords","punishment","is_punishable","cognizable","bailable","court_can_consider","category") VALUES
('property-dispute','Property or land dispute','Specific Relief Act, 1963','Sections 5 and 6','Recovery of possession of immovable property from a person who has taken or kept it wrongfully, including dispossession without consent of law.','property dispute,land dispute,possession,encroachment,illegal possession,my land,my property,plot,dispossessed','No criminal punishment. Relief is a decree for possession, which may include damages.',false,false,true,true,'civil'),
('temporary-injunction','Temporary injunction','Code of Civil Procedure, 1908','Order 39, Rules 1 and 2','An interim court order that stops a party from doing an act, such as construction or sale, until the suit is decided.','injunction,stop construction,restrain,stay order,stop sale,illegal construction,boundary wall','No criminal punishment. Breach of an injunction may be punished as contempt of court.',false,false,true,true,'civil'),
('recovery-of-money','Recovery of money or loan','Code of Civil Procedure, 1908','Order 37','A summary suit to recover a debt or liquidated sum based on a written contract, promissory note, loan or cheque.','loan not repaid,recover money,debt,promissory note,unpaid loan,payment due,money owed,recovery suit','No criminal punishment. Relief is a decree for the amount due with interest and costs.',false,false,true,true,'civil'),
('consumer-complaint','Consumer complaint (defective goods or deficient service)','Consumer Protection Act, 2019','Section 35','A complaint against an unfair trade practice, defective goods, deficient service or overcharging by a seller, service provider or company.','consumer,defective product,refund,deficiency in service,warranty,bank service,insurance claim,overcharged,online order','No criminal punishment. Relief can include refund, replacement, compensation and costs.',false,false,true,true,'civil'),
('motor-accident-claim','Motor accident compensation claim','Motor Vehicles Act, 1988','Section 166','A claim for compensation for death, injury or property loss caused by the use of a motor vehicle, filed before the Motor Accident Claims Tribunal.','accident compensation,vehicle accident,road accident,insurance claim,claim tribunal,injured in accident,death in accident','No criminal punishment. Relief is compensation awarded by the Tribunal.',false,false,true,true,'civil'),
('tenancy-eviction','Tenant eviction or rent dispute','Transfer of Property Act, 1882 and state Rent Control Laws','Section 106 and state rent control law','Disputes between landlord and tenant over termination of tenancy, notice to quit, unpaid rent or eviction. The applicable state rent law often governs.','landlord,tenant,eviction,rent,notice to vacate,security deposit,rent increase,vacate house','No criminal punishment. Relief is an eviction order, arrears decree or deposit refund.',false,false,true,true,'civil'),
('divorce','Divorce or matrimonial dispute','Hindu Marriage Act, 1955','Section 13','Petition for dissolution of marriage on grounds such as cruelty, desertion, adultery or mutual consent. Other personal laws or the Special Marriage Act apply to other communities.','divorce,separation,mutual consent divorce,husband wants divorce,wife wants divorce,marriage dispute,desertion','No criminal punishment. Relief is a decree of divorce or judicial separation.',false,false,true,true,'civil'),
('maintenance','Maintenance claim','Hindu Adoptions and Maintenance Act, 1956','Section 18','Claim by a wife for maintenance from her husband, including when she lives separately for a valid reason. Other laws apply to other communities.','maintenance,alimony,monthly allowance,no money from husband,wife support,support money','No criminal punishment. Relief is a monthly maintenance order from the family court.',false,false,true,true,'civil'),
('child-custody','Child custody or guardianship','Guardians and Wards Act, 1890','Sections 7 and 25','Application to the court for guardianship of a minor or for the return of a child who is kept wrongfully. The welfare of the child is the main consideration.','custody,child custody,guardianship,child kept,return child,visitation,minor custody','No criminal punishment. Relief is a custody or guardianship order from the court.',false,false,true,true,'civil'),
('unpaid-wages','Unpaid wages or salary','Payment of Wages Act, 1936','Section 15','Claim by an employee for wages that were not paid or were deducted unlawfully, filed before the authority under the Act.','unpaid salary,salary not paid,wages,salary due,employer not paying,deducted salary,pf not paid','No criminal punishment. Relief is an order for payment of the wages with compensation.',false,false,true,true,'civil')
ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "filing_documents" ("id","offence_id","name","purpose","filing_route") VALUES
('property-dispute-1','property-dispute','Sale deed, land records or property papers','Proves ownership or right to possession','Attached to the civil suit'),
('property-dispute-2','property-dispute','Written complaint or legal notice sent to the other party','Shows the dispute and the demand made','Attached to the civil suit'),
('property-dispute-3','property-dispute','Photographs or survey records of the property','Shows the status of the property','Attached to the civil suit'),
('temporary-injunction-1','temporary-injunction','Application for temporary injunction with affidavit','Asks the court to stop the act until the case is decided','Civil court with jurisdiction, filed with the suit'),
('temporary-injunction-2','temporary-injunction','Documents showing the threatened harm','Shows urgency and likely loss','Attached to the application'),
('recovery-of-money-1','recovery-of-money','Loan agreement, promissory note or cheque','Proves the debt','Civil court with jurisdiction (summary suit)'),
('recovery-of-money-2','recovery-of-money','Bank statements or payment records','Shows the amount paid and the balance due','Attached to the suit'),
('recovery-of-money-3','recovery-of-money','Legal notice and proof of delivery','Shows the demand for payment was made','Attached to the suit'),
('consumer-complaint-1','consumer-complaint','Purchase invoice, bill or booking proof','Proves the transaction and the amount paid','District Consumer Disputes Redressal Commission, or online e-Daakhil portal'),
('consumer-complaint-2','consumer-complaint','Warranty card and written complaints to the seller','Shows the defect or deficiency and attempts to resolve it','Attached to the complaint'),
('consumer-complaint-3','consumer-complaint','Photos or expert report of the defect','Proves the defect','Attached to the complaint'),
('motor-accident-claim-1','motor-accident-claim','FIR or accident report and driving licence details','Proves the accident and the vehicle involved','Motor Accident Claims Tribunal with jurisdiction'),
('motor-accident-claim-2','motor-accident-claim','Medical records, bills and disability certificate','Proves injury and treatment cost','Attached to the claim petition'),
('motor-accident-claim-3','motor-accident-claim','Income proof of the victim','Used to calculate compensation','Attached to the claim petition'),
('tenancy-eviction-1','tenancy-eviction','Rent agreement and rent receipts','Proves the tenancy and terms','Civil court or Rent Controller under the state law'),
('tenancy-eviction-2','tenancy-eviction','Notice to quit or notice to vacate','Shows the tenancy was properly ended','Attached to the petition'),
('tenancy-eviction-3','tenancy-eviction','Proof of unpaid rent or deposit','Supports arrears or deposit claims','Attached to the petition'),
('divorce-1','divorce','Marriage certificate and proof of address','Proves the marriage and jurisdiction','Family court with jurisdiction'),
('divorce-2','divorce','Evidence of cruelty, desertion or other ground','Supports the ground for divorce','Attached to the petition'),
('divorce-3','divorce','Details of children and property','Needed for custody and maintenance decisions','Attached to the petition'),
('maintenance-1','maintenance','Marriage certificate and proof of income of husband','Proves the marriage and the ability to pay','Family court with jurisdiction'),
('maintenance-2','maintenance','Proof of wife''s income and expenses','Helps the court fix a fair amount','Attached to the application'),
('child-custody-1','child-custody','Birth certificate of the child','Proves the child''s age and identity','Family court or District court with jurisdiction'),
('child-custody-2','child-custody','Evidence of the child''s current living arrangement','Shows where the child is and who looks after them','Attached to the application'),
('unpaid-wages-1','unpaid-wages','Appointment letter, salary slips and bank statements','Proves employment and the wages due','Authority under the Payment of Wages Act with jurisdiction'),
('unpaid-wages-2','unpaid-wages','Attendance records or work proof','Shows the days or hours worked','Attached to the application'),
('unpaid-wages-3','unpaid-wages','Written demand for the wages','Shows the employee asked for payment','Attached to the application')
ON CONFLICT ("id") DO NOTHING;


-- ===== 0007_plain_scarecrow.sql =====
-- The offences.category column is added in 0006_civil_cases.sql.


-- ===== 0008_freezing_wendell_vaughn.sql =====
CREATE TABLE "profile_photos" (
	"email" text PRIMARY KEY NOT NULL,
	"image_data" text NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

