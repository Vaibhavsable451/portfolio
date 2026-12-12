import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiPlay, FiX, FiCpu, FiVolume2, FiVolumeX, FiDownload } from 'react-icons/fi';
import { useState, useEffect, useRef } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  highlights?: string[];
  image?: string;
  images?: string[];
  poster?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  frontendUrl?: string;
  backendUrl?: string;
  architectureImage?: string;
}

const Projects = () => {
  const [isClient, setIsClient] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [selectedArchImage, setSelectedArchImage] = useState<string | null>(null);
  const [speakingProjectId, setSpeakingProjectId] = useState<number | null>(null);

  const handleSpeakProject = (project: Project) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speakingProjectId === project.id) {
      window.speechSynthesis.cancel();
      setSpeakingProjectId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const speechText = `Project: ${project.title}. ${project.description}. Built using technologies including ${project.technologies.slice(0, 6).join(", ")}.`;
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = 1.0;

    utterance.onstart = () => setSpeakingProjectId(project.id);
    utterance.onend = () => setSpeakingProjectId(null);
    utterance.onerror = () => setSpeakingProjectId(null);

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    setIsClient(true);
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  useEffect(() => {
    if (showVideo && selectedVideo) {
      // Safety timer to clear loading spinner after 2.5 seconds max
      const timer = setTimeout(() => {
        setIsVideoLoading(false);
      }, 2500);

      if (modalVideoRef.current) {
        const video = modalVideoRef.current;
        video.muted = false;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              setIsVideoLoading(false);
            })
            .catch(() => {
              video.muted = true;
              video.play()
                .then(() => {
                  setIsPlaying(true);
                  setIsVideoLoading(false);
                })
                .catch((err) => {
                  console.log("Muted autoplay also prevented:", err);
                  setIsVideoLoading(false);
                });
            });
        }
      }
      return () => clearTimeout(timer);
    }
  }, [showVideo, selectedVideo]);

  const handleVideoToggle = (videoUrl?: string) => {
    if (videoUrl) {
      setSelectedVideo(videoUrl);
      setShowVideo(true);
      setIsVideoLoading(true);
      setIsPlaying(false);
    } else {
      if (modalVideoRef.current) {
        modalVideoRef.current.pause();
        modalVideoRef.current.currentTime = 0;
      }
      setSelectedVideo(null);
      setShowVideo(false);
      setIsVideoLoading(false);
      setIsPlaying(false);
    }
    document.body.style.overflow = videoUrl ? 'hidden' : 'auto';
  };
  const projects: Project[] = [
    {
  id: 1,

  title: 'AegisAI — Enterprise AI Governance Agent',

  description:
    'Enterprise AI governance agent built with Microsoft Foundry and Microsoft Azure. Uses Azure AI Search, MCP, Agentic RAG, and GPT-5-mini to retrieve grounded answers from enterprise policies and documents. Supports Chat + Voice interactions with security-aware access control through Azure IAM. Designed to reduce hallucinations and provide policy-grounded, enterprise-ready AI assistance.',

  image: '/Foundryagent.mp4',

  poster: '/aegisai.png',

  technologies: [
    'Microsoft Azure',
    'Microsoft Foundry',
    'Azure AI Search',
    'Azure Storage Account',
    'Azure IAM',
    'MCP',
    'GPT-5-mini',
    'Agentic RAG',
    'Enterprise Governance',
    'Grounded AI',
    'Chat + Voice',
    'AI Security'
  ],

  githubUrl: 'https://github.com/Vaibhavsable451/AegisAI-Enterprise-AI-Governance-Agent.git'
},
    {
      id: 2,
    
      title: 'RAG Assistant — Groq + LangChain + MCP + AI Governance',
    
      description: 'Enterprise RAG application built with Groq, LangChain, FAISS, Streamlit, MCP, Presidio, Pytest, GitHub Actions, and Azure App Service. Features governed RAG retrieval, PII redaction, moderation, JSONL audit logging, MCP tool interoperability, automated testing, and CI/CD deployment to Microsoft Azure. Designed to extend a traditional RAG pipeline with security, governance, interoperability, testing, and cloud deployment.',
    
      image: '/azure.mp4',
    
      poster: '/azure1.png',
    
      technologies: [
        'Python',
        'Groq',
        'LangChain',
        'Streamlit',
        'FAISS',
        'Sentence Transformers',
        'Presidio',
        'MCP',
        'Pytest',
        'GitHub Actions',
        'Azure App Service',
        'AI Governance',
        'RAG'
      ],
    
      
      githubUrl: 'https://github.com/Vaibhavsable451/RAG-Assistant-Enterprise-RAG-with-LangChain-MCP.git',
      liveUrl: 'https://neuraguard-g8fccxd4fmeafbgm.westus3-01.azurewebsites.net/',
    },
    {
  id: 3,

  title: 'Autonomous Enterprise Decision Intelligence Agent',

  description: 'An AI-powered autonomous enterprise decision intelligence platform that transforms business data into actionable insights using multi-agent orchestration, LangGraph workflows, and Retrieval-Augmented Generation (RAG). Enables intelligent planning, data analysis, predictive ML modeling, semantic retrieval, contextual reasoning, and automated decision reporting with human-in-the-loop capabilities.',

  image: '/Deep.mp4',

  poster: '/Deep1.png',

  technologies: [
    'Python',
    'FastAPI',
    'Streamlit',
    'LangChain',
    'LangGraph',
    'Agentic AI',
    'Multi-Agent Systems',
    'MCP',
    'RAG',
    'Hybrid Search',
    'Pinecone',
    'ChromaDB',
    'Groq LLM',
    'Google Gemini',
    'OpenAI',
    'Scikit-learn',
    'AutoML',
    'Predictive Analytics',
    'Decision Intelligence',
    'Human-in-the-Loop',
    'MLflow',
    'Data Analytics',
    'Enterprise AI'
  ],

  githubUrl: 'https://github.com/Vaibhavsable451/Autonomous-Enterprise-Decision-Intelligence-Agent',

  liveUrl: 'https://autonomous-enterprise-decision-intelligence-agent-2z6zy5r3lauw.streamlit.app/',

 
},
    {
      id: 4,
    
      title: 'NeuraGuard — Enterprise Agentic AI Control & Governance Platform',
    
      description: 'Enterprise Agentic AI control and governance platform built with FastAPI, Streamlit, LangChain, LangGraph, Pinecone, Groq, and GitHub Actions. Features 11 RAG strategies, 8 LangGraph agents, AI governance, automated red-teaming, observability, AI FinOps, incident self-healing, and human-in-the-loop approval workflows. Designed as a production-oriented platform for securing, evaluating, monitoring, and controlling agentic AI systems.',
    
      image: '/incidents.mp4',
    
      poster: '/incidents1.png',
    
      technologies: [
        'Python',
        'FastAPI',
        'Streamlit',
        'LangChain',
        'LangGraph',
        'Pinecone',
        'Groq',
        'RAG',
        'AI Governance',
        'Red Teaming',
        'AI FinOps',
        'Observability',
        'Human-in-the-Loop',
        'AWS EC2',
        'GitHub Actions',
        'Agentic AI'
      ],
    
      githubUrl: 'https://github.com/Vaibhavsable451/NeuraGuard-Enterprise-Agentic-AI-Control-Governance-Platform.git'
    },
    {
  id: 5,
  title: 'AegisAI — Enterprise AI Governance & Agentic RAG Platform',

  description:
    'Enterprise-grade Agentic AI governance and RAG platform built with FastAPI, LangGraph, LangChain, Groq, Pinecone, MySQL, Docker, Kubernetes, GitHub Actions, AWS EC2, and MLflow. Features multi-agent query routing, semantic document retrieval, PII redaction, prompt-injection detection, policy enforcement, hallucination detection, explainable risk scoring, JWT/RBAC authentication, observability, MLOps tracking, and production-ready CI/CD deployment. Designed with specialized Router, Retrieval, Compliance, Risk, and Response agents for secure and governed AI query processing.',

  image: '/Governce.mp4',

  poster: '/Governce.png',

  technologies: [
    'Python',
    'FastAPI',
    'LangGraph',
    'LangChain',
    'Groq Llama 3',
    'Pinecone',
    'Sentence Transformers',
    'MySQL',
    'SQLAlchemy',
    'Presidio',
    'MLflow',
    'Docker',
    'Kubernetes',
    'GitHub Actions',
    'AWS EC2',
    'JWT Authentication',
    'RBAC',
    'Agentic AI',
    'RAG',
    'AI Governance',
    'Prompt Injection Detection',
    'PII Redaction',
    'Risk Scoring',
    'MLOps'
  ],

  githubUrl:
    'https://github.com/Vaibhavsable451/AegisAI-Enterprise-AI-Governance-Agentic-RAG-Platform.git',

  architectureImage: '/aegis_ai_architecture.png'
},
 {
      id: 6,
      title: 'AI Customer Support Agent Platform',
      description: 'Enterprise-grade multi-agent customer support platform built with FastAPI, LangGraph, Groq, Pinecone, PostgreSQL, Kubernetes, and MLflow. Features intelligent query routing, RAG-powered support agents, automated ticket handling, confidence-based escalation, JWT authentication, observability, MLOps tracking, and production-ready CI/CD deployment. Designed using a scalable Agentic AI architecture with Router, Knowledge, Support, Billing, and Escalation agents.',
      image: '/customer-support-platform.mp4',
      poster: '/customer-support-platform.png',
      technologies: [
        'Python',
        'FastAPI',
        'LangGraph',
        'LangChain',
        'Groq Llama 3',
        'Pinecone',
        'PostgreSQL',
        'SQLAlchemy',
        'MLflow',
        'Docker',
        'Kubernetes',
        'GitHub Actions',
        'Prometheus',
        'Grafana',
        'JWT Authentication',
        'Agentic AI',
        'RAG',
        'MLOps'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/AI-Customer-Support-Command-Center',
      architectureImage: '/customer_support_architecture.png'
    },
    {
      id: 7,
      title: 'Multi-Agent AI Research System',
      description: 'A multi-agent AI system that automates end-to-end research workflows using LangChain and Groq LLMs with search, extraction, generation, and evaluation capabilities.',
      image: '/streamlit.png',
      technologies: [
        'Python',
        'LangChain',
        'Groq LLM',
        'Streamlit',
        'BeautifulSoup',
        'Requests',
        'Agentic AI',
        'LLMs'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/Multi-Agent-AI-Research-System.git',
      liveUrl: 'https://multi-agent-ai-research-systemgit-iwmmnrqhttqezs2zxdhtuz.streamlit.app/',
      architectureImage: '/multi_agent_research_architecture.png'
    },
    {
  id: 8,
  title: 'ML Sentinel — Autonomous ML Intelligence Platform',
  description:
    'An autonomous ML intelligence platform for customer churn prediction with data quality profiling, model benchmarking, drift detection, explainability, fairness analysis, model risk governance, automated retraining, and human approval gates.',
  image: '/Works.mp4',
  poster: '/Works1.png',
  
  technologies: [
    'Python',
    'Scikit-learn',
    'FastAPI',
    'Streamlit',
    'Machine Learning',
    'Model Governance',
    'Drift Detection',
    'Explainable AI',
    'Fairness',
    'SageMaker',
    'AWS'
  ],
  githubUrl:
    'https://github.com/Vaibhavsable451/ML-Sentinel-Autonomous-ML-Intelligence-Platform',
  liveUrl:
    'http://3.208.162.120:8501/'
},
    {
      id: 9,
  title: 'AI House Price Prediction System',
  description: 'An end-to-end Machine Learning application that predicts house prices using supervised learning. Built with Python, Scikit-learn, and Streamlit, featuring data preprocessing, model comparison, EDA visualizations, real-time predictions, and downloadable prediction reports.',
  image: '/MLPROJECT.mp4',
  poster: '/MLPROJECT.png',
  
  technologies: [
    'Python',
    'Pandas',
    'NumPy',
    'Scikit-learn',
    'Random Forest',
    'Regression',
    'EDA',
    'Streamlit',
    'Plotly',
    'Joblib',
    'Machine Learning',
    'Data Visualization',
    'Jupyter Notebook'
  ],

  githubUrl: 'https://github.com/Vaibhavsable451/ai-house-price-prediction.git',
  liveUrl: 'https://ai-house-price-predictiongit-kmgbklloflzpqobtfj2pkz.streamlit.app/'
},
    {
      id: 10,
  title: 'Agentic ATS Resume Generator',
  description: 'An AI-powered multi-agent resume generation system that creates ATS-optimized resumes tailored to any job description using LangGraph, RAG with Pinecone, and Groq LLM. Features a self-correcting feedback loop for improved ATS scores and grounded content generation.', 
  image: '/ats-resume.mp4',
  poster: '/ats-resume.png',
  technologies: [
    'Python',
    'LangGraph',
    'LangChain',
    'Groq LLM',
    'FastAPI',
    'Streamlit',
    'Pinecone',
    'RAG',
    'ReportLab',
    'Agentic AI',
    'Vector Database',
    'REST API'
  ],
  githubUrl: 'https://github.com/Vaibhavsable451/Agentic-ATS-Resume-Generator',
  
},
    {
      id: 11,
  title: 'AI Sales Intelligence Agent (29-Node Multi-Agent System)',
  description:
    'A 29-node Multi-Agent AI Sales Intelligence Agent built with n8n that automates website analysis, company research, AI-powered pain point detection, personalized sales email generation, HTML report creation, lead tracking, and real-time Slack notifications. The system integrates Groq LLaMA 3.3, SerpAPI, Gmail API, Google Sheets API, and Slack API to deliver an end-to-end AI sales automation workflow.',

  image: '/sales-ai-agent.mp4',
  poster: '/sales-ai-agent.png',

  technologies: [
    'n8n',
    'Groq LLaMA 3.3 70B',
    'SerpAPI',
    'HTML5',
    'CSS3',
    'JavaScript (ES6)',
    'Gmail API',
    'Google Sheets API',
    'Slack API',
    'REST API',
    'Netlify',
    'Multi-Agent AI'
  ],

  githubUrl: 'https://github.com/Vaibhavsable451/AI-Sales-Intelligence-Agent',

  liveUrl: 'https://resdasales.netlify.app/'
},
    {
      id: 12,
      title: 'Agentic AI YouTube Summarizer (Multi-Agent System)',
      description: 'An Agentic AI-powered application that transforms YouTube videos into structured learning content. The system automatically extracts transcripts, analyzes key topics, generates concise and detailed summaries, and creates notes, Q&A, and quizzes using a multi-agent architecture powered by Groq LLaMA 3.3 70B and LangChain.',
      image: '/youtube-summarizer.mp4',
      poster: '/youtube-summarizer.png',
      technologies: [
        'Python',
        'Streamlit',
        'Groq LLaMA 3.3 70B',
        'LangChain',
        'YouTube Transcript API',
        'Multi-Agent Systems',
        'Generative AI'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/Agentic-AI-YouTube-Summarizer-Multi-Agent-System-',
      architectureImage: '/youtube_summarizer_architecture.png'
    },
    

    {
      id: 13,
      title: 'ResumeForgeAI – Multi-Agent ATS Resume Builder',
      description: 'An AI-powered multi-agent resume generation platform that creates ATS-optimized resumes tailored to specific job descriptions. The system analyzes job descriptions, GitHub profiles, portfolio websites, and existing resumes to generate recruiter-friendly resumes, ATS score reports, keyword optimization suggestions, and downloadable PDF resumes using Groq LLMs and a multi-agent workflow.',
      image: '/resumeforgeai.mp4',
      poster: '/resumeforgeai.png',
      technologies: [
        'Python',
        'Streamlit',
        'Groq API',
        'Llama Models',
        'Agentic AI',
        'Multi-Agent Systems',
        'ATS Optimization',
        'GitHub API',
        'BeautifulSoup',
        'ReportLab',
        'PDF Generation',
        'Resume Analysis'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/ResumeForgeAI-Multi-Agent-ATS-Resume-Builder-',
      liveUrl: 'https://resumeforgeai-multi-agent-ats-resume-builder-git-2wyenfbbf3uef.streamlit.app/'
    },
    {
      id: 14,
      title: 'Q&A AI Agent with RAG using n8n',
      description: 'A no-code AI-powered Question & Answer system built using n8n, Google Gemini, Pinecone, and Google Drive. The platform implements Retrieval-Augmented Generation (RAG) to ingest documents, generate embeddings, perform semantic search, and provide context-aware answers through an intelligent AI chatbot with conversational memory.',
      image: '/qa-rag-agent.mp4',
      poster: '/qa-rag-agent.png',
      technologies: [
        'n8n',
        'Google Gemini',
        'Pinecone',
        'RAG',
        'Vector Embeddings',
        'Google Drive',
        'AI Agents',
        'Semantic Search',
        'No-Code Automation'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/Q-A-AI-Agent-with-RAG-using-n8n-'
    },
    {
      id: 15,
      title: 'Multi-Agent AI Sales & Support System',
      description: 'An AI-powered customer engagement platform that intelligently routes customer conversations to specialized Sales and Support AI agents. Built using a Supervisor Agent architecture, the system analyzes user intent, performs smart routing, and generates real-time responses for sales inquiries, technical support, refund requests, and customer assistance workflows.',
      image: '/sales-support-agent.mp4',
      poster: '/sales-support-agent.png',
      technologies: [
        'n8n',
        'Groq',
        'Llama 3.3 70B',
        'AI Agents',
        'Multi-Agent Systems',
        'REST APIs',
        'Webhooks',
        'Customer Support Automation',
        'Sales Automation',
        'Agentic AI'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/multi_agent_sales_support',
      liveUrl: 'https://agentfd.netlify.app/',
    },
    {
      id: 16,
      title: 'Cricket Multi-Agent Factory (Supervisor + 6 AI Agents)',
      description: 'Built a production-style Multi-Agent Cricket Intelligence Platform featuring a Supervisor Agent and six specialized AI agents: SCORE-X (live scores), STATX (player statistics), CHRONOS (fixtures & schedules), PULSE (cricket news), TACTIX (match analysis & predictions), and ARCHIVE (historical records). Integrated Groq Llama 3.3 70B, SerpAPI web search grounding, validation layers, and hallucination reduction mechanisms to deliver accurate, real-time cricket insights through an intelligent agent orchestration workflow.',
      image: '/cricket-multi-agent.mp4',
      poster: '/cricket-multi-agent.png',
      technologies: [
        'n8n',
        'Groq',
        'Llama 3.3 70B',
        'SerpAPI',
        'Agentic AI',
        'Multi-Agent Architecture',
        'Supervisor Agent',
        'Prompt Engineering',
        'Tool Calling',
        'Workflow Automation',
        'Hallucination Reduction',
        'JavaScript'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/Cricket-Multi-Agent-Factory-Supervisor-6-Agents---Groq-v2'
    },
    {
      id: 17,
      title: 'Multivendor ecommerce platform',
      description: 'A full-stack e-commerce platform with multi-role support (Admin, Seller, User) featuring JWT authentication, OTP verification, and responsive MUI/Tailwind design. Includes AI chatbot support and integrates Stripe/Razorpay payments.',
      image: '/muti vendor ecommerce platform.png',
      technologies: ['Spring Boot', 'React', 'TypeScript', 'Redux Toolkit', 'MySQL', 'JWT', 'Tailwind CSS', 'MUI', 'Formik', 'Axios', 'Stripe', 'Razorpay', 'Gemini API'],
      githubUrl: 'https://github.com/Vaibhavsable451/Ecommerce_multivendor.git',
      liveUrl: 'https://ecommerce-multivendor-1.onrender.com/',
      frontendUrl: 'https://ecommerce-multivendor-yu62.onrender.com/',
      backendUrl: 'https://ecommerce-multivendor-yu62.onrender.com/',
    },
    {
      id: 18,
      title: 'Employee Management System',
      description: 'A full-stack Employee Management System built to efficiently manage employee records using complete CRUD operations. The application enables administrators to create, view, update, and delete employee details through a clean and responsive user interface. The frontend is deployed on Vercel and the backend is on Render, following modern cloud deployment practices with secure REST API communication.',
      image: '/employee.png',
      technologies: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST API', 'Postman', 'AI Assistant'],
      githubUrl: 'https://github.com/Vaibhavsable451/Employee-Management-System.git',
      frontendUrl: 'https://employee-management-system-blond-eight.vercel.app/',
      backendUrl: 'https://employee-management-system-1-dg6r.onrender.com/',
      liveUrl: 'https://employee-management-system-blond-eight.vercel.app/'
    },
    {
      id: 19,
      title: 'AI Resume Match & Job Recommender',
      description: 'A full-stack AI-powered Resume Match & Job Recommender platform that analyzes resumes against job descriptions using Spring AI and Groq LLaMA 3 to generate ATS scores, match percentages, skill gap insights, and personalized improvement suggestions. The system supports intelligent resume parsing (PDF/DOC), job requirement extraction, and automatic cover letter generation through a modern glassmorphism dashboard interface. The frontend is deployed on Vercel and the backend on Render, following secure REST API-based cloud deployment practices.',
      image: '/resume-analyzer.mp4',
      poster: '/resume-analyzer.png',
      technologies: ['Java', 'Spring Boot', 'Spring AI', 'React', 'TypeScript', 'MySQL', 'Groq LLaMA 3', 'REST API', 'Tailwind CSS', 'JWT', 'Postman'],
      githubUrl: 'https://github.com/Vaibhavsable451/Resume-Anlayzer.git',
      liveUrl: 'https://resume-anlayzer.onrender.com/'
    },
    
    {
      id: 20,
      title: 'AI-Powered Fitness App',
      description: 'A full-stack AI-driven fitness application built with Spring Boot microservices, Kafka, Keycloak, and React. Features include user activity tracking, AI-powered recommendations, event-driven communication, and secure OAuth2 authentication.',
      image: '/fitness-app.png',
      technologies: ['Java', 'Spring Boot', 'Kafka', 'Keycloak', 'OAuth2', 'React', 'MongoDB', 'MySQL'],
      githubUrl: 'https://github.com/Vaibhavsable451/AI-Powered-Fitness-App-With-Spring-Boot-Microservices'
    },
    {
      id: 21,
      title: 'VibeCode Animated AI Website',
      description: 'A cinematic AI-powered animated portfolio website built using Next.js with modern scroll-based storytelling techniques and Google Gemini-powered content workflows. The project demonstrates how AI-assisted design tools like Gemini, Google Whisk image generation, and Google Flow can be leveraged to create high-conversion brand identity websites featuring smooth scroll animations, interactive motion sections, and performance-optimized landing-page architecture. The site is deployed on Vercel with responsive UI and production-ready frontend engineering practices.',
      image: '/Coffee.mp4',
      poster: '/Coffee.png',
      technologies: [
        'Next.js',
        'JavaScript',
        'CSS',
        'Gemini AI',
        'Google Whisk',
        'Google Flow',
        'Scroll Animation UI',
        'Vercel Deployment'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/vibecodeAnimated-Website.git',
      liveUrl: 'https://vibecode-animated-website.vercel.app/'
    },
    {
      id: 22,
      title: 'Prompt-Driven AI Chatbot Agent',

      description: 'Developed an AI chatbot agent using a prompt-driven workflow that converts user input into structured responses through an automated pipeline (input → AI processing → UI rendering). The system demonstrates how modern AI tools can generate multi-step application behavior with minimal manual coding while maintaining real-time interaction and clean interface output.',

      highlights: [
        'Single prompt-based workflow design',
        'AI pipeline: Input → Processing → Render',
        'Auto-generated UI + response handling',
        'Real-time interaction system',
        'Deployed on Google Opal '
      ],

      technologies: [

        'LLM API Integration',
        'AI Workflow Builder (Google Opal)',
        'Prompt-Driven Agent Design'
      ],

      image: '/PEN.mp4',
      poster: '/PEN.png',

      liveUrl: 'https://opal.google/app/1rh-gUMSzigdlN1cU8cNBUsm3q-ePb7BO'
    },
    {
      id: 23,
      title: 'KairoAI Chatbot',
      description: 'KairoAI Chatbot is a fast, intelligent AI-powered chatbot that delivers real-time, accurate responses using modern AI APIs. It supports secure OTP-based authentication, multimodal inputs (text + image), and voice-enabled replies, all within a sleek and responsive UI. Both the frontend and backend are deployed on Vercel.',
      image: '/ai.png',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'Groq API'],
      githubUrl: 'https://github.com/Vaibhavsable451/Ai-Chatbot.git',
      frontendUrl: 'https://pl-tawny-one.vercel.app/',
      backendUrl: 'https://pl-tawny-one.vercel.app/',
      liveUrl: 'https://pl-tawny-one.vercel.app/'
    },

    {
      id: 24,
      title: '3D Portfolio Website',
      description: 'Developed an interactive personal portfolio website with 3D-inspired visuals, responsive design, smooth animations, and modern UI to showcase projects and skills.',
      image: '/portfolio2.mp4',
      poster: '/portfolio2.png',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      githubUrl: 'https://github.com/Vaibhavsable451/3d-Portfolio-Website.git',
      liveUrl: 'https://3d-portfolio-website-kappa-kohl.vercel.app/'

    },
    {
      id: 25,
      title: 'AI Recruitment Email Intelligence Agent',
      description: 'AI Recruitment Email Intelligence Agent is an automated workflow that fetches company emails from Gmail, classifies recruitment responses such as interview, selection, rejection, and offer emails using Groq LLM APIs, logs structured results into Google Sheets, and sends real-time alerts. Built using n8n workflow automation and LLM-powered classification, this system eliminates manual email tracking and improves job application management efficiency.',
      image: '/rdf.mp4',
      poster: '/rdf.png',
      technologies: [
        'n8n',
        'Groq LLM API',
        'Gmail API',
        'Google Sheets API',
        'Workflow Automation',
        'AI Email Classification',
        'Google Cloud'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/AI-Recruitment-Email-Intelligence-Agent.git',

    },

    {
      id: 26,
      title: 'Tech Release Monitoring Agent – Java & React (Groq AI + n8n)',
      description: 'Tech Release Email Agent – Java & React (Groq AI + n8n) is an intelligent automation system that fetches the latest release information for Java and React from public APIs, processes and merges the data inside n8n, uses Groq LLM to generate concise technical summaries, and sends a formatted email notification through Gmail. The workflow is designed to help developers stay updated with important technology releases without manually checking changelogs and release pages.',
      image: '/JavaTechRelease.mp4',
      poster: '/JavaTech.png',
      technologies: [
        'n8n',
        'Groq LLM API',
        'Gmail API',
        'GitHub API',
        'Workflow Automation',
        'JavaScript',
        'Google Cloud',
        'AI Summarization'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/Tech-Release-Email-Agent-Java-React-Groq-AI-n8n-.git',

    },

    {
      id: 27,
      title: 'JOB FINDER AI AGENT',
      description: 'Job Finder AI Agent is an end-to-end AI-powered job automation system that intelligently searches LinkedIn jobs, evaluates them against a candidate’s resume using LLMs, generates personalized cover letters, and sends real-time Telegram alerts — eliminating manual job searching and repetitive applications. Built using n8n workflow automation, Groq LLM APIs, Google Sheets, and Telegram Bot integration, this system acts as a fully automated AI job discovery engine.',
      image: '/JobFinderAiAgent.mp4',
      poster: '/JobFinderAi.png',
      technologies: ['n8n', 'Groq LLM', 'AI Agent', 'Google Sheets', 'Telegram Bot', 'Google Cloud', 'Automation'],
      githubUrl: 'https://github.com/Vaibhavsable451/Job-Finder-AI-Agent.git',

    },
    {
      id: 28,
      title: "Spring AI Chatbot",
      description: "Built an AI chatbot application using Spring Boot, Spring AI, React.js, and Groq-powered LLMs to enable intelligent conversational responses through a modern web interface. Implemented frontend-backend integration, REST API communication, markdown and code response rendering, and a clean chat UI with conversation history support. Both the frontend and backend are deployed on Render.",
      image: "/pari.png",
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "Groq API",
        "LLM",
        "spring ai"
      ],
      githubUrl: "https://github.com/Vaibhavsable451/Spring-AI-Build-Generative-AI-application-.git",
      frontendUrl: 'https://spring-ai-build-generative-ai-application-g4x4.onrender.com/',
      backendUrl: 'https://spring-ai-build-generative-ai-application-g4x4.onrender.com/',
      liveUrl: 'https://aibuisl.vercel.app/'
    },
    {
      id: 29,
      title: 'Job Mail AI Tracker',
      description: 'Job Mail AI Tracker is an n8n-powered automation workflow that automatically scans Gmail, uses Groq LLM to intelligently classify job emails as Rejection or Applied, labels them in Gmail, and logs every result to Google Sheets — building a real-time rejection and application tracker with zero manual effort.',
      image: '/ds.mp4',
      poster: '/ds.png',
      technologies: ['n8n', 'Groq LLM', 'Gmail API', 'Google Sheets', 'AI Classifier', 'Automation', 'Google Cloud'],


    },
    {
      id: 30,
      title: 'Job Finder AI Agent',
      description: 'Job Finder AI Agent is an n8n-powered end-to-end job automation system that scrapes live job listings via HTTP Request, filters the top 10 matches, merges them with your Google Docs resume, uses Groq LLM and Google Gemini to evaluate fit, generates personalized cover letter emails — and automatically sends them directly to hiring managers via Gmail with zero manual effort.',
      image: '/fddd.mp4',
      poster: '/fddd.png',
      technologies: ['n8n', 'Groq LLM', 'Google Gemini', 'Gmail API', 'Google Docs', 'Apify', 'Automation', 'Google Cloud'],


    }, {
      id: 31,
      title: "Multi-AI Chatbot Agent Platform (Gemini + Groq + OpenRouter)",
      description: "A production-ready multi-LLM chatbot web application that integrates Gemini, Groq, and OpenRouter using n8n workflow orchestration and webhook-based communication. The system intelligently routes prompts across multiple AI providers and returns structured responses to a modern glassmorphism chat interface.",
      image: "/Chatbot.mp4",
      poster: '/Chatbot.png',
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "n8n Workflow Automation",
        "Webhook API",
        "Google Gemini",
        "Groq LLM",
        "OpenRouter",
        "Prompt Routing",
        "Multi-Agent Architecture"
      ],
      githubUrl: "https://github.com/Vaibhavsable451/Chatbot.git",
      frontendUrl: 'https://chatbot-nine-phi-24.vercel.app/',
      liveUrl: 'https://chatbot-nine-phi-24.vercel.app/'
    },


  {
      id: 32,
      title: "JARVIS – Real-Time AI Personal Assistant",
      description: "A real-time AI personal assistant built with Python capable of executing system commands, answering queries, automating keyboard and mouse actions, managing files, and storing persistent memory. Designed with a modular architecture for extensibility and real-world automation use cases.",
      image: "/jarvis-ai.png",
      technologies: [
        "Python",
        "AsyncIO",
        "OpenAI API",
        "Gemini API",
        "Windows Automation",
        "Keyboard Automation",
        "Mouse Automation",
        "JSON Storage"
      ],
      githubUrl: "https://github.com/Vaibhavsable451/Advanced-Real-Time-AI-Personal-Assistant.git"
    },

    {
      id: 33,
  title: 'Dual AI Chat',
  description:
    'A multi-model AI chat application that enables users to compare responses from Groq Llama 3.3 70B, Google Gemini 2.5 Flash, and OpenRouter GPT-4o mini side-by-side in real time.',
  image: '/dual-ai-chat.mp4',
     poster: '/dual-ai-chat.png',
  technologies: [
    'Groq',
    'Google Gemini',
    'OpenRouter',
    'Llama 3.3 70B',
    'Gemini 2.5 Flash',
    'GPT-4o mini',
    'React',
    'AI APIs',
    'LLMs'
  ],

  liveUrl: 'https://twin-chat-guide.lovable.app/chat/fa050b7e-136e-43c4-9e66-6d353f45f213'
    },
    {
      id: 34,
      title: 'COVID-19 Data Analysis Using Python',
      description: 'Data analysis and exploratory data analysis project developed during the Data Science Internship at IStudio. Analyzed COVID-19 data using Python, Pandas, NumPy, Matplotlib, and Seaborn to identify trends and derive insights across continents. Performed data cleaning, missing-value handling, duplicate removal, date-time processing, filtering, aggregation, feature engineering, and statistical analysis. Created visualizations including histograms, scatter plots, pair plots, and bar charts, and exported processed data for further analysis.',
      image: '/covid_analysis.png',
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Seaborn',
        'Data Analysis',
        'Exploratory Data Analysis',
        'Data Cleaning',
        'Feature Engineering',
        'Data Visualization',
        'Statistical Analysis'
      ],
      githubUrl: 'https://github.com/Vaibhavsable451/Project-Internship'
    },
    {
      id: 35,
  title: "TalentFlow AI – Multi-Agent Recruitment Automation System",
  description:
    "An end-to-end multi-agent AI recruitment automation platform built with n8n that streamlines the hiring workflow from resume and job description analysis to ATS scoring, semantic candidate search, and automated recruiter email generation. The system orchestrates multiple AI agents using Google Gemini, Groq, OpenRouter fallback routing, Pinecone vector search, and Gmail API to deliver an explainable, production-oriented recruitment pipeline.",
  image: "/talentflow-ai.mp4",
  poster: "/talentflow-ai.png",
  technologies: [
    "n8n Workflow Automation",
    "Google Gemini",
    "Groq LLM",
    "OpenRouter",
    "Pinecone Vector Database",
    "Webhook API",
    "JavaScript",
    "AI Agents",
    "Multi-Agent Architecture",
    "Prompt Engineering",
    "ATS Scoring",
    "Semantic Search",
    "Gmail API",
    "REST APIs"
  ],
  githubUrl: "https://github.com/Vaibhavsable451/TalentFlow-AI.git",
  
},
{
      id: 36,
  title: "AI Data Science & LLM Studio",
  description:
    "AI Data Science & LLM Studio is an end-to-end AI engineering platform built with Python and Streamlit that integrates the complete machine learning workflow into a single application. It enables data preprocessing, exploratory data analysis (EDA), feature engineering, machine learning model training and evaluation, deep learning with PyTorch, Retrieval-Augmented Generation (RAG) using LangChain and Pinecone, and a multi-LLM chatbot supporting Google Gemini, Groq, and OpenRouter. The project demonstrates a production-oriented AI workflow from raw data processing to intelligent conversational AI within one interactive platform.",
  image: "/ml.mp4",
  poster: "/ml.png",
  technologies: [
    "Python",
    "Streamlit",
    "Scikit-learn",
    "PyTorch",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Plotly",
    "LangChain",
    "Pinecone",
    "Google Gemini",
    "Groq",
    "OpenRouter",
    "Machine Learning",
    "Deep Learning",
    "Retrieval-Augmented Generation (RAG)",
    "Vector Database",
    "Prompt Engineering",
    "LLMs"
  ],
  githubUrl: "https://github.com/Vaibhavsable451/AI-Data-Science-LLM-Studio",
  frontendUrl: "https://ai-data-science-llm-studio-7eppgxdehbjgwd3gewgtgr.streamlit.app/",
  liveUrl: "https://ai-data-science-llm-studio-7eppgxdehbjgwd3gewgtgr.streamlit.app/"
},
{
      id: 37,

  title: "Veylix — AI-Powered Code Editor",

  description:
    "Veylix is an AI-native code editor designed to bring agentic AI directly into the software development workflow. Built with React, Monaco Editor, FastAPI, WebSockets, LangChain, LangGraph, MCP, and RAG, it enables developers to understand codebases, retrieve relevant context, generate and modify code, execute Python, analyze errors, interact with project files, and iterate through an intelligent development workflow. The platform supports multiple AI providers including Groq, Google Gemini, and OpenRouter, along with real-time AI streaming, Copilot-style ghost text, codebase search, linting, Git integration, code diffing, an integrated terminal, and AI-powered developer tools.",

  image: "/CODEWAS.mp4",

  poster: "/CODEWAS.png",

  technologies: [
    "React",
    "Monaco Editor",
    "FastAPI",
    "Python",
    "WebSockets",
    "LangChain",
    "LangGraph",
    "MCP",
    "RAG",
    "FAISS",
    "Sentence Transformers",
    "Groq",
    "Google Gemini",
    "OpenRouter",
    "AI Agents",
    "LLMs",
    "Code Execution",
    "Real-Time AI Streaming",
    "Git Integration"
  ],

  githubUrl:
    "https://github.com/Vaibhavsable451/Ai-Code-Editor",

  frontendUrl:
    "https://ai-code-editor-frontend.onrender.com/",

  liveUrl:
    "https://ai-code-editor-frontend.onrender.com/"
},
{
      id: 38,
  title: "AI Finance Assistant Agent",
  description:
    "AI Finance Assistant Agent is an intelligent personal finance automation system built with n8n, Groq, Google Sheets, Gmail, and a custom HTML/CSS/JavaScript chat interface. Users can naturally log expenses and income, analyze spending patterns, view transaction totals and category insights, and receive automated email confirmations and finance summaries. The AI agent uses Groq for reasoning and tool calling, while n8n orchestrates the workflow between the chat interface, Google Sheets transaction ledger, and Gmail. The project demonstrates practical agentic AI, workflow automation, tool calling, session-based conversations, and real-world financial data management.",
  image: "/Transaction.mp4",
  poster: "/Transaction.png",
  technologies: [
    "HTML",
    "CSS",
    "JavaScript",
    "n8n",
    "Groq",
    "Qwen",
    "Google Sheets",
    "Gmail",
    "AI Agent",
    "Tool Calling",
    "Workflow Automation",
    "Webhook",
    "Chat Memory",
    "Prompt Engineering",
    "Personal Finance",
    "Agentic AI"
  ],
  githubUrl: "https://github.com/Vaibhavsable451/FinPassbookAI.git",
  frontendUrl: "https://fin-passbook-ai.vercel.app/",
  liveUrl: "https://fin-passbook-ai.vercel.app/"
},
{
      id: 39,
  title: "Resume Intelligence & ATS Optimizer",
  description:
    "Resume Intelligence & ATS Optimizer is an AI-powered resume analysis platform built with HTML, CSS, Vanilla JavaScript, Python, and the Groq API. It evaluates resumes against job descriptions, generates ATS scores with detailed subscores, identifies skill gaps, rewrites resume bullet points using the STAR methodology, and provides job match recommendations. The platform also includes resume parsing, an offline heuristic fallback, OTP-based access verification, and a production-ready Vercel deployment. The project demonstrates practical Generative AI integration, prompt engineering, resume intelligence, API integration, frontend engineering, and AI-powered career automation.",
  image: "/ResumeIntelligence.mp4",
  poster: "/ResumeIntelligence.png",
  technologies: [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "Groq API",
    "Llama",
    "Qwen",
    "Resume Parsing",
    "ATS Optimization",
    "Prompt Engineering",
    "AI Career Assistant",
    "Skill Gap Analysis",
    "STAR Methodology",
    "REST API",
    "OTP Authentication",
    "Vercel"
  ],
  githubUrl: "https://github.com/Vaibhavsable451/Resume-Intelligence-ATS-Optimizer.git",
  frontendUrl: "https://resume-intelligence-ats-optimizer-zeta.vercel.app/",
  liveUrl: "https://resume-intelligence-ats-optimizer-zeta.vercel.app/"
},


  ];

  // ── Generate & download full projects PDF ──
  const generatePDF = () => {
    const win = window.open('', '_blank');
    if (!win) return;

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Vaibhav Sable — Projects Portfolio</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #fff; color: #1a1a2e; padding: 32px; }
    h1 { font-size: 28px; text-align: center; color: #1e3a8a; margin-bottom: 4px; }
    .subtitle { text-align: center; color: #64748b; font-size: 13px; margin-bottom: 32px; }
    .divider { height: 3px; background: linear-gradient(90deg,#3b82f6,#8b5cf6); border-radius: 9px; margin-bottom: 32px; }
    .project { border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px 24px; margin-bottom: 24px; page-break-inside: avoid; }
    .project-num { font-size: 11px; color: #94a3b8; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 4px; }
    .project-title { font-size: 17px; font-weight: 800; color: #1e3a8a; margin-bottom: 8px; }
    .project-desc { font-size: 12.5px; color: #374151; line-height: 1.7; margin-bottom: 12px; }
    .tech-wrap { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
    .tech-tag { background: #dbeafe; color: #1d4ed8; border-radius: 999px; padding: 2px 10px; font-size: 11px; font-weight: 600; }
    .links { display: flex; gap: 12px; flex-wrap: wrap; font-size: 12px; }
    .links a { color: #2563eb; text-decoration: none; font-weight: 600; }
    .links a:hover { text-decoration: underline; }
    .badge { display: inline-block; background:#f0fdf4; color:#16a34a; border: 1px solid #bbf7d0; border-radius:6px; padding:1px 8px; font-size:11px; font-weight:700; }
    @media print {
      body { padding: 16px; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <h1>🚀 Vaibhav Sable — Full Project Portfolio</h1>
  <p class="subtitle">${projects.length} Projects · AI Engineering · Full Stack · Cloud · Automation</p>
  <div class="divider"></div>
  <div class="no-print" style="text-align:center;margin-bottom:24px">
    <button onclick="window.print()" style="background:#1e3a8a;color:#fff;border:none;padding:10px 28px;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer">⬇ Save as PDF</button>
  </div>
  ${projects.map((p, i) => `
  <div class="project">
    <div class="project-num">Project ${String(i + 1).padStart(2, '0')}</div>
    <div class="project-title">${p.title}</div>
    <div class="project-desc">${p.description}</div>
    <div class="tech-wrap">${p.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
    <div class="links">
      ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank">⌥ GitHub</a>` : ''}
      ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank">🔗 Live Demo</a>` : ''}
      ${p.architectureImage ? `<span class="badge">Architecture Diagram</span>` : ''}
    </div>
  </div>`).join('')}
</body>
</html>`;

    win.document.write(html);
    win.document.close();
    setTimeout(() => win.print(), 600);
  };

  return (
    <section id="projects" className="py-20 bg-gray-950 overflow-hidden relative">
      {/* Background blobs for 3D depth feel */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] translate-y-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={isClient ? { opacity: 0, y: 20 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
            Here are some of the projects I&apos;ve worked on. Each project showcases different skills and technologies.
          </p>
          {/* Download PDF options */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/Vaibhav_Sable_Portfolio_Knowledge_Base.pdf"
              download="Vaibhav_Sable_Projects_Portfolio.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-500/50 cursor-pointer text-sm"
            >
              <FiDownload className="w-4 h-4" />
              Download PDF File ({projects.length} Projects)
            </a>
            <button
              onClick={generatePDF}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-xl shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 cursor-pointer text-sm"
            >
              <FiExternalLink className="w-4 h-4" />
              Print / Export Live PDF
            </button>
          </div>
        </motion.div>
        <div className="space-y-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col w-full ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-4 md:gap-10 items-center`}
            >
              <motion.div
                className="w-full lg:w-1/2 relative overflow-hidden rounded-2xl shadow-2xl group mx-auto max-w-2xl border border-white/10 backdrop-blur-md bg-white/5 transform-gpu transition-all duration-500 hover:scale-[1.02] hover:border-blue-500/50 hover:shadow-blue-500/20 cursor-pointer"
                whileHover={{ y: -5 }}
                onClick={() => project.image?.toLowerCase().endsWith('.mp4') && handleVideoToggle(project.image)}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-gray-900/40">
                  {project.images ? (
                    <div className="relative w-full h-full">
                      {project.images.map((img, idx) => (
                        <div
                          key={idx}
                          className={`absolute inset-0 transition-opacity duration-500 ${idx === 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                        >
                          <Image
                            src={img}
                            alt={`${project.title} ${idx + 1}`}
                            fill
                            style={{ objectFit: 'cover' }}
                            className="transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      {isClient && project.image?.toLowerCase().endsWith('.mp4') ? (
                        <div className="relative w-full h-full">
                          <video
                            className="w-full h-full object-cover"
                            src={project.image}
                            poster={project.poster || '/ai.png'}
                            autoPlay
                            muted
                            loop
                            playsInline
                          />
                        </div>
                      ) : (
                        <Image
                          src={project.image || ''}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          style={{ objectFit: project.title.includes('Customer Support') ? 'contain' : 'cover' }}
                          className={`transition-transform duration-500 group-hover:scale-105 ${project.image?.toLowerCase().endsWith('.mp4') ? 'cursor-pointer' : ''}`}
                          priority={index < 2}
                        />
                      )}
                      {project.image?.toLowerCase().endsWith('.mp4') && (
                        <div
                          className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleVideoToggle(project.image);
                          }}
                        >
                          <div className="p-4 bg-blue-600/90 rounded-full shadow-lg transform group-hover:scale-110 transition-transform">
                            <FiPlay className="w-8 h-8 text-white ml-0.5" />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end pointer-events-none">
                    <div className="p-6 w-full">
                      <div className="flex justify-end space-x-4 pointer-events-auto">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-blue-400 transform hover:scale-125 transition-all shadow-lg"
                          >
                            <FiGithub size={24} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-blue-400 transform hover:scale-125 transition-all shadow-lg"
                          >
                            <FiExternalLink size={24} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="lg:w-1/2">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-6">
                  {project.description}
                </p>
                {project.highlights && (
                  <ul className="mb-6 space-y-2">
                    {project.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="text-gray-400 text-sm flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-900 text-blue-200 text-sm font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 items-center">
                  {project.image?.toLowerCase().endsWith('.mp4') && (
                    <button
                      onClick={() => handleVideoToggle(project.image)}
                      className="flex items-center justify-center px-4 py-2.5 h-10 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors font-medium whitespace-nowrap shadow-[0_0_15px_rgba(37,99,235,0.4)] cursor-pointer"
                    >
                      <FiPlay className="mr-2" /> Watch Demo Video
                    </button>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center px-4 py-2.5 h-10 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-gray-900 transition-colors font-medium whitespace-nowrap"
                    >
                      <FiExternalLink className="mr-2" /> Live Demo
                    </a>
                  )}
                  {project.backendUrl && (
                    <span
                      className="flex items-center justify-center px-4 py-2.5 h-10 rounded-lg bg-green-600/20 text-green-400 border border-green-600/50 font-medium whitespace-nowrap cursor-default shadow-[0_0_15px_rgba(34,197,94,0.1)]"
                    >
                      Backend ({project.title.includes('Sales Intelligence') ? 'Vercel' : 'Render'})
                    </span>
                  )}
                  {project.frontendUrl && (
                    <span
                      className="flex items-center justify-center px-4 py-2.5 h-10 rounded-lg bg-purple-600/20 text-purple-400 border border-purple-600/50 font-medium whitespace-nowrap cursor-default shadow-[0_0_15px_rgba(168,85,247,0.1)]"
                    >
                      Frontend ({project.title.includes('House Price') || project.title.includes('Sales Intelligence') ? 'Vercel' : 'Render'})
                    </span>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center px-4 py-2.5 h-10 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors whitespace-nowrap"
                    >
                      <FiGithub className="mr-2" /> View Code
                    </a>
                  )}
                  {project.architectureImage && (
                    <button
                      onClick={() => setSelectedArchImage(project.architectureImage!)}
                      className="group relative flex items-center justify-center gap-2 px-4 py-2.5 h-10 rounded-lg font-bold text-sm whitespace-nowrap overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                      style={{
                        background: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 60%, #dc2626 100%)',
                        boxShadow: '0 0 18px rgba(239,68,68,0.45)'
                      }}
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-700 -skew-x-12" />
                      <FiCpu className="relative z-10 text-white" size={16} />
                      <span className="relative z-10 text-white tracking-wide">Architecture Diagram</span>
                    </button>
                  )}
                  <button
                    onClick={() => handleSpeakProject(project)}
                    className={`flex items-center justify-center px-4 py-2.5 h-10 rounded-lg text-xs font-bold transition-all whitespace-nowrap border ${
                      speakingProjectId === project.id
                        ? "bg-purple-600 text-white border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)] animate-pulse"
                        : "bg-purple-950/60 text-purple-300 border-purple-500/40 hover:bg-purple-600/30"
                    }`}
                  >
                    {speakingProjectId === project.id ? (
                      <>
                        <FiVolumeX className="mr-1.5" size={14} /> Stop AI Voice
                      </>
                    ) : (
                      <>
                        <FiVolume2 className="mr-1.5 text-purple-400" size={14} /> AI Voice Narrator
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Modal */}
        {showVideo && selectedVideo && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 md:p-6 backdrop-blur-md"
            onClick={() => handleVideoToggle()}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-30 bg-gray-800/80 p-2.5 rounded-full cursor-pointer shadow-lg hover:bg-gray-700"
              onClick={(e) => {
                e.stopPropagation();
                handleVideoToggle();
              }}
            >
              <FiX className="w-8 h-8" />
            </button>
            <div
              className="w-full max-w-5xl md:max-w-6xl relative overflow-hidden rounded-2xl shadow-2xl bg-black border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              {/* Loading Spinner for large video files */}
              {isVideoLoading && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-gray-950/80 backdrop-blur-sm pointer-events-none">
                  <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-gray-200 text-sm font-medium tracking-wide">Loading Video Demo...</p>
                </div>
              )}

              <video
                ref={modalVideoRef}
                src={encodeURI(selectedVideo)}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="w-full max-h-[85vh] aspect-video object-contain bg-black rounded-2xl"
                key={selectedVideo}
                onLoadedData={() => setIsVideoLoading(false)}
                onLoadedMetadata={() => setIsVideoLoading(false)}
                onCanPlay={() => setIsVideoLoading(false)}
                onWaiting={() => setIsVideoLoading(true)}
                onPlay={() => {
                  setIsPlaying(true);
                  setIsVideoLoading(false);
                }}
                onPause={() => setIsPlaying(false)}
                onError={() => {
                  console.error("Video error or failed to load:", selectedVideo);
                  setIsVideoLoading(false);
                }}
              />

              {/* Click to Play Overlay if paused */}
              {!isPlaying && !isVideoLoading && (
                <div
                  className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 cursor-pointer"
                  onClick={() => {
                    if (modalVideoRef.current) {
                      modalVideoRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
                    }
                  }}
                >
                  <div className="flex items-center gap-3 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold shadow-2xl transform hover:scale-105 transition-all">
                    <FiPlay size={24} />
                    <span>Play Video</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Architecture Diagram Modal */}
        {selectedArchImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedArchImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedArchImage(null);
              }}
            >
              <FiX className="w-8 h-8" />
            </button>
            <div className="w-full max-w-5xl" onClick={e => e.stopPropagation()}>
              <p className="text-center text-amber-400 font-bold text-lg mb-4 tracking-wider uppercase">System Architecture Diagram</p>
              <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
                <Image
                  src={selectedArchImage}
                  alt="Architecture Diagram"
                  fill
                  className="object-contain rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
