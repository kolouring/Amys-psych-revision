/* ===========================================================
   AQA A-Level Psychology Revision Site — shared script
   =========================================================== */

/* ---------- Theme: light pink unless the reader switches ---------- */
window.toggleTheme = function () {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("psych-theme", next); } catch (e) {}
};

/* Which topic a page asked for, e.g. quiz.html?topic=Memory */
function askedTopic(list) {
  const t = new URLSearchParams(location.search).get("topic");
  return list.includes(t) ? t : null;
}
/* Progress, saved in this browser only */
const PKEY = "psych-progress";
let progress = { read: {}, quiz: {}, cards: {}, practice: {}, drafts: {} };
try { Object.assign(progress, JSON.parse(localStorage.getItem(PKEY) || "{}")); } catch (e) {}
function saveProgress() { try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) {} }
const DAY = 864e5;
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / DAY); };
/* Days until a card comes back, after 1, 2, 3... right answers in a row */
const GAPS = [1, 3, 7, 14, 30];
const cardId = (topic, c) => topic + "|" + c.q;
const isDue = id => !progress.cards[id] || progress.cards[id].due <= today();
const mainTopics = () => Object.keys(FLASHCARDS).filter(t => !t.startsWith("Older spec"));

/* Change a card without showing the next answer mid-flip */
function resetCard(card) {
  card.classList.add("swap");
  card.classList.remove("flipped");
  void card.offsetWidth;
  card.classList.remove("swap");
}

/* ===========================================================
   FLASHCARD DATA  (topic => [ {q, a} ])
   =========================================================== */
const FLASHCARDS = {
  "Social Influence": [
    { q: "What are the two types of conformity on the current spec?", a: "Compliance (public only) and internalisation (genuinely accepted)." },
    { q: "What two explanations for conformity did Deutsch & Gerard propose?", a: "Informational Social Influence (ISI) and Normative Social Influence (NSI)." },
    { q: "What % conformity did Asch find on critical trials?", a: "About 37% (36.8%) of responses conformed to the wrong answer." },
    { q: "Name three variables Asch found affected conformity.", a: "Group size, unanimity, and task difficulty." },
    { q: "What % of Milgram's participants gave the full 450V?", a: "65% went to the maximum voltage." },
    { q: "Name Milgram's situational variables affecting obedience.", a: "Proximity, location, and uniform." },
    { q: "What is the Agentic State?", a: "Acting as an agent for an authority figure, feeling no personal responsibility." },
    { q: "What is a Dispositional explanation for obedience?", a: "The Authoritarian Personality (Adorno) — measured with the F-scale." },
    { q: "Name two explanations of resistance to social influence.", a: "Social support and Locus of control (internal vs external)." },
    { q: "What three things make a minority influential?", a: "Consistency, commitment and flexibility." }
  ],
  "Memory": [
    { q: "What are the three stores in the Multi-Store Model?", a: "Sensory register, Short-term memory (STM), Long-term memory (LTM)." },
    { q: "Capacity and duration of STM?", a: "Capacity ~7±2 items (Miller); duration ~18–30 seconds (Peterson & Peterson)." },
    { q: "How is STM coded vs LTM (Baddeley)?", a: "STM is coded acoustically; LTM is coded semantically." },
    { q: "Name the components of the Working Memory Model.", a: "Central executive, phonological loop, visuo-spatial sketchpad, episodic buffer." },
    { q: "What are the two explanations for forgetting?", a: "Interference (proactive & retroactive) and retrieval failure (cues)." },
    { q: "What is the Encoding Specificity Principle?", a: "Cues help retrieval if present at both encoding and retrieval (Tulving)." },
    { q: "What are the factors affecting Eyewitness Testimony?", a: "Misleading information (leading questions, post-event discussion) and anxiety." },
    { q: "What did Loftus & Palmer (1974) find?", a: "Leading questions ('smashed' vs 'hit') altered speed estimates and memory of broken glass." },
    { q: "What are the stages of the Cognitive Interview?", a: "Report everything, reinstate context, reverse order, change perspective." }
  ],
  "Attachment": [
    { q: "What did Lorenz's geese study show?", a: "Imprinting — attachment to the first moving object seen, within a critical period." },
    { q: "What did Harlow's monkeys show?", a: "Contact comfort matters more than food for attachment." },
    { q: "What are the three attachment types in the Strange Situation?", a: "Secure (B), Insecure-avoidant (A), Insecure-resistant (C)." },
    { q: "What % of infants were securely attached in Ainsworth's US sample?", a: "About 66% secure, ~22% avoidant, ~12% resistant." },
    { q: "What did Van IJzendoorn find culturally?", a: "Secure is most common everywhere; variation within cultures > between cultures." },
    { q: "What is Bowlby's Monotropic theory? Key terms?", a: "One special attachment; social releasers, critical period, internal working model, continuity hypothesis." },
    { q: "What did Bowlby's 44 Thieves study suggest?", a: "Maternal deprivation linked to affectionless psychopathy." },
    { q: "What did Romanian orphan studies (Rutter) show?", a: "Effects of institutionalisation: disinhibited attachment, lower IQ; recovery better if adopted before 6 months." }
  ],
  "Psychopathology": [
    { q: "Name the four definitions of abnormality.", a: "Statistical infrequency, deviation from social norms, failure to function adequately, deviation from ideal mental health." },
    { q: "What are Jahoda's criteria for ideal mental health?", a: "Self-actualisation, autonomy, resistance to stress, accurate perception of reality, positive self-attitudes, environmental mastery." },
    { q: "Behavioural, emotional, cognitive characteristics of phobias?", a: "B: avoidance/panic; E: anxiety/fear; C: irrational beliefs/selective attention." },
    { q: "How does the Two-Process Model explain phobias?", a: "Acquired by classical conditioning; maintained by operant conditioning (negative reinforcement)." },
    { q: "How are phobias treated behaviourally?", a: "Systematic desensitisation (counter-conditioning + hierarchy) and flooding." },
    { q: "Characteristics of depression?", a: "B: reduced activity/sleep; E: low mood, worthlessness; C: negative thoughts, absolutist thinking." },
    { q: "What is Beck's cognitive explanation of depression?", a: "Negative triad (self, world, future), faulty processing, negative self-schema." },
    { q: "What is Ellis's ABC model?", a: "Activating event → Beliefs (rational/irrational) → Consequences." },
    { q: "How is depression treated cognitively?", a: "CBT — Beck's cognitive therapy and Ellis's REBT (dispute irrational beliefs)." },
    { q: "How is OCD explained biologically?", a: "Genetic (COMT, SERT genes) and neural (low serotonin, overactive basal ganglia/frontal lobes)." },
    { q: "How is OCD treated biologically?", a: "SSRIs (e.g., fluoxetine) to increase serotonin." }
  ],
  "Approaches": [
    { q: "What are the assumptions of the behaviourist approach?", a: "Behaviour is learned; study observable behaviour; classical & operant conditioning." },
    { q: "What is Social Learning Theory? Key study?", a: "Learning via observation & imitation of role models (mediational processes); Bandura's Bobo doll." },
    { q: "What are the mediational processes in SLT?", a: "Attention, retention, motor reproduction, motivation." },
    { q: "Key features of the cognitive approach?", a: "Internal mental processes, schemas, inference, theoretical & computer models." },
    { q: "What is the biological approach's view?", a: "Behaviour has a physical basis: genes, neurochemistry, brain structure, evolution." },
    { q: "What is the humanistic approach's focus?", a: "Free will, self-actualisation (Maslow's hierarchy), conditions of worth, congruence (Rogers)." },
    { q: "Key concepts of the psychodynamic approach?", a: "Unconscious, tripartite personality (id, ego, superego), psychosexual stages, defence mechanisms." },
    { q: "What did Bandura's Bobo doll study find?", a: "Children imitated aggressive models, especially same-sex; vicarious reinforcement mattered." }
  ],
  "Biopsychology": [
    { q: "Divisions of the nervous system?", a: "CNS (brain + spinal cord) and PNS (somatic + autonomic → sympathetic/parasympathetic)." },
    { q: "What does the endocrine system do?", a: "Uses glands to release hormones into the bloodstream (slower, widespread effects)." },
    { q: "Describe the fight-or-flight response.", a: "Stressor → hypothalamus → sympathetic ANS → adrenal medulla → adrenaline → arousal." },
    { q: "What are the stages of synaptic transmission?", a: "Action potential → neurotransmitter released → crosses synapse → binds receptors → excitation/inhibition → reuptake." },
    { q: "Difference: sensory, relay, motor neurons?", a: "Sensory: PNS→CNS; Relay: connect neurons; Motor: CNS→effectors." },
    { q: "What are the four lobes of the brain?", a: "Frontal, parietal, temporal, occipital." },
    { q: "Broca's vs Wernicke's area?", a: "Broca's (frontal) = speech production; Wernicke's (temporal) = language comprehension." },
    { q: "Ways of studying the brain?", a: "fMRI, EEG, ERPs, post-mortem examinations." }
  ],
  "Research Methods": [
    { q: "What is an aim vs a hypothesis?", a: "Aim: general purpose; Hypothesis: a precise, testable statement." },
    { q: "Directional vs non-directional hypothesis?", a: "Directional (one-tailed) states direction; non-directional (two-tailed) does not." },
    { q: "Independent vs dependent variable?", a: "IV: what is manipulated; DV: what is measured." },
    { q: "Name the experimental designs.", a: "Independent groups, repeated measures, matched pairs." },
    { q: "Types of experiment?", a: "Lab, field, natural, quasi." },
    { q: "Types of sampling?", a: "Random, systematic, stratified, opportunity, volunteer." },
    { q: "What are the BPS ethical issues?", a: "Informed consent, deception, protection from harm, confidentiality, right to withdraw." },
    { q: "Measures of central tendency and dispersion?", a: "Central: mean, median, mode. Dispersion: range, standard deviation." },
    { q: "What p-value is the standard level of significance?", a: "p ≤ 0.05 (5%)." },
    { q: "Type I vs Type II error?", a: "Type I: false positive (reject true null); Type II: false negative (accept false null)." }
  ],
  "Issues & Debates": [
    { q: "What is alpha bias?", a: "Exaggerating differences between men and women." },
    { q: "What is beta bias?", a: "Ignoring or minimising differences between men and women." },
    { q: "What is androcentrism?", a: "Treating male behaviour as the norm." },
    { q: "What is ethnocentrism?", a: "Judging other cultures by the standards of your own." },
    { q: "Etic vs emic?", a: "Etic: from outside, looking for universals. Emic: from inside one culture." },
    { q: "Hard vs soft determinism?", a: "Hard: all behaviour is caused, no free will. Soft: caused, but with some conscious choice." },
    { q: "Name three types of determinism.", a: "Biological, environmental, psychic." },
    { q: "What is biological reductionism?", a: "Explaining behaviour through genes, neurochemistry or brain structure." },
    { q: "Idiographic vs nomothetic?", a: "Idiographic: the individual in depth. Nomothetic: general laws for everyone." },
    { q: "What is socially sensitive research?", a: "Research with possible consequences for participants or the group they represent." }
  ],
  "Relationships": [
    { q: "What is the matching hypothesis?", a: "We choose partners of similar physical attractiveness to ourselves." },
    { q: "Name the three filters in filter theory.", a: "Social demography, similarity in attitudes, complementarity." },
    { q: "What are CL and CLalt?", a: "CL: what we think we deserve. CLalt: whether we could do better elsewhere." },
    { q: "Equity theory: what matters most?", a: "Fairness: a similar ratio of rewards to costs for both partners." },
    { q: "Three factors in Rusbult's model?", a: "Satisfaction, comparison with alternatives, investment size." },
    { q: "Duck's four phases?", a: "Intra-psychic, dyadic, social, grave-dressing." },
    { q: "What is absence of gating?", a: "Obstacles like shyness are hidden online, so relationships can get started." },
    { q: "Three levels of parasocial relationships?", a: "Entertainment–social, intense–personal, borderline–pathological." },
    { q: "What did Toma et al. (2008) find?", a: "Around 8 in 10 online daters lied about height, weight or age, but usually only slightly." }
  ],
  "Schizophrenia": [
    { q: "Name two positive symptoms.", a: "Hallucinations and delusions." },
    { q: "Name two negative symptoms.", a: "Speech poverty and avolition." },
    { q: "What did Gottesman (1991) find?", a: "Risk of about 48% for MZ twins, 17% for DZ twins, 1% in the general population." },
    { q: "Updated dopamine hypothesis?", a: "Too much activity in subcortical areas, too little in the prefrontal cortex." },
    { q: "What is the double bind?", a: "Contradictory messages from a parent that a child cannot satisfy (Bateson)." },
    { q: "What is expressed emotion?", a: "Criticism, hostility and over-involvement from family, linked to relapse." },
    { q: "Typical vs atypical antipsychotics?", a: "Typical (chlorpromazine) block dopamine. Atypical (clozapine) also act on other receptors, such as serotonin." },
    { q: "What is the diathesis–stress model?", a: "A vulnerability plus a stress trigger leads to the disorder." },
    { q: "Co-morbidity vs symptom overlap?", a: "Co-morbidity: two disorders together. Overlap: different disorders share symptoms." }
  ],
  "Forensic": [
    { q: "Top-down vs bottom-up profiling?", a: "Top-down: fit the crime to a type (FBI). Bottom-up: build up from data (Canter)." },
    { q: "Marauder vs commuter?", a: "Marauder offends near home. Commuter travels away." },
    { q: "Christiansen (1977) concordance rates?", a: "35% for male MZ twins, 13% for DZ twins." },
    { q: "Eysenck's criminal personality?", a: "High extraversion, neuroticism and psychoticism." },
    { q: "What is hostile attribution bias?", a: "Reading neutral behaviour as aggressive." },
    { q: "What is minimalisation?", a: "Downplaying how serious an offence was." },
    { q: "Differential association theory?", a: "Offending is learned through close contact with pro-crime attitudes and techniques." },
    { q: "Four aims of custodial sentencing?", a: "Deterrence, incapacitation, retribution, rehabilitation." },
    { q: "Three stages of anger management?", a: "Cognitive preparation, skills acquisition, application practice." }
  ],
  "Older spec (before 2027)": [
    { q: "What did Zimbardo's Stanford Prison Experiment show?", a: "People conform to social roles, even when they go against their morals (deindividuation)." },
    { q: "What are Tulving's three types of LTM?", a: "Episodic, semantic, and procedural." },
    { q: "What are the stages of attachment (Schaffer & Emerson)?", a: "Asocial, indiscriminate, specific, multiple attachments." },
    { q: "Name two caregiver–infant interactions.", a: "Reciprocity and interactional synchrony." },
    { q: "What are the endogenous pacemaker and exogenous zeitgeber?", a: "Pacemaker: SCN (internal clock); Zeitgeber: external cues like light." },
    { q: "What is a confounding variable?", a: "A variable (other than IV) that varies systematically with the IV, affecting the DV." }
  ]
};

/* ===========================================================
   QUIZ DATA  — [ {q, options:[], answer: index, topic} ]
   =========================================================== */
const QUIZ = [
  { topic: "Social Influence", q: "In Asch's study, roughly what percentage of responses conformed on critical trials?", options: ["12%", "37%", "65%", "80%"], answer: 1 },
  { topic: "Social Influence", q: "Conforming to fit in and be liked is best explained by:", options: ["Informational social influence", "Normative social influence", "Internalisation", "The agentic state"], answer: 1 },
  { topic: "Social Influence", q: "What percentage of Milgram's participants administered the full 450 volts?", options: ["45%", "100%", "65%", "26%"], answer: 2 },
  { topic: "Social Influence", q: "The Authoritarian Personality is a ______ explanation for obedience.", options: ["Situational", "Dispositional", "Cognitive", "Behavioural"], answer: 1 },
  { topic: "Memory", q: "According to Baddeley, how is information coded in LTM?", options: ["Acoustically", "Visually", "Semantically", "Phonologically"], answer: 2 },
  { topic: "Memory", q: "Which is NOT a component of the Working Memory Model?", options: ["Central executive", "Phonological loop", "Sensory register", "Episodic buffer"], answer: 2 },
  { topic: "Memory", q: "Loftus & Palmer (1974) investigated the effect of ______ on EWT.", options: ["Anxiety", "Leading questions", "Age", "Flashbulb memory"], answer: 1 },
  { topic: "Memory", q: "Retrieval failure occurs due to the absence of:", options: ["Rehearsal", "Cues", "Interference", "Chunking"], answer: 1 },
  { topic: "Attachment", q: "Harlow's monkey study demonstrated the importance of:", options: ["Food for attachment", "Contact comfort", "Imprinting", "The critical period"], answer: 1 },
  { topic: "Attachment", q: "Which attachment type shows high stranger anxiety and is hard to comfort on reunion?", options: ["Secure", "Insecure-avoidant", "Insecure-resistant", "Disinhibited"], answer: 2 },
  { topic: "Attachment", q: "Bowlby's idea that we form one special attachment is called:", options: ["Monotropy", "Reciprocity", "Imprinting", "The internal working model"], answer: 0 },
  { topic: "Attachment", q: "The Strange Situation was developed by:", options: ["Bowlby", "Lorenz", "Ainsworth", "Rutter"], answer: 2 },
  { topic: "Psychopathology", q: "Phobias are acquired through ______ in the two-process model.", options: ["Operant conditioning", "Classical conditioning", "Social learning", "Cognitive distortions"], answer: 1 },
  { topic: "Psychopathology", q: "Beck's cognitive explanation of depression includes the:", options: ["ABC model", "Negative triad", "F-scale", "Hierarchy of needs"], answer: 1 },
  { topic: "Psychopathology", q: "Which neurotransmitter is implicated in OCD?", options: ["Dopamine", "Serotonin", "Acetylcholine", "GABA"], answer: 1 },
  { topic: "Psychopathology", q: "Systematic desensitisation is used to treat:", options: ["Depression", "OCD", "Phobias", "Schizophrenia"], answer: 2 },
  { topic: "Approaches", q: "Bandura's Bobo doll study supports which approach?", options: ["Biological", "Social Learning Theory", "Psychodynamic", "Humanistic"], answer: 1 },
  { topic: "Approaches", q: "The id operates on the:", options: ["Reality principle", "Pleasure principle", "Morality principle", "Mediational principle"], answer: 1 },
  { topic: "Approaches", q: "Self-actualisation is a key concept of which approach?", options: ["Cognitive", "Behaviourist", "Humanistic", "Biological"], answer: 2 },
  { topic: "Biopsychology", q: "Which brain area is responsible for speech production?", options: ["Wernicke's area", "Broca's area", "The SCN", "The hypothalamus"], answer: 1 },
  { topic: "Biopsychology", q: "In fight-or-flight, adrenaline is released by the:", options: ["Pituitary gland", "Adrenal medulla", "Thyroid", "Pancreas"], answer: 1 },
  { topic: "Research Methods", q: "The standard level of significance in psychology is:", options: ["p ≤ 0.01", "p ≤ 0.05", "p ≤ 0.10", "p ≤ 0.50"], answer: 1 },
  { topic: "Research Methods", q: "A Type I error is:", options: ["A false negative", "A false positive", "A confounding variable", "A sampling error"], answer: 1 },
  { topic: "Research Methods", q: "Which sampling method involves self-selection?", options: ["Random", "Volunteer", "Systematic", "Stratified"], answer: 1 },
  { topic: "Social Influence", q: "Which change to Milgram's study cut obedience to 20%?", options: ["Moving to a run-down office", "Learner in the same room", "Experimenter in ordinary clothes", "A disobedient confederate"], answer: 2 },
  { topic: "Social Influence", q: "Someone who believes they control their own life has:", options: ["An external locus of control", "An internal locus of control", "An authoritarian personality", "An agentic state"], answer: 1 },
  { topic: "Social Influence", q: "Moscovici's slide study showed the importance of:", options: ["Consistency", "Uniform", "Group size", "Proximity"], answer: 0 },
  { topic: "Memory", q: "New learning disrupts older memories. This is:", options: ["Proactive interference", "Retrieval failure", "Decay", "Retroactive interference"], answer: 3 },
  { topic: "Memory", q: "Which part of working memory was added in 2000?", options: ["Phonological loop", "Episodic buffer", "Central executive", "Visuo-spatial sketchpad"], answer: 1 },
  { topic: "Memory", q: "Which is a technique in the cognitive interview?", options: ["Ask leading questions", "Change the order of recall", "Limit detail", "Interview witnesses together"], answer: 1 },
  { topic: "Attachment", q: "Imprinting was demonstrated by:", options: ["Harlow", "Bowlby", "Lorenz", "Rutter"], answer: 2 },
  { topic: "Attachment", q: "Van IJzendoorn & Kroonenberg found the most common type overall was:", options: ["Secure", "Avoidant", "Resistant", "Disinhibited"], answer: 0 },
  { topic: "Psychopathology", q: "Which is a cognitive characteristic of OCD?", options: ["Compulsions", "Avoidance", "Obsessive thoughts", "Guilt"], answer: 2 },
  { topic: "Psychopathology", q: "In Ellis's ABC model, B stands for:", options: ["Behaviour", "Beliefs", "Biology", "Bias"], answer: 1 },
  { topic: "Psychopathology", q: "Immediate full exposure to a phobic stimulus is called:", options: ["Flooding", "Systematic desensitisation", "REBT", "Relaxation"], answer: 0 },
  { topic: "Approaches", q: "Which is NOT a mediational process in social learning theory?", options: ["Attention", "Retention", "Repression", "Motivation"], answer: 2 },
  { topic: "Approaches", q: "Taking away something unpleasant to increase a behaviour is:", options: ["Punishment", "Positive reinforcement", "Extinction", "Negative reinforcement"], answer: 3 },
  { topic: "Biopsychology", q: "Which method has the best temporal resolution?", options: ["fMRI", "EEG", "Post-mortem", "All equal"], answer: 1 },
  { topic: "Biopsychology", q: "Damage to Wernicke's area mainly affects:", options: ["Understanding language", "Vision", "Movement", "Heart rate"], answer: 0 },
  { topic: "Biopsychology", q: "Neurons that connect sensory and motor neurons are:", options: ["Effectors", "Relay neurons", "Receptors", "Glands"], answer: 1 },
  { topic: "Research Methods", q: "Test for a difference, unrelated design, ordinal data?", options: ["Wilcoxon", "Sign test", "Mann–Whitney", "Pearson's r"], answer: 2 },
  { topic: "Research Methods", q: "Counterbalancing is used to deal with:", options: ["Order effects", "Sampling bias", "Type II errors", "Social desirability"], answer: 0 },
  { topic: "Research Methods", q: "For the sign test to be significant, S must be:", options: ["Above the critical value", "Equal to or below the critical value", "Exactly 0.05", "Greater than N"], answer: 1 },
  { topic: "Issues & Debates", q: "Exaggerating differences between men and women is:", options: ["Beta bias", "Alpha bias", "Ethnocentrism", "An imposed etic"], answer: 1 },
  { topic: "Issues & Debates", q: "Skinner's approach is an example of:", options: ["Psychic determinism", "Free will", "Environmental determinism", "Holism"], answer: 2 },
  { topic: "Issues & Debates", q: "A detailed case study of one person is:", options: ["Idiographic", "Nomothetic", "Reductionist", "Etic"], answer: 0 },
  { topic: "Issues & Debates", q: "Explaining OCD only through serotonin is:", options: ["Holistic", "Interactionist", "Relativist", "Biologically reductionist"], answer: 3 },
  { topic: "Relationships", q: "Which is the first filter in filter theory?", options: ["Complementarity", "Social demography", "Similarity in attitudes", "Self-disclosure"], answer: 1 },
  { topic: "Relationships", q: "Shared friends are what kind of investment?", options: ["Intrinsic", "Emotional", "Extrinsic", "Equitable"], answer: 2 },
  { topic: "Relationships", q: "In Duck's model, friends and family get involved in the:", options: ["Intra-psychic phase", "Dyadic phase", "Grave-dressing phase", "Social phase"], answer: 3 },
  { topic: "Relationships", q: "The most extreme level of parasocial relationship is:", options: ["Borderline–pathological", "Entertainment–social", "Intense–personal", "Hyperpersonal"], answer: 0 },
  { topic: "Schizophrenia", q: "Avolition is a:", options: ["Positive symptom", "Negative symptom", "Side effect", "Type of therapy"], answer: 1 },
  { topic: "Schizophrenia", q: "Gottesman's figure for MZ twins was about:", options: ["1%", "17%", "48%", "100%"], answer: 2 },
  { topic: "Schizophrenia", q: "Which drug is a typical antipsychotic?", options: ["Chlorpromazine", "Clozapine", "Risperidone", "Fluoxetine"], answer: 0 },
  { topic: "Schizophrenia", q: "Family therapy mainly aims to reduce:", options: ["Dopamine", "Metarepresentation", "Hallucinations directly", "Expressed emotion"], answer: 3 },
  { topic: "Forensic", q: "An offender who commits crimes near home is a:", options: ["Commuter", "Marauder", "Disorganised type", "Minimaliser"], answer: 1 },
  { topic: "Forensic", q: "Interpersonal coherence belongs to which approach?", options: ["Investigative psychology", "The FBI typology", "Eysenck's theory", "Restorative justice"], answer: 0 },
  { topic: "Forensic", q: "“It wasn't that serious” is an example of:", options: ["Hostile attribution bias", "Deterrence", "Minimalisation", "Prisonisation"], answer: 2 },
  { topic: "Forensic", q: "The first stage of anger management is:", options: ["Application practice", "Skills acquisition", "Restorative meeting", "Cognitive preparation"], answer: 3 },
  { topic: "Social Influence", q: "Adding one dissenter to Asch's group made conformity:", options: ["Rise sharply", "Stay the same", "Reach 100%", "Fall"], answer: 3 },
  { topic: "Social Influence", q: "Changing your public behaviour but not your private view is:", options: ["Internalisation", "Compliance", "Obedience", "Commitment"], answer: 1 },
  { topic: "Social Influence", q: "The F-scale measures:", options: ["Locus of control", "Conformity", "Authoritarian personality", "Minority influence"], answer: 2 },
  { topic: "Memory", q: "Miller suggested the capacity of STM is about:", options: ["7 items, plus or minus 2", "18 items", "30 items", "Unlimited"], answer: 0 },
  { topic: "Memory", q: "Godden & Baddeley's divers showed the importance of:", options: ["Weapon focus", "Context cues", "Chunking", "Rehearsal"], answer: 1 },
  { topic: "Memory", q: "Weapon focus is an effect of:", options: ["Leading questions", "Interference", "Post-event discussion", "Anxiety"], answer: 3 },
  { topic: "Attachment", q: "Learning theory says babies attach because of:", options: ["Food", "Contact comfort", "Imprinting", "Social releasers"], answer: 0 },
  { topic: "Attachment", q: "The “secure base” idea refers to a child:", options: ["Avoiding strangers", "Exploring and returning to the caregiver", "Being left alone", "Choosing the father"], answer: 1 },
  { topic: "Attachment", q: "Hazan & Shaver's “Love Quiz” linked early attachment to:", options: ["IQ", "Phobias", "Adult romantic relationships", "Career success"], answer: 2 },
  { topic: "Attachment", q: "Bowlby's 44 thieves study linked early separation to:", options: ["High IQ", "Secure attachment", "Imprinting", "Affectionless psychopathy"], answer: 3 },
  { topic: "Psychopathology", q: "An IQ below 70 being labelled abnormal is an example of:", options: ["Statistical infrequency", "Deviation from social norms", "Failure to function", "Ideal mental health"], answer: 0 },
  { topic: "Psychopathology", q: "Beck's negative triad covers the self, the world and the:", options: ["Past", "Family", "Future", "Body"], answer: 2 },
  { topic: "Psychopathology", q: "SSRIs work by:", options: ["Blocking dopamine", "Slowing the reuptake of serotonin", "Raising adrenaline", "Lowering GABA"], answer: 1 },
  { topic: "Approaches", q: "In Pavlov's study, after conditioning the bell became the:", options: ["Conditioned stimulus", "Unconditioned stimulus", "Neutral stimulus", "Unconditioned response"], answer: 0 },
  { topic: "Approaches", q: "Your genetic make-up is your:", options: ["Phenotype", "Schema", "Genotype", "Superego"], answer: 2 },
  { topic: "Approaches", q: "Refusing to accept something upsetting has happened is:", options: ["Displacement", "Denial", "Repression", "Congruence"], answer: 1 },
  { topic: "Approaches", q: "A schema is:", options: ["A reflex", "A type of neuron", "A reward", "A mental framework from experience"], answer: 3 },
  { topic: "Approaches", q: "Which approach most supports free will?", options: ["Biological", "Behaviourist", "Humanistic", "Psychodynamic"], answer: 2 },
  { topic: "Biopsychology", q: "The visual centre is in the:", options: ["Occipital lobe", "Frontal lobe", "Temporal lobe", "Parietal lobe"], answer: 0 },
  { topic: "Biopsychology", q: "Which is often called the “master gland”?", options: ["Thyroid", "Pancreas", "Adrenal", "Pituitary"], answer: 3 },
  { topic: "Biopsychology", q: "The parasympathetic branch:", options: ["Speeds up the heart", "Returns the body to rest", "Controls speech", "Moves muscles by choice"], answer: 1 },
  { topic: "Biopsychology", q: "Sperry's split-brain research studied:", options: ["Hormones", "Reflexes", "Lateralisation", "Plasticity in taxi drivers"], answer: 2 },
  { topic: "Biopsychology", q: "fMRI measures changes in:", options: ["Blood flow", "Hormone levels", "Neuron length", "Heart rate"], answer: 0 },
  { topic: "Research Methods", q: "Which average is most affected by extreme scores?", options: ["Mode", "Median", "Mean", "All equally"], answer: 2 },
  { topic: "Research Methods", q: "Choosing every 5th person on a list is:", options: ["Random sampling", "Systematic sampling", "Stratified sampling", "Opportunity sampling"], answer: 1 },
  { topic: "Research Methods", q: "A correlation of −0.8 is:", options: ["Strong and negative", "Weak and negative", "Strong and positive", "No relationship"], answer: 0 },
  { topic: "Research Methods", q: "Two observers agreeing on what they saw is:", options: ["Face validity", "Randomisation", "Ecological validity", "Inter-observer reliability"], answer: 3 },
  { topic: "Issues & Debates", q: "Judging other cultures by your own is:", options: ["Ethnocentrism", "Cultural relativism", "Androcentrism", "Beta bias"], answer: 0 },
  { topic: "Issues & Debates", q: "Soft determinism says behaviour is:", options: ["Completely free", "Caused, with some conscious choice", "Only biological", "Random"], answer: 1 },
  { topic: "Issues & Debates", q: "Which approach is most holistic?", options: ["Behaviourist", "Biological", "Humanistic", "All the same"], answer: 2 },
  { topic: "Issues & Debates", q: "Early fight-or-flight research on males is an example of:", options: ["Alpha bias", "Cultural relativism", "Holism", "Beta bias"], answer: 3 },
  { topic: "Issues & Debates", q: "Changes in how genes are expressed because of experience are called:", options: ["Epigenetics", "Eugenics", "Imprinting", "Niche-picking"], answer: 0 },
  { topic: "Issues & Debates", q: "Freud's view that behaviour comes from unconscious conflict is:", options: ["Environmental determinism", "Free will", "Psychic determinism", "Soft determinism"], answer: 2 },
  { topic: "Relationships", q: "Assuming an attractive person is also kind is the:", options: ["Matching hypothesis", "Halo effect", "Gating effect", "Dyadic phase"], answer: 1 },
  { topic: "Relationships", q: "Which theory is mainly about fairness?", options: ["Equity theory", "Social exchange theory", "Filter theory", "Reduced cues theory"], answer: 0 },
  { topic: "Relationships", q: "Which phase added by Rollie & Duck is about moving on?", options: ["Grave-dressing", "Social", "Intra-psychic", "Resurrection"], answer: 3 },
  { topic: "Relationships", q: "Walther's hyperpersonal model says online relationships are often:", options: ["Less honest", "Impossible", "More intense, more quickly", "Always short"], answer: 2 },
  { topic: "Relationships", q: "Breadth and depth belong to:", options: ["Social penetration theory", "Equity theory", "Investment model", "Absorption–addiction model"], answer: 0 },
  { topic: "Relationships", q: "Which attachment type is said to be most prone to parasocial relationships?", options: ["Secure", "Insecure–resistant", "Insecure–avoidant", "Disinhibited"], answer: 1 },
  { topic: "Schizophrenia", q: "Believing you are being spied on, without evidence, is a:", options: ["Hallucination", "Delusion", "Negative symptom", "Side effect"], answer: 1 },
  { topic: "Schizophrenia", q: "Two disorders occurring together is:", options: ["Symptom overlap", "Culture bias", "Co-morbidity", "Diathesis"], answer: 2 },
  { topic: "Schizophrenia", q: "The double bind explanation came from:", options: ["Bateson", "Frith", "Gottesman", "Meehl"], answer: 0 },
  { topic: "Schizophrenia", q: "Not recognising your own thoughts is a problem with:", options: ["Dopamine", "Expressed emotion", "Avolition", "Metarepresentation"], answer: 3 },
  { topic: "Schizophrenia", q: "Tardive dyskinesia is:", options: ["A type of delusion", "A side effect of some antipsychotics", "A gene", "A therapy"], answer: 1 },
  { topic: "Schizophrenia", q: "In the diathesis–stress model, “diathesis” means:", options: ["Vulnerability", "Trigger", "Treatment", "Relapse"], answer: 0 },
  { topic: "Forensic", q: "Top-down profiling was developed by:", options: ["Canter", "Eysenck", "The FBI", "Novaco"], answer: 2 },
  { topic: "Forensic", q: "In Eysenck's theory, being cold and lacking empathy is:", options: ["Extraversion", "Neuroticism", "Prisonisation", "Psychoticism"], answer: 3 },
  { topic: "Forensic", q: "Kohlberg's level most linked to offending is:", options: ["Pre-conventional", "Conventional", "Post-conventional", "Dyadic"], answer: 0 },
  { topic: "Forensic", q: "Keeping offenders off the streets to protect the public is:", options: ["Retribution", "Incapacitation", "Rehabilitation", "Deterrence"], answer: 1 },
  { topic: "Forensic", q: "Sutherland's differential association theory says offending is:", options: ["Inherited", "Learned from others", "Caused by low arousal", "Unconscious"], answer: 1 },
  { topic: "Forensic", q: "Token economies are based on:", options: ["Classical conditioning", "Social learning", "Operant conditioning", "Psychic determinism"], answer: 2 }
];

/* ===========================================================
   FLASHCARD PAGE LOGIC
   =========================================================== */
function initFlashcards() {
  const card = document.getElementById("flashcard");
  if (!card) return;
  const $ = id => document.getElementById(id);
  const sel = $("fcTopic"), mode = $("fcMode");
  const topics = Object.keys(FLASHCARDS);
  sel.innerHTML = '<option value="__all">All topics</option>' + topics.map(t => `<option>${t.replace("&", "&amp;")}</option>`).join("");
  let queue = [], right = 0;

  function build() {
    const from = sel.value === "__all" ? mainTopics() : [sel.value];
    queue = from.flatMap(t => FLASHCARDS[t].map(c => ({ ...c, id: cardId(t, c), t })));
    if (mode.value === "due") queue = queue.filter(c => isDue(c.id));
    for (let i = queue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [queue[i], queue[j]] = [queue[j], queue[i]]; }
    right = 0;
    render();
  }
  function render() {
    const c = queue[0];
    $("fcPlay").hidden = !c;
    $("fcDone").hidden = !!c;
    if (!c) {
      $("fcDoneText").textContent = right ? `You knew ${right} ${right === 1 ? "card" : "cards"}. They will come back in a few days.` : "Nothing is due for this topic today. Come back tomorrow, or go through every card now.";
      return;
    }
    resetCard(card);
    card.querySelectorAll(".topic").forEach(e => e.textContent = c.t);
    card.querySelector(".q").textContent = c.q;
    card.querySelector(".a").textContent = c.a;
    $("fcRate").hidden = true;
    $("fcFlip").hidden = false;
    $("fcProgress").textContent = queue.length === 1 ? "Last card" : `${queue.length} cards left`;
  }
  function flip() {
    card.classList.toggle("flipped");
    $("fcRate").hidden = false;
    $("fcFlip").hidden = true;
  }
  function rate(knew) {
    if ($("fcRate").hidden || !queue.length) return;
    const c = queue.shift(), old = progress.cards[c.id] || { box: 0 };
    const box = knew ? Math.min(old.box + 1, GAPS.length) : 0;
    progress.cards[c.id] = { box, due: today() + (knew ? GAPS[box - 1] : 0) };
    saveProgress();
    if (knew) right++; else queue.splice(Math.min(4, queue.length), 0, c);
    render();
  }
  card.addEventListener("click", flip);
  $("fcFlip").addEventListener("click", flip);
  $("fcKnew").addEventListener("click", () => rate(true));
  $("fcMissed").addEventListener("click", () => rate(false));
  $("fcAll").addEventListener("click", () => { mode.value = "all"; build(); });
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "SELECT") return;
    if (e.key === "1") rate(false);
    if (e.key === "2") rate(true);
  });
  sel.addEventListener("change", build);
  mode.addEventListener("change", build);
  const asked = askedTopic(topics);
  if (asked) sel.value = asked;
  build();
}

/* ===========================================================
   QUIZ PAGE LOGIC
   =========================================================== */
function initQuiz() {
  const wrap = document.getElementById("quizWrap");
  if (!wrap) return;

  const sel = document.getElementById("quizTopic");
  const topics = [...new Set(QUIZ.map(q => q.topic))];
  sel.innerHTML = '<option value="__all">All topics</option>' +
    topics.map(t => `<option value="${t}">${t}</option>`).join("");

  let missed = [], pool = [], current = 0, score = 0, answered = false;

  function start() {
    const t = sel.value;
    pool = (t === "__all" ? [...QUIZ] : QUIZ.filter(q => q.topic === t));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    pool = pool.map(q => {
      const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
      return { ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) };
    });
    current = 0; score = 0; missed = [];
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    if (current >= pool.length) return renderResult();
    const q = pool[current];
    const pct = Math.round((current / pool.length) * 100);
    wrap.innerHTML = `
      <div class="bar"><span style="width:${pct}%"></span></div>
      <div class="quiz-meta"><span>Question ${current + 1} of ${pool.length}</span><span>${q.topic}</span></div>
      <div class="quiz-q">${q.q}</div>
      <div class="quiz-options" id="opts"></div>
      <div class="quiz-feedback" id="fb"></div>
      <button class="btn primary" id="nextBtn" style="display:none;">Next question</button>
    `;
    const opts = document.getElementById("opts");
    q.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "quiz-option";
      const letter = document.createElement("b");
      letter.textContent = "ABCD"[i];
      b.append(letter, opt);
      b.addEventListener("click", () => choose(i, q));
      opts.appendChild(b);
    });
  }

  function choose(i, q) {
    if (answered) return;
    answered = true;
    const opts = [...document.querySelectorAll(".quiz-option")];
    opts.forEach(o => o.disabled = true);
    opts[q.answer].classList.add("correct");
    const fb = document.getElementById("fb");
    if (i === q.answer) {
      score++;
      fb.textContent = "Correct";
      fb.style.color = "var(--good)";
    } else {
      missed.push(q);
      opts[i].classList.add("wrong");
      fb.textContent = `Not quite. The answer is ${"ABCD"[q.answer]}: ${q.options[q.answer]}`;
      fb.style.color = "var(--bad)";
    }
    const nb = document.getElementById("nextBtn");
    nb.style.display = "";
    nb.textContent = (current + 1 >= pool.length) ? "See your score" : "Next question";
    nb.addEventListener("click", () => { current++; renderQuestion(); });
  }

  function renderResult() {
    const pct = Math.round((score / pool.length) * 100);
    if (sel.value !== "__all") {
      progress.quiz[sel.value] = Math.max(pct, progress.quiz[sel.value] || 0);
      saveProgress();
    }
    let msg = "Go back over the notes, then try again.";
    if (pct >= 80) msg = "Excellent work.";
    else if (pct >= 60) msg = "Good effort. Check the ones you missed.";
    else if (pct >= 40) msg = "Getting there. Review the notes and try again.";
    wrap.innerHTML = `
      <div class="quiz-score">You scored ${score} out of ${pool.length}</div>
      <div class="bar"><span style="width:${pct}%"></span></div>
      <p class="lead" style="margin-top:20px">${msg}</p>
      <div>
        <button class="btn primary" id="retryBtn">Try again</button>
      </div>
      ${missed.length ? "<h2 class='missed-h'>Go over these</h2><ul class='missed'>" + missed.map(q => `<li>${q.q}<strong>${q.options[q.answer]}</strong></li>`).join("") + "</ul>" : ""}
    `;
    document.getElementById("retryBtn").addEventListener("click", start);
  }

  sel.addEventListener("change", start);
  document.getElementById("quizStart").addEventListener("click", start);
  const asked = askedTopic(topics);
  if (asked) sel.value = asked;
  start();
}

/* ---------- Card on the home page ---------- */
function initHomeCard() {
  const card = document.getElementById("homeCard");
  if (!card) return;
  const all = Object.entries(FLASHCARDS).filter(([t]) => !t.startsWith("Older spec")).flatMap(([t, cs]) => cs.map(c => ({ t, ...c })));
  let last = -1;
  function show() {
    let i;
    do { i = Math.floor(Math.random() * all.length); } while (i === last);
    last = i;
    resetCard(card);
    card.querySelectorAll(".topic").forEach(e => e.textContent = all[i].t);
    card.querySelector(".q").textContent = all[i].q;
    card.querySelector(".a").textContent = all[i].a;
  }
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  document.getElementById("homeNext").addEventListener("click", show);
  show();
}

/* ---------- Topics menu, and "you are here" in the page contents ---------- */
function initTopicPage() {
  const menu = document.getElementById("topicsMenu");
  document.addEventListener("click", e => { if (menu && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", e => { if (menu && e.key === "Escape") menu.open = false; });
  const tick = document.getElementById("markRead");
  if (tick) {
    const t = tick.dataset.topic;
    const show = () => { tick.textContent = progress.read[t] ? "Revised" : "Mark as revised"; tick.setAttribute("aria-pressed", !!progress.read[t]); };
    tick.addEventListener("click", () => { if (progress.read[t]) delete progress.read[t]; else progress.read[t] = 1; saveProgress(); show(); });
    show();
  }
  const links = [...document.querySelectorAll(".toc a")];
  const secs = links.map(a => document.querySelector(a.getAttribute("href")));
  if (!secs.length) return;
  const mark = () => {
    let i = 0;
    secs.forEach((s, k) => { if (s && s.getBoundingClientRect().top < 160) i = k; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) i = secs.length - 1;
    links.forEach((a, k) => a.classList.toggle("on", k === i));
  };
  addEventListener("scroll", mark, { passive: true });
  mark();
}

/* ---------- Progress on the home page ---------- */
function topicStats(t) {
  const cards = FLASHCARDS[t].map(c => progress.cards[cardId(t, c)]);
  return { read: !!progress.read[t], quiz: progress.quiz[t], known: cards.filter(c => c && c.box > 0).length, cards: cards.length,
    started: !!progress.read[t] || progress.quiz[t] !== undefined || cards.some(Boolean) };
}
function initHomeProgress() {
  const box = document.getElementById("progress");
  if (!box) return;
  const stats = mainTopics().map(t => ({ t, ...topicStats(t) }));
  const page = {};
  document.querySelectorAll(".folder li a").forEach(a => {
    const t = a.querySelector("strong").textContent;
    page[t] = a.getAttribute("href");
    const s = stats.find(x => x.t === t);
    if (!s || !s.started) return;
    const bits = [s.read && "Revised", s.quiz !== undefined && `Quiz ${s.quiz}%`, s.known && `${s.known} of ${s.cards} cards known`].filter(Boolean);
    const el = document.createElement("span");
    el.className = "status";
    el.textContent = bits.join(", ") || "Started";
    a.append(el);
  });
  const done = Object.keys(progress.practice).length;
  if (!stats.some(s => s.started) && !done) return;
  box.hidden = false;
  const read = stats.filter(s => s.read).length;
  const due = mainTopics().flatMap(t => FLASHCARDS[t].map(c => cardId(t, c))).filter(id => progress.cards[id] && isDue(id)).length;
  document.getElementById("progressBar").style.width = Math.round(read / stats.length * 100) + "%";
  document.getElementById("progressText").textContent = `${read} of ${stats.length} topics revised` + (done ? `, ${done} exam ${done === 1 ? "question" : "questions"} done` : "") + (due ? `, ${due} ${due === 1 ? "card" : "cards"} to go over today` : "") + ".";
  const weak = stats.filter(s => s.quiz !== undefined && s.quiz < 70).sort((a, b) => a.quiz - b.quiz)[0];
  const next = weak || stats.find(s => !s.read);
  const tip = document.getElementById("progressNext");
  if (next) {
    tip.textContent = weak ? `Go back over ${next.t}` : `Next up: ${next.t}`;
    tip.href = page[next.t] || "#topics";
  } else tip.hidden = true;
  document.getElementById("progressReset").addEventListener("click", () => {
    const b = document.getElementById("progressReset");
    if (b.dataset.sure) { try { localStorage.removeItem(PKEY); } catch (e) {} location.reload(); }
    else { b.dataset.sure = 1; b.textContent = "Tap again to clear everything"; }
  });
}

/* ---------- Exam practice ---------- */
function initPractice() {
  const list = document.getElementById("practiceList");
  if (!list) return;
  const sel = document.getElementById("pTopic"), kind = document.getElementById("pKind");
  const topics = [...new Set(PRACTICE.map(p => p.topic))];
  sel.innerHTML = '<option value="__all">All topics</option>' + topics.map(t => `<option>${t.replace("&", "&amp;")}</option>`).join("");
  function draw() {
    list.innerHTML = "";
    PRACTICE.forEach(p => {
      if (sel.value !== "__all" && p.topic !== sel.value) return;
      if (kind.value !== "__all" && p.kind !== kind.value) return;
      const art = document.createElement("article");
      art.className = "exam-q";
      const meta = document.createElement("p");
      meta.className = "quiz-meta";
      const l = document.createElement("span"), m = document.createElement("span");
      l.textContent = `${p.topic}, ${p.kind.toLowerCase()}`;
      const setMarks = () => { m.textContent = `${p.marks} marks` + (progress.practice[p.q] ? ", done" : ""); };
      setMarks();
      meta.append(l, m);
      const h = document.createElement("h2");
      h.textContent = p.q;
      const ta = document.createElement("textarea");
      ta.rows = p.kind === "Essay" ? 10 : 5;
      ta.placeholder = "Write your answer, or do it on paper";
      ta.setAttribute("aria-label", "Your answer");
      ta.value = progress.drafts[p.q] || "";
      ta.addEventListener("input", () => { progress.drafts[p.q] = ta.value; saveProgress(); });
      const btn = document.createElement("button");
      btn.className = "btn primary";
      btn.type = "button";
      btn.textContent = p.kind === "Essay" ? "Show the plan" : "Check my answer";
      const ans = document.createElement("div");
      ans.className = "answer";
      ans.hidden = true;
      const tally = document.createElement("p");
      p.parts.forEach(([title, pts]) => {
        const h3 = document.createElement("h3");
        h3.textContent = title;
        ans.append(h3);
        pts.forEach(x => {
          const lab = document.createElement("label"), c = document.createElement("input");
          c.type = "checkbox";
          c.addEventListener("change", count);
          lab.append(c, x);
          ans.append(lab);
        });
      });
      tally.className = "tally";
      ans.append(tally);
      function count() {
        const b = [...ans.querySelectorAll("input")];
        tally.textContent = `Tick what you covered: ${b.filter(x => x.checked).length} of ${b.length}`;
      }
      count();
      btn.addEventListener("click", () => {
        ans.hidden = false;
        btn.hidden = true;
        progress.practice[p.q] = 1;
        saveProgress();
        setMarks();
      });
      art.append(meta, h, ta, btn, ans);
      list.append(art);
    });
  }
  sel.addEventListener("change", draw);
  kind.addEventListener("change", draw);
  const asked = askedTopic(topics);
  if (asked) sel.value = asked;
  draw();
}

/* ---------- init on load ---------- */
document.addEventListener("DOMContentLoaded", function () {
  initHomeCard();
  initHomeProgress();
  initPractice();
  initTopicPage();
  initFlashcards();
  initQuiz();
});
