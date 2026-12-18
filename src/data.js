// Centralized portfolio content and interactive inspector metadata.

export const profile = {
  name: 'Le Nhat Huy',
  brand: 'Le Nhat Huy',
  availability: 'Available immediately · Full-time Internship in HCMC',
  role: 'Final-year Computer Science student at Ton Duc Thang University, Ho Chi Minh City.',
  summary:
    'I focus on machine learning and deep learning with an emphasis on Computer Vision and NLP — building explainable medical-imaging classifiers (concept bottleneck models & Bayesian reasoning) and provision-level Vietnamese legal RAG pipelines.',
  email: 'lenhathuy219@gmail.com',
  phone: '+84 818 889 089',
  phoneHref: 'tel:+84818889089',
  avatar: '/avatar.jpg',
  location: 'HCMC, Vietnam',
  handle: '@LeNhatHuy-CS',
  cvUrl: 'https://drive.google.com/drive/folders/1RE2OBHP00mj_fhOo8nGptx-nKutcAq4N?usp=sharing',
  links: {
    github: 'https://github.com/LeNhatHuy-CS',
    orcid: 'https://orcid.org/0009-0004-7036-0578',
  },
  evidenceStrip: [
    {
      label: 'Academic',
      value: 'Ton Duc Thang University',
      sub: 'B.Sc. CS · Expected grad 2027',
    },
    {
      label: 'Research Output',
      value: '2 Under-Review Papers',
      sub: 'ICCIES 2027 (Scopus indexed)',
    },
    {
      label: 'English Proficiency',
      value: 'CEFR B2 · TOEIC 800',
      sub: 'Aptis SV 172 / 200',
    },
  ],
  cvPack: {
    title: 'Recommended CV Pack',
    desc: 'Three role-tailored 1-page resumes (AI/ML, ML, SWE Backend) in Google Drive.',
    ctaLabel: 'Open CV Folder',
  },
};

export const publications = [
  {
    id: 'ga-ecbm',
    status: 'Under review · ICCIES 2027',
    venue: '3rd Int. Conf. on Computational Intelligence in Engineering Science (Scopus)',
    title:
      'GA-ECBM: Gated Additive Energy-Based Concept Bottleneck Models for Reliable Concept Interventions',
    summary:
      "Replaced ECBM's neural scoring and iterative gradient inference with closed-form additive concept-label scoring and a learned image gate w(k), so expert concept corrections rarely flip correct predictions wrong.",
    authors: ['Thanh Phong Nguyen', 'Huy Nhat-Le', 'Khanh Quoc Tran-Duong', 'Van Huy Pham'],
    me: 'Huy Nhat-Le',
    metrics: [
      { value: '~2.5 h -> ~3 s', label: 'CUB-200-2011 intervention latency' },
      { value: '2.83% -> 0.03%', label: 'Intervention harm rate (3 seeds)' },
    ],
    link: { label: 'GitHub', url: 'https://github.com/LeNhatHuy-CS/GA-ECBM' },
    bibtex: `@inproceedings{nguyen2027gaecbm,
  title={GA-ECBM: Gated Additive Energy-Based Concept Bottleneck Models for Reliable Concept Interventions},
  author={Nguyen, Thanh Phong and Nhat-Le, Huy and Tran-Duong, Khanh Quoc and Pham, Van Huy},
  booktitle={ICCIES 2027 (Under Review)},
  year={2027}
}`,
  },
  {
    id: 'tarvileg',
    status: 'Under review · ICCIES 2027',
    venue: '3rd Int. Conf. on Computational Intelligence in Engineering Science (Scopus)',
    title:
      'TARViLeg: A Provision-Level Time-Aware Vietnamese Legal Information Retrieval Benchmark',
    summary:
      'Built over 93,331 normative documents (3.12M Article/Clause/Point chunks) with provision-level validity tracking to stop retrievers returning repealed statutes. My direct contribution: built the amendment graph parser (~49K clause-level validity overrides) and Stage 3 LLM-as-a-judge query audit.',
    authors: ['Q. H. Nguyen', 'T. H. Phan', 'N. H. Le', 'T.-C. Duong', 'A.-C. Le'],
    me: 'N. H. Le',
    metrics: [
      { value: '53-63% -> 1.6-1.8%', label: 'Outdated-law errors in top-10 retrieval' },
      { value: '93,331 statutes', label: '572 benchmark citizen queries' },
    ],
    link: { label: 'Venue', url: 'https://iccies.tdtu.edu.vn/' },
    bibtex: `@inproceedings{nguyen2027tarvileg,
  title={TARViLeg: A Provision-Level Time-Aware Vietnamese Legal Information Retrieval Benchmark},
  author={Nguyen, Q. H. and Phan, T. H. and Le, N. H. and Duong, T.-C. and Le, A.-C.},
  booktitle={ICCIES 2027 (Under Review)},
  year={2027}
}`,
  },
];

export const projects = [
  {
    id: 'dermaxai',
    featured: true,
    category: 'cv',
    tags: 'python pytorch timm efficientnet vit-b/16 resnet-50 isic-2019 xai cbm unittest',
    kicker: 'Undergraduate Thesis · Aug 2026 – Present',
    title: 'DermaXAI: Explainable Skin Cancer Diagnosis System',
    repoUrl: 'https://github.com/LeNhatHuy-CS/DermaXAI',
    summary:
      'A clinical skin-lesion diagnosis system built on GA-ECBM that classifies lesions into 5 diagnostic classes (BCC, NEV, MEL, MISC, SK) and screens for melanoma through 7 clinical concepts doctors can inspect and correct.',
    bullets: [
      'Evaluated against Black-box, Joint CBM, and ECBM across 6 backbone/resolution setups (EfficientNet-B0/B3, ResNet-50, ViT-B/16, ISIC-2019 initialization) over 3 seeds.',
      'Backed by 42 automated unit tests and SHA-256 dataset/checkpoint verification; clinician review web interface planned.',
    ],
    tech: ['Python', 'PyTorch', 'timm', 'EfficientNet-B3', 'ViT-B/16', 'unittest'],
    bars: [
      { label: '5-class ROC-AUC (EffNet-B3 ISIC)', value: '0.935', width: '93.5%', tone: 'default' },
      { label: 'Binary Intervention ROC-AUC (k = 7)', value: '0.938', width: '93.8%', tone: 'default' },
      { label: 'GA-ECBM Intervention Harm (lower is better)', value: '≤ 3.3%', width: '3.3%', tone: 'good' },
      { label: 'Original ECBM Harm Across 6 Setups', value: '32% – 49%', width: '49%', tone: 'bad' },
    ],
    pipelineSteps: [
      {
        title: '1. Backbone Perception',
        step: 'Step 1/4',
        detail:
          'EfficientNet-B3 / ResNet-50 / ViT-B/16 encodes dermoscopy image features into raw class evidence and 7 clinical concepts (28 states).',
      },
      {
        title: '2. Clinician Concept Check',
        step: 'Step 2/4',
        detail:
          'A clinician inspects predicted signs (e.g., pigment network, blue-whitish veil, streaks) and overrides k incorrect states.',
      },
      {
        title: '3. Gate w(k) + Additive Table',
        step: 'Step 3/4',
        detail:
          'Image branch scales gently by learned w(k) instead of being discarded; additive concept-label scores avoid second-round interference.',
      },
      {
        title: '4. Closed-Form Prediction',
        step: 'Step 4/4',
        detail:
          'Exact posterior computes final 5-class diagnosis in milliseconds without iterative energy optimization, checked by 42 unit tests.',
      },
    ],
  },
  {
    id: 'acc-ecbm',
    featured: false,
    category: 'cv',
    tags: 'python pytorch densenet-121 bayesian ising ebm scipy scikit-learn mimic xai cbm',
    period: 'Healthcare Multimodal XAI · MIMIC',
    title: 'ACC-ECBM: Multimodal Lung Cancer Identification',
    repoUrl: 'https://github.com/LeNhatHuy-CS/ACC-ECBM',
    summary:
      'Glass-box lung cancer pipeline pairing DenseNet-121 chest radiograph findings (14 CheXpert concepts) with 22 pre-imaging clinical variables through a 21-edge clinical knowledge graph, Ising Bayesian alignment, and an Explainable Boosting Machine.',
    bullets: [
      'Achieved <strong>0.787 ROC-AUC</strong> on 2,590 hash-locked test patients (4,500 dev), rising to <strong>0.801 AUROC</strong> when a clinician confirms 2 findings.',
      'Adaptive concept calibration and Ising reasoning reduced radiographic finding log-loss from 0.98 down to <strong>0.34</strong>.',
    ],
    tech: ['PyTorch', 'DenseNet-121', 'Bayesian Ising', 'EBM', 'SciPy'],
  },
  {
    id: 'law-qa',
    featured: false,
    category: 'nlp',
    tags: 'python pytorch llama qlora peft rag chromadb faiss pymupdf django react mysql docker',
    period: 'Team Project · Apr 2026 – May 2026',
    title: 'Vietnamese Road Traffic Law QA Chatbot',
    repoUrl: 'https://github.com/LeNhatHuy-CS/LLM-Finetuning-With-RAG-and-Comparisons',
    summary:
      "Controlled four-way comparison of zero-shot LLM, RAG, LoRA fine-tuning, and fine-tuning + RAG on Vietnam's Road Traffic Order and Safety Law.",
    bullets: [
      '<strong>My part:</strong> built the PDF-to-ChromaDB/FAISS RAG pipeline (layout-aware chunks, Vietnamese embeddings, 350 Q&A training pairs) and LoRA fine-tuned Llama 3.2 3B-Instruct.',
      'Scored <strong>0.538 ROUGE-L</strong> with fine-tuning + RAG vs. 0.340–0.439 alone; teammates built the Django + MySQL + React web app (Docker Compose).',
    ],
    tech: ['Llama 3.2 3B', 'QLoRA', 'ChromaDB', 'FAISS', 'PyMuPDF'],
  },
];

export const experience = [
  {
    period: 'May 2026 – Oct 2026',
    role: 'Coding Teaching Assistant Intern',
    org: 'MindX Technology School · Ho Chi Minh City',
    points: [
      'Instructed and mentored 50+ students (ages 8–18) in Python programming, web development fundamentals, and algorithms through live debugging, project workshops, and code reviews.',
    ],
  },
  {
    period: '2023 – Expected 2027',
    role: 'B.Sc. in Computer Science',
    org: 'Ton Duc Thang University · Ho Chi Minh City',
    points: [
      'Final-year Computer Science student.',
      'Relevant coursework: Deep Learning, Computer Vision, Machine Learning, Data Mining, Software Engineering.',
      'English certifications: CEFR B2 — <strong>TOEIC 800 / 990</strong>, <strong>Aptis SV 172 / 200</strong>.',
    ],
  },
];

export const skills = [
  {
    group: 'Languages',
    items: [
      { label: 'Python', skillToken: 'python' },
      { label: 'JavaScript' },
      { label: 'PHP' },
      { label: 'SQL' },
      { label: 'R' },
      { label: 'Java' },
      { label: 'C' },
    ],
  },
  {
    group: 'AI, Vision & NLP',
    items: [
      { label: 'PyTorch', skillToken: 'pytorch' },
      { label: 'timm / EfficientNet / ViT', skillToken: 'timm' },
      { label: 'Concept Bottlenecks (XAI)', skillToken: 'cbm' },
      { label: 'Bayesian Ising & EBM', skillToken: 'ebm' },
      { label: 'Llama 3.2 / PEFT LoRA', skillToken: 'qlora' },
      { label: 'ChromaDB / FAISS RAG', skillToken: 'chromadb' },
      { label: 'SciPy / Scikit-learn', skillToken: 'scikit-learn' },
    ],
  },
  {
    group: 'Apps, Data & Tools',
    items: [
      { label: 'Django', skillToken: 'django' },
      { label: 'React', skillToken: 'react' },
      { label: 'Docker Compose', skillToken: 'docker' },
      { label: 'unittest', skillToken: 'unittest' },
      { label: 'MySQL', skillToken: 'mysql' },
      { label: 'PostgreSQL' },
      { label: 'MongoDB' },
      { label: 'Pandas / NumPy' },
      { label: 'Git / GitHub' },
    ],
  },
];

export const inspectData = {
  dermaxai: {
    kicker: 'UNDERGRADUATE THESIS · PYTORCH XAI',
    title: 'DermaXAI: Explainable Skin Cancer Diagnosis',
    flow: [
      'Derm7pt / ISIC-2019 Image',
      'EffNet-B3 / ViT Backbone',
      '7 Clinical Concepts',
      'Gate w(k) + Additive Table',
      '5-Class Prediction',
    ],
    summary:
      'Built on GA-ECBM to replace opaque CNN scores with clinician-verifiable skin lesion concepts (pigment network, streaks, pigmentation, regression, dots/globules, blue-whitish veil, vascular structures) across 6 backbone settings and 3 random seeds.',
    bullets: [
      '0.935 validation ROC-AUC / 0.768 Macro F1 on 5-class Derm7pt DX5.',
      '0.938 binary intervention ROC-AUC (k=7) and <=3.3% partial-intervention harm (vs. 32–49% in ECBM).',
      'Backed by 42 passing unit tests and SHA-256 dataset/checkpoint verification.',
    ],
    stack: ['Python', 'PyTorch', 'timm', 'ISIC 2019', 'unittest'],
    linkLabel: 'View on GitHub',
    url: 'https://github.com/LeNhatHuy-CS/DermaXAI',
  },
  'ga-ecbm': {
    kicker: 'MANUSCRIPT · UNDER REVIEW AT ICCIES 2027',
    title: 'GA-ECBM: Gated Additive Energy-Based CBM',
    flow: [
      'Input Image',
      'Concept Energy E_c',
      'Clinician Edits (k concepts)',
      'Additive Table + Gate w(k)',
      'Closed-Form Posterior (~3s)',
    ],
    summary:
      'Identifies why original ECBM hurts accuracy on second-round concept interventions (it drops image evidence and iterates gradient optimization) and replaces neural concept-label energy with an exact closed-form additive score table plus learned image gate w(k).',
    bullets: [
      'CUB-200-2011 47-subset inference latency dropped from ~2.5 h to ~3 s.',
      'Concept intervention harm reduced from 2.83% to 0.03% across 3 seeds.',
      'Reproduced with deterministic multi-seed runs and MIT open-source repository.',
    ],
    stack: ['PyTorch', 'Energy-Based Models', 'Concept Bottlenecks'],
    linkLabel: 'View on GitHub',
    url: 'https://github.com/LeNhatHuy-CS/GA-ECBM',
  },
  'acc-ecbm': {
    kicker: 'MULTIMODAL HEALTHCARE XAI PROJECT · PYTORCH & EBM',
    title: 'ACC-ECBM: Multimodal Lung Cancer Identification',
    flow: [
      'Chest X-Ray -> DenseNet-121',
      'Platt Calibration',
      '21-Edge Ising KG + ACC',
      '+22 Clinical Features (58 total)',
      'Glass-Box EBM',
    ],
    summary:
      'Combines perception (DenseNet-121 predicting 14 CheXpert radiographic findings) with a glass-box Bayesian reasoning graph and Explainable Boosting Machine on MIMIC (4,500 dev / 2,590 hash-locked test patients).',
    bullets: [
      '0.787 hash-locked test ROC-AUC, matching late fusion and beating concept/clinical-only models (0.72–0.73).',
      'Ising alignment & calibration cut finding log-loss from 0.98 down to 0.34.',
      'Clinician confirmation of 2 concepts raises AUROC further to 0.801.',
    ],
    stack: ['PyTorch', 'DenseNet-121', 'Bayesian Ising', 'EBM', 'SciPy', 'MIMIC'],
    linkLabel: 'View on GitHub',
    url: 'https://github.com/LeNhatHuy-CS/ACC-ECBM',
  },
  tarvileg: {
    kicker: 'MANUSCRIPT · UNDER REVIEW AT ICCIES 2027',
    title: 'TARViLeg: Provision-Level Temporal Legal IR',
    flow: [
      'Citizen Query (w/ Date)',
      'Temporal Parser + NFKC',
      'BM25+ / Dense Pool',
      'Amendment Graph (~49K overrides)',
      'Stage 3 LLM Audit',
    ],
    summary:
      'Time-aware Vietnamese legal benchmark built over 93,331 statutes (3.12M Article/Clause/Point chunks) and 572 queries so retrievers filter out repealed provisions at the exact query date.',
    bullets: [
      'Standard retrievers returned out-of-force laws in 53–63% of top-10 results; validity intervals cut errors to ~1.6–1.8%.',
      'My personal contribution: built the rule-based amendment graph parser turning amending instructions into ~49K clause-level validity overrides, plus the Stage 3 LLM-as-a-judge query audit.',
    ],
    stack: ['Python', 'BM25+', 'Temporal IR', 'LLM-as-a-Judge'],
    linkLabel: 'Venue Site',
    url: 'https://iccies.tdtu.edu.vn/',
  },
  'law-qa': {
    kicker: 'TEAM PROJECT · NLP / LLM + RAG',
    title: 'Vietnamese Road Traffic Law QA Chatbot',
    flow: [
      'Traffic Law PDF',
      'PyMuPDF Layout Chunks',
      'Vietnamese Embeddings -> ChromaDB',
      'LoRA Llama 3.2 3B',
      'Django + React Docker App',
    ],
    summary:
      'Controlled experiment contrasting Base LLM, RAG only, LoRA fine-tuning only, and combined RAG + LoRA on 350 Road Traffic Law Q&A pairs.',
    bullets: [
      'My part: implemented PDF layout-aware chunking, Vietnamese vector indexing (ChromaDB/FAISS, 0.94 Recall@5), and LoRA fine-tuning of Llama 3.2 3B-Instruct.',
      'Combined Fine-tuning + RAG reached 0.538 ROUGE-L vs. 0.340–0.439 for individual setups.',
      'Teammates built the Django + MySQL + React interface packaged with Docker Compose.',
    ],
    stack: ['Llama 3.2', 'PEFT LoRA', 'ChromaDB', 'FAISS', 'PyMuPDF', 'Django', 'React', 'Docker'],
    linkLabel: 'View on GitHub',
    url: 'https://github.com/LeNhatHuy-CS/LLM-Finetuning-With-RAG-and-Comparisons',
  },
};
