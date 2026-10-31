INSERT INTO "offences" ("id","title","act","section","summary","keywords","punishment","is_punishable","cognizable","bailable","court_can_consider") VALUES
('appeal-acquittal','Victim appeal against acquittal','Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)','Section 413 (proviso)','A victim can appeal an order acquitting the accused, convicting for a lesser offence, or awarding inadequate compensation. The appeal goes to the court that would hear an appeal from a conviction by the court that passed the order: the Sessions Court for a Magistrate''s order, and the High Court for a Sessions Court''s order.','appeal,acquittal,acquitted,acquit,victim appeal,lesser offence,inadequate compensation,sessions court,high court,forum','Not a criminal punishment. This is a right to ask a higher court to review the order.',false,false,false,true)
ON CONFLICT ("id") DO NOTHING;
--> statement-breakpoint
INSERT INTO "filing_documents" ("id","offence_id","name","purpose","filing_route") VALUES
('appeal-acquittal-1','appeal-acquittal','Memorandum of appeal','Sets out the grounds on which the order should be reviewed','Filed in the court that would hear an appeal from a conviction by the court that passed the order'),
('appeal-acquittal-2','appeal-acquittal','Certified copy of the judgment and order','Shows the decision being challenged','Obtained from the court that passed the order'),
('appeal-acquittal-3','appeal-acquittal','Copies of the FIR, charge sheet and evidence relied on','Lets the appellate court review the case record','Obtained from the trial court or the police station')
ON CONFLICT ("id") DO NOTHING;
