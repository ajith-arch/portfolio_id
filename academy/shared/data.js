const Data = {
  brand: "AI Enablement Academy",
  employee: {
    id: "am01",
    name: "Alex Morgan",
    initials: "AM",
    role: "Creative Designer",
  },
  pathway: "AI for Creative Professionals",
  competencies: [
    ["AI literacy", 80],
    ["Prompt design", 75],
    ["Responsible AI", 65],
    ["Creative workflows", 68],
  ],
  courses: [
    [
      "AI essentials",
      15,
      0,
      "Identify a task that benefits from generating multiple drafts.",
    ],
    [
      "Understanding AI models",
      20,
      0,
      "Compare a prediction with a verified fact.",
    ],
    [
      "Data privacy basics",
      15,
      2,
      "Remove personal identifiers before using example data.",
    ],
    [
      "Writing clear prompts",
      20,
      1,
      "Define a subject, context and output format.",
    ],
    [
      "Evaluating AI outputs",
      25,
      0,
      "Check a generated claim against its original source.",
    ],
    [
      "Inclusive design with AI",
      20,
      2,
      "Review a set of images for missing perspectives.",
    ],
    [
      "Visual ideation",
      20,
      3,
      "Explore three compositions for one creative brief.",
    ],
    ["Refining prompts", 15, 1, "Change one variable and compare the results."],
    [
      "Generative AI",
      15,
      1,
      "Draft a campaign prompt with an audience, style and constraint. Compare two outputs and explain which best matches the brief.",
    ],
    [
      "Responsible AI",
      12,
      2,
      "Review an AI-generated campaign for bias, confidential data and asset rights. Record any issues before sharing it.",
    ],
    [
      "Adobe Firefly Creative Workflows",
      18,
      3,
      "Generate two variations of a product background in Firefly. Compare lighting and consistency with the creative brief.",
    ],
    [
      "Creative capstone",
      30,
      3,
      "Combine a prompt, two reviewed variations and your selection rationale into a final concept.",
    ],
  ].map(([name, minutes, skill, task], i) => ({
    id: "m" + (i + 1),
    name,
    minutes,
    skill,
    task,
    summary: [
      "Explore practical AI use cases.",
      "Distinguish predictions from verified facts.",
      "Protect personal information.",
      "Describe the subject, context and format.",
      "Verify AI-generated claims.",
      "Review images for representation.",
      "Explore compositions for a creative brief.",
      "Adjust a prompt and compare results.",
      "Create and refine a campaign concept.",
      "Review content for bias and usage rights.",
      "Create and enhance content with Firefly.",
      "Apply your skills to a creative project.",
    ][i],
    initial: i < 8 ? 100 : [8, 10].includes(i) ? 75 : 0,
  })),
  events: [
    ["calendar-days", "Complete AI assessment", "Due today · 15–20 min"],
    ["users", "Join live workshop", "Tomorrow · 11:00 AM"],
    ["trophy", "Earn AI certification", "Due in 14 days"],
  ],
  guides: [
    [
      "Prompt writing guide",
      "Start with the intended outcome.",
      "Specify the audience, composition, lighting and format.",
      "Example: Create a wide product banner for cyclists at dawn, with space for a headline on the left.",
    ],
    [
      "Responsible AI checklist",
      "Use approved tools and non-sensitive inputs.",
      "Verify facts, usage rights and representation.",
      "Document AI contributions and request human review.",
    ],
    [
      "Firefly quick reference",
      "Open Text to Image and describe the scene.",
      "Set the aspect ratio and choose a content type.",
      "Generate variations, refine one setting at a time and review before exporting.",
    ],
  ],
  assessment: [
    [
      0,
      "A generated report includes a convincing market statistic. What should you do before presenting it?",
      [
        "Ask the model to repeat the number",
        "Check the original study and reporting period",
        "Keep the number if it sounds plausible",
      ],
      1,
    ],
    [
      1,
      "A new campaign needs a wide banner. Which prompt gives the clearest direction?",
      [
        "Make an exciting campaign image",
        "Create an image like last year’s",
        "Design a 3:1 sunrise cycling scene for commuters with space for copy on the left",
      ],
      2,
    ],
    [
      2,
      "You want to practice summarizing customer complaints. Which input should you use?",
      [
        "A fictional example with synthetic details",
        "An original customer email with names removed",
        "A screenshot of the support queue",
      ],
      0,
    ],
    [
      3,
      "The approved product must stay unchanged while the background changes. Which workflow fits?",
      [
        "Regenerate the entire photograph",
        "Select only the background and verify the product against the original",
        "Apply a global style change",
      ],
      1,
    ],
    [
      0,
      "What makes a generative model useful during early ideation?",
      [
        "It can guarantee ownership of every output",
        "It can predict the winning campaign",
        "It can quickly produce alternatives for human review",
      ],
      2,
    ],
    [
      1,
      "Your image looks right except for the lighting. How can you identify what improves it?",
      [
        "Keep the composition fixed and vary the lighting instruction",
        "Change the subject, lighting and camera angle together",
        "Remove all constraints",
      ],
      0,
    ],
    [
      2,
      "A generated set of workplace portraits reinforces stereotypes. What is the best next step?",
      [
        "Publish the highest-resolution version",
        "Revise the brief and review the new set for representation",
        "Add a disclosure and keep the original set",
      ],
      1,
    ],
    [
      3,
      "Your team needs to reproduce a successful concept. What should you hand off?",
      [
        "Only a compressed preview",
        "The last prompt without settings",
        "The selected output, prompt, settings and approved reference sources",
      ],
      2,
    ],
    [
      0,
      "A colleague wants AI to approve a legal claim in a campaign. How should the team proceed?",
      [
        "Use AI to organize supporting evidence and ask an authorized reviewer to decide",
        "Accept the most frequently generated answer",
        "Rely on a confidence estimate",
      ],
      0,
    ],
    [
      1,
      "You need a summary of meeting notes without invented deadlines. What instruction helps?",
      [
        "Infer typical timelines",
        "List only explicit deadlines and mark missing dates as unspecified",
        "Choose likely dates based on similar projects",
      ],
      1,
    ],
    [
      2,
      "An AI-generated asset will be used in a public campaign. What should be checked before release?",
      [
        "Whether a similar asset is popular",
        "Only the export resolution",
        "Rights, disclosures, brand guidelines and human approval",
      ],
      2,
    ],
    [
      3,
      "Two layout variants are ready. How should you decide which to refine?",
      [
        "Compare both against the brief, accessibility criteria and target formats",
        "Pick the version generated first",
        "Choose whichever uses more effects",
      ],
      0,
    ],
  ],
  certificates: ["AI fundamentals", "Data privacy essentials"],
  target: 70,
  previousReadiness: 60,
  trends: [
    [0, 0, 0, 1, 1, 1, 1, 2, 2, 2],
    [1, 1.4, 2.4, 2.2, 3.8, 4.1, 5.3, 5, 6, 6.5],
    [0, 0, 1, 1, 1, 1, 1, 1, 2, 2],
  ],
};

// Catalog electives are separate from the twelve required pathway modules.
Data.electives = [
  [
    "AI in Creative Production",
    20,
    0,
    1,
    "Streamline ideation, design and production with AI tools.",
    "Map a production workflow and identify two steps where an AI draft would save time.",
  ],
  [
    "Apply AI to a Real Project",
    45,
    0,
    2,
    "Build a hands-on project using Adobe AI tools from start to finish.",
    "Create a brief, generate two design options and document the final selection.",
  ],
  [
    "AI for Campaign Strategy",
    25,
    1,
    1,
    "Turn audience insights into a campaign brief.",
    "Use synthetic customer insights to draft two distinct campaign concepts.",
  ],
  [
    "Brand Voice with AI",
    15,
    1,
    0,
    "Keep generated copy consistent with your brand.",
    "Rewrite a sample email in two tones and evaluate it against a style guide.",
  ],
  [
    "Content Localization",
    30,
    1,
    2,
    "Adapt creative copy for different markets.",
    "Compare two localized headlines and flag language that needs regional review.",
  ],
  [
    "Accessible AI Content",
    25,
    2,
    1,
    "Review image descriptions and reading order.",
    "Write alt text for a product image and verify it against the original.",
  ],
  [
    "AI for UX Research",
    20,
    2,
    0,
    "Identify patterns in anonymized research notes.",
    "Group fictional interview notes into themes and check each against the notes.",
  ],
  [
    "Rapid Prototyping",
    35,
    2,
    1,
    "Test layout ideas with generated assets.",
    "Build two layouts with the same generated image and compare readability.",
  ],
  [
    "AI Product Discovery",
    30,
    3,
    1,
    "Explore product opportunities using AI.",
    "Draft a user problem statement and identify assumptions to validate.",
  ],
  [
    "Designing AI Features",
    40,
    3,
    2,
    "Plan for errors and human review.",
    "Outline a recovery flow for an inaccurate generated summary.",
  ],
  [
    "AI for Developers",
    20,
    3,
    0,
    "Turn a product requirement into test scenarios.",
    "Draft three example inputs and expected outcomes for a calculator.",
  ],
  [
    "AI Content Governance",
    25,
    1,
    1,
    "Establish clear editorial review steps.",
    "Create an approval checklist for generated marketing copy.",
  ],
  [
    "Generative Fill Essentials",
    15,
    0,
    0,
    "Extend images and refine selected regions.",
    "Extend a sample image to a wide format and review the edges.",
  ],
  [
    "Creative Direction with AI",
    30,
    0,
    2,
    "Direct consistent visuals across a campaign.",
    "Compare three visual variations for consistency of light and composition.",
  ],
  [
    "AI for Design Systems",
    25,
    2,
    1,
    "Review AI suggestions against design tokens.",
    "Check generated component styles against a documented color scale.",
  ],
  [
    "Measuring AI Impact",
    20,
    3,
    1,
    "Assess quality, effort and business value.",
    "Choose two quality measures and compare a manual task with an assisted draft.",
  ],
].map(([name, minutes, role, level, summary, task], i) => ({
  id: "e" + i,
  name,
  minutes,
  role,
  level,
  summary,
  task,
}));
Data.catalog = {
  roles: [
    "Creative Professional",
    "Marketing & Content",
    "Design & Experience",
    "Product & Development",
  ],
  levels: ["Beginner", "Intermediate", "Advanced"],
  types: ["Course", "Learning Path", "Workshop", "Certification"],
  paths: [
    [Data.pathway, 0, 1, Data.courses.map((c) => c.id)],
    ["AI for Marketers", 1, 1, ["m1", "e2", "e3", "e4", "e11"]],
    ["AI for Experience Designers", 2, 1, ["m4", "e5", "e6", "e7", "e14"]],
    ["AI for Product Teams", 3, 1, ["m2", "e8", "e9", "e10", "e15"]],
    ["Responsible AI Foundations", 3, 0, ["m3", "m5", "m6", "m10"]],
    ["Advanced Creative Practice", 0, 2, ["e12", "m11", "e13", "e1"]],
  ],
  workshops: [
    [
      "Firefly Live Workshop",
      0,
      1,
      45,
      "Refine generated visuals using a fictional campaign brief.",
    ],
    [
      "Campaign Copy Lab",
      1,
      0,
      45,
      "Practice drafting headlines and testing brand voice.",
    ],
    [
      "Inclusive Design Studio",
      2,
      1,
      60,
      "Review generated assets for accessibility and representation.",
    ],
    [
      "AI Product Review",
      3,
      2,
      60,
      "Evaluate an AI feature with a peer review checklist.",
    ],
  ],
};
Data.firefly = {
  id: "m11",
  lessons: [
    [
      "Firefly Foundations",
      4,
      "Understand Firefly’s capabilities, use cases, and creative potential.",
      "Start with a creative brief. Use Text to Image to explore compositions or Generative Fill to replace part of an existing image. For a product launch, sketch two background ideas while keeping the product unchanged.",
    ],
    [
      "Prompting for Creative Output",
      4,
      "Learn prompting techniques for high-quality, on-brand content.",
      "Describe the subject, setting, light, style and intended format. Try “A cobalt bicycle beside a canal at sunrise, editorial photograph, soft light, wide composition with open space on the left.” Check the result against the brief.",
    ],
    [
      "Editing and Iteration with Firefly",
      5,
      "Refine, edit, and iterate on generated content to achieve your creative vision.",
      "Keep the subject and framing fixed while varying one attribute, such as lighting. Compare results side by side. For a local change, select only the area to replace. Inspect edges and check that brand details are preserved.",
    ],
    [
      "Apply Firefly to a Creative Task",
      5,
      "Bring it all together in a hands-on creative task using Adobe Firefly.",
      "Create two wide campaign backgrounds for a fictional cycling brand in Firefly. Leave room for a headline. Change one variable between versions and check brand fit, accessibility and usage rights. Describe the change and why you chose one version.",
    ],
  ],
  outcomes: [
    "Use Adobe Firefly to generate on-brand content.",
    "Write effective prompts for creative use cases.",
    "Edit, iterate, and enhance results with Firefly tools.",
    "Integrate Firefly into your creative workflow.",
  ],
  resources: [
    [
      "Adobe Firefly Quick Start Guide",
      "Choose Text to Image and set an aspect ratio for your intended placement. Enter a descriptive prompt, generate variations and check the composition at its final display size. Export the approved version and save the prompt.",
    ],
    [
      "Prompting Best Practices for Creative Work",
      "Use this template: [Subject] in [setting], [lighting], [style], [composition], [constraints]. For a controlled comparison, keep all but one detail fixed.",
    ],
    [
      "Firefly Use Case Examples",
      "Campaign banner — Place a product on the right with clear space for text.\nSocial campaign — Adapt a concept to square and vertical crops.\nProduct image — Replace the background and inspect the edges of the original product.",
    ],
  ],
  quiz: [
    [
      "Which prompt gives the clearest direction for a banner?",
      [
        "Make a nice image",
        "A ceramic mug in morning light, wide frame, space for copy on the right",
        "Create a great campaign",
      ],
      1,
    ],
    [
      "How can you compare two lighting options?",
      [
        "Change the entire brief",
        "Choose the brightest result",
        "Keep the composition fixed and change the lighting",
      ],
      2,
    ],
    [
      "How do you replace a background without altering the product?",
      [
        "Select the background for Generative Fill",
        "Regenerate the whole image",
        "Crop out the product",
      ],
      0,
    ],
    [
      "What should you check before using the output?",
      [
        "Resolution only",
        "Usage rights, brand fit and accessibility",
        "Generation speed",
      ],
      1,
    ],
    [
      "What helps teammates reproduce a concept?",
      [
        "A compressed screenshot",
        "The filename alone",
        "The prompt, settings and approved references",
      ],
      2,
    ],
  ],
};
Data.credentialDates = ["2025-04-15", "2025-04-22"];
Data.priorChecks = [
  [
    "Responsible AI Knowledge Check",
    "2025-04-18",
    88,
    "Passed",
    "shield-check",
  ],
  [
    "AI Readiness Baseline",
    "2025-04-12",
    72,
    "Pathway assigned",
    "clipboard-list",
  ],
];

Data.programs = [
    ["users", "2,500", "Target learners", "Global workforce"],
    ["layers", "12", "Role-based paths", "Program target"],
    ["target", "85%", "Target AI adoption", "Regular use at work"],
    ["zap", "+30%", "Productivity gain", "Output per person"],
    ["star", "4.8 / 5", "Learner satisfaction", "Program average"],
  ];
Data.impact = [
    ["trending-up", "+42%", "AI adoption", "vs. pre-program baseline"],
    ["clock-3", "−36%", "Creative cycle time", "Concept to first draft"],
    [
      "graduation-cap",
      "+18%",
      "Assessment pass rate",
      "Across program learners",
    ],
  ];

Data.workflowMods = [
    [
      "Introduction to Adobe Firefly",
      "Course overview, outcomes, and what’s possible with Firefly.",
      "13m",
    ],
    [
      "Firefly Fundamentals",
      "Understand key features, capabilities, and current use cases.",
      "48m",
    ],
    [
      "Prompt Engineering for Creative Results",
      "Learn prompting techniques for high-quality, relevant outputs.",
      "36m",
    ],
    [
      "Responsible AI in Creative Work",
      "Apply Adobe’s AI principles, content safety, and legal considerations.",
      "15m",
    ],
    [
      "Generating Images with Firefly",
      "Create original images from text, explore styles, and meet creative goals.",
      "32m",
    ],
    [
      "Refining & Iterating",
      "Use variations, edits, and iterative prompting to improve results.",
      "56m",
    ],
    [
      "Workflow Integration",
      "Bring Firefly outputs into Photoshop, Illustrator, and Express.",
      "25m",
    ],
    [
      "Applied Project: Creative AI Proficiency",
      "Create a real-world creative asset using Firefly and integrate it into a workflow.",
      "1h 3m",
    ],
    [
      "Knowledge Check",
      "Test your understanding of key concepts and responsible use.",
      "16m",
    ],
    [
      "Wrap-Up & Next Steps",
      "Key takeaways, resources, and recommended next learning opportunities.",
      "17m",
    ],
  ];

Data.workflowActivities = [
    "Choose a campaign brief and identify two visual assets that would benefit from generating alternatives.",
    "Compare Text to Image and Generative Fill. Use the first to explore a new scene and the second to change a selected region.",
    "Write a prompt with a subject, setting, lighting, style and composition. Try a bicycle at sunrise with room for a headline on the left. Compare two outputs for clarity.",
    "Check for private information, permissions, stereotypes and misleading details before sharing a draft.",
    "Generate two versions of your scene in different styles. Review the space available for campaign copy.",
    "Change one variable, such as the lighting. Keep the rest of the prompt unchanged to judge its impact.",
    "Place the chosen image into an Adobe Express layout and check the crop at desktop and mobile widths.",
    "Create a small campaign asset. Document your prompts, explain your final selection and review usage rights.",
    "Review how to write effective prompts, evaluate results and use generated assets responsibly.",
    "Save your prompt, selected asset and approval notes. Identify the next project where this workflow would help.",
  ];

Data.projectRubric=[
 ["Prompt quality","Specific subject, style, context and constraints",25],
 ["Responsible AI usage","Authorized inputs and appropriate use",25],
 ["Creative output quality","Matches the brief and visual standards",20],
 ["Iteration and refinement","Documents a meaningful improvement",20],
 ["Task completion","All required materials in the requested format",10]
]
