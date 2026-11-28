export type MeetingStatus = "completed" | "current" | "upcoming" | "tba";
export const categories = {
  concept: { label: "Concept", filterLabel: "Concepts" },
  coding: { label: "Coding", filterLabel: "Coding" },
  career: { label: "Career", filterLabel: "Careers" },
  ethics: { label: "Ethics", filterLabel: "Ethics" },
  project: { label: "Project", filterLabel: "Projects" },
  showcase: { label: "Showcase", filterLabel: "Showcase" },
} as const;
export type MeetingCategory = keyof typeof categories;
export type RoadmapFilter = "all" | MeetingCategory;
export type Meeting = {
  number: number;
  phase: number;
  category: MeetingCategory;
  tags: string[];
  title: string;
  status: MeetingStatus;
  summary: string;
  date?: string;
  room?: string;
  time?: string;
  duration?: string;
  leader?: string;
  preparation?: string;
  goal?: string;
  activity?: string;
  takeaway?: string;
  discussion?: string;
  measure?: string;
  report?: string;
  highlight?: string;
  optionalMath?: string;
  mathExplanation?: string;
  careerConnection?: string;
  slidesHref?: string;
  recapHref?: string;
  labHref?: string;
  documentationHref?: string;
  topics?: string[];
  lessonNote?: string;
  results?: { evaluation: string; result: string }[];
  relatedMeeting?: number;
  visual?: string;
};
export const phases = [
  {
    number: 1,
    id: "foundations-learning",
    title: "Foundations and Learning",
    progression:
      "AI basics → test & retrain → Python → gradient descent → neural networks → careers",
  },
  {
    number: 2,
    id: "vision-model-failure",
    title: "Vision and Model Failure",
    progression:
      "Computer vision → classifier → shortcuts & bias → robustness tests",
  },
  {
    number: 3,
    id: "language-transformers",
    title: "Language and Transformers",
    progression:
      "Tokens → tiny language model → attention → transformer exploration → skills",
  },
  {
    number: 4,
    id: "search-rag-agents",
    title: "Search, RAG, and Agents",
    progression:
      "Embeddings → semantic search → RAG → club assistant → agents → automation",
  },
  {
    number: 5,
    id: "decisions-safety-building",
    title: "Decisions, Safety, and Building",
    progression:
      "Reinforcement learning → RL coding → governance → project strategy → showcase",
  },
];
// Shared event source. Confirm dates before adding them; distinguish lesson plans from recorded activities.
export const meetings: Meeting[] = [
  {
    number: 1,
    phase: 1,
    category: "concept",
    tags: ["AI Foundations"],
    title: "Can You Fool AI? ✊✋✌️",
    status: "completed",
    date: "2026-10-15",
    room: "Room 130",
    time: "After school",
    duration: "25–30 minutes",
    summary:
      "Members learned basic AI training concepts, tested version 1 of our rock-paper-scissors classifier, and contributed hand images to help improve the next version.",
    activity:
      "Our first official teaching meeting introduced different types of AI, training versus inference, and machine learning. Members interactively tested the classifier, explored its weaknesses, and contributed real-hand photographs for the October 30 retraining project.",
    relatedMeeting: 2,
    goal: "Give everyone a common mental model before coding begins.",
    takeaway:
      "AI systems learn patterns from data and use learned models to make predictions or generate outputs.",
    slidesHref: "slides/can-you-fool-ai-oct-15-2026.pdf",
    labHref:
      "https://colab.research.google.com/drive/1t4Td8nvlend0j3bISLbu2_fT2m2GWlpL?usp=sharing",
  },
  {
    number: 2,
    phase: 1,
    category: "coding",
    tags: ["Python", "Machine Learning", "Computer Vision", "AI Tools"],
    title: "Improving Our AI Model",
    status: "completed",
    date: "2026-10-30",
    summary:
      "Continuing our October 15 project, the rock-paper-scissors classifier was retrained using a collection of 60 additional real-hand photographs contributed by members, then evaluated on previously unseen test images.",
    activity:
      "The 60 new photos were split into 36 training, 12 validation, and 12 held-out test images. Retraining mixed the new training photos with original CGI data; validation selected the checkpoint, and testing measured its performance. The meeting connected data quality with model generalization.",
    goal: "Test generalization: can the model recognize hands it has never seen? Explore distribution shift—when test images differ from training images, such as a new background or lighting.",
    discussion:
      "Leo led an exploration of ChatGPT tools and plugins, covering connections to external apps, information retrieval, and actions beyond text.",
    measure:
      "The 100% result applies only to 12 held-out green-background photos, not overall model accuracy. Everyday classroom generalization remains unproven. The comparison baseline was rebuilt from the original recipe rather than verified against the historical checkpoint.",
    results: [
      { evaluation: "New real-hand test images", result: "12/12 correct" },
      { evaluation: "New real-hand test accuracy (12 images)", result: "100%" },
      { evaluation: "Original CGI test images", result: "328/372 correct" },
      { evaluation: "Original CGI test accuracy", result: "88.2%" },
    ],
    labHref:
      "https://colab.research.google.com/drive/1oVdqj07XVw7bXnN-U03cDuRimpIG7Hkk",
    slidesHref:
      "https://docs.google.com/presentation/d/1QrBOHct0-jqxUTEF3lm5ikxL2BLGJOXn215asl0bH_M/preview",
    documentationHref:
      "https://docs.google.com/document/d/1XJUu_5-y7n74NWAvwiaEjIf8qGMr_Zyr15C4nRZpJGE/preview",
    relatedMeeting: 1,
    careerConnection:
      "ML engineers retrain and evaluate models on unseen data. AI application developers connect models to external tools and services.",
  },
  {
    number: 3,
    phase: 1,
    category: "coding",
    tags: ["Python", "Machine Learning"],
    title: "Introduction to Python and Machine Learning",
    status: "completed",
    date: "2026-11-23",
    summary:
      "A transition from experimenting with existing AI models to understanding and implementing the algorithms behind them. The meeting was rescheduled to November 23 from the tentative November 24 date.",
    activity:
      "The lesson covered Python variables and basic data types, arithmetic, functions and loops, live coding in PyCharm, machine learning terminology, parameters, predictions, and loss functions, preparing members for gradient descent.",
  },
  {
    number: 4,
    phase: 1,
    category: "coding",
    tags: ["Python", "Math"],
    title: "How AI Learns: Gradient Descent",
    status: "upcoming",
    // The provisional December 3 date is deliberately withheld until confirmed.
    room: "Room awaiting confirmation",
    time: "After school",
    duration: "25–30 minutes",
    visual: "illustrations/gradient-descent.svg",
    summary:
      "How does an AI model actually learn from its mistakes? Building on our introduction to Python and machine learning, explore how models measure errors, adjust parameters, and gradually improve predictions. We’ll implement and experiment with gradient descent through a live Python demonstration.",
    preparation:
      "Bring a laptop if you can. Beginners are welcome; no prior calculus knowledge is needed.",
    documentationHref:
      "https://drive.google.com/file/d/1hlj8eQpoMqL_v4fTles--YN1i0CCS3_N/view",
    topics: [
      "Model parameters and predictions",
      "Loss functions and prediction errors",
      "The intuition behind gradient descent",
      "Learning rates and parameter updates",
      "Implementing gradient descent in Python",
      "Observing how loss decreases during training",
      "Learning rates that are too large or too small",
      "Connections to neural networks and modern AI",
    ],
    optionalMath: "theta_(t+1) = theta_t - eta * grad L(theta_t)",
    mathExplanation:
      "Parameters change by subtracting the learning rate times the slope of the loss. We’ll begin with the downhill intuition; deriving gradients is optional.",
    activity:
      "Implement or interact with a small Python optimization example. Change the learning rate and plot the loss.",
    discussion: "Why can learning be too slow, unstable, or fail?",
    careerConnection:
      "ML engineers use optimization experiments to diagnose training behaviour.",
  },
  {
    number: 5,
    phase: 1,
    category: "concept",
    tags: ["Deep Learning"],
    title: "Neural Networks",
    status: "tba",
    summary:
      "Neurons, weights, activations, hidden layers, and learned representations.",
    goal: "Build an intuitive explanation of how layers learn representations before introducing mathematical detail.",
  },
  {
    number: 6,
    phase: 1,
    category: "coding",
    tags: ["Python", "PyTorch", "Deep Learning"],
    title: "Build a Neural Network",
    status: "tba",
    summary: "Train a small PyTorch network and change a meaningful setting.",
    activity:
      "Train a small neural network on a prepared dataset. Change architecture, learning rate, epochs, or hidden-layer width and compare the result.",
    careerConnection:
      "Deep-learning engineers and researchers design, train, and evaluate networks.",
  },
  {
    number: 7,
    phase: 1,
    category: "career",
    tags: ["Careers"],
    title: "AI Careers I — What People Actually Do",
    status: "tba",
    summary:
      "Compare real AI roles, daily tasks, technical skills, and starting points.",
    activity:
      "Compare ML engineer, AI/software engineer, research scientist, data scientist, robotics engineer, AI product roles, and related quantitative or technical careers.",
    goal: "Explain actual tasks, typical skills, and realistic starting points for high-school students.",
  },
  {
    number: 8,
    phase: 2,
    category: "concept",
    tags: ["Computer Vision"],
    title: "Deep Learning and Computer Vision",
    status: "tba",
    summary:
      "Pixels, feature extraction, convolution, and image classification.",
    activity:
      "Connect CNN intuition to scientific imaging, autonomous systems, accessibility, and recognition.",
    careerConnection:
      "Computer vision engineering, robotics, and medical imaging.",
  },
  {
    number: 9,
    phase: 2,
    category: "coding",
    tags: ["Python", "PyTorch", "Computer Vision"],
    title: "Train an Image Classifier",
    status: "tba",
    summary:
      "Train and test an image classifier with a CNN or transfer learning.",
    activity:
      "Use a manageable dataset to train/test a real image classifier with a PyTorch CNN or transfer learning.",
    careerConnection:
      "Vision teams adapt pretrained models and evaluate performance on their own data.",
  },
  {
    number: 10,
    phase: 2,
    category: "ethics",
    tags: ["Ethics", "Computer Vision"],
    title: "When AI Learns the Wrong Thing",
    status: "tba",
    summary:
      "Investigate dataset bias, shortcuts, spurious correlations, and distribution shift.",
    activity:
      "Use concrete technical examples to inspect how a model can learn a shortcut instead of the intended feature.",
    discussion:
      "Who is affected when a dataset misses important cases or a model fails on a new population?",
  },
  {
    number: 11,
    phase: 2,
    category: "coding",
    tags: ["Python", "Computer Vision", "Robustness"],
    title: "Break the Vision Model",
    status: "tba",
    summary: "Change one image property and measure how predictions change.",
    activity:
      "Change lighting, crop, background, angle, occlusion, or another controlled property. Measure how predictions change.",
    discussion: "Did the model learn the intended feature or a shortcut?",
    careerConnection:
      "Model evaluation and reliability work includes robustness testing under changing conditions.",
  },
  {
    number: 12,
    phase: 3,
    category: "concept",
    tags: ["LLMs"],
    title: "How Large Language Models Work",
    status: "tba",
    summary:
      "Tokens, next-token prediction, context, probabilities, and generation.",
    takeaway:
      "Fluent output does not automatically mean factual understanding.",
  },
  {
    number: 13,
    phase: 3,
    category: "coding",
    tags: ["Python", "LLMs"],
    title: "Build a Tiny Language Model",
    status: "tba",
    summary:
      "Expose next-token prediction with a small character- or token-level model.",
    activity:
      "Build simple character-level or token-level prediction and inspect the likely next token.",
    goal: "Expose the mechanics of next-token prediction without requiring a production-scale transformer.",
  },
  {
    number: 14,
    phase: 3,
    category: "concept",
    tags: ["Transformers", "LLMs", "Math"],
    title: "Transformers and Attention",
    status: "tba",
    summary:
      "How attention and transformer blocks combine information from context.",
    optionalMath: "Attention(Q,K,V) = softmax(QK^T / sqrt(d))V",
    mathExplanation:
      "Queries and keys determine which tokens are relevant. Softmax turns the scores into weights used to combine values. The meeting starts with this intuition; the equation is optional.",
    careerConnection: "ML engineering, NLP research, and software engineering.",
  },
  {
    number: 15,
    phase: 3,
    category: "coding",
    tags: ["Python", "Transformers", "LLMs"],
    title: "Explore a Transformer",
    status: "tba",
    summary:
      "Manipulate inputs and inspect tokenization, embeddings, attention, and outputs.",
    activity:
      "Change inputs to a small or pretrained model. Inspect tokens, embeddings, attention, and model outputs.",
    careerConnection:
      "NLP researchers and ML engineers inspect model behaviour to debug and evaluate systems.",
  },
  {
    number: 16,
    phase: 3,
    category: "career",
    tags: ["Careers"],
    title: "AI Careers II — Skills That Will Matter",
    status: "tba",
    summary: "Explore durable skills and adaptability as AI tools improve.",
    activity:
      "Discuss programming fundamentals, mathematics, statistics, systems thinking, domain expertise, experimentation, communication, evaluating AI output, and building reliable systems.",
    takeaway:
      "Build durable skills and adaptability. No specific job is guaranteed to be AI-proof.",
  },
  {
    number: 17,
    phase: 4,
    category: "concept",
    tags: ["Embeddings", "Search", "Math"],
    title: "Embeddings and Semantic Search",
    status: "tba",
    summary: "Represent meaning with vectors and compare semantic similarity.",
    activity:
      "Connect vector representations to search, recommendations, clustering, and retrieval.",
    optionalMath:
      "dot(a,b) = Σ a_i b_i; cosine(a,b) = dot(a,b) / (||a|| ||b||)",
    mathExplanation:
      "For nonzero vectors, cosine similarity compares direction rather than length. Nearby meanings can be represented by similar vectors.",
    careerConnection:
      "Search and recommendation teams use embeddings to retrieve and organize information.",
  },
  {
    number: 18,
    phase: 4,
    category: "coding",
    tags: ["Python", "Embeddings", "Search"],
    title: "Build Semantic Search",
    status: "tba",
    summary:
      "Build a small search system over approved club or school-safe documents.",
    activity:
      "Build a small semantic search system and compare its results with keyword search on the same approved documents.",
    careerConnection:
      "Search engineering and retrieval systems combine data preparation, representation, and evaluation.",
  },
  {
    number: 19,
    phase: 4,
    category: "concept",
    tags: ["RAG", "LLMs"],
    title: "RAG and Modern AI Applications",
    status: "tba",
    summary:
      "Retrieve evidence, provide context, generate an answer, then check its citations.",
    activity:
      "Trace retrieve → provide context → generate → cite/check evidence.",
    discussion:
      "What should a system do when information is missing or an answer is not supported?",
    careerConnection:
      "AI engineering, search/retrieval systems, and enterprise software.",
  },
  {
    number: 20,
    phase: 4,
    category: "project",
    tags: ["Python", "RAG", "LLMs"],
    title: "Build the AI Club Assistant",
    status: "tba",
    summary: "Build and evaluate a RAG assistant using approved club material.",
    activity:
      "Build a small RAG assistant over approved AI Club documents or website material.",
    measure:
      "Factual accuracy, citation accuracy, and the ability to say information is unavailable.",
    highlight: "Signature project",
    careerConnection:
      "AI application teams build retrieval systems and evaluate whether answers are grounded in evidence.",
  },
  {
    number: 21,
    phase: 4,
    category: "concept",
    tags: ["Agents", "Security"],
    title: "Agents and Tool Use",
    status: "tba",
    summary:
      "Tools, workflows, agent loops, verification, and permission boundaries.",
    activity:
      "Inspect tools, workflows, agent loops, verification steps, failure cases, and safe permissions.",
    takeaway:
      "An agent needs clear permission boundaries and checks on its actions.",
  },
  {
    number: 22,
    phase: 4,
    category: "coding",
    tags: ["Python", "Agents", "Security"],
    title: "Build a Simple AI Agent",
    status: "tba",
    summary:
      "Create a constrained multi-step workflow with prepared tools or simulated tasks.",
    activity:
      "Build a constrained multi-step agent or workflow using safe prepared tools or simulated tasks. Keep actions within explicit permissions.",
    goal: "Observe planning and verification without deploying an uncontrolled autonomous web agent.",
    careerConnection:
      "AI and software engineers design reliable workflows around models and tools.",
  },
  {
    number: 23,
    phase: 4,
    category: "career",
    tags: ["Careers", "Ethics", "Automation"],
    title: "AI, Jobs, and Automation",
    status: "tba",
    summary: "Compare task automation, augmentation, and changes to work.",
    discussion:
      "Task automation versus whole-job automation; productivity; changing entry-level work; new roles; and economic trade-offs.",
    takeaway:
      "Compare plausible changes and uncertainty rather than claiming to predict every future job.",
  },
  {
    number: 24,
    phase: 5,
    category: "concept",
    tags: ["Reinforcement Learning", "Ethics"],
    title: "Reinforcement Learning",
    status: "tba",
    summary:
      "States, actions, rewards, policies, and exploration—with reward hacking in view.",
    activity:
      "Trace states, actions, rewards, policies, and exploration. Use reward hacking as a bridge into safety.",
    careerConnection: "Robotics, research, and optimization.",
  },
  {
    number: 25,
    phase: 5,
    category: "coding",
    tags: ["Python", "Reinforcement Learning"],
    title: "Code a Reinforcement Learning Agent",
    status: "tba",
    summary:
      "Change rewards or the environment in a small grid world and observe behaviour.",
    activity:
      "Code an agent in a small grid world or another understandable environment. Change the reward or environment and observe behaviour.",
    discussion:
      "Does a higher reward mean the agent achieved the intended goal?",
    careerConnection:
      "Reinforcement-learning experiments connect reward design with evaluation and control.",
  },
  {
    number: 26,
    phase: 5,
    category: "ethics",
    tags: ["Ethics", "Privacy", "Governance"],
    title: "AI Ethics — Who Should Control AI?",
    status: "tba",
    summary:
      "Discuss access, responsibility, privacy, transparency, and AI governance.",
    discussion:
      "Who should control model access? Who is responsible for failures? Compare privacy, surveillance, copyright, transparency, safety testing, and the roles of governments, companies, and open-source communities.",
    goal: "Compare multiple defensible positions using concrete cases.",
  },
  {
    number: 27,
    phase: 5,
    category: "career",
    tags: ["Careers", "Projects"],
    title: "AI Careers III — Build Something That Matters",
    status: "tba",
    summary:
      "Turn technical skills into projects with ownership, evaluation, and clear communication.",
    activity:
      "Explore personal AI projects, GitHub, documentation, demos, competitions, research exposure, internships later, and open-source contributions.",
    takeaway:
      "A strong project solves a real problem and demonstrates technical ownership, evaluation, iteration, and clear communication—not complexity alone.",
  },
  {
    number: 28,
    phase: 5,
    category: "showcase",
    tags: ["Projects", "Security", "Ethics"],
    title: "Final AI Build + Red-Team Challenge",
    status: "tba",
    summary:
      "Demonstrate projects and run controlled tests against each other’s systems.",
    activity:
      "Teams demonstrate their projects and run controlled tests against each other’s systems using agreed permissions and prepared or public data.",
    report:
      "What we built; how it works; one successful test; one failure; one attempted defence; and one remaining limitation.",
    highlight: "Year-end showcase",
  },
];
export const orderedMeetings = [...meetings].sort(
  (a, b) => a.number - b.number,
);
export const learningPath = [
  { title: "Introduction to artificial intelligence", meetingNumber: 1 },
  { title: "Testing an image classification model", meetingNumber: 1 },
  { title: "Improving and retraining an AI model", meetingNumber: 2 },
  { title: "Introduction to Python and machine learning", meetingNumber: 3 },
  { title: "Gradient descent", meetingNumber: 4 },
  { title: "Neural networks", meetingNumber: 5 },
  { title: "Building a neural network", meetingNumber: 6 },
  { title: "Deep learning and computer vision", meetingNumber: 8 },
].map((step) => ({
  ...step,
  status: meetings.find((m) => m.number === step.meetingNumber)!.status,
}));
export const completedMeetings = orderedMeetings.filter(
  (m) => m.status === "completed",
);
export const nextMeeting =
  orderedMeetings.find((m) => m.status === "current") ??
  orderedMeetings.find((m) => m.status !== "completed");
export const currentPhase = phases.find((p) => p.number === nextMeeting?.phase);
export const previousMeeting = completedMeetings[completedMeetings.length - 1];
export const followingMeeting =
  nextMeeting &&
  orderedMeetings.find(
    (m) => m.number > nextMeeting.number && m.status !== "completed",
  );
export const categoryTotals = Object.fromEntries(
  Object.keys(categories).map((category) => [
    category,
    meetings.filter((m) => m.category === category).length,
  ]),
) as Record<MeetingCategory, number>;
export const buildTotal = meetings.filter((m) =>
  ["coding", "project", "showcase"].includes(m.category),
).length;
export const progressPercent = Math.round(
  (completedMeetings.length / meetings.length) * 100,
);
// Interest filters also include explicit secondary tags, so cross-disciplinary sessions remain discoverable.
const interestTags: Partial<Record<MeetingCategory, string>> = {
  coding: "Python",
  career: "Careers",
  ethics: "Ethics",
  project: "Projects",
};
export function matchesFilter(meeting: Meeting, filter: RoadmapFilter) {
  return (
    filter === "all" ||
    meeting.category === filter ||
    meeting.tags.includes(interestTags[filter] ?? "")
  );
}
