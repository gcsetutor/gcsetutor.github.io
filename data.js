const gcseData = {};

gcseData.biology = {
  name: "Biology",
  boards: {}
};

gcseData.biology.boards.aqa = {
  boardName: "AQA (8461)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-biology/",
  specUrl: "https://www.aqa.org.uk/subjects/biology/gcse/biology-8461/specification/specification-at-a-glance",
  papers: [
    {
      paperName: "Paper 1 (Topics 1–4)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "1. Cell Biology",
          notes: [
            "Eukaryotic (plant/animal) cells have a nucleus; prokaryotic (bacterial) cells have a single DNA loop and plasmids.",
            "Magnification = Image Size ÷ Actual Size (multiply mm by 1,000 to convert to µm).",
            "Required Practicals: Microscopy and Osmosis (percentage change in mass of potato cylinders).",
            "Active transport moves substances against a concentration gradient using energy from respiration."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/cell-biology/",
          videoLabel: "Watch FreeScienceLessons: Cell Biology",
          videoUrl: "https://www.youtube.com/@Freesciencelessons"
        },
        {
          title: "2. Organisation",
          notes: [
            "Enzymes work via the lock-and-key model; extreme temperature or pH denatures the active site.",
            "Food tests (Required Practical): Benedict's (sugars), Iodine (starch), Biuret (protein), Ethanol (lipids).",
            "Arteries have thick muscular/elastic walls for high pressure; veins have valves to prevent backflow.",
            "Transpiration increases with higher temperature, wind speed, and light intensity, and decreases with high humidity."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/organisation/",
          videoLabel: "Watch FreeScienceLessons: Organisation",
          videoUrl: "https://www.youtube.com/@Freesciencelessons"
        },
        {
          title: "3. Infection and Response",
          notes: [
            "Pathogens: bacteria (produce toxins), viruses (reproduce inside cells), fungi, and protists.",
            "White blood cells defend via phagocytosis, specific antibodies, and antitoxins.",
            "Vaccines introduce dead/inactive pathogens so memory lymphocytes rapidly produce antibodies upon re-infection.",
            "Monoclonal antibodies (Triple only) are made from hybridoma cells and bind to specific antigens."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/infection-and-response/",
          videoLabel: "Watch FreeScienceLessons: Infection & Response",
          videoUrl: "https://www.youtube.com/@Freesciencelessons"
        },
        {
          title: "4. Bioenergetics",
          notes: [
            "Photosynthesis is endothermic: Carbon Dioxide + Water → Glucose + Oxygen.",
            "Inverse square law (Higher): Light intensity ∝ 1 ÷ distance².",
            "Aerobic respiration uses oxygen; anaerobic respiration in muscles produces lactic acid and creates an oxygen debt.",
            "Metabolism is the sum of all chemical reactions in a cell or the body."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/bioenergetics/",
          videoLabel: "Watch FreeScienceLessons: Bioenergetics",
          videoUrl: "https://www.youtube.com/@Freesciencelessons"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics 5–7)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "5. Homeostasis and Response",
          notes: [
            "Reflex arc: Stimulus → Receptor → Sensory neurone → Relay neurone → Motor neurone → Effector → Response.",
            "Blood glucose: Insulin lowers blood glucose (converts to glycogen); Glucagon (Higher) raises it.",
            "Menstrual cycle: FSH matures egg, LH triggers ovulation, Oestrogen & Progesterone maintain uterus lining.",
            "Triple only: Eye structure, brain regions, thermoregulation, kidney filtration/ADH, and plant hormones."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/homeostasis-and-response/",
          videoLabel: "Watch FreeScienceLessons: Homeostasis",
          videoUrl: "https://www.youtube.com/@Freesciencelessons"
        },
        {
          title: "6. Inheritance, Variation and Evolution",
          notes: [
            "Mitosis produces 2 genetically identical diploid cells; Meiosis produces 4 genetically varied haploid gametes.",
            "Polydactyly is caused by a dominant allele; Cystic fibrosis is caused by a recessive allele.",
            "Natural selection: Variation via mutation → better adapted survive and reproduce → advantageous alleles passed on.",
            "Antibiotic resistance in bacteria provides direct evidence for evolution."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/inheritance-variation-evolution/",
          videoLabel: "Watch FreeScienceLessons: Inheritance & Evolution",
          videoUrl: "https://www.youtube.com/@Freesciencelessons"
        },
        {
          title: "7. Ecology",
          notes: [
            "Required Practical: Sampling populations using quadrats (random) and transects (across a gradient).",
            "Carbon cycle: Photosynthesis removes CO₂; respiration, combustion, and decay return CO₂.",
            "Triple only: Trophic levels, pyramids of biomass (~10% transferred per level), and food security."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/ecology/",
          videoLabel: "Watch FreeScienceLessons: Ecology",
          videoUrl: "https://www.youtube.com/@Freesciencelessons"
        }
      ]
    }
  ]
};
gcseData.biology.boards.edexcel = {
  boardName: "Edexcel (1BI0)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-biology/",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/Science/2016/Specification/gcse-biology-spec.pdf?googsrc=ai-uk",
  papers: [
    {
      paperName: "Paper 1 (Topics 1–5)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "1. Key Concepts in Biology",
          notes: [
            "Compare prokaryotic and eukaryotic cells, sub-cellular structures, and specialised cells.",
            "Enzymes: Lock-and-key hypothesis, denaturation, and Core Practicals on pH and food tests.",
            "Transport: Diffusion, osmosis (Core Practical with potato strips), and active transport."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 1 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "2. Cells and Control",
          notes: [
            "Mitosis stages: Interphase, Prophase, Metaphase, Anaphase, Telophase, Cytokinesis.",
            "Stem cells in animals and meristems in plants.",
            "Nervous system: Sensory, relay, and motor neurones, synapses, and reflex arcs; Triple: brain and eye."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 2 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "3. Genetics",
          notes: [
            "Meiosis, DNA structure (double helix, A-T and C-G base pairs), and protein synthesis.",
            "Monohybrid inheritance, Punnett squares, sex determination, and codominance/blood groups (Triple)."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 3 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "4. Natural Selection and Genetic Modification",
          notes: [
            "Darwin and Wallace's theory of natural selection, pentadactyl limb, and Three Domains classification.",
            "Selective breeding, genetic engineering (restriction enzymes & ligase), and tissue culture."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 4 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "5. Health, Disease and Medicines",
          notes: [
            "Communicable vs non-communicable diseases, pathogens (cholera, TB, malaria, HIV), and STIs.",
            "Immune response, immunisation, antibiotics, aseptic technique (Core Practical), and monoclonal antibodies."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 5 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics 1, 6–9)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "6. Plant Structures and Functions",
          notes: [
            "Photosynthesis limiting factors, inverse square law, and Core Practical using algal balls.",
            "Root hair cells, xylem (transpiration stream), phloem (translocation), and plant hormones (Triple)."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 6 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "7. Animal Coordination and Homeostasis",
          notes: [
            "Endocrine glands, adrenaline, thyroxine (negative feedback), menstrual cycle hormones, and contraception.",
            "Blood glucose regulation (Type 1 vs Type 2 diabetes), thermoregulation, and kidneys (Triple)."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 7 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "8. Exchange and Transport in Animals",
          notes: [
            "Surface area to volume ratio, alveoli adaptations, blood components, blood vessels, and heart structure.",
            "Aerobic vs anaerobic respiration and Core Practical on respiration rates."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 8 Revision",
          videoUrl: "https://www.youtube.com/user/MrExham"
        },
        {
          title: "9. Ecosystems and Material Cycles",
          notes: [
            "Abiotic/biotic factors, quadrats & belt transects (Core Practical), parasitism, and mutualism.",
            "Carbon cycle, water cycle, nitrogen cycle, biodiversity, and food security."
          ],
          pmtUrl: "https://www.physicsandmathstutor.com/biology-revision/gcse-edexcel/",
          videoLabel: "Watch Edexcel Topic 9 Revision",
          videoUrl: "https://www.youtube.com/user/MrExham"
        }
      ]
    }
  ]
};
gcseData.biology.boards.ocr = {
  boardName: "OCR Gateway (J247)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-biology/",
  specUrl: "https://www.ocr.org.uk/images/234594-specification-accredited-gcse-gateway-science-suite-biology-a-j247.pdf",
  papers: [
    {
      paperName: "Paper 1 (Topics B1–B3)",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "B1. Cell Level Systems",
          notes: [
            "Compare eukaryotic and prokaryotic cells, microscopy magnification, DNA & protein synthesis.",
            "Enzymes (lock-and-key, temperature/pH effects) and aerobic vs anaerobic respiration."
          ],
          pmtUrl: "https://physicsandmathstutor.com/biology-revision/",
          videoLabel: "Watch OCR Gateway B1 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "B2. Scaling Up",
          notes: [
            "Diffusion, osmosis, active transport, mitosis, and stem cells.",
            "Circulatory system (heart, blood vessels) and plant transport (xylem transpiration & phloem translocation)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/biology-revision/",
          videoLabel: "Watch OCR Gateway B2 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "B3. Organism Level Systems",
          notes: [
            "Nervous system (reflex arcs, eye & brain), endocrine system, and menstrual cycle hormones.",
            "Homeostasis: Blood glucose regulation, thermoregulation, and kidney function/ADH (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/biology-revision/",
          videoLabel: "Watch OCR Gateway B3 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics B4–B6 & B7)",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "B4. Community Level Systems",
          notes: [
            "Ecosystems, abiotic/biotic factors, carbon, water, and nitrogen cycles.",
            "Decomposition rates and trophic levels/pyramids of biomass (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/biology-revision/",
          videoLabel: "Watch OCR Gateway B4 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "B5. Genes, Inheritance and Selection",
          notes: [
            "Meiosis, sexual vs asexual reproduction, genetic crosses (Punnett squares), and mutations.",
            "Darwin/Wallace natural selection, speciation, and evidence for evolution."
          ],
          pmtUrl: "https://physicsandmathstutor.com/biology-revision/",
          videoLabel: "Watch OCR Gateway B5 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        },
        {
          title: "B6. Global Challenges",
          notes: [
            "Quadrats & transects, biodiversity, food security, selective breeding, and genetic engineering.",
            "Communicable vs non-communicable diseases, immunity, vaccines, and monoclonal antibodies."
          ],
          pmtUrl: "https://physicsandmathstutor.com/biology-revision/",
          videoLabel: "Watch OCR Gateway B6 Revision",
          videoUrl: "https://youtube.com/user/MrExham"
        }
      ]
    }
  ]
};

gcseData.chemistry = {
  name: "Chemistry",
  boards: {}
};

gcseData.chemistry.boards.aqa = {
  boardName: "AQA (8462)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-chemistry/",
  specUrl: "https://www.aqa.org.uk/subjects/chemistry/gcse/chemistry-8462/specification",
  papers: [
    {
      paperName: "Paper 1 (Topics 1–5)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "1. Atomic Structure & Periodic Table",
          notes: [
            "Isotopes have the same number of protons but different numbers of neutrons.",
            "Group 1 (Alkali metals) get more reactive down the group as the outer electron is further from the nucleus.",
            "Group 7 (Halogens) get less reactive down the group because it is harder to gain an incoming electron.",
            "Separation techniques: Filtration, crystallisation, simple/fractional distillation, and chromatography."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Atomic Structure",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "2. Bonding, Structure & Properties",
          notes: [
            "Ionic compounds have high melting points due to strong electrostatic forces between oppositely charged ions; they conduct electricity only when molten or dissolved.",
            "Diamond has 4 covalent bonds per carbon (hard, doesn't conduct); Graphite has 3 covalent bonds with delocalised electrons between layers (soft, conducts electricity).",
            "Metals conduct heat and electricity due to delocalised electrons moving through the giant metallic lattice."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Bonding",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "3. Quantitative Chemistry",
          notes: [
            "Moles = Mass ÷ Mr (Relative Formula Mass). Always check balancing numbers for reacting mass ratios.",
            "Concentration (mol/dm³) = Moles ÷ Volume (dm³) (divide cm³ by 1,000 to get dm³).",
            "Triple only: Percentage yield, Atom economy = (Mr of desired product ÷ Sum of Mr of all reactants) × 100, and gas volume (1 mole = 24 dm³ at RTP)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Quantitative Chemistry",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "4. Chemical Changes",
          notes: [
            "OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain of electrons.",
            "Required Practical: Making soluble salts (reacting excess insoluble base with acid, filtering, and crystallising) and Titrations (Triple).",
            "Electrolysis: Positive cations move to the negative cathode (reduction); negative anions move to the positive anode (oxidation)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Chemical Changes",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "5. Energy Changes",
          notes: [
            "Exothermic reactions release energy to surroundings (temperature rises); Endothermic reactions absorb energy (temperature falls).",
            "Bond energy calculation: Energy change = Sum of bonds broken (reactants) − Sum of bonds formed (products).",
            "Triple only: Chemical cells, batteries, and hydrogen fuel cells (2H₂ + O₂ → 2H₂O)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Energy Changes",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics 6–10)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "6. Rate & Extent of Chemical Change",
          notes: [
            "Collision theory: Rate increases with higher temperature, concentration/pressure, surface area, or a catalyst (lowers activation energy).",
            "Required Practical: Disappearing cross (sodium thiosulfate + HCl) and measuring gas syringe volume.",
            "Le Chatelier's Principle (Higher): A reversible system shifts to oppose any change in temperature, pressure, or concentration."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Rates of Reaction",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "7. Organic Chemistry",
          notes: [
            "Alkanes are saturated hydrocarbons (CnH₂n₊₂); Alkenes are unsaturated with a C=C double bond (CnH₂n) and decolourise bromine water.",
            "Fractional distillation separates crude oil by boiling point; Cracking breaks long alkanes into shorter alkanes + alkenes.",
            "Triple only: Alcohols (-OH), Carboxylic acids (-COOH), esters, addition polymerisation, and condensation polymerisation (polyesters, DNA, proteins)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Organic Chemistry",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "8. Chemical Analysis",
          notes: [
            "Chromatography Rf value = Distance moved by substance ÷ Distance moved by solvent (always less than 1).",
            "Gas tests: Hydrogen (squeaky pop), Oxygen (relights glowing splint), CO₂ (turns limewater cloudy), Chlorine (bleaches damp litmus paper).",
            "Triple only: Flame tests (Li⁺ crimson, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, Cu²⁺ green), NaOH precipitate tests, and halide/sulfate/carbonate ion tests."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Chemical Analysis",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "9. Chemistry of the Atmosphere",
          notes: [
            "Early atmosphere was mostly CO₂ from volcanoes; algae/plants evolved photosynthesis, increasing O₂ and decreasing CO₂.",
            "Greenhouse gases (CO₂, methane, water vapour) absorb long-wavelength infrared radiation reflected from Earth.",
            "Pollutants: Carbon monoxide (toxic, incomplete combustion), sulfur dioxide & nitrogen oxides (acid rain), particulates (global dimming)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Atmosphere",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "10. Using Resources",
          notes: [
            "Potable water is safe to drink (not pure): fresh water is filtered and sterilised; sea water requires desalination (distillation or reverse osmosis).",
            "Life Cycle Assessments (LCAs) evaluate environmental impact across raw materials, manufacture, use, and disposal.",
            "Triple only: Corrosion/rusting prevention, alloys, ceramics/polymers/composites, and the Haber process (N₂ + 3H₂ ⇌ 2NH₃ at 450°C, 200 atm, iron catalyst)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch FreeScienceLessons: Using Resources",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        }
      ]
    }
  ]
};

gcseData.chemistry.boards.edexcel = {
  boardName: "Edexcel (1CH0)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-chemistry/",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/Science/2016/Specification/gcse-chemistry-spec.pdf",
  papers: [
    {
      paperName: "Paper 1 (Topics 1–5)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "1. Key Concepts in Chemistry",
          notes: [
            "Atomic structure, isotopes, relative atomic mass (Ar) calculations, and periodic table arrangement.",
            "Ionic, covalent, and metallic bonding, allotropes of carbon (diamond, graphite, graphene, fullerenes), and empirical formula/moles."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 1",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "2. States of Matter and Mixtures",
          notes: [
            "Particle model, state changes, purity (sharp melting points), and separation methods.",
            "Core Practicals: Paper chromatography (Rf values) and investigating ink composition by simple distillation."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 2",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "3. Chemical Changes",
          notes: [
            "Acids, alkalis, pH scale, strong vs weak acids (ionisation), and Core Practical on preparing copper sulfate crystals.",
            "Electrolysis of molten salts and aqueous solutions (Core Practical with copper sulfate) plus half-equations (Higher)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 3",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "4. Extracting Metals and Equilibria",
          notes: [
            "Reactivity series, oxidation/reduction (OIL RIG), extraction using carbon vs electrolysis, and phytomining/bioleaching.",
            "Life Cycle Assessments (LCAs), recycling, and reversible reactions/dynamic equilibrium (Le Chatelier's Principle)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 4",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "5. Separate Chemistry 1 (Triple Only)",
          notes: [
            "Transition metals, rusting prevention, alloys, titrations (Core Practical) & concentration calculations.",
            "Percentage yield, atom economy, molar gas volume (24 dm³ at RTP), Haber process, and hydrogen-oxygen fuel cells."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 5",
          videoUrl: "https://youtube.com/@ScienceShorts"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics 1, 6–9)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "6. Groups in the Periodic Table",
          notes: [
            "Group 1 (alkali metals) reactions with water and increasing reactivity down the group.",
            "Group 7 (halogens) displacement reactions and decreasing reactivity down the group; Group 0 (noble gases) inertness."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 6",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "7. Rates of Reaction and Energy Changes",
          notes: [
            "Collision theory, catalysts (activation energy), and Core Practical investigating rates (marble chips + HCl / sodium thiosulfate).",
            "Exothermic vs endothermic reaction profiles and bond energy calculations (Higher)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 7",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "8. Fuels and Earth Science",
          notes: [
            "Crude oil fractional distillation, homologous series of alkanes, complete vs incomplete combustion, and catalytic cracking.",
            "Evolution of Earth's atmosphere, greenhouse effect, climate change, and atmospheric pollutants."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 8",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "9. Separate Chemistry 2 (Triple Only)",
          notes: [
            "Qualitative analysis (Core Practical): Flame tests, cation NaOH tests, anion tests (carbonate, sulfate, halides).",
            "Alkenes, alcohols, carboxylic acids, addition/condensation polymers, DNA/proteins, and nanoparticles."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Chemistry Topic 9",
          videoUrl: "https://youtube.com/@ScienceShorts"
        }
      ]
    }
  ]
};

gcseData.chemistry.boards.ocr = {
  boardName: "OCR Gateway (J248)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-chemistry/",
  specUrl: "https://www.ocr.org.uk/images/234598-specification-accredited-gcse-gateway-science-suite-chemistry-a-j248.pdf",
  papers: [
    {
      paperName: "Paper 1 (Topics C1–C3)",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "C1. Particles",
          notes: [
            "Particle model, physical vs chemical changes, atomic structure, isotopes, and history of the atom."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch OCR Gateway C1 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "C2. Elements, Compounds and Mixtures",
          notes: [
            "Purity, separation techniques (filtration, crystallisation, distillation, chromatography), and periodic table trends.",
            "Ionic, covalent, and metallic bonding, properties of giant lattices, and nanoparticles (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch OCR Gateway C2 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "C3. Chemical Reactions",
          notes: [
            "Moles, empirical formula, conservation of mass, exothermic/endothermic energy profiles, and bond energies.",
            "Acids, alkalis, neutralisation, redox reactions (OIL RIG), and electrolysis."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch OCR Gateway C3 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics C4–C6 & C7)",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "C4. Predicting and Identifying Reactions",
          notes: [
            "Group 1, Group 7, Group 0, and transition metals (Triple).",
            "Qualitative ion tests: Flame tests, NaOH precipitates, halide/sulfate/carbonate tests, and instrumental analysis."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch OCR Gateway C4 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "C5. Monitoring and Controlling Reactions",
          notes: [
            "Titrations, atom economy, percentage yield, molar gas volume, rates of reaction, and Le Chatelier's Principle."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch OCR Gateway C5 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "C6. Global Challenges",
          notes: [
            "Extracting metals, LCAs, Haber process, crude oil, alkanes/alkenes, alcohols, carboxylic acids, polymers, and Earth's atmosphere."
          ],
          pmtUrl: "https://physicsandmathstutor.com/chemistry-revision/",
          videoLabel: "Watch OCR Gateway C6 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        }
      ]
    }
  ]
};
gcseData.physics = {
  name: "Physics",
  boards: {}
};

gcseData.physics.boards.aqa = {
  boardName: "AQA (8463)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-physics/",
  specUrl: "https://www.aqa.org.uk/subjects/physics/gcse/physics-8463/specification/specification-at-a-glance",
  papers: [
    {
      paperName: "Paper 1 (Topics 1–4)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "1. Energy",
          notes: [
            "Key equations: Ek = ½mv², Ep = mgh, Ee = ½ke², P = E ÷ t, Efficiency = Useful output ÷ Total input.",
            "Required Practical: Specific Heat Capacity (ΔE = m c Δθ) and Thermal Insulation (Triple).",
            "Renewable vs non-renewable energy resources: know reliability, environmental impact, and start-up times."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch FreeScienceLessons: Energy",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "2. Electricity",
          notes: [
            "Series circuits: current is the same everywhere; potential difference is shared. Parallel circuits: potential difference is the same across branches; current splits.",
            "Required Practicals: Resistance of a wire (length vs resistance) and I-V characteristics (ohmic resistor, filament lamp, diode).",
            "Key equations: Q = It, V = IR, P = VI = I²R, E = QV. Triple: Static electricity and electric fields."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch FreeScienceLessons: Electricity",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "3. Particle Model of Matter",
          notes: [
            "Density (ρ = m ÷ V) — Required Practical: measuring density of regular/irregular solids (using a Eureka can) and liquids.",
            "Internal energy = total kinetic + potential energy of all particles. During a state change, temperature stays constant because potential energy changes.",
            "Specific Latent Heat (E = mL) and gas pressure (Boyle's Law for Triple: pV = constant)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch FreeScienceLessons: Particle Model",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "4. Atomic Structure",
          notes: [
            "Alpha scattering experiment proved atoms have a small, dense, positively charged nucleus surrounded by mostly empty space.",
            "Radiation types: Alpha (helium nucleus, stopped by paper, highly ionising), Beta (fast electron, stopped by aluminium), Gamma (EM wave, reduced by thick lead).",
            "Half-life is the time taken for the number of undecayed nuclei (or count rate) to halve. Triple: Nuclear fission and fusion."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch FreeScienceLessons: Atomic Structure",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics 5–8)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "5. Forces",
          notes: [
            "Newton's Laws: 1st (balanced forces = constant velocity), 2nd (F = ma), 3rd (equal and opposite interaction pairs).",
            "Required Practicals: Force and extension (Hooke's Law, F = ke) and Acceleration (F = ma with light gates/trolley).",
            "Stopping distance = Thinking distance + Braking distance. Higher: Momentum (p = mv). Triple: Moments, levers, gears, and fluid pressure."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch FreeScienceLessons: Forces",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "6. Waves",
          notes: [
            "Transverse waves oscillate perpendicular to energy transfer (all EM waves, water waves); Longitudinal oscillate parallel (sound waves).",
            "Wave speed: v = f λ. Required Practicals: Ripple tank, waves on a string, and Leslie cube (infrared radiation).",
            "EM Spectrum (low to high frequency): Radio, Micro, Infrared, Visible, UV, X-ray, Gamma. Triple: Lenses, reflection/refraction, sound/ultrasound, black body radiation."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch FreeScienceLessons: Waves",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "7. Magnetism and Electromagnetism",
          notes: [
            "Fleming's Left-Hand Rule (Motor Effect): Thumb = Motion/Force, First finger = Field (N to S), Second finger = Current (+ to −). F = B I l.",
            "Triple only: Generator effect (induced potential), alternators (AC) vs dynamos (DC), microphones, loudspeakers, and transformers (Vp/Vs = Np/Ns)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch FreeScienceLessons: Magnetism",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        },
        {
          title: "8. Space Physics (Triple Only)",
          notes: [
            "Star life cycle: Nebula → Protostar → Main sequence star → Red giant (sun-sized) or Red supergiant (massive) → White/Black dwarf OR Supernova → Neutron star/Black hole.",
            "Circular orbits: Gravity provides centripetal force; constant speed, changing velocity (direction changes).",
            "Red-shift proves distant galaxies are moving away faster, providing evidence for the Big Bang theory and dark energy."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch FreeScienceLessons: Space Physics",
          videoUrl: "https://youtube.com/@Freesciencelessons"
        }
      ]
    }
  ]
};

gcseData.physics.boards.edexcel = {
  boardName: "Edexcel (1PH0)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-physics/",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/Science/2016/Specification/gcse-physics-spec.pdf",
  papers: [
    {
      paperName: "Paper 1 (Topics 1–7)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "1–2. Motion and Forces",
          notes: [
            "Distance-time and velocity-time graphs (gradient = acceleration; area under v-t graph = distance).",
            "Newton's 1st, 2nd (F = ma), and 3rd laws, Core Practical on force, mass, and acceleration, and momentum (p = mv)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch Edexcel Physics Motion & Forces",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "3. Conservation of Energy",
          notes: [
            "GPE (ΔGPE = mgh), Kinetic Energy (KE = ½mv²), Sankey diagrams, efficiency, and renewable/non-renewable energy resources."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch Edexcel Physics Energy",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "4–5. Waves, Light & EM Spectrum",
          notes: [
            "Wave speed (v = fλ), Core Practical on wave speed in solids and liquids, refraction, lenses (Triple), and EM spectrum uses/dangers."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch Edexcel Physics Waves & Light",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "6–7. Radioactivity & Astronomy",
          notes: [
            "Alpha, beta, gamma decay equations, half-life, background radiation, nuclear fission and fusion (Triple).",
            "Astronomy (Triple only): Solar system, star life cycle, red-shift, Big Bang vs Steady State theory."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch Edexcel Physics Radioactivity & Space",
          videoUrl: "https://youtube.com/@ScienceShorts"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics 1, 8–15)",
      details: "1 hr 45 mins • 100 marks • 50% of GCSE",
      subtopics: [
        {
          title: "8–9. Energy, Forces Doing Work & Rotational Forces",
          notes: [
            "Work done (E = Fd), power (P = E ÷ t), vector diagrams, and Triple: Moments (M = Fd), levers, and gears."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch Edexcel Physics Work & Moments",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "10–11. Electricity, Circuits & Static Electricity",
          notes: [
            "Series & parallel circuits, Core Practical on I-V characteristics, electrical power (P = IV), mains safety, and static electricity (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch Edexcel Physics Electricity",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "12–13. Magnetism & Electromagnetic Induction",
          notes: [
            "Magnetic fields, Fleming's Left-Hand Rule (F = BIl), motors, electromagnetic induction, generators, and transformers (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch Edexcel Physics Magnetism",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "14–15. Particle Model & Forces and Matter",
          notes: [
            "Density (Core Practical), specific heat capacity, specific latent heat, gas pressure/Kelvin scale, Hooke's Law (Core Practical), and fluid pressure (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/physics-revision/",
          videoLabel: "Watch Edexcel Physics Particle Model",
          videoUrl: "https://youtube.com/@ScienceShorts"
        }
      ]
    }
  ]
};

gcseData.physics.boards.ocr = {
  boardName: "OCR Gateway (J249)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-physics/",
  specUrl: "https://www.ocr.org.uk/Images/234600-specification-accredited-gcse-gateway-science-suite-physics-a-j249.pdf",
  papers: [
    {
      paperName: "Paper 1 (Topics P1–P4)",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "P1. Matter",
          notes: [
            "Atomic structure history, density (ρ = m ÷ V), specific heat capacity, specific latent heat, and gas pressure/temperature relationships."
          ],
          pmtUrl: "https://physicsandmathstutor.com/past-papers/gcse-physics/",
          videoLabel: "Watch OCR Gateway P1 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "P2. Forces",
          notes: [
            "Motion graphs, Newton's Laws (F = ma), momentum (p = mv), Hooke's Law (F = kx), moments, gears, and fluid pressure (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/past-papers/gcse-physics/",
          videoLabel: "Watch OCR Gateway P2 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "P3. Electricity",
          notes: [
            "Static electricity & electric fields (Triple), series & parallel circuits, V = IR, I-V characteristics, and power (P = IV)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/past-papers/gcse-physics/",
          videoLabel: "Watch OCR Gateway P3 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "P4. Magnetism and Magnetic Fields",
          notes: [
            "Permanent & induced magnets, solenoids, Fleming's Left-Hand Rule (F = BIl), motors, generators, microphones, and transformers (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/past-papers/gcse-physics/",
          videoLabel: "Watch OCR Gateway P4 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        }
      ]
    },
    {
      paperName: "Paper 2 (Topics P5–P8 & P9)",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "P5. Waves in Matter",
          notes: [
            "Wave speed (v = fλ), reflection, refraction, sound/ultrasound, seismic waves, lenses, and colour/black body radiation (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/past-papers/gcse-physics/",
          videoLabel: "Watch OCR Gateway P5 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "P6. Radioactivity",
          notes: [
            "Alpha, beta, gamma decay equations, half-life, contamination vs irradiation, nuclear fission, and nuclear fusion (Triple)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/past-papers/gcse-physics/",
          videoLabel: "Watch OCR Gateway P6 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "P7. Energy",
          notes: [
            "Work done, Ek = ½mv², Ep = mgh, power, efficiency, thermal insulation, and national/global energy resources."
          ],
          pmtUrl: "https://physicsandmathstutor.com/past-papers/gcse-physics/",
          videoLabel: "Watch OCR Gateway P7 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        },
        {
          title: "P8. Global Challenges",
          notes: [
            "Stopping distances, car safety features, National Grid, and Space Physics (Triple: star life cycle, red-shift, Big Bang theory)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/past-papers/gcse-physics/",
          videoLabel: "Watch OCR Gateway P8 Revision",
          videoUrl: "https://youtube.com/@ScienceShorts"
        }
      ]
    }
  ]
};

gcseData.maths = {
  name: "Maths",
  boards: {}
};

gcseData.maths.boards.edexcel = {
  boardName: "Edexcel (1MA1)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-maths/",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/mathematics/2015/specification-and-sample-assesment/gcse-maths-2015-specification.pdf",
  papers: [
    {
      paperName: "Paper 1 (Non-Calculator)",
      details: "1 hr 30 mins • 80 marks • Any topic may appear",
      subtopics: [
        {
          title: "1. Number, Surds & Indices",
          notes: [
            "Fractional & negative indices: a⁻ⁿ = 1 ÷ aⁿ, and a^(m/n) = (ⁿ√a)ᵐ. Always find the root first before raising to the power.",
            "Surds (Higher): Rationalise denominators by multiplying top and bottom by √a (or a − √b for two-term denominators).",
            "Recurring decimals to fractions: Let x = decimal, multiply by 10/100/1000 to align recurring digits, subtract, and simplify.",
            "Upper & lower bounds: Half the unit of accuracy above and below; for division (a ÷ b), Upper Bound = UB(a) ÷ LB(b)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/",
          videoLabel: "Watch Corbettmaths: Number & Surds",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "2. Algebra, Quadratics & Graphs",
          notes: [
            "Solving quadratics: Factorise first; if not possible, use the Quadratic Formula or Completing the Square: a(x + p)² + q (turning point is (−p, q)).",
            "Algebraic fractions: Factorise numerators and denominators completely before cancelling common brackets.",
            "Iteration (Higher): Rearrange f(x) = 0 to make x the subject, substitute x₀ into ANS on your calculator, and press equals repeatedly.",
            "Graph transformations: y = f(x) + a shifts vertically by +a; y = f(x + a) shifts horizontally by −a."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/",
          videoLabel: "Watch Corbettmaths: Algebra & Graphs",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    },
    {
      paperName: "Paper 2 (Calculator)",
      details: "1 hr 30 mins • 80 marks • Any topic may appear",
      subtopics: [
        {
          title: "3. Ratio, Proportion & Rates of Change",
          notes: [
            "Reverse percentages: Divide the new amount by the decimal multiplier (e.g. after a 15% reduction, divide by 0.85).",
            "Direct & inverse proportion (Higher): y ∝ x² means y = kx²; y ∝ 1/√x means y = k ÷ √x. Find k first using given values.",
            "Velocity-time graphs: Gradient = acceleration; area under the graph (split into triangles and trapezia) = distance travelled."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/",
          videoLabel: "Watch Corbettmaths: Ratio & Proportion",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "4. Geometry, Circle Theorems & Trig",
          notes: [
            "Non-right-angled triangles (Higher): Sine Rule (a/sinA = b/sinB), Cosine Rule (a² = b² + c² − 2bc·cosA), and Area = ½ab·sinC.",
            "Exact trig values (Non-Calc): Memorise sin, cos, and tan for 0°, 30°, 45°, 60°, and 90°.",
            "Circle theorems: Angle at centre = 2× angle at circumference; opposite angles in cyclic quadrilateral add to 180°; Alternate Segment Theorem.",
            "Similar shapes: Linear scale factor = k, Area scale factor = k², Volume scale factor = k³."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/",
          videoLabel: "Watch Corbettmaths: Geometry & Trig",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    },
    {
      paperName: "Paper 3 (Calculator)",
      details: "1 hr 30 mins • 80 marks • Any topic may appear",
      subtopics: [
        {
          title: "5. Vectors & Transformations",
          notes: [
            "Vector proofs (Higher): Show two vectors are parallel by proving one is a scalar multiple of the other; show collinearity by proving parallel + sharing a common point.",
            "Enlargements with negative scale factors invert the shape through the centre of enlargement."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/",
          videoLabel: "Watch Corbettmaths: Vectors",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "6. Probability & Statistics",
          notes: [
            "Conditional probability (without replacement): Adjust both the numerator and denominator on the second branch of tree diagrams.",
            "Histograms (Higher): Frequency Density = Frequency ÷ Class Width; Area of bar = Frequency.",
            "Box plots & Cumulative Frequency: Plot cumulative frequency at the UPPER class boundary; Interquartile Range (IQR) = Q3 − Q1."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-edexcel/",
          videoLabel: "Watch Corbettmaths: Probability & Stats",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    }
  ]
};

gcseData.maths.boards.aqa = {
  boardName: "AQA (8300)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-maths/",
  specUrl: "https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/specification/specification-at-a-glance",
  papers: [
    {
      paperName: "Paper 1 (Non-Calculator)",
      details: "1 hr 30 mins • 80 marks • Any topic may appear",
      subtopics: [
        {
          title: "1. Number, Surds & Bounds",
          notes: [
            "Index laws: Negative powers give reciprocals (a⁻ⁿ = 1 ÷ aⁿ); fractional powers give roots first then powers.",
            "Surds (Higher): Simplify by pulling out the largest square factor; rationalise denominators using conjugate pairs.",
            "Error intervals: Always write inequality signs as Lower Bound ≤ x < Upper Bound."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-aqa/",
          videoLabel: "Watch Corbettmaths: Number & Surds",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "2. Algebra, Sequences & Functions",
          notes: [
            "Quadratic sequences (Higher): Halve the second difference to find the coefficient of n², subtract an² from the sequence, and find the linear nth term of what remains.",
            "Composite & inverse functions (Higher): For fg(x), substitute g(x) into f(x); for f⁻¹(x), swap x and y and rearrange.",
            "Algebraic proof: Represent even numbers as 2n, odd numbers as 2n + 1, and consecutive integers as n, n + 1, n + 2."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-aqa/",
          videoLabel: "Watch Corbettmaths: Algebra & Functions",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    },
    {
      paperName: "Paper 2 (Calculator)",
      details: "1 hr 30 mins • 80 marks • Any topic may appear",
      subtopics: [
        {
          title: "3. Ratio, Proportion & Rates of Change",
          notes: [
            "Compound interest & depreciation: Initial Value × (Multiplier)ⁿ.",
            "Gradient of a curve (Higher): Draw a tangent at the given point and calculate Change in y ÷ Change in x to estimate instantaneous rate of change."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-aqa/",
          videoLabel: "Watch Corbettmaths: Ratio & Rates",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "4. Geometry, Circle Theorems & 3D Trig",
          notes: [
            "Circle theorems: Always state the exact theorem wording in 'give a reason' questions (e.g. 'Angle in a semicircle is 90°').",
            "3D Trigonometry & Pythagoras (Higher): Break 3D shapes into two right-angled 2D triangles—find the base diagonal first."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-aqa/",
          videoLabel: "Watch Corbettmaths: Geometry & Trig",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    },
    {
      paperName: "Paper 3 (Calculator)",
      details: "1 hr 30 mins • 80 marks • Any topic may appear",
      subtopics: [
        {
          title: "5. Vectors & Transformations",
          notes: [
            "Combinations of transformations: Always describe single transformations fully (e.g. 'Rotation, 90° clockwise, centre (0, 0)').",
            "Vector geometry (Higher): Express paths using given column vectors or letters, paying strict attention to arrow directions."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-aqa/",
          videoLabel: "Watch Corbettmaths: Vectors & Transformations",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "6. Probability & Statistics",
          notes: [
            "Venn diagrams & set notation: A ∩ B means intersection (both A and B); A ∪ B means union (A or B or both); A' means not A.",
            "Capture-recapture: Total population ≈ (First sample × Second sample) ÷ Marked in second sample."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-aqa/",
          videoLabel: "Watch Corbettmaths: Probability & Stats",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    }
  ]
};

gcseData.maths.boards.ocr = {
  boardName: "OCR (J560)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-maths/",
  specUrl: "https://www.ocr.org.uk/qualifications/gcse/mathematics-j560-from-2015/specification-at-a-glance/",
  papers: [
    {
      paperName: "Paper 4 (Higher Calculator)",
      details: "1 hr 30 mins • 100 marks • Any topic may appear",
      subtopics: [
        {
          title: "1. Number, Bounds & Standard Form",
          notes: [
            "Product rule for counting: Multiply the number of choices at each stage to find total combinations.",
            "Upper & lower bounds: For subtraction (a − b), Upper Bound = UB(a) − LB(b).",
            "Standard form: Always write answers as A × 10ⁿ where 1 ≤ A < 10."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-ocr/",
          videoLabel: "Watch Corbettmaths: Number & Bounds",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "2. Algebra, Inequalities & Circles",
          notes: [
            "Equation of a circle (Higher): x² + y² = r² (centre at origin, radius r). To find the tangent at a point, find the radius gradient first, then take its negative reciprocal.",
            "Quadratic inequalities (Higher): Sketch the parabola, find the roots, and shade above (> 0) or below (< 0) the x-axis."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-ocr/",
          videoLabel: "Watch Corbettmaths: Algebra & Circles",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    },
    {
      paperName: "Paper 5 (Higher Non-Calculator)",
      details: "1 hr 30 mins • 100 marks • Any topic may appear",
      subtopics: [
        {
          title: "3. Ratio, Proportion & Rates",
          notes: [
            "Direct & inverse proportion: Set up an equation with constant k, substitute known values to solve for k, then answer the question.",
            "Density, pressure, and speed: Always convert units first (e.g. minutes to hours by dividing by 60)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-ocr/",
          videoLabel: "Watch Corbettmaths: Ratio & Proportion",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "4. Geometry, Circle Theorems & Trig",
          notes: [
            "Exact trig values: Know sin, cos, and tan for 0°, 30°, 45°, 60°, and 90° without a calculator.",
            "Arc length = (θ ÷ 360) × πd; Sector area = (θ ÷ 360) × πr². Leave answers in terms of π on Non-Calculator."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-ocr/",
          videoLabel: "Watch Corbettmaths: Geometry & Trig",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    },
    {
      paperName: "Paper 6 (Higher Calculator)",
      details: "1 hr 30 mins • 100 marks • Any topic may appear",
      subtopics: [
        {
          title: "5. Vectors & Constructions",
          notes: [
            "Loci & constructions: Keep compass arcs visible—examiners award marks specifically for construction lines.",
            "Vector geometry: Use ratio splits along lines carefully (e.g. a 2:3 split means 2/5 and 3/5 of the vector)."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-ocr/",
          videoLabel: "Watch Corbettmaths: Vectors & Loci",
          videoUrl: "https://corbettmaths.com"
        },
        {
          title: "6. Probability & Statistics",
          notes: [
            "Histograms: Area of each bar represents frequency; use a known bar to calculate the vertical Frequency Density scale.",
            "Tree diagrams & algebraic probability: Set up an equation from the given final probability and solve the resulting quadratic."
          ],
          pmtUrl: "https://physicsandmathstutor.com/maths-revision/gcse-questions-ocr/",
          videoLabel: "Watch Corbettmaths: Probability & Stats",
          videoUrl: "https://corbettmaths.com"
        }
      ]
    }
  ]
};

gcseData.english = {
  name: "English",
  boards: {}
};

gcseData.english.boards.aqa = {
  boardName: "AQA (Lang & Lit)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/",
  specUrl: "https://www.aqa.org.uk/subjects/english/gcse/english-8700/specification",
  papers: [
    {
      paperName: "English Language (8700)",
      details: "Paper 1 (Fiction) & Paper 2 (Non-Fiction) • 50% each",
      subtopics: [
        {
          title: "Paper 1: Explorations in Creative Reading & Writing",
          notes: [
            "Q2 (Language, 8 marks): Zoom in on 2–3 specific words/techniques and explain the exact effect on the reader—avoid vague phrases like 'makes the reader want to read on'.",
            "Q3 (Structure, 8 marks): Track how focus shifts from beginning → middle → end (zooming in/out, cyclical structure, foreshadowing, pace).",
            "Q4 (Evaluation, 20 marks): Agree strongly with the statement and analyse both 'what' the writer shows and 'how' (methods) they achieve it.",
            "Q5 (Creative Writing, 40 marks): Plan a 5-part narrative arc, start in media res, use a cyclical ending, and vary sentence lengths for tension."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Mr Salles: AQA Language Paper 1",
          videoUrl: "https://youtube.com/MrSallesTeachesEnglish"
        },
        {
          title: "Paper 2: Writers' Viewpoints and Perspectives",
          notes: [
            "Q2 (Summary, 8 marks): Use SQI (Statement, Quote, Inference) to synthesise differences/similarities between Source A and Source B without analysing language.",
            "Q4 (Comparison, 16 marks): Compare the writers' attitudes/perspectives AND the methods (tone, irony, emotive language, statistics) used to convey them.",
            "Q5 (Transactional Writing, 40 marks): Match form (article, speech, letter), use ethos/pathos/logos, counter-arguments, and sophisticated punctuation (; : —)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Mr Bruff: AQA Language Paper 2",
          videoUrl: "https://youtube.com/user/mrbruff"
        }
      ]
    },
    {
      paperName: "English Literature (8702)",
      details: "Paper 1 (Shakespeare & 19th-C) • Paper 2 (Modern, Poetry & Unseen)",
      subtopics: [
        {
          title: "Paper 1: Shakespeare & 19th-Century Novel",
          notes: [
            "Thesis-led essays: Open with a conceptualised thesis statement answering 'why' the writer presents a character/theme in relation to Jacobean or Victorian society.",
            "Embed short, juicy quotations (1–4 words) and analyse multiple interpretations ('Alternatively...', 'On a deeper level...').",
            "Weave AO3 context naturally into your analysis as the writer's purpose rather than bolting on isolated history facts."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Mr Salles: AQA Literature Paper 1",
          videoUrl: "https://youtube.com/MrSallesTeachesEnglish"
        },
        {
          title: "Paper 2: Modern Text, Anthology & Unseen Poetry",
          notes: [
            "Modern Text (e.g. An Inspector Calls): Focus on dramatic devices (stage directions, lighting, dramatic irony) and the writer's message to the audience.",
            "Poetry Comparison: Compare ideas, attitudes, and poetic methods (form, caesura, enjambment, imagery) from the very first sentence.",
            "Unseen Poetry (24 + 8 marks): Identify the 'volta' (turning point) in the poem and explain how the message shifts by the final stanza."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Mr Bruff: AQA Literature Paper 2",
          videoUrl: "https://youtube.com/user/mrbruff"
        }
      ]
    }
  ]
};

gcseData.english.boards.edexcel = {
  boardName: "Edexcel (Lang & Lit)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/English%20Language/2015/specification-and-sample-assesment/gcse-2015-englang-spec.pdf",
  papers: [
    {
      paperName: "English Language (1EN0)",
      details: "Paper 1 (Fiction & Imaginative) • Paper 2 (Non-Fiction & Transactional)",
      subtopics: [
        {
          title: "Paper 1: Fiction and Imaginative Writing",
          notes: [
            "Q3 (Language & Structure, 6 marks): Cover BOTH language choices and structural features (sentence types, punctuation, narrative perspective) for full marks.",
            "Q4 (Evaluation, 15 marks): Evaluate how successfully the writer achieves an effect using 'SITE' (Settings, Ideas, Themes, Events).",
            "Q5/Q6 (Imaginative Writing, 40 marks): Focus on character voice, sensory imagery, and structural control rather than an overly complicated plot."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Language Paper 1 Guide",
          videoUrl: "https://youtube.com"
        },
        {
          title: "Paper 2: Non-Fiction and Transactional Writing",
          notes: [
            "Q3 (Language & Structure, 15 marks): Analyse how the writer uses rhetorical devices, tone shifts, and paragraphing to persuade or inform.",
            "Q6 (Evaluation, 15 marks) & Q7a/b (Comparison, 6 + 14 marks): Compare similarities first (7a), then compare writers' ideas, perspectives, and methods (7b).",
            "Q8/Q9 (Transactional Writing, 40 marks): Adapt tone and register strictly to the audience and format (speech, article, review, letter)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Language Paper 2 Guide",
          videoUrl: "https://youtube.com"
        }
      ]
    },
    {
      paperName: "English Literature (1ET0)",
      details: "Paper 1 (Shakespeare & Post-1914) • Paper 2 (19th-C Novel & Poetry)",
      subtopics: [
        {
          title: "Paper 1: Shakespeare and Post-1914 Literature",
          notes: [
            "Shakespeare Part (a) (20 marks): Close language, form, and structure analysis of the printed extract only—do not bring in outside quotes here.",
            "Shakespeare Part (b) (20 marks): Link the theme/character to the wider play AND weave in Elizabethan/Jacobean context (AO3).",
            "Post-1914 Text (40 marks, includes 8 SPaG): Memorise 15–20 versatile quotes covering key themes, staging, and social context."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Literature Paper 1 Guide",
          videoUrl: "https://youtube.com"
        },
        {
          title: "Paper 2: 19th-Century Novel and Poetry since 1789",
          notes: [
            "19th-Century Novel: Part (a) analyses the extract (AO2); Part (b) explores the theme across the whole novel (AO1—no AO3 required on Edexcel 19th-C!).",
            "Anthology Poetry Comparison (20 marks): Compare both named and chosen poems continuously using form, structure, imagery, and context.",
            "Unseen Poetry Comparison (20 marks): Focus closely on poetic voice, imagery, enjambment, and contrasting viewpoints."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel Literature Paper 2 Guide",
          videoUrl: "https://youtube.com"
        }
      ]
    }
  ]
};

gcseData.compsci = {
  name: "Computer Science",
  boards: {}
};

gcseData.compsci.boards.ocr = {
  boardName: "OCR (J277)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-computer-science",
  specUrl: "https://www.ocr.org.uk/images/558027-specification-gcse-computer-science-j277.pdf",
  papers: [
    {
      paperName: "Paper 1: Computer Systems",
      details: "1 hr 30 mins • 80 marks • 50% of GCSE",
      subtopics: [
        {
          title: "1.1–1.2 Systems Architecture, Memory & Storage",
          notes: [
            "Fetch-Decode-Execute cycle: MAR holds address, MDR holds data/instruction, PC increments to next instruction, ACC stores ALU results.",
            "CPU performance depends on clock speed, cache size (faster than RAM, holds frequently used instructions), and number of cores.",
            "RAM is volatile (loses data without power, stores running programs); ROM is non-volatile (stores BIOS/bootstrap).",
            "Binary/Hex conversions & file sizes: Sound = sample rate × bit depth × duration; Image = width × height × colour depth."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: OCR Paper 1 Systems",
          videoUrl: "https://youtube.com/@craigndave"
        },
        {
          title: "1.3–1.4 Networks & Network Security",
          notes: [
            "Star topology uses a central switch (no data collisions, single cable break only affects one device); Mesh has no single point of failure.",
            "Protocols: TCP/IP (4 layers: Application, Transport, Internet, Link), HTTP/HTTPS, FTP, POP, IMAP, SMTP.",
            "Threats & prevention: SQL injection (prevent with input sanitisation), phishing, malware, firewalls, encryption, and MAC address filtering."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: OCR Networks & Security",
          videoUrl: "https://youtube.com/@craigndave"
        },
        {
          title: "1.5–1.6 Systems Software & Ethical/Legal Impacts",
          notes: [
            "OS functions: User interface, memory management/multitasking, peripheral/driver management, user management, and file management.",
            "UK Legislation: Data Protection Act 2018, Computer Misuse Act 1990 (hacking/malware), Copyright Designs and Patents Act 1988, Open Source vs Proprietary software."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: OCR Software & Ethics",
          videoUrl: "https://youtube.com/@craigndave"
        }
      ]
    },
    {
      paperName: "Paper 2: Computational Thinking & Algorithms",
      details: "1 hr 30 mins • 80 marks • 50% of GCSE",
      subtopics: [
        {
          title: "2.1 Algorithms (Searching & Sorting)",
          notes: [
            "Binary search requires an ORDERED list and repeatedly halves the search space (much faster than linear search on large lists).",
            "Sorting algorithms: Bubble sort (swaps adjacent pairs, simple but slow), Merge sort (divide and conquer, fast on large lists), Insertion sort (inserts items into sorted sub-list)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: OCR Algorithms",
          videoUrl: "https://youtube.com/@craigndave"
        },
        {
          title: "2.2–2.3 Programming & Robust Programs",
          notes: [
            "Know 1D and 2D arrays, string manipulation, file handling (openRead, openWrite, readLine, writeLine, close), and SQL (SELECT, FROM, WHERE).",
            "Defensive design: Input validation (range, length, presence, format checks), authentication, maintainability (indentation, comments, meaningful variable names)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: OCR Programming",
          videoUrl: "https://youtube.com/@craigndave"
        },
        {
          title: "2.4–2.5 Boolean Logic & IDEs",
          notes: [
            "Logic gates & truth tables: AND (both 1), OR (either 1), NOT (inverts input). Practise writing Boolean expressions from circuit diagrams.",
            "Translators: Compilers translate the whole program into an executable file at once; Interpreters translate and run line-by-line (easier for debugging)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: OCR Logic & Translators",
          videoUrl: "https://youtube.com/@craigndave"
        }
      ]
    }
  ]
};

gcseData.compsci.boards.aqa = {
  boardName: "AQA (8525)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-computer-science",
  specUrl: "https://www.aqa.org.uk/subjects/computer-science/gcse/computer-science-8525/specification",
  papers: [
    {
      paperName: "Paper 1: Computational Thinking & Programming",
      details: "2 hrs • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "3.1–3.2 Algorithms & Programming",
          notes: [
            "Trace tables: Track every variable column by column on each loop iteration—never skip steps.",
            "Linear vs Binary search: Binary search halves a sorted list each step; Merge sort is faster than Bubble sort on large datasets.",
            "Subroutines (functions return a value; procedures do not), local vs global variables, and 1D/2D arrays/lists."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: AQA Paper 1 Algorithms",
          videoUrl: "https://youtube.com/@craigndave"
        }
      ]
    },
    {
      paperName: "Paper 2: Computing Concepts",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "3.3–3.4 Data Representation & Computer Systems",
          notes: [
            "Binary shifts: Left shift multiplies by 2ⁿ; right shift divides by 2ⁿ (integer division). Overflow occurs when a result exceeds 8 bits (> 255).",
            "Huffman coding (lossless compression using frequency trees) vs Run-Length Encoding (RLE).",
            "Boolean logic: Combine NOT, AND, OR, and XOR gates into truth tables and logic expressions."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: AQA Data & Systems",
          videoUrl: "https://youtube.com/@craigndave"
        },
        {
          title: "3.5–3.8 Networks, Cyber Security, SQL & Impacts",
          notes: [
            "4-layer TCP/IP model (Application, Transport, Internet, Link) and protocols (HTTPS, SMTP, IMAP, FTP).",
            "Cyber security: Social engineering (blagging, phishing, pharming), penetration testing, and biometric/2FA authentication.",
            "Relational databases & SQL: Primary keys uniquely identify records; foreign keys link tables (SELECT, FROM, WHERE, ORDER BY)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Craig'n'Dave: AQA Networks & SQL",
          videoUrl: "https://youtube.com/@craigndave"
        }
      ]
    }
  ]
};

gcseData.geography = {
  name: "Geography",
  boards: {}
};

gcseData.geography.boards.aqa = {
  boardName: "AQA (8035)",
  pastPapersUrl: "https://aqa.org.uk",
  specUrl: "https://aqa.org.uk",
  papers: [
    {
      paperName: "Paper 1: Living with the Physical Environment",
      details: "1 hr 30 mins • 88 marks • 35% of GCSE",
      subtopics: [
        {
          title: "1. The Challenge of Natural Hazards",
          notes: [
            "Tectonic hazards: Compare primary vs secondary effects and immediate vs long-term responses using two named earthquakes (e.g. Chile vs Nepal).",
            "Tropical storms: Form over oceans ≥ 27°C; Coriolis force creates spin. Know monitoring, prediction, protection, and planning.",
            "Climate change: Distinguish natural causes (orbital changes, volcanic activity, solar output) from human causes (fossil fuels, agriculture, deforestation) and mitigation vs adaptation."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch AQA Paper 1: Natural Hazards",
          videoUrl: "https://youtube.com/watch?v=OTPVffskjCY&list=PLc4H91L2ZAgeOrQlHqFrAa-izfrnSxGCx"
        },
        {
          title: "2. The Living World",
          notes: [
            "Tropical rainforests: Nutrient cycling (leaching), biodiversity, adaptations (drip-tip leaves, buttress roots), and causes/impacts of deforestation (e.g. Malaysia/Amazon).",
            "Hot deserts OR Cold environments (know your school's chosen option): Opportunities for economic development vs challenges (extreme temperatures, inaccessibility) and sustainable management."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch AQA Paper 1: Living World",
          videoUrl: "https://youtube.com/watch?v=OTPVffskjCY&list=PLc4H91L2ZAgeOrQlHqFrAa-izfrnSxGCx"
        },
        {
          title: "3. Physical Landscapes in the UK",
          notes: [
            "Coasts & Rivers (know your two chosen options): Memorise step-by-step formation sequences for landforms (e.g. headlands/bays, stacks, meanders, ox-bow lakes, waterfalls).",
            "Hard vs soft engineering: Always weigh financial cost, environmental impact, and long-term sustainability for 6- and 9-mark evaluation questions."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch AQA Paper 1: Coasts & Rivers",
          videoUrl: "https://youtube.com/watch?v=OTPVffskjCY&list=PLc4H91L2ZAgeOrQlHqFrAa-izfrnSxGCx"
        }
      ]
    },
    {
      paperName: "Paper 2: Challenges in the Human Environment",
      details: "1 hr 30 mins • 88 marks • 35% of GCSE",
      subtopics: [
        {
          title: "4. Urban Issues and Challenges",
          notes: [
            "NEE/LIC city case study (e.g. Rio de Janeiro / Lagos) + UK city case study (e.g. London / Bristol / Manchester).",
            "Structure 9-mark urban answers using Social, Economic, and Environmental opportunities and challenges, backed up with specific facts/figures."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch AQA Paper 2: Urban Issues",
          videoUrl: "https://youtube.com/watch?v=OTPVffskjCY&list=PLc4H91L2ZAgeOrQlHqFrAa-izfrnSxGCx"
        },
        {
          title: "5. The Changing Economic World",
          notes: [
            "Development indicators (GNI per capita, HDI, birth/death rates) and the Demographic Transition Model (DTM).",
            "NEE rapid economic development case study (e.g. Nigeria / India: role of TNCs, aid, environmental impacts) + UK post-industrial economy & North-South divide."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch AQA Paper 2: Economic World",
          videoUrl: "https://youtube.com/watch?v=OTPVffskjCY&list=PLc4H91L2ZAgeOrQlHqFrAa-izfrnSxGCx"
        },
        {
          title: "6. The Challenge of Resource Management",
          notes: [
            "UK provision of food, water, and energy (food miles, water transfer schemes, changing UK energy mix).",
            "Global option (Food, Water, or Energy): Focus on strategies to increase supply and sustainable local schemes in an LIC/NEE."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch AQA Paper 2: Resource Management",
          videoUrl: "https://youtube.com/watch?v=OTPVffskjCY&list=PLc4H91L2ZAgeOrQlHqFrAa-izfrnSxGCx"
        }
      ]
    },
    {
      paperName: "Paper 3: Geographical Applications",
      details: "1 hr 30 mins • 76 marks • 30% of GCSE",
      subtopics: [
        {
          title: "7. Issue Evaluation & Fieldwork",
          notes: [
            "Pre-release Issue Evaluation: Always make a clear decision ('Yes' or 'No'), support it with evidence from the resource booklet, and acknowledge/counter the alternative view.",
            "Fieldwork (Physical & Human): Know your hypotheses, sampling methods (random, systematic, stratified), risk assessments, data presentation limitations, and conclusions."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch AQA Paper 3: Fieldwork & Issue Evaluation",
          videoUrl: "https://youtube.com/watch?v=OTPVffskjCY&list=PLc4H91L2ZAgeOrQlHqFrAa-izfrnSxGCx"
        }
      ]
    }
  ]
};

gcseData.geography.boards.edexcel = {
  boardName: "Edexcel B (1GB0)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-geography",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/Geography-A/2016/specification-and-sample-assessments/gcse-2016-l12-geography-a-spec.pdf",
  papers: [
    {
      paperName: "Paper 1: Global Geographical Issues",
      details: "1 hr 30 mins • 94 marks • 37.5% of GCSE",
      subtopics: [
        {
          title: "1. Hazardous Earth",
          notes: [
            "Global atmospheric circulation (Hadley, Ferrel, Polar cells) and how it drives tropical cyclones and arid zones.",
            "Compare tectonic hazards (earthquakes/volcanoes) and tropical cyclones in a developed country vs a developing/emerging country."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch Edexcel B Paper 1: Hazardous Earth",
          videoUrl: "https://youtube.com/@edexcelbgeographymadesimple"
        },
        {
          title: "2–3. Development Dynamics & Urbanising World",
          notes: [
            "Frank's Dependency Theory vs Rostow's Modernisation Theory, plus an emerging country case study (e.g. India).",
            "Megacity case study (e.g. Mumbai): Rapid rural-to-urban migration, informal housing (Dharavi), and bottom-up vs top-down development."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch Edexcel B Paper 1: Development & Megacities",
          videoUrl: "https://youtube.com/@edexcelbgeographymadesimple"
        }
      ]
    },
    {
      paperName: "Paper 2: UK Geographical Issues",
      details: "1 hr 30 mins • 94 marks • 37.5% of GCSE",
      subtopics: [
        {
          title: "4–6. UK Physical, Human & Fieldwork",
          notes: [
            "UK's evolving physical landscape: Geology, coastal erosion/management, and river processes/flooding.",
            "UK's evolving human landscape: Dynamic UK city case study (e.g. London) + physical and human fieldwork investigations."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch Edexcel B Paper 2: UK Landscapes",
          videoUrl: "https://youtube.com/@edexcelbgeographymadesimple"
        }
      ]
    },
    {
      paperName: "Paper 3: People and Environment Issues",
      details: "1 hr 30 mins • 64 marks • 25% of GCSE",
      subtopics: [
        {
          title: "7–9. Biosphere, Forests, Energy & Decision-Making",
          notes: [
            "People and the biosphere, tropical rainforest vs taiga biomes, and consuming energy resources (fossil fuels vs renewables).",
            "12-mark Decision-Making Exercise (DME): Synthesise data across the resource booklet, justify your chosen option, and evaluate why the rejected options are weaker."
          ],
          pmtUrl: "https://physicsandmathstutor.com/geography-revision/",
          videoLabel: "Watch Edexcel B Paper 3: DME Guide",
          videoUrl: "https://youtube.com/@edexcelbgeographymadesimple"
        }
      ]
    }
  ]
};

gcseData.history = {
  name: "History",
  boards: {}
};

gcseData.history.boards.aqa = {
  boardName: "AQA (8145)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-history",
  specUrl: "https://www.aqa.org.uk/subjects/history/gcse/history-8145/specification/specification-at-a-glance",
  papers: [
    {
      paperName: "Paper 1: Understanding the Modern World",
      details: "2 hrs • 84 marks • 50% of GCSE",
      subtopics: [
        {
          title: "Section A: Period Studies (e.g. Germany 1890–1945 / USA 1920–1973)",
          notes: [
            "Interpretation Comparison (4 + 4 + 8 marks): Focus on 'What' the interpretations say (content) AND 'Why' the authors have different views (provenance: time, purpose, audience).",
            "12-mark 'Which was the more important reason' essay: Write two developed PEEL paragraphs (one for each bullet point) plus a clear judgement conclusion comparing their impact."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch AQA History Paper 1 Revision",
          videoUrl: "https://youtube.com/@lovingthelearning"
        },
        {
          title: "Section B: Wider World Depth (e.g. Conflict & Tension / Cold War)",
          notes: [
            "Source Utility (12 marks): Evaluate BOTH sources using COP (Content + Own Knowledge + Provenance). Never dismiss a source just because it is biased—explain what it reveals despite its bias.",
            "'Write an account' (8 marks): Write a chronological cause-and-consequence narrative showing how one event led to an international crisis.",
            "16-mark + 4 SPaG essay: Evaluate the named factor against two other factors and reach a sustained conclusion."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch AQA History Conflict & Tension",
          videoUrl: "https://youtube.com/@lovingthelearning"
        }
      ]
    },
    {
      paperName: "Paper 2: Shaping the Nation",
      details: "2 hrs • 84 marks • 50% of GCSE",
      subtopics: [
        {
          title: "Section A: Thematic Study (e.g. Health & the People / Power & the People)",
          notes: [
            "Significance (8 marks): Explain significance at the time AND long-term impact later in history.",
            "Comparison (8 marks): Identify two clear points of similarity or difference across two different historical periods.",
            "16-mark + 4 SPaG Factor Essay: Compare the named factor (e.g. Science, War, Government, Religion, Individuals) across Medieval, Renaissance, 19th-Century, and Modern eras."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch AQA History Thematic Study",
          videoUrl: "https://youtube.com/@lovingthelearning"
        },
        {
          title: "Section B: British Depth & Historic Environment (e.g. Elizabethan England)",
          notes: [
            "Historic Environment (16 marks): Always link your specific knowledge of the named site (e.g. Hardwick Hall / Globe Theatre / Spanish Armada) directly to the main theme in the question.",
            "Convincing Interpretation (8 marks): Test the interpretation against your own contextual knowledge—explain what is accurate and what it exaggerates or omits."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch AQA History Elizabethan England",
          videoUrl: "https://youtube.com/@lovingthelearning"
        }
      ]
    }
  ]
};

gcseData.history.boards.edexcel = {
  boardName: "Edexcel (1HI0)",
  pastPapersUrl: "https://www.physicsandmathstutor.com/past-papers/gcse-history",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/History/2016/specification-and-sample-assessments/gcse-9-1-history-specification.pdf",
  papers: [
    {
      paperName: "Paper 1: Thematic Study & Historic Environment",
      details: "1 hr 15 mins • 52 marks • 30% of GCSE",
      subtopics: [
        {
          title: "1. Thematic Study (e.g. Medicine in Britain / Crime & Punishment)",
          notes: [
            "Historic Environment (4 + 8 + 4 marks): Know specific details of your site (e.g. Western Front / Whitechapel) and how to frame a follow-up enquiry question using specific primary sources.",
            "12-mark 'Explain why': Write 3 analytical PEEL paragraphs focused on causation/change—never just tell a story.",
            "16-mark + 4 SPaG 'How far do you agree': Cover the two given bullet points plus a third factor of your own, weighing turning points across time periods."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel History Paper 1 Revision",
          videoUrl: "https://youtube.com/@lovingthelearning"
        }
      ]
    },
    {
      paperName: "Paper 2: Period Study & British Depth Study",
      details: "1 hr 45 mins • 64 marks • 40% of GCSE",
      subtopics: [
        {
          title: "2. Period Study & British Depth (e.g. Cold War & Elizabeth I)",
          notes: [
            "Narrative Account (8 marks): Link events together with clear cause-and-effect connectives ('This led to...', 'As a consequence...') to show how a crisis developed.",
            "Importance (8 marks): Explain why an event mattered for international relations (e.g. Cuban Missile Crisis, Berlin Wall, Fall of the USSR).",
            "British Depth 16-mark essay: Structure with clear thematic criteria (religious, political, economic, foreign threat) and reach a decisive overall judgement."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel History Paper 2 Revision",
          videoUrl: "https://youtube.com/@lovingthelearning"
        }
      ]
    },
    {
      paperName: "Paper 3: Modern Depth Study",
      details: "1 hr 20 mins • 52 marks • 30% of GCSE",
      subtopics: [
        {
          title: "3. Modern Depth (e.g. Weimar & Nazi Germany / USA 1954–75)",
          notes: [
            "Source Utility (8 marks): Analyse BOTH sources using Content, Own Knowledge, and NOP (Nature, Origin, Purpose) to judge usefulness for the specific enquiry.",
            "Interpretations (4 + 4 + 16 marks + 4 SPaG): Identify the main difference between Interpretation 1 and 2, explain why they differ (authors' focus/sources used), then evaluate how far you agree with Interpretation 2 using both interpretations and your own knowledge."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Edexcel History Paper 3 Revision",
          videoUrl: "https://youtube.com/@lovingthelearning"
        }
      ]
    }
  ]
};

gcseData.spanish = {
  name: "Spanish",
  boards: {}
};

gcseData.spanish.boards.aqa = {
  boardName: "AQA (8692)",
  pastPapersUrl: "https://revisionworld.com/gcse-revision/spanish/spanish-gcse-past-papers/aqa-gcse-spanish-past-papers",
  specUrl: "https://www.aqa.org.uk/subjects/spanish/gcse/spanish-8692/specification/specification-at-a-glance",
  papers: [
    {
      paperName: "Paper 1 & Paper 3: Listening & Reading",
      details: "25% each • Includes Dictation & Translation into English",
      subtopics: [
        {
          title: "Themes 1–3: Vocabulary, Distractors & Dictation",
          notes: [
            "Watch out for negative traps and time-frame shifts (e.g. 'antes solía...' vs 'ahora...' vs 'en el futuro...')—examiners test whether you spot when an opinion changes.",
            "Synonyms & paraphrasing: The audio/text rarely uses the exact words in the question (e.g. 'barato' in text = 'no cuesta mucho' in question).",
            "Dictation (Listening): Listen for silent 'h', accents on past/future endings (habló vs hablo), and gender/plural agreements (-o/-a, -os/-as).",
            "Translation into English (Reading): Translate every single word accurately, paying close attention to verb tenses and negatives (nunca, tampoco, nadie)."
          ],
          pmtUrl: "https://www.bbc.co.uk/bitesize/subjects/z4dqxnb?googsrc=ai-uk",
          videoLabel: "Watch AQA GCSE Spanish Listening & Reading Tips",
          videoUrl: "https://youtube.com/@MyGCSESpanishTutor-UK"
        }
      ]
    },
    {
      paperName: "Paper 2: Speaking",
      details: "25% of GCSE • Role-play, Read Aloud, Photo Card & General Conversation",
      subtopics: [
        {
          title: "Role-Play, Photo Card & General Conversation",
          notes: [
            "Role-Play: Keep answers short, accurate, and directly tied to each bullet point. Always prepare a clear question for the '?' prompt (e.g. '¿A qué hora empieza?' / '¿Cuánto cuesta?').",
            "Read Aloud & Follow-up: Practise Spanish phonics (ll, ñ, j, z/ce/ci, silent h) and answer the follow-up questions with developed opinions.",
            "Photo Card & Conversation: Use PALM (People, Action, Location, Mood) to describe the photo, then include at least 3 tenses (past, present, future) and justified opinions in the conversation."
          ],
          pmtUrl: "https://www.bbc.co.uk/bitesize/subjects/z4dqxnb?googsrc=ai-uk",
          videoLabel: "Watch AQA GCSE Spanish Speaking Grade 9 Guide",
          videoUrl: "https://youtube.com/@MyGCSESpanishTutor-UK"
        }
      ]
    },
    {
      paperName: "Paper 4: Writing",
      details: "25% of GCSE • 90-word, 150-word (Higher) & Translation into Spanish",
      subtopics: [
        {
          title: "90-Word, 150-Word Essays & Translation",
          notes: [
            "Cover EVERY bullet point equally—missing even one bullet point caps your communication mark.",
            "Grade 7–9 Complex Structures checklist: Use 'lo bueno/malo es que...', 'antes solía + infinitive', 'si tuviera más tiempo + conditional', 'para + infinitive', and subjunctive triggers ('cuando sea mayor', 'es importante que sea...').",
            "Variety of tenses: Include preterite, imperfect, present, near future (voy a + inf), simple future, and conditional across your essay.",
            "Translation into Spanish: Double-check verb endings, adjective agreements, and irregular preterite/future stems (fui, hice, tuve, podré, tendré)."
          ],
          pmtUrl: "https://www.bbc.co.uk/bitesize/subjects/z4dqxnb?googsrc=ai-uk",
          videoLabel: "Watch AQA GCSE Spanish Writing Grade 9 Phrases",
          videoUrl: "https://youtube.com/@MyGCSESpanishTutor-UK"
        }
      ]
    }
  ]
};

gcseData.spanish.boards.edexcel = {
  boardName: "Edexcel (1SP1)",
  pastPapersUrl: "https://revisionworld.com/gcse-revision/spanish/spanish-gcse-past-papers/aqa-gcse-spanish-past-papers",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/Spanish/2024/specification-and-sample-assessments/gq000027-gcse-spanish-specification-2024-issue-2.pdf",
  papers: [
    {
      paperName: "Paper 1: Speaking",
      details: "25% of GCSE • Read Aloud, Role-Play & Picture Task with Conversation",
      subtopics: [
        {
          title: "Read Aloud, Role-Play & Picture Discussion",
          notes: [
            "Read Aloud: Focus on stress rules (words ending in vowels, 'n', or 's' stress the second-to-last syllable unless there is a written accent) and smooth pacing.",
            "Role-Play: Deliver clear, concise responses to each prompt without over-complicating—save your complex grammar for the Picture Task and Conversation.",
            "Conversation: Develop every answer with reasons ('ya que', 'dado que'), contrasting viewpoints ('sin embargo', 'por otro lado'), and 3+ time frames."
          ],
          pmtUrl: "https://www.bbc.co.uk/bitesize/subjects/z4dqxnb?googsrc=ai-uk",
          videoLabel: "Watch Edexcel GCSE Spanish Speaking Tips",
          videoUrl: "https://youtube.com/@MyGCSESpanishTutor-UK"
        }
      ]
    },
    {
      paperName: "Paper 2 & Paper 3: Listening & Reading",
      details: "25% each • Includes Dictation & Translation into English",
      subtopics: [
        {
          title: "Thematic Contexts, Dictation & Translation",
          notes: [
            "Edexcel tests vocabulary strictly from the defined specification word list—learn high-frequency verbs, connectives, and time phrases inside out.",
            "Dictation (Listening): Use grammar clues even if a silent letter or soft ending is hard to hear (e.g. plural nouns need plural adjectives and verbs).",
            "Reading Comprehension: Read the questions first, underline tense markers in the text, and never leave multiple-choice or gap-fill boxes blank."
          ],
          pmtUrl: "https://www.bbc.co.uk/bitesize/subjects/z4dqxnb?googsrc=ai-uk",
          videoLabel: "Watch Edexcel GCSE Spanish Listening & Reading",
          videoUrl: "https://youtube.com/@MyGCSESpanishTutor-UK"
        }
      ]
    },
    {
      paperName: "Paper 4: Writing",
      details: "25% of GCSE • 80–90 words, 130–150 words (Higher) & Translation",
      subtopics: [
        {
          title: "Extended Writing & Translation into Spanish",
          notes: [
            "Plan 3 minutes before writing: Map out which tense and complex structure you will use for each of the 4 bullet points.",
            "Include idiomatic expressions ('vale la pena', 'me di cuenta de que', 'a pesar de que') alongside preterite, imperfect, future, and conditional verbs.",
            "Leave 5 minutes at the end solely to proofread verb endings, gender/number agreement, and accents."
          ],
          pmtUrl: "https://www.bbc.co.uk/bitesize/subjects/z4dqxnb?googsrc=ai-uk",
          videoLabel: "Watch Edexcel GCSE Spanish Writing Grade 9",
          videoUrl: "https://youtube.com/@MyGCSESpanishTutor-UK"
        }
      ]
    }
  ]
};

gcseData.business = {
  name: "Business",
  boards: {}
};

gcseData.business.boards.edexcel = {
  boardName: "Edexcel (1BS0)",
  pastPapersUrl: "https://revisionworld.com/gcse-revision/business-studies/business-studies-gcse-past-papers/edexcel-gcse-business-studies-past-papers",
  specUrl: "https://qualifications.pearson.com/content/dam/pdf/GCSE/Business/2017/specification-and-sample-assessments/gcse-business-spec-2017.pdf",
  papers: [
    {
      paperName: "Paper 1: Investigating Small Business (Theme 1)",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "1.1–1.3 Enterprise, Spotting Opportunities & Putting Ideas into Practice",
          notes: [
            "Use 'BLT' (Because, Leads to, Therefore) to build 3-step chains of reasoning in every 3-mark and 6-mark 'Analyse' question.",
            "Key formulas: Revenue = Price × Quantity; Total Costs = Fixed Costs + Variable Costs; Profit = Total Revenue − Total Costs; Break-Even = Fixed Costs ÷ (Price − Variable Cost per unit).",
            "Cash flow vs Profit: A profitable business can still fail if it runs out of cash to pay short-term suppliers/wages (negative net cash flow)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch BizConSesh: Edexcel Theme 1",
          videoUrl: "https://youtube.com/@Bizconsesh"
        },
        {
          title: "1.4–1.5 Making the Business Effective & External Influences",
          notes: [
            "Liability: Sole traders & partnerships have unlimited liability (personal assets at risk); Private Limited Companies (Ltd) have limited liability.",
            "Marketing Mix (4Ps): Product, Price, Place, Promotion must stay consistent with the target market and brand image.",
            "External influences: Interest rates (higher rates increase loan repayments and reduce consumer spending), exchange rates (SPICED: Strong Pound Imports Cheap, Exports Dear), and legislation."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Tutor2u: Edexcel Theme 1 Revision",
          videoUrl: "https://youtube.com/@Bizconsesh"
        }
      ]
    },
    {
      paperName: "Paper 2: Building a Business (Theme 2)",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "2.1–2.2 Growing the Business & Marketing Decisions",
          notes: [
            "Organic (internal) growth vs Inorganic (mergers/takeovers): Inorganic growth is rapid but risks culture clashes and diseconomies of scale.",
            "Sources of finance for PLCs: Share capital (no interest, but dilutes ownership/control) vs Retained profit vs Loan capital.",
            "Product Life Cycle: Introduction, Growth, Maturity, Decline—use extension strategies (rebranding, new flavours, new markets) during maturity."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch BizConSesh: Edexcel Theme 2 Growth & Marketing",
          videoUrl: "https://youtube.com/@Bizconsesh"
        },
        {
          title: "2.3–2.5 Operational, Financial & HR Decisions",
          notes: [
            "Production methods: Job (bespoke, high unit cost), Batch (flexible, some downtime), Flow (mass production, economies of scale, high setup cost); JIT vs JIC stock control.",
            "Financial ratios: Gross Profit Margin = (Gross Profit ÷ Revenue) × 100; Net Profit Margin = (Net Profit ÷ Revenue) × 100; ARR = (Average Annual Profit ÷ Cost of Investment) × 100.",
            "9-mark 'Justify' & 12-mark 'Evaluate' structure: Always apply to the specific business in the case study and conclude with 'It depends on...' (e.g. budget, competition, short-term vs long-term)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch Tutor2u: Edexcel Theme 2 Finance & HR",
          videoUrl: "https://youtube.com/@Bizconsesh"
        }
      ]
    }
  ]
};

gcseData.business.boards.aqa = {
  boardName: "AQA (8132)",
  pastPapersUrl: "https://revisionworld.com/gcse-revision/business-studies/business-studies-gcse-past-papers/aqa-gcse-business-studies-past-papers",
  specUrl: "https://www.aqa.org.uk/subjects/business/gcse/business-8132/specification",
  papers: [
    {
      paperName: "Paper 1: Influences of Operations & HRM on Business Activity",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "3.1–3.2 Business in the Real World & Influences on Business",
          notes: [
            "Ownership & liability: Sole traders & partnerships (unlimited liability) vs Private Limited Companies (Ltd) & Public Limited Companies (Plc) (limited liability).",
            "Stakeholders vs Shareholders: Shareholders want dividends and share price growth; employees, customers, suppliers, and local communities often have conflicting objectives.",
            "External influences: Ethics vs profit trade-offs, sustainability, globalisation (exchange rates & tariffs), and economic climate (interest rates & consumer income)."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch AQA Business Paper 1: Real World & Influences",
          videoUrl: "https://youtube.com/@Bizconsesh/videos"
        },
        {
          title: "3.3–3.4 Business Operations & Human Resources",
          notes: [
            "Operations: Job vs Flow production, Lean production (Just-in-Time stock control reduces storage costs but risks stockouts if suppliers delay), and Total Quality Management (TQM).",
            "Organisational structures: Tall (narrow span of control, slow communication, clear promotion paths) vs Flat (wide span of control, faster decisions, high workload).",
            "Motivation (financial vs non-financial): Piece rate, commission, and profit sharing vs job enrichment, training, and autonomy."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch AQA Business: Operations & HR",
          videoUrl: "https://youtube.com/@Bizconsesh/videos"
        }
      ]
    },
    {
      paperName: "Paper 2: Influences of Marketing & Finance on Business Activity",
      details: "1 hr 45 mins • 90 marks • 50% of GCSE",
      subtopics: [
        {
          title: "3.5 Marketing (Segmentation, Research & 4Ps)",
          notes: [
            "Primary vs Secondary market research: Primary is tailored and up-to-date but costly; secondary is cheap and quick but may be outdated or biased.",
            "Pricing strategies: Price skimming (high initial price for innovative tech), penetration pricing (low launch price to gain market share), competitive, and cost-plus.",
            "E-commerce & digital communication: Expands global reach and lowers fixed high-street rent costs, but increases price transparency and delivery/return costs."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch AQA Business Paper 2: Marketing",
          videoUrl: "https://youtube.com/@Bizconsesh/videos"
        },
        {
          title: "3.6 Finance (Cash Flow, Ratios & Evaluation)",
          notes: [
            "Key formulas: Gross Profit Margin = (Gross Profit ÷ Revenue) × 100; Net Profit Margin = (Net Profit ÷ Revenue) × 100; Average Rate of Return (ARR) = (Average Annual Profit ÷ Initial Outlay) × 100.",
            "Break-even charts: Identify fixed costs, total costs, revenue line, break-even output, and margin of safety (Actual Output − Break-Even Output).",
            "9-mark & 12-mark 'Recommend / Evaluate' questions: Use contextualised advantages and disadvantages for both options, then finish with a clear judgement justified by the case study's size, budget, and objectives."
          ],
          pmtUrl: "https://physicsandmathstutor.com",
          videoLabel: "Watch AQA Business Paper 2: Finance",
          videoUrl: "https://youtube.com/@Bizconsesh/videos"
        }
      ]
    }
  ]
};

gcseData.mediafilm = {
  name: "Media & Film Studies",
  boards: {}
};

gcseData.mediafilm.boards.eduqasMedia = {
  boardName: "Eduqas Media Studies",
  pastPapersUrl: "https://revisionworld.com/gcse-revision/media-studies-gcse-revision/media-studies-gcse-past-papers/eduqas-gcse-media-studies",
  specUrl: "https://www.eduqas.co.uk/media/x3wbjgp1/eduqas-gcse-media-studies-spec-from-2017-e.pdf",
  papers: [
    {
      paperName: "Component 1: Exploring the Media",
      details: "1 hr 30 mins • 80 marks • 40% of GCSE",
      subtopics: [
        {
          title: "Section A & B: Media Language, Representation, Industries & Audiences",
          notes: [
            "Theoretical Framework: Always anchor every answer in Media Language (mise-en-scène, camerawork, editing, typography), Representation (stereotypes, countertypes, Stuart Hall), Industries (conglomerates, vertical/horizontal integration), and Audiences (Uses & Gratifications, demographics/psychographics).",
            "Unseen Text Analysis: Identify explicit visual/technical codes first, then explain their connotations and ideological message.",
            "Set Products (e.g. Quality Street, This Girl Can, The Guardian, The Sun, James Bond/Black Widow, Fortnite): Memorise specific institutional facts, release contexts, and target audience appeals."
          ],
          pmtUrl: "https://eduqas.co.uk",
          videoLabel: "Watch Mrs Fisher: Eduqas Media Component 1",
          videoUrl: "https://youtube.com/@mrsfisher8961"
        }
      ]
    },
    {
      paperName: "Component 2: Understanding Media Forms & Products",
      details: "1 hr 30 mins • 60 marks • 30% of GCSE (plus 30% NEA)",
      subtopics: [
        {
          title: "Section A & B: Television (Crime/Sitcom) & Music Videos / Online Media",
          notes: [
            "Television Set Products (e.g. Luther / The Sweeney or Friends / Modern Family): Compare historical/social contexts (e.g. 1970s vs modern policing or representation of gender/diversity).",
            "Music Videos & Online Media (e.g. Taylor Swift, Bruno Mars, Stormzy / Lizzo, Justin Bieber): Analyse star persona construction (Richard Dyer), intertextuality, synergy across social media, and audience interaction."
          ],
          pmtUrl: "https://eduqas.co.uk",
          videoLabel: "Watch Mrs Fisher: Eduqas Media Component 2",
          videoUrl: "https://youtube.com/@mrsfisher8961"
        }
      ]
    }
  ]
};

gcseData.mediafilm.boards.aqaMedia = {
  boardName: "AQA Media Studies (8572)",
  pastPapersUrl: "http://revisionworld.com/gcse-revision/media-studies-gcse-revision/media-studies-gcse-past-papers/aqa-gcse-media-studies",
  specUrl: "eduqas.co.uk/qualifications/film-studies-gcse/",
  papers: [
    {
      paperName: "Paper 1 & Paper 2: Media One & Media Two",
      details: "1 hr 30 mins each • 84 marks each • 70% total (30% NEA)",
      subtopics: [
        {
          title: "Close Study Products (CSPs) & Theoretical Perspectives",
          notes: [
            "Apply key theorists explicitly for Top Band (Level 4) marks: Roland Barthes (semiotics: denotation/connotation), Steve Neale (genre: repetition & difference), Tzvetan Todorov (narrative equilibrium), Laura Mulvey (male gaze), and Stuart Hall (representation & audience reception).",
            "Compare unseen texts with your CSPs using precise terminology (diegetic/non-diegetic sound, low-key lighting, anchorage text, convergence, public service vs commercial broadcasting)."
          ],
          pmtUrl: "https://aqa.org.uk",
          videoLabel: "Watch AQA GCSE Media Studies CSP Revision",
          videoUrl: "https://youtube.com/@mrsfisher8961"
        }
      ]
    }
  ]
};

gcseData.mediafilm.boards.eduqasFilm = {
  boardName: "Eduqas Film Studies",
  pastPapersUrl: "http://revisionworld.com/gcse-revision/media-studies-gcse-revision/media-studies-gcse-past-papers/aqa-gcse-media-studies",
  specUrl: "https://eduqas.co.uk",
  papers: [
    {
      paperName: "Component 1 & Component 2: US & Global Film",
      details: "1 hr 30 mins each • 70 marks each • 70% total (30% NEA)",
      subtopics: [
        {
          title: "Key Elements of Film Form, Context & Narrative",
          notes: [
            "Micro-elements of film form: Analyse cinematography (shot types, camera movement, framing), mise-en-scène (setting, props, costume, lighting), editing (continuity, montage, pace), and sound (diegetic, non-diegetic, contrapuntal) in specific key sequences.",
            "US Film Comparison (Component 1): Compare a 1950s Hollywood film (e.g. Rebel Without a Cause) with a 1970s/80s film (e.g. Ferris Bueller's Day Off), linking stylistic choices to social/historical context and genre conventions.",
            "Global & Contemporary UK Film (Component 2): Focus on narrative structure (non-linear, enigma codes), representation of age/culture/gender, and aesthetic style."
          ],
          pmtUrl: "https://eduqas.co.uk",
          videoLabel: "Watch Eduqas GCSE Film Studies Revision",
          videoUrl: "https://youtube.com/@mrsfisher8961"
        }
      ]
    }
  ]
};
