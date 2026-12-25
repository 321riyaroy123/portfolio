// ============================================================================
// PORTFOLIO CONTENT — this is the ONLY file you should need to edit.
//
// Search for "TODO" to find every spot that still needs your input —
// mostly the [XX] metrics from your resume that weren't finalized yet,
// plus links (GitHub repos, live demos, resume PDF, paper DOI, etc).
// ============================================================================

export const profile = {
  name: "Riya Roy",
  // Shown as the accent phrase in the hero, e.g. "look twice."
  heroAccent: "look twice.",
  tagline: "B.Tech CSE (Honors in AIML) · Bengaluru",
  heroSubtitle:
    "I build systems across {{hl:computer vision}}, {{hl:generative AI}}, and full-stack ML products — real-time autonomous driving perception, RAG-powered applications, and multi-architecture medical imaging models that have to hold up outside a notebook.",
  resumeUrl: "", // TODO: link to hosted resume PDF
  email: "riyaroymct2018@gmail.com",
  github: "https://github.com/321riyaroy123",
  linkedin: "https://linkedin.com/in/riya-roy-446314296",
  location: "Bengaluru, India",
};

export const stats = [
  { number: "3.79", label: "GPA · B.Tech CSE (AIML)" },
  { number: "1st", label: "Author · IEEE ICVTTS 2025" },
  { number: "6", label: "Model Families Benchmarked" },
];

export const about = {
  paragraphs: [
    "Most models are graded on a leaderboard. Mine have had to steer a car, read an MRI scan, and hold a conversation grounded in someone's actual study material — so I care less about squeezing out another percentage point, and more about whether the thing holds up in production.",
    "I work across {{hl:computer vision}}, {{hl:generative AI and RAG pipelines}}, and full-stack ML delivery — from CNN-LSTM behavioral cloning on a Jetson to a retrieval-augmented STEM tutor live on Vercel to a from-scratch refactor of a 700-line Ceph dashboard into a proper layered backend.",
    "Lead researcher on an {{hl:IEEE ICVTTS 2025 publication}} on end-to-end imitation learning for autonomous driving. Also once turned four competing legacy sync servers into one data path, which I'm still weirdly proud of.",
  ],
  humanNote: {
    initials: "RR",
    text: "Outside of model training: I'm the person who'll spend an hour perfecting a UI animation nobody asked for.",
    signature: "still debugging, mostly happy about it",
  },
};

// ============================================================================
// EXPERIENCE — add/remove entries freely, the timeline renders however many
// items are in this array.
// ============================================================================
export const experience = [
  {
    role: "Software / AI Intern",
    org: "", // TODO: company name (marked "TBD" on resume)
    date: "Apr 2025 — Present",
    description:
      "Building AIKYA Spatial Center, a retail planogram intelligence dashboard with a live 3D isometric store map and an AI insights feed, plus a full-stack retail ops platform (React/Vite, FastAPI, PostgreSQL) unifying POS, admin analytics, and a sales-velocity-ranked planogram engine. Also led a full architectural refactor of AiKyaStor Control, a Ceph storage management dashboard, restructuring a 700+ line monolithic Flask app into a layered routes → services → core backend with zero API contract changes, and rebuilt the React frontend into reusable components and hooks.",
  },
  {
    role: "Intern, Centre of Excellence — E-Mobility",
    org: "CHRIST (Deemed to be University)",
    date: "May 2025 — Jun 2025",
    description:
      "Developed an end-to-end self-driving car system using imitation learning and computer vision for real-time autonomous navigation — a CNN-based behavioral cloning model trained on the Udacity simulator, integrated with YOLOv8 for obstacle and lane detection.",
  },
];

// ============================================================================
// PROJECTS
// liveUrl / githubUrl: leave as "" to auto-disable that button on the card.
// ============================================================================
export const projects = [
  {
    tag: "PYTORCH · UNET · TRANSFORMERS · DINOV2 · 3D CNN",
    title: "Dementia Detection from MRI Scans",
    description:
      "A multi-architecture research pipeline classifying Cognitively Normal vs. Alzheimer's Disease subjects from brain MRI, benchmarking six model families head to head — a UNet-style classifier on a ResNet-34 encoder, a 3D CNN with deformable convolutions, a CNN-LSTM with CBAM attention, a Swin Transformer with an FPN head, a ViT on a DINOv2 backbone, and a denoising autoencoder with contrastive loss. The ResNet-34/UNet baseline runs a 7-configuration preprocessing ablation (noise reduction, CLAHE contrast normalization, augmentation, and their combinations) with disk-cached tensors to eliminate redundant recomputation — the best configuration (denoising + contrast normalization combined) reached 70% accuracy and 0.744 AUROC on validation.",
    tech: ["PyTorch", "UNet", "Swin Transformer", "DINOv2", "3D CNN"],
    liveUrl: "",
    githubUrl: "", // TODO
  },
  {
    tag: "FASTAPI · REACT · MONGODB · RAG",
    title: "AI Tutor",
    description:
      "A full-stack agentic STEM tutoring platform combining Retrieval-Augmented Generation with step-by-step reasoning, live in production on Vercel. Includes JWT auth, persistent chat history, and a PDF ingestion pipeline so tutoring stays grounded in documents you actually supply — backed by a document-chunking retrieval pipeline and a modular routes/RAG/embeddings service structure.",
    tech: ["FastAPI", "React", "MongoDB", "RAG", "HuggingFace Transformers"],
    liveUrl: "https://ai-tutor-taupe-three.vercel.app", // TODO: Vercel deployment link
    githubUrl: "https://github.com/321riyaroy123/ai-tutor", // TODO
  },
  {
    tag: "ZERO-DCE · YOLO11 · PYTORCH",
    title: "Low-Light Image Restoration and Object Detection",
    description:
      "An end-to-end pipeline pairing Zero-DCE-based low-light restoration with YOLO11 object detection, built to improve downstream perception on degraded road scenes. Post-restoration detection hit 0.724 mAP@50 on lanes and 0.623 mAP@50 on cars, with inference around 3ms per image.",
    tech: ["Zero-DCE", "YOLO11", "PyTorch", "Computer Vision"],
    liveUrl: "",
    githubUrl: "https://github.com/321riyaroy123/loli-restoration", // TODO
  },
  {
    tag: "TENSORFLOW · CNN-LSTM · OPENCV",
    title: "End-to-End Autonomous Driving",
    description:
      "A behavioral-cloning self-driving pipeline predicting steering angles from 15-frame image sequences using a CNN + stacked-LSTM architecture, trained and deployed on the Udacity self-driving simulator. Reached a steering MAE of 0.2362 using a combined weighted Huber + smoothness loss to cut jerky steering, with Grad-CAM interpretability tooling and automated checkpointing. Published as lead researcher at IEEE ICVTTS 2025.",
    tech: ["TensorFlow", "CNN-LSTM", "OpenCV", "Grad-CAM"],
    liveUrl: "",
    githubUrl: "https://github.com/321riyaroy123/end-to-end-autonomous-driving", // TODO
  },
  {
    tag: "PYTHON · FLASK · REACT · IOT",
    title: "Smart Home Automation System",
    description:
      "An end-to-end smart home prototype bridging IoT hardware with AI-powered facial recognition for keyless entry, intelligent room automation, and real-time environmental monitoring, controlled through a full-stack web dashboard. Designed the system architecture and data flow between hardware and web layers, and built the core facial recognition pipeline — a custom-trained model for registered-user identification that triggers gate and buzzer hardware on authentication. Integrated a PIR motion sensor for occupancy-based fan automation and DHT sensors for real-time temperature/humidity logging, streaming live sensor data into the Flask backend and dashboard, backed by a SQLite access log recording every authentication event. The main engineering challenge was cutting latency between sensor events and dashboard updates.",
    tech: ["Python", "Flask", "React", "IoT", "Facial Recognition"],
    liveUrl: "",
    githubUrl: "https://github.com/gobwi/Smart-Home-System/tree/main",
  },
  {
    tag: "OPENCV · CLASSICAL COMPUTER VISION",
    title: "Lane and Obstacle Detection",
    description:
      "A lane detection system for static images and video streams built on classical computer vision — edge detection, Hough Transform, ROI masking — designed as an extensible foundation for driver-assistance applications.",
    tech: ["OpenCV", "Hough Transform", "Computer Vision"],
    liveUrl: "",
    githubUrl: "https://github.com/321riyaroy123/lane-detection", // TODO
  },
];

// ============================================================================
// SKILLS — grouped into categories, each rendered as its own card.
// ============================================================================
export const skills = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "ML / DL Frameworks",
    items: [
      "PyTorch",
      "TensorFlow / Keras",
      "HuggingFace Transformers",
      "scikit-learn",
    ],
  },
  {
    category: "Computer Vision",
    items: ["OpenCV", "YOLOv8 / YOLO11", "Zero-DCE", "Grad-CAM"],
  },
  {
    category: "Generative AI / LLMs",
    items: ["RAG Pipelines", "Prompt Engineering", "Agentic AI", "Vector Search"],
  },
  {
    category: "Full-Stack",
    items: ["React", "Vite", "FastAPI", "Flask", "MongoDB", "PostgreSQL"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git / GitHub", "Docker", "Vercel", "Ollama", "Figma"],
  },
];

// ============================================================================
// PUBLICATIONS
// ============================================================================
export const publications = [
  {
    tag: "IEEE ICVTTS 2025 · Lead Researcher",
    title:
      "End-to-End Imitation Learning for Autonomous Driving: Design and Implementation on a Custom Robotic Platform",
    description:
      "An end-to-end autonomous control pipeline on NVIDIA Jetson performing real-time video inference for steering prediction. Achieved a steering MAE of 0.2362 with full command logging and an automatic return-to-zero safety reset.",
    paperUrl: "https://doi.org/10.1109/ICVTTS67119.2025.11296487",
  },
];
