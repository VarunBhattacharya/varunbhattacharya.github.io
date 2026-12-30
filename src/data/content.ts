/*
 * SITE CONTENT
 * ------------------------------------------------------------------
 * Everything in the Experience / Education / Proficiencies sections
 * lives here as plain data. To add a job, certificate, project or
 * skill, add an object to the right list - no markup needed.
 */

export interface Job {
  company: string; url: string; role: string; place: string; period: string;
  points: string[]; skills?: string;
}
export interface Achievement { name: string; url: string; detail: string }
export interface CertItem { issuer: string; name: string; url: string }
export interface CertGroup { title: string; items: CertItem[] }
export interface Academic { degree: string; period: string; school: string }
export interface Project { name: string; url: string; description: string; skills: string }
export interface SkillItem { name: string; icon: string; url: string }
export interface SkillGroup { title: string; items: SkillItem[] }
export interface Track { title: string; composer: string; src: string }

export const SITE = {

    /* ---------------- MUSIC ---------------- */
    music: [
        { title: "Etude Op. 25 No. 1", composer: "Chopin", src: "/assets/bgMusic/etudeOp25No1_Chopin.m4a" },
        { title: "Symphonie Espagnole", composer: "Lalo", src: "/assets/bgMusic/symphonieEspagnole_Lalo.m4a" },
        { title: "Waltz Op. 69 No. 2", composer: "Chopin", src: "/assets/bgMusic/waltzOp69No2_Chopin.m4a" },
        { title: "Clair de Lune", composer: "Debussy", src: "/assets/bgMusic/clairDeLune_Debussy.m4a" }
    ] as Track[],

    /* ---------------- EDUCATION ---------------- */
    education: {
        academic: [
            // {
            //     degree: "Master's in Data Science",
            //     period: "Jan 2025 - Dec 2026",
            //     school: "The University of Texas at Austin, Austin, Texas, USA"
            // },
            {
                degree: "BTech. in Information Technology",
                period: "Dec 2020 - Aug 2024",
                school: "Vellore Institute of Technology, Vellore, India"
            },
            {
                degree: "Diploma in High School",
                period: "June 2020",
                school: "Brilliant Junior College, Hyderabad, India"
            },
            {
                degree: "Diploma in Middle School",
                period: "June 2018",
                school: "Kennedy High the Global School, Hyderabad, India"
            }
        ],

        certifications: {
            tech: [
                {
                    title: "Cloud",
                    items: [
                        { issuer: "Oracle", name: "Cloud Infrastructure Foundations 2023 Associate", url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=A582BEB82D928F7076AE0ABA73F28C3FC1033406DC3A0B2E8749061315DF7240" },
                        { issuer: "Oracle", name: "Cloud Infrastructure AI Foundations 2023 Associate", url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=BF845B5A9715F571F4B0DFB838DE107D52C23EBCEB84BFB1ECF8D342AF14FC2A" }
                    ]
                },
                {
                    title: "Machine Learning and Data Science",
                    items: [
                        { issuer: "Google", name: "Data Analytics Professional", url: "https://www.coursera.org/account/accomplishments/specialization/certificate/CNFHCBT8HU3R" },
                        { issuer: "Stanford University:", name: "Machine Learning", url: "https://www.coursera.org/account/accomplishments/certificate/7YNA7TS966RX" }
                    ]
                },
                {
                    title: "Security",
                    items: [
                        { issuer: "Microsoft", name: "Certified: Security, Compliance, and Identity Fundamentals", url: "https://drive.google.com/file/d/1RfweSTxfm7-dRXutLXHqRn9aOChkcc7-/view?usp=drive_link" }
                    ]
                },
                {
                    title: "Language",
                    items: [
                        { issuer: "University of Michigan:", name: "Python specialization", url: "https://www.coursera.org/account/accomplishments/specialization/certificate/C32MNHA7FHZG" },
                        { issuer: "University of California, Davis:", name: "SQL for Data Science", url: "https://www.coursera.org/account/accomplishments/certificate/HXYQQHWR83YU" }
                    ]
                }
            ],
            nonTech: [
                {
                    title: "Keyboard and Piano Certification",
                    items: [
                        { issuer: "Trinity College London:", name: "Grade 1 - Electronic Keyboard (Level - 1)", url: "https://drive.google.com/file/d/1_oPmtTHuSnhNxlIRP3z4j17bcYdioXrr/view?usp=sharing" },
                        { issuer: "Trinity College London:", name: "Grade 3 - Piano (Level - 1)", url: "https://drive.google.com/file/d/11fiffxPuRAi6Vbl4CSf_dSsK_FRcpjI4/view?usp=drive_link" },
                        { issuer: "Trinity College London:", name: "Grade 4 - Piano (Level - 2)", url: "https://drive.google.com/file/d/1lH8jXksheplIh2Y__Ee4DzgmfAI-9jNy/view?usp=drive_link" },
                        { issuer: "Trinity College London:", name: "Grade 6 - Piano (Level - 3)", url: "https://drive.google.com/file/d/1R-9qurhyiT9n7VtThBPmnmZFW9jF1b_e/view?usp=drive_link" }
                    ]
                }
            ]
        }
    },

    /* ---------------- EXPERIENCE ---------------- */
    experience: {

        /* "Navigating Careers" tab */
        internships: [
            {
                company: "TE Connectivity", url: "https://www.te.com/usa-en/home.html",
                role: "Product Engineer Intern",
                place: "Bengaluru, Karnataka, India", period: "November 2022 - August 2023",
                points: [
                    "Worked on signal optimizing algorithms using both Hw/Sw technologies to transmit correct signals efficiently.",
                    "Building a custom machine learning model using transfer learning approach.",
                    "In-charge of removing the noise from the signal and using signal processing techniques.",
                    "The built model is used for connector of PCB designing to improve the signal loss, reduce the impedance and improve the accuracy of transferring the signal.",
                    "Minimised the return loss and the insertion loss to get the optimum signal transfer through the connector.",
                    "Worked on the new design of the PCB connector design for signal transfer."
                ]
            },
            {
                company: "Samsung R&D Institute", url: "https://research.samsung.com/sri-b",
                role: "Research Intern",
                place: "Bengaluru, Karnataka, India", period: "December 2022 - July 2023",
                points: [
                    "Worked on the worklet-id ATL22VIT - Oriented Hand Detection, Advanced research problem.",
                    "Developed deep learning based model for oriented bounding box detection.",
                    "The bounding box and the orientation of the hand in angles is obtained.",
                    "Performed Benchmarking and had accuracy over 90% with hand orientation error less than 5 degrees."
                ]
            },
            {
                company: "CodeSpeedy Technologies", url: "https://www.codespeedy.com/",
                role: "Technical Blog Writer",
                place: "Kolkata, West Bengal, India", period: "May 2022 - December 2022",
                points: [
                    "Wrote several blogs on core Python and its modules.",
                    "Worked on automation scripts with Selenium using Python."
                ]
            },
            {
                company: "Larsen and Toubro Infotech", url: "https://www.ltimindtree.com/",
                role: "ML Engineer Intern",
                place: "Hyderabad, Telangana, India", period: "May 2022 - August 2022",
                points: [
                    "Worked on custom computer vision model to detect personal protected equipments using transfer learning.",
                    "Deployed model in edge computing device NVIDIA Xavier Jetson using L4T by re-building the python wheel files.",
                    "Worked with AWS Green Grass and Azure to build the model, deployment, and the frontend for the system."
                ]
            }
        ],

        /* "Corporate Insights" tab */
        professional: [
            {
                company: "Sanofi", url: "https://www.sanofi.com/en",
                role: "Software Engineer II",
                place: "Hyderabad, Telangana, India", period: "23 March 2026 - Present",
                points: [
                    "Architected a FastAPI microservice orchestrator for ChemDiary ELN with concurrent data retrieval, API routing and load balancing on OpenShift, achieving 35% latency reduction while currently mentoring 3 interns on microservices and deployment best practices.",
                    "Engineered SSO middleware for Project Thunder (SAML 2.0, OAuth 2.0 + PKCE) and architected the DMZ traffic routing, first at Sanofi to expose a service externally while earning a SPOT Award from the PLO and Distinguished Research Scientist, with 99.99% auth reliability and security across 15+ pods.",
                    "Architected a GxP-compliant Flow-Cytometry pipeline for vaccine production, streaming Aurora cytometer events to Omiq Cloud with statistical QC, tracing 5+ assay parameters per batch and cutting manual review 60%.",
                    "Diagnosed and resolved critical network routing failures between main server and internal Sanofi products, reducing MTTR by 40 - 50% and actively implementing new networking features to further improve uptime.",
                    "Led an AWS optimization initiative (server decommissioning + right-sizing) cutting costs 18%, and resolved network routing failures for the Provantis clinical server (France), cutting MTTR 45%.",
                    "Spearheaded the CLAP middleware migration to Amazon Linux 2023 via Apache Airflow, shifting EC2 to auto-scaling AWS ECS Fargate (≈10% cost cut with 99.9%+ uptime) and owned on-call paging end-to-end through cutover."
                ]
            },
            {
                company: "Oracle", url: "https://www.oracle.com/",
                role: "Software Engineer I",
                place: "Bengaluru, Karnataka, India", period: "30 July 2024 - 20 March 2026",
                points: [
                    "Engineered Cloud Native Diameter Routing Agent (CNDRA) on Kubernetes, guaranteeing 99.99% availability and horizontal scalability, supporting a 40% increase in network traffic without performance degradation.",
                    "Revamped the user interface for the CNDRA product using the RAPID framework (ReactJS), improving usability and driving a 20% increase in user engagement by delivering a more intuitive, customer-centric design.",
                    "Led the design and implementation of a data migration system enabling CSV-based transfer of DSR configurations between CNDRA instances. Architected shared-volume data pipeline between UI and backend, reducing manual configuration time by 80% and eliminating transfer errors.",
                    "Led migration efforts from Spring Boot to Micronaut, directly enhancing system functionality, resulting in a 30% reduction in technical debt and allowing for faster feature releases, thus improving product delivery timelines.",
                    "Developed an AI-powered development workflow using MCP servers that analyzes JIRA requirements and Oracle's codebase to suggest context-aware code changes, reducing development cycle time by 40% and decreasing requirement misinterpretation.",
                    "Delivered a hybrid rate limiting feature combining leaky bucket and token bucket algorithms, increasing system stability under heavy load and reducing traffic-related incidents by 30%.",
                    "Evaluated and tested multiple load balancers, ultimately implementing LoxiLB for optimized SCTP signaling, which contributed to a 15% reduction in latency and a 20% overall system performance improvement."
                ],
                skills: "Java, SpringBoot, Micronaut, SQL, ReactJS, RAPID, Kubernetes, Load Balancer, Virtual Machine, Python, Docker, Helm, Jenkins"
            },
            {
                company: "Oracle", url: "https://www.oracle.com/",
                role: "Application Developer Intern",
                place: "Bengaluru, Karnataka, India", period: "17 January 2024 - 12 July 2024",
                points: [
                    "Led the development of a comprehensive testing suite using BDD and Python, ensuring product reliability and reducing manual testing efforts by 70% for the Cloud Native Diameter Routing Agent (CNDRA).",
                    "Streamlined product automation by integrating Jenkins and Docker, optimizing the CI/CD pipeline for seamless product deployments in cloud environments with Kubernetes, resulting in 50% less manipulation.",
                    "Enhanced UI and system infrastructure by optimizing VM configurations for SCTP signaling and developing intuitive interfaces with the RAPID framework, resulting in a 20% performance boost.",
                    "Introduced new internal tool in the team: Diamclient to replace the behavior of the open source tool Seagull for signalling traffic increasing the adaptibility by 60%."
                ],
                skills: "Python, Java, BDD, Selenium, SQL, Jenkins, Docker, Helm, Kubernetes, ReactJS, RAPID, Openstack"
            }
        ],

        /* "Beyond Campus" tab */
        clubs: [
            {
                company: "International Society of Automation (ISA) VIT", url: "https://www.isa.org/",
                role: "Machine Learning Lead",
                place: "Vellore, Tamil Nadu, India", period: "January 2022 - March 2023",
                points: [
                    "Worked majorly in the machine learning field and contributed towards training sessions and tasks for core members.",
                    "Worked with other domain leads for building successful major projects.",
                    "Helped in teaching the concepts of machine learning and deep learning to junior core members with hands-on sessions",
                    "Conducted membership drive for freshers.",
                    "Conducted various different events and engaged in the success of it."
                ]
            }
        ],

        /* "Success Highlights" tab */
        achievements: [
            {
                name: "Information Systems and Management Science", url: "https://isms2023.opju.ac.in/",
                detail: "Best Research Paper Award on 6th International Conference on Information Systems and Management Science 2023 (Springer) - ISMS2023"
            },
            {
                name: "Volkswagen Group Technology Solutions India", url: "https://www.volkswagen.co.in/en.html",
                detail: "Semi-Finalist in i.mobilothon 3.0 2023"
            },
            {
                name: "TE Connectivity", url: "https://www.te.com/usa-en/home.html",
                detail: "AI in Signal Integrity Winner 2023"
            },
            {
                name: "JP Morgan Chase and Co.", url: "https://www.jpmorgan.com/",
                detail: "Code for Good Hackathon 2023 Finalist"
            }
        ]
    },

    /* ---------------- PROFICIENCIES ---------------- */
    projects: [
        {
            name: "Predictor Machine", url: "https://github.com/VarunBhattacharya/IPL_Predictor",
            description: "Predictor Machine predicts the winner of the cricket match based on actual ground and player parameters using advanced machine learning techniques.",
            skills: "Python, Machine Learning, Deep Learning, HTML, CSS, JavaScript, PHP, MySQL, Image and Video Editing"
        },
        {
            name: "Family Wishlish Console", url: "https://github.com/VarunBhattacharya/FamilyWishlistConsole",
            description: "Family Wishlist Console is mainly for prioritizing family related information and sending notifications accordingly to the family members.",
            skills: "Java, JavaFX, SceneBuilder, MySQL, SQLite, Image and Video Editing"
        },
        {
            name: "Cryptographic Algorithm Analyser", url: "https://github.com/VarunBhattacharya/Cryptographic_Algorithm_Analyser",
            description: "Cryptographic Algorithm Analyser is a windows application for encrypting and decrypting text based on various different cryptographic algorithms basing on user's choice.",
            skills: "Python, Tkinter, OpenSSL, MySQL, SQLite"
        },
        {
            name: "oilQuad", url: "https://github.com/VarunBhattacharya/oilQuad",
            description: "oilQuad is a system which uses a custom viscometric device to determine car oil change intervals and sends information to a shared cloud from where the mandate persons can access that data and can take the necessary actions regarding it.",
            skills: "Microprocessor and Microcontrollers, Sensor Programming, Cloud Computing"
        }
    ],

    research: [
        {
            name: "Advancing Gender, Age and Ethnicity with YOLOv5 and Transfer Learning", url: "https://link.springer.com/chapter/10.1007/978-3-031-66410-6_23",
            description: "Used advanced machine learning and deep learning techniques to detect and predict age, gender and ethnicity from images and made model light-weight such that deployment in edge computing devices can be easy to prevent human trafficing and other purposes.",
            skills: "Python, Machine Learning, Deep Learning, Transfer Learning, OpenCV, GluonCV, Edge computing"
        },
        {
            name: "Enhancing Security with Microcontroller-Based Face Detection in Sensitive Environments", url: "https://ieeexplore.ieee.org/abstract/document/10493589",
            description: "This research describes the design and development of an Arduino-powered face identification and tracking robot that is lightweight, affordable, and highly effective.",
            skills: "Python, C++, Deep Learning, Image Processing, OpenCV, GluonCV, Edge computing, Android, Kotlin, Bluetooth Modules"
        },
        {
            name: "NeuraPose: Effective Human Pose Detection using Transfer Learning", url: "https://scrs.in/conference/icdsa2024",
            description: "The study uses the advanced YOLOv8 model to accurately detect and analyze body posture, surpassing previous models and focusing on key body points to improve musculoskeletal health through early diagnosis and personalized treatment recommendations.",
            skills: "Python, Deep Learning, Image Processing, OpenCV, GluonCV, Edge computing"
        }
    ],

    skills: [
        {
            title: "Programming Languages",
            items: [
                { name: "Python", icon: "pyIcon", url: "https://www.python.org/" },
                { name: "Java", icon: "javaIcon", url: "https://www.java.com/en/" },
                { name: "C", icon: "cIcon", url: "https://en.wikipedia.org/wiki/C_(programming_language)" },
                { name: "C++", icon: "c++Icon", url: "https://cplusplus.com/" },
                { name: "C#", icon: "csharpIcon", url: "https://docs.microsoft.com/en-us/dotnet/csharp/" },
                { name: "R", icon: "rIcon", url: "https://www.r-project.org/" },
                { name: "REXX", icon: "rexxIcon", url: "https://www.ibm.com/docs/en/zos/2.1.0?topic=guide-learning-rexx-language" },
                { name: "MySQL", icon: "mySqlIcon", url: "https://www.mysql.com/" },
                { name: "HTML", icon: "htmlIcon", url: "https://en.wikipedia.org/wiki/HTML" },
                { name: "CSS", icon: "cssIcon", url: "https://en.wikipedia.org/wiki/CSS" },
                { name: "JavaScript", icon: "jsIcon", url: "https://www.javascript.com/" },
                { name: "jQuery", icon: "jqueryIcon", url: "https://jquery.com/" },
                { name: "TypeScript", icon: "typescriptIcon", url: "https://www.typescriptlang.org/" },
                { name: "PHP", icon: "phpIcon", url: "https://www.php.net/" },
                { name: "Selenium", icon: "seleniumIcon", url: "https://www.selenium.dev/" },
                { name: "Git", icon: "gitIcon", url: "https://git-scm.com/" }
            ]
        },
        {
            title: "Frameworks",
            items: [
                { name: "Django", icon: "djangoIcon", url: "https://www.djangoproject.com/" },
                { name: "Flask", icon: "flaskIcon", url: "https://flask.palletsprojects.com/en/3.0.x/" },
                { name: "FastAPI", icon: "fastapiIcon", url: "https://fastapi.tiangolo.com/" },
                { name: "JavaFX", icon: "javafxIcon", url: "https://openjfx.io/" },
                { name: "Node.js", icon: "nodejsIcon", url: "https://nodejs.org/en" },
                { name: "AngularJS", icon: "angularjsIcon", url: "https://angularjs.org/" },
                { name: "React", icon: "reactIcon", url: "https://reactjs.org/" },
                { name: "Kubernetes", icon: "k8Icon", url: "https://kubernetes.io/" }
            ]
        },
        {
            title: "Cloud",
            items: [
                { name: "Microsoft Azure", icon: "azureIcon", url: "https://azure.microsoft.com/en-in" },
                { name: "Oracle Cloud", icon: "oracleIcon", url: "https://www.oracle.com/in/cloud/" },
                { name: "Google Cloud", icon: "gcpIcon", url: "https://cloud.google.com/?hl=en" },
                { name: "AWS", icon: "awsIcon", url: "https://aws.amazon.com/" },
                { name: "OpenStack", icon: "openstackIcon", url: "https://www.openstack.org/" }
            ]
        },
        {
            title: "Operating Systems",
            items: [
                { name: "Windows", icon: "winIcon", url: "https://www.microsoft.com/en-in/windows" },
                { name: "macOS", icon: "macIcon", url: "https://www.apple.com/in/macos/" },
                { name: "Ubuntu", icon: "ubuntuIcon", url: "https://ubuntu.com/" },
                { name: "Kali Linux", icon: "kaliIcon", url: "https://www.kali.org/" },
                { name: "Oracle Linux", icon: "oracleLinuxIcon", url: "https://docs.oracle.com/en/operating-systems/oracle-linux/" }
            ]
        }
    ]
};
