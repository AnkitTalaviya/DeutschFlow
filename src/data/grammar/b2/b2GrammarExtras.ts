export const b2GrammarLearningOrder = [
  'b2-b1-review-bridge',
  'b2-word-order-advanced',
  'b2-subordinate-clause-types',
  'b2-connector-advanced',
  'b2-relative-clauses-advanced',
  'b2-participial-attributes',
  'b2-konjunktiv2-advanced',
  'b2-passive-advanced',
  'b2-reported-speech',
  'b2-nominalization',
  'b2-prepositions-advanced',
  'b2-verb-patterns-advanced',
  'b2-formal-german',
  'b2-meaning-differences',
  'b2-adjective-declension-quantifiers',
  'b2-participle-constructions-formal'
];

export const b2GrammarQuickRevision = [
  { id: 'b2-qr-01', title: 'Information Focus', rule: 'Given info goes early; new/emphasised info goes late or is topicalised to position 1.', example: 'Den Bericht hat der Chef gestern genehmigt. (Bericht = topic)', dangerZone: 'Do not put the punchline at the beginning.' },
  { id: 'b2-qr-02', title: 'Topicalisation', rule: 'Any element can move to position 1; the subject then follows the finite verb.', example: 'Gestern hat sie den Vertrag unterschrieben.', dangerZone: 'Do not keep subject in position 1 after a topicalised element.' },
  { id: 'b2-qr-03', title: 'Extraposition with es', rule: 'Dass-clauses and zu-infinitives can be moved to the end; leave es as placeholder.', example: 'Ich finde es wichtig, dass alle teilnehmen.', dangerZone: 'Do not omit es when extraposing a dass-clause.' },
  { id: 'b2-qr-04', title: 'Nicht â€¦ sondern', rule: 'Contrastive focus structure with parallel grammar on both sides.', example: 'Nicht die Kosten, sondern die QualitÃ¤t entscheidet.', dangerZone: 'Keep the grammar parallel: nicht [NP], sondern [NP].' },
  { id: 'b2-qr-05', title: 'Da vs. weil', rule: 'Da = known/shared reason (formal). Weil = new reason (neutral). Both verb-final.', example: 'Da alle vorliegen, kÃ¶nnen wir beginnen.', dangerZone: 'Do not use da for new or surprising reasons.' },
  { id: 'b2-qr-06', title: 'Je â€¦ desto', rule: 'Je [verb-final comparative clause], desto [adjective + V2 main clause].', example: 'Je mehr sie Ã¼bt, desto sicherer wird sie.', dangerZone: 'Do not use verb-final order in the desto-clause.' },
  { id: 'b2-qr-07', title: 'Ohne dass', rule: 'Different subjects â†’ ohne dass + verb-final. Same subject â†’ ohne zu + infinitive.', example: 'Er kam, ohne dass ich ihn eingeladen hatte.', dangerZone: 'Do not use ohne dass with the same subject.' },
  { id: 'b2-qr-08', title: 'Sofern', rule: 'Sofern = provided that (stipulation). Verb-final subordinate clause.', example: 'Sofern alle zustimmen, beginnen wir morgen.', dangerZone: 'Do not confuse with solange (as long as).' },
  { id: 'b2-qr-09', title: 'Es sei denn, dass', rule: 'Means "unless". The following clause is verb-final.', example: 'Ich komme, es sei denn, dass etwas Unvorhergesehenes passiert.', dangerZone: 'Not to be confused with es sei denn + V2 (less common variant).' },
  { id: 'b2-qr-10', title: 'NÃ¤mlich', rule: 'Mid-field insertion meaning "namely/that is". No inversion.', example: 'Das Problem ist nÃ¤mlich sehr komplex.', dangerZone: 'Never put nÃ¤mlich in position 1 with inversion.' },
  { id: 'b2-qr-11', title: 'Infolgedessen', rule: 'Formal "as a result". Sentence-initial adverb. Triggers V2 inversion.', example: 'Infolgedessen musste das Projekt verschoben werden.', dangerZone: 'Do not confuse with the subordinating sodass (verb-final).' },
  { id: 'b2-qr-12', title: 'Weder â€¦ noch', rule: 'Neither â€¦ nor. Carries negation â€” do not add nicht.', example: 'Weder Zeit noch Geld war vorhanden.', dangerZone: 'Do not add nicht: "weder nicht â€¦ noch" is wrong.' },
  { id: 'b2-qr-13', title: 'Dennoch vs. obwohl', rule: 'Dennoch = adverb (V2). Obwohl = subordinating conjunction (verb-final). Both express concession.', example: 'Es war teuer; dennoch haben wir es gekauft.', dangerZone: 'Do not use verb-final order after dennoch.' },
  { id: 'b2-qr-14', title: 'Und zwar', rule: 'Adds precise specification without any change to word order.', example: 'Das Angebot umfasst drei Module, und zwar zu den Themen A, B, C.', dangerZone: 'No inversion after und zwar.' },
  { id: 'b2-qr-15', title: 'Was as relative pronoun', rule: 'Use was after alles, nichts, etwas, vieles, das Beste, and after whole clauses.', example: 'Alles, was ich weiÃŸ, habe ich gesagt.', dangerZone: 'Do not use das after alles/nichts/etwas.' },
  { id: 'b2-qr-16', title: 'Wer as relative pronoun', rule: 'Open/headless relative clause: Wer = whoever. Often followed by der as correlative in main clause.', example: 'Wer nicht wagt, der nicht gewinnt.', dangerZone: 'Do not confuse with question wer (direct question).' },
  { id: 'b2-qr-17', title: 'Wo-compound in relative clauses', rule: 'For thing-antecedents with prepositional verbs: use worÃ¼ber/woran/wobei/wofÃ¼r etc.', example: 'Das Thema, worÃ¼ber wir sprechen, ist komplex.', dangerZone: 'Do not use wo-compound for people â€” use preposition + dem/der/denen.' },
  { id: 'b2-qr-18', title: 'Dessen/deren (genitive relative)', rule: 'Dessen = masculine/neuter genitive relative pronoun. Deren = feminine/plural.', example: 'Der Kollege, dessen Idee wir umsetzten, war sehr zufrieden.', dangerZone: 'Do not use von dem instead of dessen in formal writing.' },
  { id: 'b2-qr-19', title: 'Partizipialattribut', rule: 'Extended participial attribute: article + [modifiers] + participle + noun. Replaces a relative clause.', example: 'Der von allen erwartete Bericht liegt vor.', dangerZone: 'Do not place the participial phrase after the noun.' },
  { id: 'b2-qr-20', title: 'Zu + Partizip I', rule: 'Article + zu + Partizip I + noun = must be done (modal passive).', example: 'Das zu lÃ¶sende Problem erfordert kreative AnsÃ¤tze.', dangerZone: 'Does not mean ongoing action â€” that is Partizip I alone.' },
  { id: 'b2-qr-21', title: 'Konjunktiv II â€” als ob', rule: 'Als ob + Konjunktiv II + verb-final. Als (alone) + Konjunktiv II + V2.', example: 'Er tut so, als ob er alles wÃ¼sste.', dangerZone: 'Do not use indicative after als ob.' },
  { id: 'b2-qr-22', title: 'Past Konjunktiv II', rule: 'Unreal past: hÃ¤tte/wÃ¤re + Partizip II in both wenn-clause and result clause.', example: 'Wenn sie frÃ¼her gekommen wÃ¤re, hÃ¤tten wir begonnen.', dangerZone: 'Do not use wÃ¼rde for the past Konjunktiv II.' },
  { id: 'b2-qr-23', title: 'Academic hedging', rule: 'KÃ¶nnte, dÃ¼rfte, mÃ¶chte + infinitive soften academic claims.', example: 'Diese Daten kÃ¶nnten auf einen Trend hinweisen.', dangerZone: 'DÃ¼rfte is stronger certainty than kÃ¶nnte (may vs. might).' },
  { id: 'b2-qr-24', title: 'Zustandspassiv', rule: 'Sein + Partizip II (no worden). Describes the result state after a process.', example: 'Die TÃ¼r ist geschlossen.', dangerZone: 'Do not add worden to Zustandspassiv.' },
  { id: 'b2-qr-25', title: 'Vorgangspassiv Perfekt', rule: 'Ist/sind + Partizip II + worden. (worden, not geworden).', example: 'Der Antrag ist bearbeitet worden.', dangerZone: 'Use worden, never geworden, in passive Perfekt.' },
  { id: 'b2-qr-26', title: 'Double infinitive passive-modal', rule: 'HÃ¤tte + Partizip II + werden + modal infinitive â€” for past modal passive.', example: 'Das hÃ¤tte frÃ¼her entschieden werden mÃ¼ssen.', dangerZone: 'The verb cluster at the end requires the correct order.' },
  { id: 'b2-qr-27', title: 'Sich lassen + infinitive', rule: 'Possibility passive: can be done. Subject is the thing, not the agent.', example: 'Das Problem lÃ¤sst sich nicht ignorieren.', dangerZone: 'Do not use it with verbs where there is no implicit agent.' },
  { id: 'b2-qr-28', title: 'Bekommen-Passiv', rule: 'Recipient becomes subject + bekommt/bekam + Partizip II.', example: 'Sie bekam die Stelle angeboten.', dangerZone: 'Only works with verbs where someone receives/benefits.' },
  { id: 'b2-qr-29', title: 'Konjunktiv I â€” formation', rule: 'Infinitive stem + -e/-est/-e/-en/-et/-en. Sei is the most distinctive form.', example: 'Er sagte, die Lage sei unter Kontrolle.', dangerZone: 'Do not use indicative in formal reported speech.' },
  { id: 'b2-qr-30', title: 'Konjunktiv I fallback', rule: 'When Konjunktiv I = indicative (e.g., 3rd plural), use Konjunktiv II instead.', example: 'Sie sagten, sie kÃ¤men morgen. (not: kommen)', dangerZone: 'Sie kommen (Konj. I) = sie kommen (indicative) â†’ ambiguous â†’ use kÃ¤men.' },
  { id: 'b2-qr-31', title: 'Konjunktiv I Perfekt', rule: 'Konjunktiv I of haben/sein + Partizip II. No tense backshift needed.', example: 'Er sagte, er habe den Brief erhalten.', dangerZone: 'Do not use Plusquamperfekt as in English backshift.' },
  { id: 'b2-qr-32', title: 'Nominalisierung â€” -ung', rule: 'All -ung nouns are feminine. Formed from verb stems.', example: 'entscheiden â†’ die Entscheidung', dangerZone: 'Do not use masculine or neuter article with -ung nouns.' },
  { id: 'b2-qr-33', title: 'Das + Infinitiv', rule: 'Any infinitive can be a neuter noun. Common in formal/academic style.', example: 'Das Lesen fÃ¤llt ihm leicht.', dangerZone: 'Capitalise the infinitive noun; use neuter article.' },
  { id: 'b2-qr-34', title: 'Trotz (genitive)', rule: 'Trotz + genitive in formal writing. Dative is accepted colloquially.', example: 'Trotz des schlechten Wetters gingen wir spazieren.', dangerZone: 'Formal = genitive. "Trotz dem Regen" is informal.' },
  { id: 'b2-qr-35', title: 'Aufgrund (genitive)', rule: 'Aufgrund always takes genitive, even in speech.', example: 'Aufgrund der Ergebnisse wurde der Plan geÃ¤ndert.', dangerZone: 'Do not use dative after aufgrund.' },
  { id: 'b2-qr-36', title: 'Hinsichtlich / bezÃ¼glich', rule: 'Both mean "regarding" and take genitive. Common in formal correspondence.', example: 'Hinsichtlich Ihrer Anfrage teilen wir mit, dass â€¦', dangerZone: 'These are formal/written words â€” avoid in casual speech.' },
  { id: 'b2-qr-37', title: 'Transitive vs. intransitive stellen/stehen', rule: 'Stellen (transitive) = put/place â†’ accusative (Wohin?). Stehen (intransitive) = stand â†’ dative (Wo?).', example: 'Ich stelle das Buch ins Regal. / Das Buch steht im Regal.', dangerZone: 'Do not confuse placement action with location state.' },
  { id: 'b2-qr-38', title: 'Sich kÃ¼mmern um + acc', rule: 'To take care of / to deal with + accusative object.', example: 'Ich kÃ¼mmere mich um die Angelegenheit.', dangerZone: 'Not dative: "um die Angelegenheit", not "um der Angelegenheit".' },
  { id: 'b2-qr-39', title: 'Es kommt darauf an, ob â€¦', rule: 'It depends on whether â€¦ Da-compound + ob-clause.', example: 'Es kommt darauf an, ob alle einverstanden sind.', dangerZone: 'Do not use dass when expressing uncertainty â€” use ob.' },
  { id: 'b2-qr-40', title: 'Verzichten auf + acc', rule: 'To waive / to do without + accusative.', example: 'Sie verzichtet auf weitere AnsprÃ¼che.', dangerZone: 'Not dative: verzichten auf + accusative.' },
  { id: 'b2-qr-41', title: 'Formal salutation', rule: 'Sehr geehrte Damen und Herren (unknown); Sehr geehrte Frau/Herr [Name] (known).', example: 'Sehr geehrte Frau Schneider,', dangerZone: 'Do not use "Hallo" or "Liebe/r" in formal correspondence.' },
  { id: 'b2-qr-42', title: 'Formal closing', rule: 'Mit freundlichen GrÃ¼ÃŸen (standard). Mit freundlichem GruÃŸ (slightly less formal).', example: 'Mit freundlichen GrÃ¼ÃŸen, [Name]', dangerZone: 'Do not write "Viele GrÃ¼ÃŸe" in formal business emails.' },
  { id: 'b2-qr-43', title: 'Polite request frame', rule: 'Ich/Wir wÃ¤re(n) Ihnen dankbar, wenn Sie â€¦ kÃ¶nnten. Konjunktiv II throughout.', example: 'Ich wÃ¤re Ihnen dankbar, wenn Sie mir antworten kÃ¶nnten.', dangerZone: 'Do not use direct imperative for formal requests.' },
  { id: 'b2-qr-44', title: 'Seit + present tense', rule: 'Ongoing duration up to now: seit + dative + present tense (not Perfekt).', example: 'Ich arbeite hier seit zwei Jahren.', dangerZone: 'Do not use Perfekt with seit for ongoing situations.' },
  { id: 'b2-qr-45', title: 'Vor + dative = ago', rule: 'Vor + dative time expression = a point in the past (finished).', example: 'Das GesprÃ¤ch fand vor einer Woche statt.', dangerZone: 'Do not confuse mit seit (ongoing) vs. vor (completed past point).' },
  { id: 'b2-qr-46', title: 'Kennen vs. wissen', rule: 'Kennen = acquaintance (person, place, thing). Wissen = facts, information, answers.', example: 'Ich kenne Berlin. / Ich weiÃŸ, wo der Bahnhof ist.', dangerZone: 'Do not use wissen with direct objects for people/places.' },
  { id: 'b2-qr-47', title: 'Nicht mÃ¼ssen vs. nicht dÃ¼rfen', rule: '"Nicht mÃ¼ssen" = do not have to. "Nicht dÃ¼rfen" = must not / not allowed to. "Nicht brauchen zu" also means no need to.', example: 'Du musst das nicht machen. / Du darfst das nicht machen.', dangerZone: 'Do not translate English "must not" with nicht mÃ¼ssen; use nicht dÃ¼rfen for prohibition.' },
  { id: 'b2-qr-48', title: 'Als vs. wie (comparison)', rule: 'Als = unequal comparison (more/less than). Wie = equal comparison (as â€¦ as).', example: 'Schneller als ich. / Genauso schnell wie ich.', dangerZone: 'Do not combine als and wie: "als wie" is non-standard.' },
  { id: 'b2-qr-49', title: 'Von vs. durch in passive', rule: 'Von = agent (person/institution). Durch = cause, means, or instrument.', example: 'ZerstÃ¶rt durch Feuer (cause) vs. gerettet von der Feuerwehr (agent).', dangerZone: 'Do not use durch for the main agent of a conscious action.' },
  { id: 'b2-qr-50', title: 'Lassen â€” four uses', rule: '(1) causal: Ich lasse es liefern. (2) permissive: Lass mich helfen. (3) sich lassen: kann gemacht werden. (4) Lass uns: let\'s.', example: 'Das lÃ¤sst sich nicht vermeiden.', dangerZone: 'Do not confuse the four uses â€” context determines meaning.' }
];

export const b2CommonMistakes = [
  { id: 'b2-cm-01', wrong: 'NÃ¤mlich ist das Problem zu groÃŸ.', correct: 'Das Problem ist nÃ¤mlich zu groÃŸ.', explanation: 'NÃ¤mlich is a mid-field particle, never sentence-initial with inversion.', topicId: 'b2-connector-advanced' },
  { id: 'b2-cm-02', wrong: 'Je mehr sie Ã¼bt, desto sie besser wird.', correct: 'Je mehr sie Ã¼bt, desto besser wird sie.', explanation: 'The desto-clause uses V2 order: desto + adjective + conjugated verb + subject.', topicId: 'b2-subordinate-clause-types' },
  { id: 'b2-cm-03', wrong: 'Er kam, ohne zu mich zu fragen.', correct: 'Er kam, ohne mich zu fragen.', explanation: 'Ohne zu + infinitive: the zu belongs before the infinitive only; object goes before zu.', topicId: 'b2-subordinate-clause-types' },
  { id: 'b2-cm-04', wrong: 'Alles, das ich weiÃŸ, habe ich gesagt.', correct: 'Alles, was ich weiÃŸ, habe ich gesagt.', explanation: 'Was is the relative pronoun after alles, nichts, etwas, not das.', topicId: 'b2-relative-clauses-advanced' },
  { id: 'b2-cm-05', wrong: 'Das ist das Thema, worÃ¼ber der Kollege spricht.', correct: 'Das ist das Thema, Ã¼ber das der Kollege spricht. OR: â€¦ worÃ¼ber der Kollege spricht (thing = both ok; fÃ¼r Person: Ã¼ber den).', explanation: 'Wo-compounds are for thing/idea antecedents; over person use preposition + relative pronoun.', topicId: 'b2-relative-clauses-advanced' },
  { id: 'b2-cm-06', wrong: 'Der auf dem Tisch liegender Bericht ist neu.', correct: 'Der auf dem Tisch liegende Bericht ist neu.', explanation: 'Participial attributes take adjective endings: after definite article nominative masculine â†’ -e.', topicId: 'b2-participial-attributes' },
  { id: 'b2-cm-07', wrong: 'Wenn er frÃ¼her kommen wÃ¼rde, hÃ¤tten wir begonnen.', correct: 'Wenn er frÃ¼her gekommen wÃ¤re, hÃ¤tten wir begonnen.', explanation: 'Past unreal condition: wÃ¤re + Partizip II in the wenn-clause, not wÃ¼rde.', topicId: 'b2-konjunktiv2-advanced' },
  { id: 'b2-cm-08', wrong: 'Er tut so, als ob er alles weiÃŸ.', correct: 'Er tut so, als ob er alles wÃ¼sste.', explanation: 'Als ob always requires Konjunktiv II â€” it expresses an unreal or uncertain comparison.', topicId: 'b2-konjunktiv2-advanced' },
  { id: 'b2-cm-09', wrong: 'Die TÃ¼r ist geschlossen worden. (to mean: the door is in a closed state)', correct: 'Die TÃ¼r ist geschlossen. (Zustandspassiv)', explanation: 'Zustandspassiv = sein + Partizip II without worden. "Ist worden" is Vorgangspassiv Perfekt.', topicId: 'b2-passive-advanced' },
  { id: 'b2-cm-10', wrong: 'Das hÃ¤tte vermieden werden kÃ¶nnen hat.', correct: 'Das hÃ¤tte vermieden werden kÃ¶nnen.', explanation: 'In the double infinitive with modals, no extra auxiliary hat at the end is needed.', topicId: 'b2-passive-advanced' },
  { id: 'b2-cm-11', wrong: 'Der Zeuge sagte, er ist nicht dabei gewesen.', correct: 'Der Zeuge sagte, er sei nicht dabei gewesen.', explanation: 'Formal reported speech uses Konjunktiv I (sei); "ist" is indicative and implies the speaker endorses the claim.', topicId: 'b2-reported-speech' },
  { id: 'b2-cm-12', wrong: 'Sie sagten, sie kommen morgen. (Konjunktiv I of kommen, 3rd plural)', correct: 'Sie sagten, sie kÃ¤men morgen.', explanation: 'Kommen (Konjunktiv I 3rd plural) = kommen (indicative) â€” ambiguous. Use Konjunktiv II kÃ¤men as fallback.', topicId: 'b2-reported-speech' },
  { id: 'b2-cm-13', wrong: 'Die Entscheidungen hat viel Einfluss.', correct: 'Die Entscheidung hat groÃŸen Einfluss.', explanation: 'Entscheidung is singular feminine; plural is Entscheidungen. Also groÃŸen (adjective declension).', topicId: 'b2-nominalization' },
  { id: 'b2-cm-14', wrong: 'Aufgrund dem schlechten Wetter â€¦', correct: 'Aufgrund des schlechten Wetters â€¦', explanation: 'Aufgrund always takes genitive â€” des schlechten Wetters.', topicId: 'b2-prepositions-advanced' },
  { id: 'b2-cm-15', wrong: 'Ich kÃ¼mmere mich um dem Problem.', correct: 'Ich kÃ¼mmere mich um das Problem.', explanation: 'Sich kÃ¼mmern um + accusative. Um triggers accusative, not dative.', topicId: 'b2-verb-patterns-advanced' },
  { id: 'b2-cm-16', wrong: 'Ich stelle das Buch im Regal.', correct: 'Ich stelle das Buch ins Regal.', explanation: 'Stellen (transitive, directional) â†’ Wohin? â†’ accusative â†’ ins (in + das = ins).', topicId: 'b2-prepositions-advanced' },
  { id: 'b2-cm-17', wrong: 'Hallo Frau MÃ¼ller, â€¦', correct: 'Sehr geehrte Frau MÃ¼ller,', explanation: '"Hallo" is informal. Formal emails require "Sehr geehrte/r + Title + Name".', topicId: 'b2-formal-german' },
  { id: 'b2-cm-18', wrong: 'Du darfst das nicht bringen. (= you do not need to bring it)', correct: 'Du musst das nicht bringen. / Du brauchst das nicht zu bringen.', explanation: 'Nicht dÃ¼rfen is prohibition. No obligation is nicht mÃ¼ssen or brauchen nicht zu.', topicId: 'b2-meaning-differences' },
  { id: 'b2-cm-19', wrong: 'Ich weiÃŸ ihn seit drei Jahren.', correct: 'Ich kenne ihn seit drei Jahren.', explanation: 'Kennen = to know a person (acquaintance). Wissen = to know a fact.', topicId: 'b2-meaning-differences' },
  { id: 'b2-cm-20', wrong: 'Sie ist schneller als wie ich.', correct: 'Sie ist schneller als ich.', explanation: '"Als wie" is non-standard. Use als alone for unequal comparisons.', topicId: 'b2-meaning-differences' },
  { id: 'b2-cm-21', wrong: 'Wegen dem Problem wurde der Termin verschoben.', correct: 'Wegen des Problems wurde der Termin verschoben.', explanation: 'Formal B2 writing prefers genitive after wegen.', topicId: 'b2-prepositions-advanced' },
  { id: 'b2-cm-22', wrong: 'Trotz den Schwierigkeiten haben wir weitergemacht.', correct: 'Trotz der Schwierigkeiten haben wir weitergemacht.', explanation: 'Formal trotz takes genitive.', topicId: 'b2-prepositions-advanced' },
  { id: 'b2-cm-23', wrong: 'WÃ¤hrend dem GesprÃ¤ch klingelte das Telefon.', correct: 'WÃ¤hrend des GesprÃ¤chs klingelte das Telefon.', explanation: 'WÃ¤hrend as a preposition takes genitive in formal writing.', topicId: 'b2-prepositions-advanced' },
  { id: 'b2-cm-24', wrong: 'Alle wichtige Unterlagen fehlen.', correct: 'Alle wichtigen Unterlagen fehlen.', explanation: 'After alle, plural adjectives usually take -en.', topicId: 'b2-adjective-declension-quantifiers' },
  { id: 'b2-cm-25', wrong: 'Mehrere wichtigen GrÃ¼nde sprechen dafÃ¼r.', correct: 'Mehrere wichtige GrÃ¼nde sprechen dafÃ¼r.', explanation: 'Mehrere often behaves like no article in plural, so the adjective uses -e.', topicId: 'b2-adjective-declension-quantifiers' },
  { id: 'b2-cm-26', wrong: 'Etwas wichtig wurde vergessen.', correct: 'Etwas Wichtiges wurde vergessen.', explanation: 'Nominalized adjectives after etwas are capitalized and take -es.', topicId: 'b2-adjective-declension-quantifiers' },
  { id: 'b2-cm-27', wrong: 'Die gestern Unterlagen eingereichten sind vollstÃ¤ndig.', correct: 'Die gestern eingereichten Unterlagen sind vollstÃ¤ndig.', explanation: 'Participial attributes stand before the noun as one adjective-like phrase.', topicId: 'b2-participle-constructions-formal' },
  { id: 'b2-cm-28', wrong: 'Der von mir geschrieben Bericht liegt vor.', correct: 'Der von mir geschriebene Bericht liegt vor.', explanation: 'The participle needs the correct adjective ending before the noun.', topicId: 'b2-participle-constructions-formal' },
  { id: 'b2-cm-29', wrong: 'Das zu lÃ¶sen Problem ist komplex.', correct: 'Das zu lÃ¶sende Problem ist komplex.', explanation: 'Zu + Partizip I before nouns takes adjective endings.', topicId: 'b2-participle-constructions-formal' },
  { id: 'b2-cm-30', wrong: 'Falls dass die Versicherung zahlt, reparieren wir es.', correct: 'Falls die Versicherung zahlt, reparieren wir es.', explanation: 'Falls already introduces the condition; do not add dass.', topicId: 'b2-subordinate-clause-types' },
  { id: 'b2-cm-31', wrong: 'Sobald die Antwort kommt an, informiere ich Sie.', correct: 'Sobald die Antwort ankommt, informiere ich Sie.', explanation: 'Sobald is subordinating; the finite verb goes to the end, including separable prefix.', topicId: 'b2-subordinate-clause-types' },
  { id: 'b2-cm-32', wrong: 'Je frÃ¼her wir beginnen, desto wir schneller fertig werden.', correct: 'Je frÃ¼her wir beginnen, desto schneller werden wir fertig.', explanation: 'The desto-clause uses V2 order after the comparative phrase.', topicId: 'b2-subordinate-clause-types' },
  { id: 'b2-cm-33', wrong: 'Trotzdem es geregnet hat, sind wir gegangen.', correct: 'Obwohl es geregnet hat, sind wir gegangen. / Es hat geregnet. Trotzdem sind wir gegangen.', explanation: 'Obwohl is subordinating; trotzdem is an adverbial connector with V2.', topicId: 'b2-connector-advanced' },
  { id: 'b2-cm-34', wrong: 'Obwohl sind die Kosten hoch, ist die LÃ¶sung sinnvoll.', correct: 'Obwohl die Kosten hoch sind, ist die LÃ¶sung sinnvoll.', explanation: 'Obwohl sends the verb to the end of its clause.', topicId: 'b2-subordinate-clause-types' },
  { id: 'b2-cm-35', wrong: 'Zusammenfassend man kann sagen, dass ...', correct: 'Zusammenfassend kann man sagen, dass ...', explanation: 'Fronted adverbials trigger V2 inversion.', topicId: 'b2-connector-advanced' },
  { id: 'b2-cm-36', wrong: 'Ich wÃ¤re dankbar, wenn Sie schicken mir die Unterlagen.', correct: 'Ich wÃ¤re dankbar, wenn Sie mir die Unterlagen schicken kÃ¶nnten.', explanation: 'The wenn-clause is verb-final and the request should use Konjunktiv II.', topicId: 'b2-formal-german' },
  { id: 'b2-cm-37', wrong: 'Ich bitte Sie zu antworten mir schnell.', correct: 'Ich bitte Sie, mir schnell zu antworten.', explanation: 'With bitten + zu-infinitive, the object comes before zu + infinitive.', topicId: 'b2-verb-patterns-advanced' },
  { id: 'b2-cm-38', wrong: 'Es hÃ¤ngt davon ab, dass alle zustimmen.', correct: 'Es hÃ¤ngt davon ab, ob alle zustimmen.', explanation: 'When the result is uncertain, use ob, not dass.', topicId: 'b2-verb-patterns-advanced' },
  { id: 'b2-cm-39', wrong: 'Wir verzichten auf weitere AnsprÃ¼chen.', correct: 'Wir verzichten auf weitere AnsprÃ¼che.', explanation: 'Verzichten auf takes accusative.', topicId: 'b2-verb-patterns-advanced' },
  { id: 'b2-cm-40', wrong: 'Sie besteht aus eine PrÃ¼fung und ein GesprÃ¤ch.', correct: 'Sie besteht aus einer PrÃ¼fung und einem GesprÃ¤ch.', explanation: 'Bestehen aus takes dative.', topicId: 'b2-verb-patterns-advanced' },
  { id: 'b2-cm-41', wrong: 'Der Vertrag ist unterschrieben worden. (to mean current state only)', correct: 'Der Vertrag ist unterschrieben.', explanation: 'Use Zustandspassiv for the current state; Vorgangspassiv Perfekt describes the completed process.', topicId: 'b2-passive-advanced' },
  { id: 'b2-cm-42', wrong: 'Das Problem kann lÃ¶sen sich.', correct: 'Das Problem lÃ¤sst sich lÃ¶sen.', explanation: 'Sich lassen + infinitive expresses passive-like possibility.', topicId: 'b2-passive-advanced' },
  { id: 'b2-cm-43', wrong: 'Der Schaden wurde von dem Sturm verursacht.', correct: 'Der Schaden wurde durch den Sturm verursacht.', explanation: 'Use durch for cause or means; von is mainly for agents.', topicId: 'b2-passive-advanced' },
  { id: 'b2-cm-44', wrong: 'Die Zeitung sagt, der Minister ist zurÃ¼ckgetreten.', correct: 'Die Zeitung berichtet, der Minister sei zurÃ¼ckgetreten.', explanation: 'Formal reported speech uses Konjunktiv I to distance the report.', topicId: 'b2-reported-speech' },
  { id: 'b2-cm-45', wrong: 'Sie sagte, sie kommen morgen.', correct: 'Sie sagte, sie komme morgen.', explanation: 'Third-person singular reported speech uses Konjunktiv I komme.', topicId: 'b2-reported-speech' },
  { id: 'b2-cm-46', wrong: 'Er fragte, wann beginnt der Kurs.', correct: 'Er fragte, wann der Kurs beginne / beginnt.', explanation: 'Reported questions keep verb-final order; formal style may use Konjunktiv I.', topicId: 'b2-reported-speech' },
  { id: 'b2-cm-47', wrong: 'Durch Krankheit konnte er nicht teilnehmen.', correct: 'Wegen seiner Krankheit konnte er nicht teilnehmen.', explanation: 'For personal reasons/illness, wegen + genitive sounds more natural than durch.', topicId: 'b2-nominalization' },
  { id: 'b2-cm-48', wrong: 'Die DurchfÃ¼hrung von die MaÃŸnahmen dauert lange.', correct: 'Die DurchfÃ¼hrung der MaÃŸnahmen dauert lange.', explanation: 'Formal nominal style often uses genitive noun phrases.', topicId: 'b2-nominalization' },
  { id: 'b2-cm-49', wrong: 'Hiermit ich lege Widerspruch ein.', correct: 'Hiermit lege ich Widerspruch ein.', explanation: 'Hiermit in position 1 triggers V2 inversion.', topicId: 'b2-formal-german' },
  { id: 'b2-cm-50', wrong: 'Ich nehme den Vertrag mit zum Termin. (when you mean bring it there)', correct: 'Ich bringe den Vertrag zum Termin mit.', explanation: 'Mitbringen means bring along to a place; nehmen often focuses on taking from here.', topicId: 'b2-meaning-differences' }
];

export const b2SurvivalGrammar = [
  {
    id: 'b2-sg-01',
    title: 'Information Focus',
    usage: 'Move one element to position 1 to make it the topic or contrast point.',
    examples: [
      { german: 'Den Bericht hat die Leiterin gestern genehmigt.', english: 'The report was approved by the head yesterday.' },
      { german: 'Wegen der Kosten mussten wir den Plan ändern.', english: 'Because of the costs, we had to change the plan.' }
    ]
  },
  {
    id: 'b2-sg-02',
    title: 'Formal Consequence',
    usage: 'Use infolgedessen, folglich, daher, and deshalb for consequences with V2 word order.',
    examples: [
      { german: 'Infolgedessen musste das Projekt verschoben werden.', english: 'As a result, the project had to be postponed.' },
      { german: 'Folglich wurden weitere Maßnahmen beschlossen.', english: 'Consequently, further measures were decided.' }
    ]
  },
  {
    id: 'b2-sg-03',
    title: 'Concession Pair',
    usage: 'Use obwohl for a verb-final clause and dennoch/trotzdem for V2 contrast.',
    examples: [
      { german: 'Obwohl die Lage schwierig ist, bleibt das Team motiviert.', english: 'Although the situation is difficult, the team remains motivated.' },
      { german: 'Die Lage ist schwierig; dennoch bleibt das Team motiviert.', english: 'The situation is difficult; nevertheless, the team remains motivated.' }
    ]
  },
  {
    id: 'b2-sg-04',
    title: 'Je Desto',
    usage: 'Express proportional relationships in arguments and analysis.',
    examples: [
      { german: 'Je klarer die Ziele sind, desto effizienter wird die Umsetzung.', english: 'The clearer the goals are, the more efficient the implementation becomes.' },
      { german: 'Je früher wir beginnen, desto besser können wir planen.', english: 'The earlier we begin, the better we can plan.' }
    ]
  },
  {
    id: 'b2-sg-05',
    title: 'Relative Was',
    usage: 'Use was after alles, nichts, etwas, vieles, and for whole-clause reference.',
    examples: [
      { german: 'Alles, was wir wissen, haben wir mitgeteilt.', english: 'Everything we know, we have communicated.' },
      { german: 'Der Termin wurde verschoben, was mich überrascht hat.', english: 'The appointment was postponed, which surprised me.' }
    ]
  },
  {
    id: 'b2-sg-06',
    title: 'Relative Clause With Preposition',
    usage: 'Use preposition + relative pronoun for people and formal writing.',
    examples: [
      { german: 'Die Stadt, in der ich wohne, ist sehr teuer.', english: 'The city in which I live is very expensive.' },
      { german: 'Der Kollege, mit dem ich gesprochen habe, ist zuständig.', english: 'The colleague with whom I spoke is responsible.' }
    ]
  },
  {
    id: 'b2-sg-07',
    title: 'Participial Attribute',
    usage: 'Compress relative clauses in formal writing with participles before nouns.',
    examples: [
      { german: 'Die gestern eingereichten Unterlagen werden geprüft.', english: 'The documents submitted yesterday are being checked.' },
      { german: 'Die von der Kommission beschlossenen Maßnahmen treten sofort in Kraft.', english: 'The measures decided by the commission take effect immediately.' }
    ]
  },
  {
    id: 'b2-sg-08',
    title: 'Zu Partizip I',
    usage: 'Use zu + Partizip I before nouns for formal to-be-done meaning.',
    examples: [
      { german: 'Das zu lösende Problem ist komplex.', english: 'The problem to be solved is complex.' },
      { german: 'Die zu bezahlende Rechnung liegt dem Schreiben bei.', english: 'The invoice to be paid is enclosed with the letter.' }
    ]
  },
  {
    id: 'b2-sg-09',
    title: 'Unreal Past',
    usage: 'Use hätte/wäre + Partizip II for unreal past conditions.',
    examples: [
      { german: 'Wenn ich das gewusst hätte, hätte ich anders reagiert.', english: 'If I had known that, I would have reacted differently.' },
      { german: 'Wenn wir früher gekommen wären, hätten wir den Zug erreicht.', english: 'If we had come earlier, we would have caught the train.' }
    ]
  },
  {
    id: 'b2-sg-10',
    title: 'Als Ob',
    usage: 'Use als ob + Konjunktiv II to express unreal comparisons.',
    examples: [
      { german: 'Er verhält sich, als ob er alles wüsste.', english: 'He acts as if he knew everything.' },
      { german: 'Es sieht so aus, als wäre niemand informiert worden.', english: 'It looks as if nobody had been informed.' }
    ]
  },
  {
    id: 'b2-sg-11',
    title: 'Polite Complaint',
    usage: 'Use Konjunktiv II to make complaints firm but professional.',
    examples: [
      { german: 'Ich wäre Ihnen dankbar, wenn Sie die Rechnung erneut prüfen könnten.', english: 'I would be grateful if you could check the invoice again.' },
      { german: 'Könnten Sie mir bitte mitteilen, weshalb die Frist verkürzt wurde?', english: 'Could you please tell me why the deadline was shortened?' }
    ]
  },
  {
    id: 'b2-sg-12',
    title: 'Process Passive',
    usage: 'Use werden + Partizip II when the action or process matters.',
    examples: [
      { german: 'Der Antrag wird derzeit bearbeitet.', english: 'The application is currently being processed.' },
      { german: 'Die Unterlagen wurden gestern geprüft.', english: 'The documents were checked yesterday.' }
    ]
  },
  {
    id: 'b2-sg-13',
    title: 'State Passive',
    usage: 'Use sein + Partizip II when the resulting state matters.',
    examples: [
      { german: 'Das Büro ist bereits geschlossen.', english: 'The office is already closed.' },
      { german: 'Der Vertrag ist unterschrieben.', english: 'The contract is signed.' }
    ]
  },
  {
    id: 'b2-sg-14',
    title: 'Passive Alternative',
    usage: 'Use sich lassen + infinitive for can-be-done meaning.',
    examples: [
      { german: 'Das Problem lässt sich nicht so einfach lösen.', english: 'The problem cannot be solved so easily.' },
      { german: 'Diese Regel lässt sich gut erklären.', english: 'This rule can be explained well.' }
    ]
  },
  {
    id: 'b2-sg-15',
    title: 'Konjunktiv I Report',
    usage: 'Use Konjunktiv I in formal reported speech to avoid endorsing the statement.',
    examples: [
      { german: 'Die Behörde erklärte, die Lage sei unter Kontrolle.', english: 'The authority stated that the situation was under control.' },
      { german: 'Der Sprecher sagte, man habe bereits reagiert.', english: 'The spokesperson said that they had already reacted.' }
    ]
  },
  {
    id: 'b2-sg-16',
    title: 'Reported Command',
    usage: 'Use sollen in reported commands, requests, and official instructions.',
    examples: [
      { german: 'Der Arzt sagte, ich solle mich ausruhen.', english: 'The doctor said I should rest.' },
      { german: 'Die Behörde schrieb, wir sollten die Unterlagen nachreichen.', english: 'The authority wrote that we should submit the documents later.' }
    ]
  },
  {
    id: 'b2-sg-17',
    title: 'Nominal Style',
    usage: 'Use nouns to make formal writing compact, but keep it readable.',
    examples: [
      { german: 'Wegen seiner Krankheit konnte er nicht teilnehmen.', english: 'Because of his illness, he could not participate.' },
      { german: 'Die Durchführung der Maßnahmen erfordert sorgfältige Planung.', english: 'The implementation of the measures requires careful planning.' }
    ]
  },
  {
    id: 'b2-sg-18',
    title: 'Genitive Prepositions',
    usage: 'Use wegen, trotz, während, aufgrund, innerhalb, and außerhalb with genitive in formal writing.',
    examples: [
      { german: 'Aufgrund der Ergebnisse wurde die Strategie angepasst.', english: 'Due to the results, the strategy was adjusted.' },
      { german: 'Innerhalb der Frist müssen alle Unterlagen eingereicht werden.', english: 'All documents must be submitted within the deadline.' }
    ]
  },
  {
    id: 'b2-sg-19',
    title: 'Formal Reference Phrases',
    usage: 'Use in Bezug auf, im Vergleich zu, im Gegensatz zu, and mithilfe von in formal texts.',
    examples: [
      { german: 'In Bezug auf Ihre Anfrage benötigen wir weitere Informationen.', english: 'Regarding your inquiry, we need further information.' },
      { german: 'Im Vergleich zu früher ist das Verfahren einfacher.', english: 'Compared with before, the procedure is easier.' }
    ]
  },
  {
    id: 'b2-sg-20',
    title: 'Verb Preposition Frame',
    usage: 'Learn verb, preposition, and case as one unit.',
    examples: [
      { german: 'Ich verzichte auf weitere Ansprüche.', english: 'I waive further claims.' },
      { german: 'Der Bericht weist auf mehrere Risiken hin.', english: 'The report points out several risks.' }
    ]
  },
  {
    id: 'b2-sg-21',
    title: 'Da Wo Compounds',
    usage: 'Use da-/wo-compounds for things and abstract ideas, not people.',
    examples: [
      { german: 'Es kommt darauf an, ob alle zustimmen.', english: 'It depends on whether everyone agrees.' },
      { german: 'Worauf beziehen Sie sich genau?', english: 'What exactly are you referring to?' }
    ]
  },
  {
    id: 'b2-sg-22',
    title: 'Fixed Verb Noun Combination',
    usage: 'Use common formal verb-noun combinations instead of translating word for word.',
    examples: [
      { german: 'Wir müssen eine Entscheidung treffen.', english: 'We have to make a decision.' },
      { german: 'Ich möchte einen Antrag stellen.', english: 'I would like to submit an application.' }
    ]
  },
  {
    id: 'b2-sg-23',
    title: 'Formal Objection',
    usage: 'Use Widerspruch einlegen and hiermit in official letters.',
    examples: [
      { german: 'Hiermit lege ich Widerspruch gegen den Bescheid ein.', english: 'I hereby file an objection against the decision.' },
      { german: 'Ich bitte um eine schriftliche Bestätigung des Eingangs.', english: 'I request written confirmation of receipt.' }
    ]
  },
  {
    id: 'b2-sg-24',
    title: 'Application Email',
    usage: 'Use formal request and attachment language for applications.',
    examples: [
      { german: 'Anbei sende ich Ihnen meine vollständigen Bewerbungsunterlagen.', english: 'Attached I am sending you my complete application documents.' },
      { german: 'Für Rückfragen stehe ich Ihnen gern zur Verfügung.', english: 'I am gladly available for any questions.' }
    ]
  },
  {
    id: 'b2-sg-25',
    title: 'Müssen, Dürfen, Brauchen',
    usage: 'Separate no obligation from prohibition.',
    examples: [
      { german: 'Du musst das nicht machen.', english: 'You do not have to do that.' },
      { german: 'Du darfst das nicht machen.', english: 'You are not allowed to do that.' }
    ]
  },
  {
    id: 'b2-sg-26',
    title: 'Seit and Vor',
    usage: 'Use seit for ongoing duration and vor for a completed point in the past.',
    examples: [
      { german: 'Ich arbeite hier seit zwei Jahren.', english: 'I have worked here for two years.' },
      { german: 'Das Gespräch fand vor einer Woche statt.', english: 'The conversation took place a week ago.' }
    ]
  },
  {
    id: 'b2-sg-27',
    title: 'Kennen and Wissen',
    usage: 'Use kennen for familiarity and wissen for facts.',
    examples: [
      { german: 'Ich kenne diese Stadt gut.', english: 'I know this city well.' },
      { german: 'Ich weiß, warum der Termin verschoben wurde.', english: 'I know why the appointment was postponed.' }
    ]
  },
  {
    id: 'b2-sg-28',
    title: 'Formal Summary',
    usage: 'Use zusammenfassend and abschließend to close arguments.',
    examples: [
      { german: 'Zusammenfassend lässt sich sagen, dass die Vorteile überwiegen.', english: 'In summary, it can be said that the advantages outweigh the disadvantages.' },
      { german: 'Abschließend möchte ich betonen, dass eine schnelle Lösung wichtig ist.', english: 'Finally, I would like to emphasize that a quick solution is important.' }
    ]
  }
];