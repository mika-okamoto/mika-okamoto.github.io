// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "My publications, listed in reverse chronological order. † denotes equal contribution.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "news-excited-to-be-joining-two-sigma-investments-as-a-software-engineering-intern-on-modeling-insights-this-summer-2025",
          title: 'Excited to be joining Two Sigma Investments as a Software Engineering Intern on...',
          description: "",
          section: "News",},{id: "news-trust-by-design-skill-profiles-for-transparent-cost-aware-llm-routing-bella-accepted-as-a-poster-at-mlsys-yps-2025",
          title: 'Trust by Design: Skill Profiles for Transparent, Cost-Aware LLM Routing (BELLA) accepted as...',
          description: "",
          section: "News",},{id: "news-flame-holistic-finance-language-model-evaluation-accepted-to-acl-findings-2025",
          title: 'FLaME (Holistic Finance Language Model Evaluation) accepted to ACL Findings 2025!',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-to-the-human-centered-explainable-ai-hcxai-2026-workshop-at-chi-explainable-model-routing-for-agentic-workflows-and-counterfactual-explanations-for-agentic-workflows-as-spotlight-presentations",
          title: 'Two papers accepted to the Human-Centered Explainable AI (HCXAI) 2026 workshop at CHI:...',
          description: "",
          section: "News",},{id: "news-where-does-social-reasoning-come-from-capability-provenance-in-language-models-accepted-to-conference-on-language-modeling-colm-2026-this-was-a-collaboration-between-mark-riedl-s-lab-and-eleuther-ai-on-tracing-social-reasoning-capabilities-in-llms-to-specific-pretraining-data-sources-using-gradient-based-attribution",
          title: 'Where Does Social Reasoning Come From? Capability Provenance in Language Models accepted to...',
          description: "",
          section: "News",},{id: "news-why-do-ai-agents-break-rules-how-framing-context-and-social-signals-shape-compliance-accepted-to-aies-2026-aaai-acm-conference-on-ai-ethics-and-society",
          title: 'Why Do AI Agents Break Rules? How Framing, Context, and Social Signals Shape...',
          description: "",
          section: "News",},{id: "news-new-preprint-pact-can-enterprise-ai-assistants-be-trusted-under-pressure-a-novel-benchmark-testing-whether-ai-assistants-follow-enterprise-rules-and-regulations-despite-pressures-check-out-the-website-paper-and-code",
          title: 'New preprint: PACT: Can Enterprise AI Assistants Be Trusted Under Pressure? A novel...',
          description: "",
          section: "News",},{id: "news-agent-memory-is-a-surface-for-endogenous-authorization-laundering-led-by-tommaso-cerruti-through-eleutherai-soar-2026-which-i-mentored-was-accepted-as-an-oral-at-the-neurips-2026-workshop-who-verifies-the-agents-toward-reliable-agent-development",
          title: 'Agent Memory Is a Surface for Endogenous Authorization Laundering, led by Tommaso Cerruti...',
          description: "",
          section: "News",},{id: "news-two-new-benchmarks-i-contributed-tasks-to-are-out-both-testing-whether-ai-agents-can-do-ai-research-and-improve-themselves-rsi-bench-from-scale-labs-launch-post-and-rsi-exam-1-0-paper",
          title: 'Two new benchmarks I contributed tasks to are out, both testing whether AI...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%69%6B%61%68%6F%6B%61%6D%6F%74%6F@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/mika-okamoto", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/mokamoto", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/mikahokamoto", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=rcmk3uwAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
