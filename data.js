// All site content lives here. Edit this file to update the site.
// Fields marked TODO still need your input (or the LinkedIn import).

window.SITE = {
  name: "Ganesh Ramachandra Kini",
  shortName: "Ganesh R. Kini",
  meName: ["GR Kini", "Ganesh Ramachandra Kini", "Ganesh R. Kini", "G. R. Kini", "Ganesh Kini"],
  role: "Member of Technical Staff",
  org: "Nuance Labs",
  location: "Seattle, WA",
  photo: "", // e.g. "assets/headshot.jpg" — leave empty to show initials
  interests: ["Multimodal foundation models", "Conversational speech AI", "Post-training & RL", "Speech tokenizers", "Representation learning", "Learning theory"],

  // Edit freely.
  bio: [
    "I'm a Member of Technical Staff and AI researcher at <strong>Nuance Labs</strong>. Before that I was an Applied Scientist at <strong>Amazon AGI</strong>, working on large-scale multimodal foundation models for conversational speech, and contributed to <strong>Amazon Nova 2 Sonic</strong> and <strong>Nova 2 Omni</strong>.",
    "My recent work spans the whole model lifecycle: unified semantic-acoustic speech tokenizers, on-policy RL for speech-generation faithfulness and speech recognition, multilingual code-switching, uncertainty-aware multimodal LLMs, and scalable evaluation and simulation for conversational AI. I like research that is scientifically grounded and holds up at production scale.",
    "I received my Ph.D. in Electrical and Computer Engineering from <strong>UC Santa Barbara</strong>, advised by Christos Thrampoulidis and Ramtin Pedarsani, studying the theoretical foundations of deep learning: neural collapse, representation geometry, and learning under data imbalance. Before that I earned my M.E. at the <strong>Indian Institute of Science</strong>, working on codes for distributed storage (Clay codes, USENIX FAST '18)."
  ],

  links: [
    { label: "Email", href: "", icon: "mail" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=wB8sMOgAAAAJ", icon: "scholar" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ganesh-ramachandra-kini-3a96ba54/", icon: "linkedin" },
    { label: "GitHub", href: "", icon: "github" }, // TODO
    { label: "CV", href: "", icon: "cv" } // TODO: e.g. "assets/cv.pdf"
  ],

  // Short headline + one line each. Kept general on purpose (no Nuance Labs specifics).
  highlights: [
    { big: "Nova 2 Sonic & Omni", text: "Contributed to Amazon's speech-to-speech and omni-modal foundation models: tokenizers, post-training, RL and evaluation." },
    { big: "+65%", text: "Improvement in text faithfulness of generated speech from an on-policy RL post-training framework I led." },
    { big: "NeurIPS · ICLR · AISTATS", text: "Theory of deep learning, including first-author NeurIPS and ICLR papers: neural collapse, representation geometry, and learning under imbalance." },
    { big: "Clay codes", text: "Co-author of an erasure code for distributed storage (USENIX FAST '18)." },
    { big: "Gold Medal, IISc", text: "Best M.E. student in Telecommunication; Qualcomm Innovation Fellowship finalist." },
    { big: "Research → production", text: "Now building AI at Nuance Labs; I like work that's both scientifically grounded and shipped." }
  ],

  scholarStats: { citations: 670, hIndex: 8, i10: 8, asOf: "Dec 2026" },

  news: [
    { date: "Oct 2026", text: "Joined <strong>Nuance Labs</strong> as a Member of Technical Staff." },
    { date: "2026", text: "Paper on log-likelihood guided rewards for audio question answering accepted at <em>ICASSP 2026</em>." },
    { date: "2025", text: "Contributed to the launch of <em>Amazon Nova 2 Sonic</em> and <em>Nova 2 Omni</em>." },
    { date: "Jan 2025", text: "Joined Amazon AGI-Foundations as an Applied Scientist." },
    { date: "Dec 2024", text: "Completed my Ph.D. at UC Santa Barbara." },
    { date: "2024", text: "Paper on neural collapse with supervised contrastive loss accepted at <em>ICLR 2024</em>." }
  ],

  // selected: true → shown in "Selected" view.
  publications: [
    {
      title: "Enhancing Audio Question-Answering Performance Through Log-Likelihood Guided Reward Functions",
      authors: "S. Blouir, G. R. Kini, Q. Tang, R. Petegrosso, C.-C. Kao, A. Gandhe, C. Wang",
      venue: "ICASSP 2026", year: 2026, type: "conference", selected: true,
      tags: ["Audio LLMs", "RL"],
      links: {}
    },
    {
      title: "Symmetric Neural-Collapse Representations with Supervised Contrastive Loss: The Impact of ReLU and Batching",
      authors: "G. R. Kini, V. Vakilian, T. Behnia, J. Gill, C. Thrampoulidis",
      venue: "ICLR 2024", year: 2024, type: "conference", selected: true,
      tags: ["Representation geometry"],
      links: { arxiv: "https://arxiv.org/abs/2306.07960" }
    },
    {
      title: "Towards Understanding Overparameterized Neural Networks: Insights into Imbalances and Neural Representations",
      authors: "G. R. Kini",
      venue: "Ph.D. Thesis, UC Santa Barbara", year: 2024, type: "thesis", selected: false,
      tags: ["Thesis"],
      links: {}
    },
    {
      title: "On the Implicit Geometry of Cross-Entropy Parameterizations for Label-Imbalanced Data",
      authors: "T. Behnia, G. R. Kini, V. Vakilian, C. Thrampoulidis",
      venue: "AISTATS 2023", year: 2023, type: "conference", selected: false,
      tags: ["Imbalance"],
      links: { arxiv: "https://arxiv.org/abs/2303.07608" }
    },
    {
      title: "Imbalance Trouble: Revisiting Neural-Collapse Geometry",
      authors: "C. Thrampoulidis, G. R. Kini, V. Vakilian, T. Behnia",
      venue: "NeurIPS 2022", year: 2022, type: "conference", selected: true,
      tags: ["Representation geometry", "Imbalance"],
      links: { arxiv: "https://arxiv.org/abs/2208.05512" }
    },
    {
      title: "Label-Imbalanced and Group-Sensitive Classification under Overparameterization",
      authors: "G. R. Kini, O. Paraskevas, S. Oymak, C. Thrampoulidis",
      venue: "NeurIPS 2021", year: 2021, type: "conference", selected: true,
      tags: ["Imbalance", "Fairness"],
      links: { arxiv: "https://arxiv.org/abs/2103.01550" }
    },
    {
      title: "Phase Transitions for One-vs-One and One-vs-All Linear Separability in Multiclass Gaussian Mixtures",
      authors: "G. R. Kini, C. Thrampoulidis",
      venue: "ICASSP 2021", year: 2021, type: "conference", selected: false,
      tags: ["Learning theory"],
      links: {}
    },
    {
      title: "Analytic Study of Double Descent in Binary Classification: The Impact of Loss",
      authors: "G. R. Kini, C. Thrampoulidis",
      venue: "ISIT 2020", year: 2020, type: "conference", selected: true,
      tags: ["Learning theory"],
      links: { arxiv: "https://arxiv.org/abs/2001.11572" }
    },
    {
      title: "A Tight Rate Bound and Matching Construction for Locally Recoverable Codes with Sequential Recovery from Any Number of Multiple Erasures",
      authors: "S. B. Balaji, G. R. Kini, P. V. Kumar",
      venue: "IEEE Transactions on Information Theory", year: 2019, type: "journal", selected: false,
      tags: ["Coding theory"],
      links: { arxiv: "https://arxiv.org/abs/1812.02502" }
    },
    {
      title: "Clay Codes: Moulding MDS Codes to Yield an MSR Code",
      authors: "M. Vajha, V. Ramkumar, B. Puranik, G. R. Kini, E. Lobo, B. Sasidharan, P. V. Kumar, et al.",
      venue: "USENIX FAST 2018", year: 2018, type: "conference", selected: true,
      tags: ["Distributed storage", "Coding theory"],
      links: { paper: "https://www.usenix.org/conference/fast18/presentation/vajha" }
    },
    {
      title: "A Rate-Optimal Construction of Codes with Sequential Recovery with Low Block Length",
      authors: "B. S. Babu, G. R. Kini, P. V. Kumar",
      venue: "NCC 2018", year: 2018, type: "conference", selected: false,
      tags: ["Coding theory"],
      links: { arxiv: "https://arxiv.org/abs/1801.06794" }
    }
  ],

  experience: [
    { when: "2026 —", title: "Member of Technical Staff, AI Researcher", org: "Nuance Labs", note: "" },
    { when: "2026", title: "Applied Scientist, Alexa for Shopping", org: "Amazon", note: "Post-training LLMs for personalized shopping." },
    { when: "2025 – 2026", title: "Applied Scientist, AGI-Foundations", org: "Amazon", note: "Post-training, RL and pre-training data recipes for multimodal speech foundation models (Nova 2 Sonic, Nova 2 Omni). Unified semantic-acoustic speech tokenizer; on-policy RL framework improving speech-generation text faithfulness by 65%; speech-to-speech eval gym; multilingual code-switching." },
    { when: "2024", title: "Applied Research Intern", org: "Capital One", note: "Generative modeling for time-series data." },
    { when: "2023, 2024", title: "Applied Scientist II Intern", org: "Amazon Lab126", note: "Generative AI for audio and multimodal media synthesis; diffusion models." },
    { when: "2021", title: "Ph.D. Research Intern", org: "XPENG", note: "State-space estimation for localization in autonomous driving." },
    { when: "2017 – 2019", title: "Senior Engineer", org: "MaxLinear", note: "Signal processing and adaptive learning algorithms for 5G communication devices." },
    { when: "2016", title: "Research Intern", org: "NetApp", note: "Evaluated Clay codes for distributed storage (USENIX FAST '18)." }
  ],
  education: [
    { when: "2019 – 2024", title: "Ph.D., Electrical & Computer Engineering", org: "University of California, Santa Barbara", note: "Advisors: Christos Thrampoulidis, Ramtin Pedarsani" },
    { when: "2015 – 2017", title: "M.E., Telecommunication", org: "Indian Institute of Science, Bangalore", note: "Institute Gold Medal (Prof. S. V. C. Aiya Medal) for best M.E. student" },
    { when: "2011 – 2015", title: "B.E., Electronics & Communication", org: "PES Institute of Technology, Bangalore", note: "" }
  ],
  honors: [
    { when: "2020", title: "Finalist, Qualcomm Innovation Fellowship (North America)" },
    { when: "", title: "Finalist (1 of 7), IEEE Jack Keil Wolf ISIT Student Paper Award" },
    { when: "", title: "Outstanding Teaching Assistant Award, ECE, UC Santa Barbara" },
    { when: "2017", title: "Prof. S. V. C. Aiya Gold Medal & Sri G. B. Meemamsi Award, IISc" }
  ]
};
