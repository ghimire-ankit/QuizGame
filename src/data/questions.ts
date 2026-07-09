import type { Question } from '../types';

export const QUESTIONS: Question[] = [
    // --- GENERAL KNOWLEDGE ---
    // Easy
    {
        id: 'gk_easy_1',
        question: 'Which is the largest ocean on Earth?',
        options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
        correctAnswerIndex: 2,
        category: 'General Knowledge',
        difficulty: 'easy',
        explanation: 'The Pacific Ocean is the largest and deepest of Earth\'s oceanic divisions, covering about 46% of Earth\'s water surface.'
    },
    {
        id: 'gk_easy_2',
        question: 'How many days are there in a leap year?',
        options: ['365', '366', '364', '368'],
        correctAnswerIndex: 1,
        category: 'General Knowledge',
        difficulty: 'easy',
        explanation: 'A leap year has 366 days instead of 365, with the extra day added to February, making it 29 days long instead of 28.'
    },
    {
        id: 'gk_easy_3',
        question: 'Which fruit is known as the king of fruits in Southeast Asia?',
        options: ['Mango', 'Durian', 'Papaya', 'Rambutan'],
        correctAnswerIndex: 1,
        category: 'General Knowledge',
        difficulty: 'easy',
        explanation: 'The Durian is widely known and revered in Southeast Asia as the "king of fruits" due to its large size, formidable thorn-covered husk, and strong odour.'
    },
    // Medium
    {
        id: 'gk_med_1',
        question: 'What is the currency of Japan?',
        options: ['Yuan', 'Won', 'Ringgit', 'Yen'],
        correctAnswerIndex: 3,
        category: 'General Knowledge',
        difficulty: 'medium',
        explanation: 'The Yen is the official currency of Japan and is the third most traded currency in the foreign exchange market.'
    },
    {
        id: 'gk_med_2',
        question: 'In which year did the Titanic sink?',
        options: ['1908', '1912', '1918', '1923'],
        correctAnswerIndex: 1,
        category: 'General Knowledge',
        difficulty: 'medium',
        explanation: 'The RMS Titanic sank in the early morning hours of 15 April 1912 in the North Atlantic Ocean after colliding with an iceberg.'
    },
    {
        id: 'gk_med_3',
        question: 'Which language is spoken by the most native speakers in the world?',
        options: ['English', 'Spanish', 'Mandarin Chinese', 'Hindi'],
        correctAnswerIndex: 2,
        category: 'General Knowledge',
        difficulty: 'medium',
        explanation: 'Mandarin Chinese has the largest number of native speakers globally (around 920 million speakers).'
    },
    // Hard
    {
        id: 'gk_hard_1',
        question: 'What is the name of the world\'s smallest country by land area?',
        options: ['Monaco', 'Nauru', 'Vatican City', 'San Marino'],
        correctAnswerIndex: 2,
        category: 'General Knowledge',
        difficulty: 'hard',
        explanation: 'Vatican City is the smallest country in the world, measuring just 0.49 square kilometers (about 121 acres).'
    },
    {
        id: 'gk_hard_2',
        question: 'Which of these terms refers to a group of flamingos?',
        options: ['A pride', 'A flamboyance', 'A murder', 'A school'],
        correctAnswerIndex: 1,
        category: 'General Knowledge',
        difficulty: 'hard',
        explanation: 'A collective group of flamingos is called a "flamboyance", fitting their bright pink aesthetics.'
    },

    // --- SCIENCE & TECHNOLOGY ---
    // Easy
    {
        id: 'sci_easy_1',
        question: 'What is the chemical symbol for water?',
        options: ['CO2', 'O2', 'H2O', 'NaCl'],
        correctAnswerIndex: 2,
        category: 'Science & Technology',
        difficulty: 'easy',
        explanation: 'H2O represents water, consisting of two hydrogen atoms bonded to a single oxygen atom.'
    },
    {
        id: 'sci_easy_2',
        question: 'Which planet is known as the Red Planet?',
        options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        correctAnswerIndex: 1,
        category: 'Science & Technology',
        difficulty: 'easy',
        explanation: 'Mars is known as the Red Planet because iron minerals in its soil oxidize (or rust), causing the soil and atmosphere to look red.'
    },
    {
        id: 'sci_easy_3',
        question: 'What is the primary gas found in the Earth\'s atmosphere?',
        options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'],
        correctAnswerIndex: 2,
        category: 'Science & Technology',
        difficulty: 'easy',
        explanation: 'Nitrogen makes up about 78% of Earth\'s atmosphere, followed by oxygen at approximately 21%.'
    },
    // Medium
    {
        id: 'sci_med_1',
        question: 'Which element has the atomic number 1 on the periodic table?',
        options: ['Helium', 'Hydrogen', 'Oxygen', 'Lithium'],
        correctAnswerIndex: 1,
        category: 'Science & Technology',
        difficulty: 'medium',
        explanation: 'Hydrogen is the lightest chemical element and has the atomic number 1, with a symbol of H.'
    },
    {
        id: 'sci_med_2',
        question: 'What is the name of the main system memory in a computer?',
        options: ['SSD', 'CPU', 'HDD', 'RAM'],
        correctAnswerIndex: 3,
        category: 'Science & Technology',
        difficulty: 'medium',
        explanation: 'RAM (Random Access Memory) is the fast, temporary memory used by the operating system and applications for active tasks.'
    },
    {
        id: 'sci_med_3',
        question: 'Who is credited with discovering penicillin?',
        options: ['Marie Curie', 'Albert Einstein', 'Alexander Fleming', 'Louis Pasteur'],
        correctAnswerIndex: 2,
        category: 'Science & Technology',
        difficulty: 'medium',
        explanation: 'Alexander Fleming discovered penicillin in 1928 when he noticed that a mold called Penicillium notatum prevented blockages of bacterial growth.'
    },
    // Hard
    {
        id: 'sci_hard_1',
        question: 'What is the speed of light in a vacuum, approximately?',
        options: ['150,000 km/s', '300,000 km/s', '450,000 km/s', '600,000 km/s'],
        correctAnswerIndex: 1,
        category: 'Science & Technology',
        difficulty: 'hard',
        explanation: 'The speed of light in a vacuum is exactly 299,792,458 meters per second, which rounds to approximately 300,000 kilometers per second.'
    },
    {
        id: 'sci_hard_2',
        question: 'What type of subatomic particle carries a negative electric charge?',
        options: ['Proton', 'Neutron', 'Electron', 'Quark'],
        correctAnswerIndex: 2,
        category: 'Science & Technology',
        difficulty: 'hard',
        explanation: 'Electrons carry a negative charge, whereas protons carry a positive charge, and neutrons have no net charge.'
    },

    // --- HISTORY ---
    // Easy
    {
        id: 'hist_easy_1',
        question: 'Who was the first President of the United States?',
        options: ['Thomas Jefferson', 'Abraham Lincoln', 'George Washington', 'John Adams'],
        correctAnswerIndex: 2,
        category: 'History',
        difficulty: 'easy',
        explanation: 'George Washington served as the first president of the United States from 1789 to 1797.'
    },
    {
        id: 'hist_easy_2',
        question: 'Which ancient civilization built the pyramids of Giza?',
        options: ['The Romans', 'The Aztecs', 'The Greeks', 'The Egyptians'],
        correctAnswerIndex: 3,
        category: 'History',
        difficulty: 'easy',
        explanation: 'The ancient Egyptians built the pyramids of Giza as tombs for their Pharaohs, including Khufu, Khafre, and Menkaure.'
    },
    // Medium
    {
        id: 'hist_med_1',
        question: 'In which year did World War II end?',
        options: ['1918', '1941', '1945', '1950'],
        correctAnswerIndex: 2,
        category: 'History',
        difficulty: 'medium',
        explanation: 'World War II ended formally on September 2, 1945, after the surrender documents were signed aboard the USS Missouri.'
    },
    {
        id: 'hist_med_2',
        question: 'Who was the famous queen of ancient Egypt allied with Julius Caesar?',
        options: ['Nefertiti', 'Cleopatra', 'Hatshepsut', 'Sobekneferu'],
        correctAnswerIndex: 1,
        category: 'History',
        difficulty: 'medium',
        explanation: 'Cleopatra VII Philopator was the last active ruler of the Ptolemaic Kingdom of Egypt, famous for her political alliances with Julius Caesar and Mark Antony.'
    },
    {
        id: 'hist_med_3',
        question: 'Which empire did Genghis Khan found?',
        options: ['Ottoman Empire', 'Roman Empire', 'Mongol Empire', 'Persian Empire'],
        correctAnswerIndex: 2,
        category: 'History',
        difficulty: 'medium',
        explanation: 'Genghis Khan founded the Mongol Empire in 1206, which went on to become the largest contiguous land empire in history.'
    },
    // Hard
    {
        id: 'hist_hard_1',
        question: 'Who was the British Prime Minister during most of World War II?',
        options: ['Neville Chamberlain', 'Winston Churchill', 'Clement Attlee', 'Anthony Eden'],
        correctAnswerIndex: 1,
        category: 'History',
        difficulty: 'hard',
        explanation: 'Winston Churchill served as Prime Minister of the United Kingdom from 1940 to 1945, rallying the nation through the dark times of WWII.'
    },
    {
        id: 'hist_hard_2',
        question: 'Which peace treaty officially ended World War I?',
        options: ['Treaty of Versailles', 'Treaty of Paris', 'Treaty of Ghent', 'Treaty of Utrecht'],
        correctAnswerIndex: 0,
        category: 'History',
        difficulty: 'hard',
        explanation: 'The Treaty of Versailles, signed June 28, 1919, officially ended the state of war between Germany and the Allied Powers.'
    },

    // --- GEOGRAPHY ---
    // Easy
    {
        id: 'geo_easy_1',
        question: 'What is the capital city of France?',
        options: ['Berlin', 'Madrid', 'Rome', 'Paris'],
        correctAnswerIndex: 3,
        category: 'Geography',
        difficulty: 'easy',
        explanation: 'Paris is the capital and most populous city of France, famous globally for art, fashion, gastronomy, and the Eiffel Tower.'
    },
    {
        id: 'geo_easy_2',
        question: 'Which country is home to the Amazon Rainforest?',
        options: ['Brazil', 'Canada', 'Australia', 'Egypt'],
        correctAnswerIndex: 0,
        category: 'Geography',
        difficulty: 'easy',
        explanation: 'The Amazon Rainforest is situated predominantly in Brazil (about 60% of the forest area), extending into several other South American countries.'
    },
    {
        id: 'geo_easy_3',
        question: 'Which is the tallest mountain above sea level?',
        options: ['K2', 'Mount Everest', 'Mount Kilimanjaro', 'Denali'],
        correctAnswerIndex: 1,
        category: 'Geography',
        difficulty: 'easy',
        explanation: 'Mount Everest is Earth\'s highest mountain above sea level, located in the Mahalangur Himal sub-range of the Himalayas, rising 8,848.86 meters.'
    },
    // Medium
    {
        id: 'geo_med_1',
        question: 'Which is the longest river in the world?',
        options: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'],
        correctAnswerIndex: 1,
        category: 'Geography',
        difficulty: 'medium',
        explanation: 'The Nile is traditionally considered the longest river in the world, spanning about 6,650 kilometers (4,130 miles), though some argue the Amazon is longer.'
    },
    {
        id: 'geo_med_2',
        question: 'What is the capital city of Australia?',
        options: ['Sydney', 'Melbourne', 'Brisbane', 'Canberra'],
        correctAnswerIndex: 3,
        category: 'Geography',
        difficulty: 'medium',
        explanation: 'Canberra is the capital of Australia, chosen as a compromise between rivals Sydney and Melbourne in 1908.'
    },
    {
        id: 'geo_med_3',
        question: 'Which country has the most natural lakes in the world?',
        options: ['Russia', 'USA', 'Canada', 'Brazil'],
        correctAnswerIndex: 2,
        category: 'Geography',
        difficulty: 'medium',
        explanation: 'Canada contains more natural lakes than the rest of the world combined, with over 60% of the world\'s lakes within its border.'
    },
    // Hard
    {
        id: 'geo_hard_1',
        question: 'Which desert is the largest hot desert in the world?',
        options: ['Gobi Desert', 'Sahara Desert', 'Kalahari Desert', 'Arabian Desert'],
        correctAnswerIndex: 1,
        category: 'Geography',
        difficulty: 'hard',
        explanation: 'The Sahara Desert is the largest hot desert in the world, covering over 9 million square kilometers of Northern Africa. (Note: Antarctica and the Arctic are larger but are cold deserts).'
    },
    {
        id: 'geo_hard_2',
        question: 'Which straight body of water separates the continents of Asia and North America?',
        options: ['Gibraltar Strait', 'Bering Strait', 'Strait of Malacca', 'Bosporus Strait'],
        correctAnswerIndex: 1,
        category: 'Geography',
        difficulty: 'hard',
        explanation: 'The Bering Strait connects the Pacific and Arctic oceans, separating Russia (Asia) from Alaska (North America) at their closest point.'
    },

    // --- MEDICINE (MBBS 1st & 2nd Year) ---
    // Easy
    {
        id: 'med_easy_1',
        question: 'What is the normal pacemaker of the human heart?',
        options: ['AV Node', 'SA Node', 'Purkinje Fibers', 'Bundle of His'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'easy',
        explanation: 'The SA (Sinoatrial) node is the primary pacemaker of the heart, located in the right atrium, initiating cardiac impulses at a rate of 60-100 beats per minute.'
    },
    {
        id: 'med_easy_2',
        question: 'Which nerve is also known as the "musician\'s nerve" because it controls fine finger movements?',
        options: ['Radial nerve', 'Ulnar nerve', 'Median nerve', 'Axillary nerve'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'easy',
        explanation: 'The ulnar nerve supplies the intrinsic muscles of the hand, which are vital for fine, skilled movements like playing a musical instrument.'
    },
    {
        id: 'med_easy_3',
        question: 'Which vitamin is a coenzyme precursor for FAD and FMN?',
        options: ['Thiamine (B1)', 'Riboflavin (B2)', 'Niacin (B3)', 'Pyridoxine (B6)'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'easy',
        explanation: 'Riboflavin (Vitamin B2) is converted in the body into the coenzymes FAD (flavin adenine dinucleotide) and FMN (flavin mononucleotide), crucial for oxidation-reduction reactions.'
    },
    {
        id: 'med_easy_4',
        question: 'Which cell organelle is responsible for the synthesis of lipids and steroid hormones?',
        options: ['Rough Endoplasmic Reticulum', 'Smooth Endoplasmic Reticulum', 'Golgi Apparatus', 'Lysosome'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'easy',
        explanation: 'The Smooth ER is involved in lipid synthesis and detoxifying drugs, whereas the Rough ER is studded with ribosomes and synthesizes proteins.'
    },
    // Medium
    {
        id: 'med_med_1',
        question: 'Which muscle is the primary generator to extend the knee joint?',
        options: ['Biceps femoris', 'Rectus femoris', 'Gastrocnemius', 'Sartorius'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'medium',
        explanation: 'The Rectus femoris, as part of the quadriceps femoris group, acts to extend the leg at the knee joint and flex the thigh at the hip joint.'
    },
    {
        id: 'med_med_2',
        question: 'What type of hypersensitivity reaction is tuberculosis skin testing (Mantoux test)?',
        options: ['Type I (Immediate)', 'Type II (Cytotoxic)', 'Type III (Immune complex)', 'Type IV (Delayed-type)'],
        correctAnswerIndex: 3,
        category: 'Medicine',
        difficulty: 'medium',
        explanation: 'The Mantoux skin test relies on Type IV (cell-mediated, delayed-type) hypersensitivity, which takes 48-72 hours to manifest an induration.'
    },
    {
        id: 'med_med_3',
        question: 'The rate-limiting enzyme of Glycolysis is:',
        options: ['Hexokinase', 'Phosphofructokinase-1 (PFK-1)', 'Pyruvate Kinase', 'Phosphoglycerate Kinase'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'medium',
        explanation: 'PFK-1 catalyzes the conversion of fructose-6-phosphate to fructose-1,6-bisphosphate, which is the primary rate-limiting and committed step of Glycolysis.'
    },
    {
        id: 'med_med_4',
        question: 'A 1st-year MBBS student learns that G-protein coupled receptors have how many transmembrane segments?',
        options: ['One', 'Five', 'Seven', 'Twelve'],
        correctAnswerIndex: 2,
        category: 'Medicine',
        difficulty: 'medium',
        explanation: 'GPCRs (G-Protein Coupled Receptors) are also called serpentine receptors because they span the cell membrane 7 times.'
    },
    // Hard
    {
        id: 'med_hard_1',
        question: 'In the posterior cranial fossa, which structure passes through the internal acoustic meatus along with the vestibulocochlear nerve (CN VIII)?',
        options: ['Abducens nerve (CN VI)', 'Facial nerve (CN VII)', 'Glossopharyngeal nerve (CN IX)', 'Vagus nerve (CN X)'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'hard',
        explanation: 'The internal acoustic meatus transmits the facial nerve (CN VII), vestibulocochlear nerve (CN VIII), and the labyrinthine artery.'
    },
    {
        id: 'med_hard_2',
        question: 'Which renal clearance value is commonly used to estimate the renal plasma flow (RPF)?',
        options: ['Inulin', 'Para-aminohippuric acid (PAH)', 'Creatinine', 'Urea'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'hard',
        explanation: 'PAH clearance is used to measure Effective Renal Plasma Flow (ERPF) because it is filtered and actively secreted, achieving nearly a 90% extraction ratio.'
    },
    {
        id: 'med_hard_3',
        question: 'In cell injury, what is the nuclear change characterized by condensation of chromatin and shrinkage of the nucleus called?',
        options: ['Karyolysis', 'Pyknosis', 'Karyorrhexis', 'Apoptosis'],
        correctAnswerIndex: 1,
        category: 'Medicine',
        difficulty: 'hard',
        explanation: 'Pyknosis is nuclear shrinkage and increased basophilia. Karyorrhexis is nuclear fragmentation, and Karyolysis is dissolution of the chromatin.'
    },
    {
        id: 'med_hard_4',
        question: 'Which of the following is the mechanism of action of Digoxin in treating heart failure?',
        options: ['Inhibition of Na+/K+ ATPase pump', 'Activation of beta-1 adrenergic receptors', 'Blocking of calcium channels', 'Inhibition of phosphodiesterase-3'],
        correctAnswerIndex: 0,
        category: 'Medicine',
        difficulty: 'hard',
        explanation: 'Digoxin inhibits the Na+/K+ ATPase pump, which increases intracellular sodium and secondary calcium accumulation via the Na+/Ca2+ exchanger, enhancing force of contraction (positive inotropy).'
    }
];
