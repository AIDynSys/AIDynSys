// Projects, research areas and people. Add done:true to a project to list it under Completed. Edit text here; the pages rebuild themselves.
window.PROJECTS = [
  { id:'competition', done:true, title:'Information Competition Simulator', sponsor:'ARLIS, DoD', logos:['ARLIS'],
    short:'A digital twin for how information spreads and opinions form in networks.',
    text:['Examining the dynamics of information dissemination and the formation of opinions within networks holds significant importance. The overarching goal of this project is to construct a versatile and authentic simulator (i.e., a “digital twin”), designed to comprehend the propagation of information in dynamic environments. The project integrates theories of multi-agent systems and dynamic planning with knowledge graphs to build an interpretable and dynamic information environment.'],
    team:['Michael Huhns, UofSC','Vignesh Narayanan, UofSC','Biplav Srivastava, UofSC'],
    pubs:['On generalized planning for controlling','Towards effective planning strategies','Expressive and flexible simulation','Information competition simulator','Modeling and steering multi-dimensional'], links:[['Information spread control: detailed page','projects/infospread/index.html']] },
  { id:'vulnerability', title:'Vulnerability Characterization of Learning-Based Controllers in Networked Cyber-Physical Systems', sponsor:'NSF', logos:['NSF'],
    short:'How manipulated rewards mislead learning-based controllers, and how to detect it.',
    text:['The primary goals of the collaborative project are to develop a) a real-time reward manipulation scheme for learning-based controllers, b) multi-level attack schemes on reward signals in a distributed control architecture for CPS, and c) data-enabled strategies for their detection.'],
    team:['Vignesh Narayanan, UofSC (PI)'], pubs:['Stealthy reward poisoning'], links:[['Stealthy reward poisoning: detailed page','projects/rewardpoisoning/index.html'],['NSF award 2337998','https://www.nsf.gov/awardsearch/showAward?AWD_ID=2337998']] },
  { id:'vistas', title:'Collaborative Autonomy in Uncertain Environments: Exploring Vistas Beyond Consensus', sponsor:'NEEC, NSWC Panama City, DoD', logos:['NSWC-Panamacity','NEEC'],
    short:'Sparse communication, scalable learning and resource-conscious control for mixed teams of agents.',
    text:['The overall objective of this project is to design efficient aperiodic communication protocols, privacy-preserving and scalable learning algorithms for inference and filtering, and resource-conscious control strategies for networked autonomous, heterogeneous agents in a distributed setting.'],
    team:['Avimanyu Sahoo, UAH, Huntsville','Vignesh Narayanan, UofSC'], pubs:['A novel online system identification','Predicting chaotic systems with quantum','Aperiodic sensing and data-driven'], links:[] },
  { id:'cps', title:'Learning-Enabled Collaborative Autonomy for Networked CPS', sponsor:'AFOSR, DoD', logos:['AFOSR'],
    short:'Modeling, learning and controlling networked systems with people in the loop.',
    text:['The primary objective of this research is to advance methodologies for modeling, learning, and controlling networked cyber-physical systems (CPS). In particular, the project emphasizes integrating human users or operators into the feedback loop of CPS by leveraging both data-driven and knowledge-based approaches. The research is organized around three key thrust areas:'],
    points:['modeling the dynamics of human-robot collaboration;','addressing scalability and data-related challenges in human-in-the-loop CPS using learning-based methods; and','designing robust adaptation and control strategies to safely and effectively guide these collaborative systems toward desired outcomes.'],
    team:['Vignesh Narayanan, UofSC','Sarangapani Jagannathan, MST-Rolla'], pubs:['Iterative reservoir computing','Towards effective planning strategies'],
    more:['Ganie, I. and Jagannathan, S., 2025. Online learning-driven human intent estimation and control for human-robot interaction. Proceedings of the American Control Conference. IEEE.'], links:[] },
  { id:'eager', done:true, title:'EAGER: Knowledge-guided Neurosymbolic AI with Guardrails for Safe Virtual Health Assistants', sponsor:'NSF', logos:['NSF'],
    short:'Virtual health assistants that follow clinical guidelines and explain themselves.',
    text:['The overall objective of this project is to enhance the safety and reliability of generative AI systems, specifically virtual health assistants (VHAs) in healthcare, by integrating clinical process knowledge through Knowledge Graphs (KGs). The project aims to produce safety-constrained VHAs that adhere to medical guidelines, providing understandable explanations for users. Beyond healthcare, the research contributes to the broader field of AI by advancing neurosymbolic AI techniques, fostering collaboration between humans and AI, and promoting transferability to safety-critical domains.'],
    team:['Amit Sheth (PI)','Vignesh Narayanan (Co-PI)'], pubs:['Process knowledge-infused learning','Learning to automate follow-up'], links:[['Project wiki','https://wiki.aiisc.ai/index.php?title=EAGER:_Knowledge-guided_neurosymbolic_AI_with_guardrails_for_safe_virtual_health_assistants'],['NSF award 2335967','https://www.nsf.gov/awardsearch/showAward?AWD_ID=2335967&HistoricalAwards=false']] }
];
window.AREAS = [
  ['Learning-based control','Adaptive, event-triggered and reinforcement-learning controllers that work with limited data, communication and computation.'],
  ['Dynamical systems & identification','Learning models of complex dynamics from data, including reservoir computing, ensemble systems and quantum echo-state networks.'],
  ['Multi-agent systems & networks','Coordinating many agents, from interconnected physical systems to opinions in social networks.'],
  ['Planning & trustworthy AI','Planning, ontologies and knowledge-guided AI whose behavior can be explained.'],
  ['Robotics','Safe control of manipulators, ground robots and quadrotors, and path finding for robot teams.'],
  ['Neuroscience & health','Neural dynamics, neurodevelopment and health data.']
];
window.PEOPLE = [
  ['Sofia Bacha','','B.S. (senior)','Starting as an M.S. student in January 2027',''],
  ['Bharath Muppasani','Bharath','Ph.D., Computer Science','Planning, opinion networks, multi-agent systems','https://bharathmuppasani.github.io/'],
  ['Protik Nag','Protik_Nag','Ph.D., Computer Science','Continual learning, adaptation','https://www.linkedin.com/in/protik-nag-626646147/'],
  ['Ritirupa Dey','Ritirupa_Dey','Ph.D., Computer Science','Robotics, embodied AI','https://www.linkedin.com/in/ritirupa-dey-7524b9209/']
];
window.PAST = [
  ['Erik Connerty','Ph.D. and B.S. Computer Science','Quantum reservoir networks (Ph.D.); multi-agent modeling and support for ICS (B.S., Fall 2022, Spring 2023)','','https://econnerty.github.io'],
  ['Risha Patel','B.S. Computer Science','Control of mobile ground robots',''],
  ['Sebastian Gaviria','B.S. Computer Science','Control of quadrotors','','https://www.linkedin.com/in/sgavir8738/'],
  ['Allan Paiz','B.S. Computer Science','Control of mobile ground robots','','https://allanpaiz.com'],
  ['Ayush Parambath','B.S. Computer Science','Robotics, vision','Fall 2024 to Spring 2025'],
  ['Rae Jones','B.S. Computer Science','Multi-agent modeling','Fall 2023 to Spring 2025'],
  ['Gavin Hewitt','B.S. Computer Science','Multi-agent modeling and support for ICS','Fall 2023'],
  ['Sai Teja Palladi','M.S. Computer Science','Multi-agent modeling and support for ICS, jointly advised by Prof. Biplav Srivastava','2022 to 2023'],
  ['Austin Cappuccio','B.S. Computer Science','Software development for ICS','Fall 2022, Spring 2023'],
  ['Peyton Tucker','B.S. Computer Science','Ontology and knowledge graph for ICS','Summer 2021']
];
