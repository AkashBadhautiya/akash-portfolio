export const projects = [
  {
    id: 'rlhf', category: 'LLM Alignment · Reinforcement Learning', title: 'RLHF for LLM Alignment', period: 'Aug 2025 – Present', icon: 'brain',
    description: 'Built an end-to-end SFT, reward modeling and PPO pipeline to align GPT-2 with human preferences using PEFT/LoRA, Stanford Alpaca and Anthropic HH-RLHF.',
    metrics: [{ value: '72%', label: 'Preference win rate' }, { value: '18%', label: 'Lower perplexity' }],
    tags: ['PyTorch', 'TRL', 'PPO', 'PEFT / LoRA'],
    url: 'https://github.com/AkashBadhautiya/Reinforcement-Learning-Based-Fine-Tuning-of-Large-Language-Model-'
  },
  {
    id: 'agents', category: 'Agentic AI · Retrieval Augmented Generation', title: 'Multi-Agent Conversational AI', period: 'Jan – Feb 2025', icon: 'workflow',
    description: 'Designed a LangGraph-based system with structured routing, external tools, FAISS retrieval, thread-aware memory and real-time streaming.',
    metrics: [{ value: '4+', label: 'Integrated tools' }, { value: 'Top-4', label: 'Document retrieval' }],
    tags: ['LangGraph', 'LangChain', 'FAISS', 'MCP'],
    url: 'https://github.com/AkashBadhautiya/Lang-Graph'
  },
  {
    id: 'gnn', category: 'Graph Machine Learning · Recommendation', title: 'Academic Paper Recommendation', period: 'May – Jul 2025', icon: 'network',
    description: 'Used graph convolutional networks to learn 128-dimensional paper embeddings from citation networks; ranked papers using cosine similarity with configurable filters.',
    metrics: [{ value: '128D', label: 'Paper embeddings' }, { value: 'Top-5', label: 'Recommendations' }],
    tags: ['PyTorch Geometric', 'GCN', 'NetworkX', 'Streamlit'],
    url: 'https://github.com/AkashBadhautiya/AI-powered-academic-paper-recommendation-system-using-Graph-Neural-Networks-GNN-'
  },
  {
    id: 'nlp', category: 'NLP · Misinformation Detection', title: 'Social Media Misinformation Detection', icon: 'shield',
    description: 'Compared classical machine-learning baselines with BERT-based text classification on the Constraint@AAAI-2021 dataset.',
    metrics: [{ value: '97%', label: 'Accuracy' }, { value: '0.975', label: 'F1 score' }],
    tags: ['NLP', 'BERT', 'Hugging Face', 'scikit-learn'],
    url: 'https://github.com/AkashBadhautiya/Social-Media-Misinformation-Classification-using-Classical-ML-and-BERT-'
  }
];
