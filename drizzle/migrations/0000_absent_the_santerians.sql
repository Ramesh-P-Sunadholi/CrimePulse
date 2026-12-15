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
