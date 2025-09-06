/* script.js
   - Generates 15 categories × 50 full-stack project entries
   - Renders them as cards with Objective, Key Features, Technology Used, Expected Outcome
   - Provides category switching, search, print, and "show all" toggle
*/

const CATEGORIES = [
  { key:'mern', name:'MERN Stack', tech:['MongoDB','Express','React','Node.js'] ,
    titles:[
      'Real-Time Chat App','E-Commerce Marketplace','Social Feed with Realtime','Project Management Dashboard','Multi-tenant SaaS App',
      'Headless CMS','Video Streaming Portal','Role-Based Admin Panel','Discussion Forum','Job Board Platform'
    ],
    features:[
      'Auth & roles','Realtime updates','File uploads & CDN','Payment integration','Admin analytics',
      'Search & filters','Notifications','Websocket scaling','Background jobs','Deployment CI/CD'
    ]
  },
  { key:'django', name:'Django Full Stack', tech:['Django','PostgreSQL','Redis','Bootstrap'],
    titles:[
      'Online Learning Platform','Hospital Management System','Property Rental Portal','Inventory & Billing System','Subscription SaaS',
      'News Publishing Platform','Event Booking System','CRM for SMBs','Job Portal with Profiles','Survey & Polling App'
    ],
    features:[
      'User profiles','Permission groups','REST APIs','Admin dashboards','Reports & exports',
      'Email workflows','Scheduling & cron','Attachment handling','Role-based access','PDF generation'
    ]
  },
  { key:'nextjs', name:'Next.js + Node', tech:['Next.js','Node.js','Vercel','Prisma'],
    titles:[
      'Server-side Rendered Blog','E-Commerce (SSR/SSG)','Hybrid SaaS Dashboard','Portfolio Builder','Static Site CMS',
      'Product Landing + Checkout','Analytics Dashboard','Multilingual Site','Checkout + Subscriptions','Image-heavy Gallery'
    ],
    features:[
      'SSR/SSG for SEO','Incremental static regen','Edge functions','API routes','Auth + sessions',
      'Image optimization','i18n','Preview mode','Stripe/Payment','Deploy pipelines'
    ]
  },
  { key:'spring', name:'Spring Boot Full Stack', tech:['Spring Boot','MySQL','Thymeleaf','Kafka'],
    titles:[
      'Banking Transaction System','Loan Management','Enterprise Resource Planner','Inventory Microservices','Payment Gateway Adapter',
      'Employee Portal','Billing & Reconciliation','Risk Engine','Accounting Dashboard','Order Management'
    ],
    features:[
      'Transactions & ACID','Batch jobs','Audit logs','Integration tests','Message queues',
      'Security & roles','Reporting','Sagas for distributed tx','Monitoring','Cache layers'
    ]
  },
  { key:'flask', name:'Flask Full Stack', tech:['Flask','SQLAlchemy','Jinja2','Postgres'],
    titles:[
      'API-first Microblog','Lightweight CRM','Simple LMS','Image Annotation Tool','Analytics Collector',
      'Task Runner Dashboard','Docs Generator','URL Shortener Platform','Notification Service','Event Tracker'
    ],
    features:[
      'REST APIs','JWT auth','Admin UI','Background workers','Rate limiting',
      'File uploads','Webhooks','Logging','Health checks','Test suites'
    ]
  },
  { key:'rails', name:'Ruby on Rails', tech:['Rails','PostgreSQL','Redis','Sidekiq'],
    titles:[
      'Marketplace Platform','Membership Site','Donation & Fundraising','Event Ticketing','Content Subscription',
      'Booking & Reservations','Multi-vendor Store','Customer Support Portal','Onboarding Flow','SaaS Billing'
    ],
    features:[
      'ActiveRecord modeling','Background jobs','Payment integration','Email templates','Admin tools',
      'Policies & roles','Caching','Search integration','Attachments','Localization'
    ]
  },
  { key:'dotnet', name:'.NET Full Stack', tech:['ASP.NET Core','SQL Server','Entity Framework','Azure'],
    titles:[
      'Enterprise HR System','Procurement Portal','Ticketing System','Inventory & Purchase','Document Management',
      'Audit & Compliance','Reporting Engine','Workflow Automation','Asset Tracking','Customer Portal'
    ],
    features:[
      'Role-based auth','API versioning','Background services','Scheduler','Logging & tracing',
      'File storage','Permission levels','Localization','Integrations','Unit/integration tests'
    ]
  },
  { key:'phpvue', name:'PHP + Vue', tech:['PHP','Laravel','Vue.js','MySQL'],
    titles:[
      'E-Learning Platform','Restaurant Ordering','Appointment Booking','Micro SaaS','Property Listing',
      'Shopify-like Store','Knowledge Base','Loyalty Program','Affiliate System','Marketing Automation'
    ],
    features:[
      'Blade/Vue components','API & SPA','Admin panel','Queues','Media management',
      'Role management','Payment flows','Search','Notifications','Analytics'
    ]
  },
  { key:'graphql', name:'GraphQL Full Stack', tech:['Apollo','GraphQL','Node.js','Postgres'],
    titles:[
      'Unified API Gateway','Schema-driven CMS','Realtime GraphQL Subscriptions','GraphQL BFF for Mobile','Federated Services',
      'Analytics Graph','Permissions Graph','Content Graph','Product Graph','Recommendation Graph'
    ],
    features:[
      'Schema stitching','Subscriptions','Batching & caching','Auth & directives','Pagination',
      'Persisted queries','Rate limiting','Error handling','Playground','Monitoring'
    ]
  },
  { key:'firebase', name:'Firebase + React', tech:['Firebase Auth','Firestore','React','Cloud Functions'],
    titles:[
      'Realtime Collaboration Tool','Chat + Presence','Instant Polling App','Auth-first App','Serverless Blog',
      'Push-heavy App','Docs Editor','Social Feed','Realtime Dashboard','Image Editor'
    ],
    features:[
      'Firestore rules','Auth + providers','Cloud Functions','Storage','Realtime listeners',
      'Hosting','Messaging','Offline-first','Security rules','Analytics'
    ]
  },
  { key:'svelte', name:'Svelte Full Stack', tech:['Svelte','SvelteKit','Node','Prisma'],
    titles:[
      'Fast Landing Generator','SSR E-Commerce','Realtime Svelte App','Portfolio CMS','Micro-SaaS',
      'Static + Dynamic Hybrid','Admin Panel','Image-heavy Site','Blog Platform','Docs Platform'
    ],
    features:[
      'SSR/CSR mix','Fast hydration','API routes','Auth','Edge deploys',
      'Image transforms','Caching','Search','Preview','Forms & validation'
    ]
  },
  { key:'micro', name:'Microservices', tech:['Docker','Kubernetes','gRPC','Kafka'],
    titles:[
      'Service Mesh Example','Order & Payment Sagas','Inventory Service','User Profile Service','Notification Microservice',
      'Search Microservice','Billing Microservice','Auth Service','Audit Service','Reporting Service'
    ],
    features:[
      'Service discovery','Health checks','Circuit breakers','Tracing','Async events',
      'CI/CD','Autoscaling','Config management','Secrets','Observability'
    ]
  },
  { key:'serverless', name:'Serverless Apps', tech:['AWS Lambda','API Gateway','DynamoDB','CDK'],
    titles:[
      'Serverless API','Image Processing Pipeline','Event-driven ETL','Webhook Receiver','Scheduled Jobs',
      'Auth via Cognito','Realtime via WebSockets','Forms Processor','Chatbot backend','Micro-billing'
    ],
    features:[
      'Cold-start handling','Idempotent handlers','Retries & DLQ','IAM roles','Infrastructure as code',
      'Monitoring','Secrets manager','Observability','Cost optimizations','Security'
    ]
  },
  { key:'ai', name:'AI Integrated Apps', tech:['Python','FastAPI','Vector DB','React'],
    titles:[
      'Document Q&A (RAG)','Auto-tagging Media','Image Moderation','Transcription Service','AI Chatbot',
      'Recommendation Engine','Personalized Feed','Auto-summarizer','Labeling Tool','ML Ops Pipeline'
    ],
    features:[
      'Embeddings','Model orchestration','Batch & stream jobs','GPU workers','Prompt/version control',
      'Caching','Rate limits','Evaluation jobs','Human-in-loop','Logging'
    ]
  },
  { key:'blockchain', name:'Blockchain Full Stack', tech:['Ethereum','Web3.js','Solidity','Node'],
    titles:[
      'NFT Marketplace','DAO Voting Platform','On-chain Identity','Token Swap Interface','Supply-chain Provenance',
      'Crowdfunding dApp','Escrow Service','Lending Protocol UI','On-chain Escrow','Blockchain Explorer'
    ],
    features:[
      'Smart contracts','Wallet integration','Gas optimizations','Event listeners','Off-chain indexing',
      'Metadata storage','Security audits','Multisig','Oracles','Signature verification'
    ]
  }
];

/* generate 50 projects per category by rotating title seeds & feature seeds */
function generateProjectsFor(cat){
  const list = [];
  for(let i=1;i<=50;i++){
    const titleSeed = cat.titles[(i-1) % cat.titles.length];
    const title = `${i}. ${titleSeed}`;
    const objective = `Build a production-ready full-stack ${cat.name.toLowerCase()} application focused on scalability, reliability and user experience, implementing ${titleSeed.toLowerCase()} as the core feature.`;
    const features = [];
    // pick 5 feature seeds rotating (avoid duplicates seen in same card)
    for(let f=0; f<5; f++){
      features.push(cat.features ? cat.features[(i+f) % cat.features.length] : cat.features);
    }
    // if category doesn't have features array above, use provided cat.features? (we used features key name in some entries)
    // fallback: use the titles array as feature seeds
    if(features.every(Boolean) === false){
      features.length = 0;
      for(let f=0; f<5; f++) features.push(cat.titles[(i+f) % cat.titles.length]);
    }
    const tech = (cat.tech || []).join(', ');
    const outcome = `A deployable application with tests, CI/CD pipeline, documentation, and demo data — suitable for a portfolio or client proof-of-concept.`;
    list.push({id:`${cat.key}-${i}`, title, objective, features, tech, outcome});
  }
  return list;
}

/* Prepare data map with generated projects */
const DATA = {};
CATEGORIES.forEach(c=>{
  // some category entries used key 'features' vs 'featureSeeds'; normalize:
  if(!c.features && c.featureSeeds) c.features = c.featureSeeds;
  DATA[c.key] = {...c, projects: generateProjectsFor(c)};
});

/* --- DOM references --- */
const categoriesEl = document.getElementById('categories');
const grid = document.getElementById('grid');
const catTitle = document.getElementById('catTitle');
const search = document.getElementById('search');
const countEl = document.getElementById('count');
const printBtn = document.getElementById('printBtn');
const showAllBtn = document.getElementById('showAllBtn');
document.getElementById('year').textContent = new Date().getFullYear();

/* --- render category buttons --- */
let active = CATEGORIES[0].key;
function renderCategoryList(){
  categoriesEl.innerHTML = '';
  CATEGORIES.forEach(cat=>{
    const b = document.createElement('button');
    b.className = 'catbtn' + (cat.key === active ? ' active' : '');
    b.textContent = cat.name;
    b.onclick = ()=>{ active = cat.key; document.querySelectorAll('.catbtn').forEach(x=>x.classList.remove('active')); b.classList.add('active'); search.value=''; renderProjects(); window.scrollTo({top:0, behavior:'smooth'}); };
    categoriesEl.appendChild(b);
  });
}

/* --- create project card element --- */
function cardFor(p){
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <h3>${escape(p.title)}</h3>
    <div class="muted">Objective:</div>
    <p>${escape(p.objective)}</p>
    <div class="muted">Key Features:</div>
    <ul class="klist">${p.features.map(f=>`<li>${escape(f)}</li>`).join('')}</ul>
    <div class="divider"></div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px">
      <div>
        <div class="muted">Technology Used</div>
        <div>${escape(p.tech)}</div>
      </div>
      <div class="pill">ID: ${escape(p.id)}</div>
    </div>
    <div class="muted" style="margin-top:8px">Expected Outcome:</div>
    <p>${escape(p.outcome)}</p>
  `;
  return el;
}

/* --- render projects for active category or all --- */
function renderProjects(showAll=false){
  const cat = DATA[active];
  catTitle.style.display = 'block';
  catTitle.textContent = cat.name;
  const q = search.value.trim().toLowerCase();
  let items = showAll ? Object.values(DATA).flatMap(c=>c.projects) : cat.projects;
  if(q){
    items = items.filter(p => ([p.title, p.objective, p.tech, ...p.features].join(' ').toLowerCase().includes(q)));
  }
  grid.innerHTML = '';
  items.forEach(p=> grid.appendChild(cardFor(p)));
  countEl.textContent = `${items.length} shown`;
}

/* --- helpers --- */
function escape(s){ return String(s || '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#039;"}[m])); }

/* --- events --- */
search.addEventListener('input', ()=> renderProjects());
printBtn.addEventListener('click', ()=> window.print());
showAllBtn.addEventListener('click', ()=>{
  if(showAllBtn.dataset.showing === 'all'){ showAllBtn.dataset.showing=''; showAllBtn.textContent='All'; renderProjects(false); }
  else { showAllBtn.dataset.showing='all'; showAllBtn.textContent='Category'; renderProjects(true); }
});

/* keyboard arrows to change categories for convenience */
document.addEventListener('keydown', e=>{
  const idx = CATEGORIES.findIndex(c=>c.key===active);
  if(e.key === 'ArrowDown' || e.key === 'ArrowRight'){ const next = CATEGORIES[(idx+1)%CATEGORIES.length]; document.querySelectorAll('.catbtn')[ (idx+1)%CATEGORIES.length ].click(); }
  if(e.key === 'ArrowUp' || e.key === 'ArrowLeft'){ const prev = CATEGORIES[(idx-1+CATEGORIES.length)%CATEGORIES.length]; document.querySelectorAll('.catbtn')[ (idx-1+CATEGORIES.length)%CATEGORIES.length ].click(); }
});

/* --- init --- */
renderCategoryList();
renderProjects();

