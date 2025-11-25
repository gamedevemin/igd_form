const json = {
  "title": "IGD Community Profile",
  "description": "Help us understand who you are, so we can connect you with the right people and projects.",
  "pages": [
    {
      "name": "page1",
      "title": "Hey!",
      "description": "Who are you?",
      "elements": [
        {
          "type": "text",
          "name": "Qname",
          "title": "Name / How should we call you?"
        },
        {
          "type": "checkbox",
          "name": "Qfinished",
          "title": "Have you ever finished and released a project?",
          "isRequired": true,
          "choices": [
            {
              "value": "Item 1",
              "text": "Not yet"
            },
            {
              "value": "Item 2",
              "text": "Yes, small prototypes"
            },
            {
              "value": "Item 3",
              "text": "Yes, small finished games"
            },
            {
              "value": "Item 4",
              "text": "Yes, 1–3 bigger projects"
            },
            {
              "value": "Item 5",
              "text": "Yes, many projects"
            },
            {
              "value": "Item 6",
              "text": "I will describe it"
            }
          ]
        },
        {
          "type": "text",
          "name": "QOfinished",
          "visibleIf": "{Qfinished} anyof ['Item 6']",
          "title": "Have you ever finished and released a project?",
          "isRequired": true
        },
        {
          "type": "text",
          "name": "Qcity",
          "title": "Where are you based? (City, Country)",
          "isRequired": true
        },
        {
          "type": "text",
          "name": "Qtellus",
          "title": "Let's tell us (to community)  just one thing"
        },
        {
          "type": "text",
          "name": "Qpreferchat",
          "title": "Where do you prefer to chat? (WhatsApp, Discord, Telegram, Other – specify-)"
        },
        {
          "type": "comment",
          "name": "Qlinks",
          "title": "Share your links (portfolio, GitHub, ArtStation, itch.io, LinkedIn, etc.).",
          "isRequired": true
        },
        {
          "type": "checkbox",
          "name": "Qenjoygenres",
          "title": "Which game genres do you enjoy the most?",
          "choices": [
            {
              "value": "Item 1",
              "text": "Action / Adventure"
            },
            {
              "value": "Item 2",
              "text": "RPG"
            },
            {
              "value": "Item 3",
              "text": "Strategy / Tactics"
            },
            {
              "value": "Item 4",
              "text": "Simulation"
            },
            {
              "value": "Item 5",
              "text": "Puzzle"
            },
            {
              "value": "Item 6",
              "text": "Platformer"
            },
            {
              "value": "Item 7",
              "text": "Horror"
            },
            {
              "value": "Item 8",
              "text": "Casual / Mobile"
            },
            {
              "value": "Item 9",
              "text": "Narrative / Story-driven"
            },
            {
              "value": "Item 10",
              "text": "Multiplayer / Co-op"
            },
            {
              "value": "Item 11",
              "text": "Other"
            }
          ]
        },
        {
          "type": "text",
          "name": "QOenjoygenres",
          "visibleIf": "{Qenjoygenres} anyof ['Item 11']",
          "title": "Which game genres do you enjoy the most?"
        },
        {
          "type": "text",
          "name": "Qsolutionproblem",
          "title": "When there is a problem in a team, what do you usually do first?\n"
        },
        {
          "type": "tagbox",
          "name": "Qstatusrole",
          "title": "How would you describe yourself today? \n",
          "choices": [
            {
              "value": "Item 1",
              "text": "Student"
            },
            {
              "value": "Item 2",
              "text": "Indie Developer"
            },
            {
              "value": "Item 3",
              "text": "Working at a Studio"
            },
            {
              "value": "Item 4",
              "text": "Freelancer"
            },
            {
              "value": "Item 5",
              "text": "Hobbyist"
            },
            {
              "value": "Item 6",
              "text": "Learner"
            },
            {
              "value": "Item 7",
              "text": "Investor"
            },
            {
              "value": "Item 8",
              "text": "Advisor"
            },
            {
              "value": "Item 9",
              "text": "Not sure yet"
            },
            {
              "value": "Item 10",
              "text": "Other (I will describe it)"
            }
          ]
        },
        {
          "type": "text",
          "name": "QOstatusrole",
          "visibleIf": "{Qstatusrole} anyof ['Item 10']",
          "title": "How would you describe yourself today?"
        },
        {
          "type": "text",
          "name": "QwantfromCmmnty",
          "title": "What do you want from this community in the next 6–12 months?"
        }
      ]
    },
    {
      "name": "areasPage",
      "title": "Areas",
      "elements": [
        {
          "type": "checkbox",
          "name": "areas",
          "title": "Which areas are you interested in? (You can choose more than one.)",
          "isRequired": true,
          "showCommentArea": true,
          "commentText": "",
          "commentPlaceholder": "You can leave comment",
          "choices": [
            "Programming",
            "Art",
            "Design",
            "Audio",
            "Community",
            {
              "value": "Business & Strategy",
              "text": "Business & Strategy (including investing)"
            },
            "Support & Operations",
            "Research & People",
            "QA & Testing",
            "Marketing & Publishing",
            {
              "value": "Item 1",
              "text": "Psychologist"
            },
            {
              "value": "Item 2",
              "text": "Islamic"
            },
            {
              "value": "Item 3",
              "text": "Philosophy"
            },
            {
              "value": "Other / Something else",
              "text": "Other (I will describe it)"
            },
            "Not sure yet"
          ],
          "minSelectedChoices": 1
        }
      ]
    },
    {
      "name": "programming",
      "visibleIf": "{areas} anyof ['Programming']",
      "title": "Programming",
      "description": "Tell us which programming areas you like and your level in each.",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "programmingSkills",
          "visibleIf": "{areas} anyof ['Programming']",
          "title": "Programming - roles and levels",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Gameplay"
                },
                {
                  "value": 9,
                  "text": "AI"
                },
                {
                  "value": 10,
                  "text": "Systems"
                },
                {
                  "value": 11,
                  "text": "UI"
                },
                {
                  "value": 12,
                  "text": "Physics"
                },
                {
                  "value": 13,
                  "text": "Animation Programming"
                },
                {
                  "value": 14,
                  "text": "Audio Programming"
                },
                {
                  "value": 15,
                  "text": "Graphics / Rendering / Shaders"
                },
                {
                  "value": 17,
                  "text": "Engine"
                },
                {
                  "value": 18,
                  "text": "Tools & Pipeline"
                },
                {
                  "value": 20,
                  "text": "Backend / Online Services"
                },
                {
                  "value": 22,
                  "text": "Networking / Multiplayer"
                },
                {
                  "value": 23,
                  "text": "Cloud"
                },
                {
                  "value": 24,
                  "text": "Database"
                },
                {
                  "value": 25,
                  "text": "Web"
                },
                {
                  "value": 26,
                  "text": "DevOps / Build & Release"
                },
                {
                  "value": 28,
                  "text": "Security"
                },
                {
                  "value": 29,
                  "text": "Anti-cheat"
                },
                {
                  "value": 30,
                  "text": "ML / R&D"
                },
                {
                  "value": 33,
                  "text": "UE Blueprint"
                },
                {
                  "value": 35,
                  "text": "UE C++"
                },
                {
                  "value": 34,
                  "text": "Unity C#"
                },
                {
                  "value": 36,
                  "text": "Godot"
                },
                {
                  "value": 31,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 32,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{programmingSkills[0].role} anyof [31]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{programmingSkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 7,
                  "text": "0"
                },
                {
                  "value": 8,
                  "text": "0-6 Mounth"
                },
                {
                  "value": 1,
                  "text": "0-1 Year"
                },
                {
                  "value": 2,
                  "text": "1-3 Year"
                },
                {
                  "value": 3,
                  "text": "3-5 Year"
                },
                {
                  "value": 4,
                  "text": "5-10 Year"
                },
                {
                  "value": 5,
                  "text": "10+ Year"
                },
                {
                  "value": 6,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "techstack",
              "title": "Techstack",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 1,
                  "text": "Unity"
                },
                {
                  "value": 2,
                  "text": "UE"
                },
                {
                  "value": 3,
                  "text": "Godot"
                },
                {
                  "value": 4,
                  "text": "GameMaker"
                },
                {
                  "value": 5,
                  "text": "Construct / RPG Maker / etc."
                },
                {
                  "value": 6,
                  "text": "Custom / in-house engine"
                },
                {
                  "value": 7,
                  "text": "C#"
                },
                {
                  "value": 8,
                  "text": "C++"
                },
                {
                  "value": 9,
                  "text": "C"
                },
                {
                  "value": 10,
                  "text": "JS"
                },
                {
                  "value": 11,
                  "text": "Python"
                },
                {
                  "value": 12,
                  "text": "Java / Kotlin"
                },
                {
                  "value": 13,
                  "text": "Rust"
                },
                {
                  "value": 14,
                  "text": "Go (backend)"
                },
                {
                  "value": 15,
                  "text": "Lua"
                },
                {
                  "value": 16,
                  "text": "Shader languages (HLSL / GLSL)"
                },
                {
                  "value": 17,
                  "text": "Node.js"
                },
                {
                  "value": 18,
                  "text": ".NET / ASP.NET"
                },
                {
                  "value": 19,
                  "text": "Python backend (Django / Flask / FastAPI)"
                },
                {
                  "value": 20,
                  "text": "Java / Spring"
                },
                {
                  "value": 21,
                  "text": "PHP / Laravel"
                },
                {
                  "value": 22,
                  "text": "Firebase / Supabase"
                },
                {
                  "value": 23,
                  "text": "SQL databases (Postgres, MySQL, etc.)"
                },
                {
                  "value": 24,
                  "text": "NoSQL databases (MongoDB, etc.)"
                },
                {
                  "value": 25,
                  "text": "Web front-end (HTML / CSS / JS)"
                },
                {
                  "value": 26,
                  "text": "Docker / DevOps tools"
                },
                {
                  "value": 27,
                  "text": "CI/CD (GitHub Actions, GitLab CI, etc.)"
                },
                {
                  "value": 28,
                  "text": "React / Vue / Svelte"
                },
                {
                  "value": 29,
                  "text": "CLI / tools programming"
                },
                {
                  "value": 30,
                  "text": "Not sure yet"
                },
                {
                  "value": 31,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customTeckstack",
              "title": "If \"Other Tech\", write here.",
              "cellType": "text",
              "visibleIf": "{programmingSkills[0].techstack} anyof [31]"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "artPage",
      "visibleIf": "{areas} anyof ['Art']",
      "title": "Art",
      "description": "Tell us which Art areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "artSkills",
          "visibleIf": "{areas} anyof ['Art']",
          "title": "Art – roles and levels",
          "description": "Tell us which art areas you like and your level in each.",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "2D Game Artist"
                },
                {
                  "value": 9,
                  "text": "3D Game Artist"
                },
                {
                  "value": 10,
                  "text": "Concept Artist"
                },
                {
                  "value": 11,
                  "text": "Character Artist"
                },
                {
                  "value": 12,
                  "text": "Environment Artist"
                },
                {
                  "value": 13,
                  "text": "Prop / Hard Surface Artist"
                },
                {
                  "value": 14,
                  "text": "Creature / Monster Artist"
                },
                {
                  "value": 15,
                  "text": "Texture / Material Artist"
                },
                {
                  "value": 16,
                  "text": "Lighting Artist"
                },
                {
                  "value": 17,
                  "text": "UI Artist"
                },
                {
                  "value": 18,
                  "text": "2D Animator"
                },
                {
                  "value": 19,
                  "text": "3D Animator"
                },
                {
                  "value": 20,
                  "text": "Character Animator"
                },
                {
                  "value": 21,
                  "text": "Creature Animator"
                },
                {
                  "value": 22,
                  "text": "Technical Animator"
                },
                {
                  "value": 23,
                  "text": "VFX"
                },
                {
                  "value": 24,
                  "text": "Motion Graphics"
                },
                {
                  "value": 25,
                  "text": "Technical Artist"
                },
                {
                  "value": 26,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 27,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{artSkills[0].role} anyof [26]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{artSkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6 Mounth"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-10 Year"
                },
                {
                  "value": 7,
                  "text": "10+ Year"
                },
                {
                  "value": 8,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "techstack",
              "title": "Techstack",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 1,
                  "text": "PS"
                },
                {
                  "value": 2,
                  "text": "Clip Studio Paint"
                },
                {
                  "value": 3,
                  "text": "Procreate"
                },
                {
                  "value": 4,
                  "text": "Krita"
                },
                {
                  "value": 5,
                  "text": "Illustrator (Vector Art)"
                },
                {
                  "value": 6,
                  "text": "Blender"
                },
                {
                  "value": 7,
                  "text": "Maya"
                },
                {
                  "value": 8,
                  "text": "3ds Max"
                },
                {
                  "value": 9,
                  "text": "Cinema 4D"
                },
                {
                  "value": 10,
                  "text": "Modo"
                },
                {
                  "value": 11,
                  "text": "ZBrush"
                },
                {
                  "value": 12,
                  "text": "Blender Sculpt"
                },
                {
                  "value": 13,
                  "text": "Mudbox"
                },
                {
                  "value": 14,
                  "text": "Substance Painter"
                },
                {
                  "value": 15,
                  "text": "Substance Designer"
                },
                {
                  "value": 16,
                  "text": "Quixel Mixer / Megascans"
                },
                {
                  "value": 17,
                  "text": "Photoshop for textures"
                },
                {
                  "value": 18,
                  "text": "Maya (Animation / Rigging)"
                },
                {
                  "value": 19,
                  "text": "Blender (Animation / Rigging)"
                },
                {
                  "value": 20,
                  "text": "Spine 2D"
                },
                {
                  "value": 21,
                  "text": "DragonBones / Spriter"
                },
                {
                  "value": 22,
                  "text": "Mixamo (auto-rig / mocap)"
                },
                {
                  "value": 23,
                  "text": "Unreal Niagara / Cascade (VFX)"
                },
                {
                  "value": 24,
                  "text": "Unity VFX Graph / Particle System"
                },
                {
                  "value": 25,
                  "text": "Houdini (VFX / procedural)"
                },
                {
                  "value": 26,
                  "text": "After Effects / Motion graphics"
                },
                {
                  "value": 27,
                  "text": "Figma"
                },
                {
                  "value": 28,
                  "text": "Adobe XD"
                },
                {
                  "value": 29,
                  "text": "UI design in-engine (Unity / Unreal)"
                },
                {
                  "value": 30,
                  "text": "Git / Version control for art"
                },
                {
                  "value": 31,
                  "text": "Perforce / Plastic SCM"
                },
                {
                  "value": 32,
                  "text": "Not sure yet"
                },
                {
                  "value": 33,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customTechstack",
              "title": "If \"Other Tech\", write here.",
              "cellType": "text",
              "visibleIf": "{artSkills[0].techstack} anyof [33]"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page2",
      "title": "Design",
      "description": "Tell us which Design areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "designSkills",
          "visibleIf": "{areas} anyof ['Design']",
          "title": "Design – roles and levels",
          "description": "Tell us which Design areas you like and your level in each.",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Game Designer"
                },
                {
                  "value": 9,
                  "text": "Level Designer"
                },
                {
                  "value": 11,
                  "text": "Combat Designer"
                },
                {
                  "value": 12,
                  "text": "Economy Designer"
                },
                {
                  "value": 13,
                  "text": "Progression Designer"
                },
                {
                  "value": 14,
                  "text": "Systems Designer"
                },
                {
                  "value": 15,
                  "text": "Content Designer"
                },
                {
                  "value": 16,
                  "text": "Mission / Quest Designer"
                },
                {
                  "value": 17,
                  "text": "Encounter Designer"
                },
                {
                  "value": 18,
                  "text": "Multiplayer / Social Designer"
                },
                {
                  "value": 19,
                  "text": "Live Ops / Event Designer"
                },
                {
                  "value": 20,
                  "text": "Narrative Designer"
                },
                {
                  "value": 21,
                  "text": "Game Writer"
                },
                {
                  "value": 22,
                  "text": "Dialogue Writer"
                },
                {
                  "value": 23,
                  "text": "Lore / Worldbuilding Designer"
                },
                {
                  "value": 24,
                  "text": "UX Designer (Game UX)"
                },
                {
                  "value": 25,
                  "text": "UI / UX Designer"
                },
                {
                  "value": 26,
                  "text": "Interaction Designer"
                },
                {
                  "value": 27,
                  "text": "Accessibility Designer"
                },
                {
                  "value": 28,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 29,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{designSkills[0].role} anyof [28]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{designSkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6 Mounth"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-10 Year"
                },
                {
                  "value": 7,
                  "text": "10+ Year"
                },
                {
                  "value": 8,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "techstack",
              "title": "Techstack",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 1,
                  "text": "Notion (design docs)"
                },
                {
                  "value": 2,
                  "text": "Google Docs / Word (design docs)"
                },
                {
                  "value": 3,
                  "text": "Google Sheets / Excel (systems & balancing)"
                },
                {
                  "value": 4,
                  "text": "Airtable (systems & data)"
                },
                {
                  "value": 5,
                  "text": "Miro / FigJam (diagrams, flows)"
                },
                {
                  "value": 6,
                  "text": "Whimsical / Lucidchart (flows, logic, economy)"
                },
                {
                  "value": 7,
                  "text": "Unity editor (level / gameplay design)"
                },
                {
                  "value": 8,
                  "text": "Unreal Engine editor (level / gameplay design)"
                },
                {
                  "value": 9,
                  "text": "Godot editor (level / gameplay design)"
                },
                {
                  "value": 10,
                  "text": "Tilemap / 2D level tools (e.g. Tiled)"
                },
                {
                  "value": 11,
                  "text": "Figma"
                },
                {
                  "value": 12,
                  "text": "Adobe XD"
                },
                {
                  "value": 13,
                  "text": "Sketch"
                },
                {
                  "value": 14,
                  "text": "In-engine UI tools (Unity / Unreal UI)"
                },
                {
                  "value": 15,
                  "text": "Twine"
                },
                {
                  "value": 16,
                  "text": "ink / Ink Unity integration"
                },
                {
                  "value": 17,
                  "text": "articy:draft"
                },
                {
                  "value": 18,
                  "text": "Yarn Spinner"
                },
                {
                  "value": 19,
                  "text": "Google Docs / Notion (story & dialogue)"
                },
                {
                  "value": 20,
                  "text": "Trello / Jira / Asana / ClickUp"
                },
                {
                  "value": 21,
                  "text": "Miro / FigJam (workshops, brainstorming)"
                },
                {
                  "value": 22,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customTechstack",
              "title": "If \"Other Tech\", write here.",
              "cellType": "text",
              "visibleIf": "{designSkills[0].techstack} anyof [22]"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page3",
      "title": "Audio",
      "description": "Tell us which Audio areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "audioSkills",
          "visibleIf": "{areas} anyof ['Audio']",
          "title": "Audio – roles and levels",
          "description": "Tell us which Audio areas you like and your level in each.",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Sound Designer"
                },
                {
                  "value": 9,
                  "text": "Game Audio Designer"
                },
                {
                  "value": 11,
                  "text": "SFX Designer"
                },
                {
                  "value": 12,
                  "text": "UI Sound Designer"
                },
                {
                  "value": 14,
                  "text": "Ambient / Environment Sound Designer"
                },
                {
                  "value": 15,
                  "text": "Foley Artist"
                },
                {
                  "value": 16,
                  "text": "Music Composer"
                },
                {
                  "value": 17,
                  "text": "Music Producer"
                },
                {
                  "value": 18,
                  "text": "Dialogue Editor"
                },
                {
                  "value": 19,
                  "text": "Voice-over / VO Engineer"
                },
                {
                  "value": 20,
                  "text": "Technical Audio Designer"
                },
                {
                  "value": 21,
                  "text": "Audio Implementer (Wwise / FMOD)"
                },
                {
                  "value": 22,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 23,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{audioSkills[0].role} anyof [22]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{audioSkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6 Mounth"
                },
                {
                  "value": 3,
                  "text": "1-3 Year"
                },
                {
                  "value": 4,
                  "text": "3-5 Year"
                },
                {
                  "value": 5,
                  "text": "5-6 Year"
                },
                {
                  "value": 6,
                  "text": "6-10 Year"
                },
                {
                  "value": 7,
                  "text": "10+ Year"
                },
                {
                  "value": 8,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "techstack",
              "title": "Techstack",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 1,
                  "text": "Reaper"
                },
                {
                  "value": 2,
                  "text": "Ableton Live"
                },
                {
                  "value": 3,
                  "text": "FL S tudio"
                },
                {
                  "value": 4,
                  "text": "Logic Pro"
                },
                {
                  "value": 5,
                  "text": "Pro Tools"
                },
                {
                  "value": 6,
                  "text": "Cubase / Nuendo"
                },
                {
                  "value": 7,
                  "text": "Studio One"
                },
                {
                  "value": 8,
                  "text": "Audacity"
                },
                {
                  "value": 9,
                  "text": "Adobe Audition"
                },
                {
                  "value": 10,
                  "text": "Izotope RX"
                },
                {
                  "value": 11,
                  "text": "Sound Forge"
                },
                {
                  "value": 12,
                  "text": "FMOD Studio"
                },
                {
                  "value": 13,
                  "text": "Wwise"
                },
                {
                  "value": 14,
                  "text": "Unity built-in audio"
                },
                {
                  "value": 15,
                  "text": "Unreal Engine audio tools"
                },
                {
                  "value": 16,
                  "text": "Kontakt (NI)"
                },
                {
                  "value": 17,
                  "text": "Native Instruments (Komplete etc.)"
                },
                {
                  "value": 18,
                  "text": "Serum / Massive / other synths"
                },
                {
                  "value": 19,
                  "text": "Omnisphere / similar instruments"
                },
                {
                  "value": 20,
                  "text": "Boom Library"
                },
                {
                  "value": 21,
                  "text": "Soundly"
                },
                {
                  "value": 22,
                  "text": "Sonniss / other SFX libraries"
                },
                {
                  "value": 23,
                  "text": "Home recording setup (mic + interface)"
                },
                {
                  "value": 24,
                  "text": "Studio recording setup"
                },
                {
                  "value": 25,
                  "text": "iZotope Ozone / Neutron"
                },
                {
                  "value": 26,
                  "text": "Waves plugins"
                },
                {
                  "value": 27,
                  "text": "FabFilter plugins"
                },
                {
                  "value": 28,
                  "text": "Not sure yet"
                },
                {
                  "value": 29,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customTechstack",
              "title": "If \"Other Tech\", write here.",
              "cellType": "text",
              "visibleIf": "{audioSkills[0].techstack} anyof [29]"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page4",
      "title": "Community",
      "description": "Tell us which community areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "communitySkills",
          "visibleIf": "{areas} anyof ['Community']",
          "title": "Community – roles and levels",
          "description": "Tell us which community areas you like and your level in each.”",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Community Manager"
                },
                {
                  "value": 9,
                  "text": "Community Moderator"
                },
                {
                  "value": 11,
                  "text": "Community Support"
                },
                {
                  "value": 12,
                  "text": "Community Content Creator"
                },
                {
                  "value": 14,
                  "text": "Social Media (Community)"
                },
                {
                  "value": 15,
                  "text": "Creator / Influencer Relations"
                },
                {
                  "value": 16,
                  "text": "Event / Meetup Organizer"
                },
                {
                  "value": 17,
                  "text": "Player Support"
                },
                {
                  "value": 18,
                  "text": "Safety & Player Behavior"
                },
                {
                  "value": 19,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 20,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{communitySkills[0].role} anyof [19]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{communitySkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experince",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-7 Year"
                },
                {
                  "value": 7,
                  "text": "7-10 Year"
                },
                {
                  "value": 8,
                  "text": "10+ Year"
                },
                {
                  "value": 9,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "techstack",
              "title": "Techstack",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 1,
                  "text": "Discord (server setup, roles, bots, moderation)"
                },
                {
                  "value": 2,
                  "text": "Slack / Microsoft Teams"
                },
                {
                  "value": 3,
                  "text": "Telegram / WhatsApp / mobile chat groups"
                },
                {
                  "value": 4,
                  "text": "Forums & Reddit (Discourse, classic forums, Steam hubs, etc.)"
                },
                {
                  "value": 5,
                  "text": "Social media: X / Twitter, Instagram, TikTok, Facebook, LinkedIn"
                },
                {
                  "value": 6,
                  "text": "YouTube / Twitch / live streaming platforms"
                },
                {
                  "value": 7,
                  "text": "Email newsletters (Mailchimp, Substack, etc.)"
                },
                {
                  "value": 8,
                  "text": "Social media schedulers (Hootsuite, Buffer, Later, etc.)"
                },
                {
                  "value": 9,
                  "text": "Support & ticket tools (Zendesk, Intercom, Freshdesk, Help Scout)"
                },
                {
                  "value": 10,
                  "text": "Survey & feedback tools (Google Forms, Typeform, SurveyJS, NPS)"
                },
                {
                  "value": 11,
                  "text": "Event & meetup tools (Eventbrite, Meetup, Discord Events)"
                },
                {
                  "value": 12,
                  "text": "Post / asset creation tools (Canva, Figma, Adobe Express)"
                },
                {
                  "value": 13,
                  "text": "Analytics & dashboards (Google Analytics, in-game dashboards, etc.)"
                },
                {
                  "value": 14,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 15,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customTechstack",
              "title": "If \"Other Tech\", write here.",
              "cellType": "text",
              "visibleIf": "{communitySkills[0].techstack} anyof [14]"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page5",
      "title": "Business & Strategy",
      "description": "Tell us which Business & Strategy areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "businessSkills",
          "visibleIf": "{areas} anyof ['Business & Strategy']",
          "title": "Business & Strategy",
          "description": "Tell us which Business & Strategy areas you like and your level in each.”",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Business Development"
                },
                {
                  "value": 27,
                  "text": "Investor"
                },
                {
                  "value": 9,
                  "text": "Partnership Manager (B2B)"
                },
                {
                  "value": 11,
                  "text": "Product Manager (Game / Platform)"
                },
                {
                  "value": 12,
                  "text": "Monetization Strategist"
                },
                {
                  "value": 14,
                  "text": "Economy / Pricing Analyst"
                },
                {
                  "value": 15,
                  "text": "Market & Competitor Researcher"
                },
                {
                  "value": 16,
                  "text": "Business Data Analyst"
                },
                {
                  "value": 17,
                  "text": "Financial Analyst"
                },
                {
                  "value": 18,
                  "text": "Finance Manager"
                },
                {
                  "value": 19,
                  "text": "Investor Relations"
                },
                {
                  "value": 21,
                  "text": "Publisher / Funding Partner"
                },
                {
                  "value": 22,
                  "text": "Strategy Analyst"
                },
                {
                  "value": 23,
                  "text": "Business Operations Manager"
                },
                {
                  "value": 24,
                  "text": "Legal & Contracts Specialist (Business)"
                },
                {
                  "value": 25,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 26,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{businessSkills[0].role} anyof [25]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{businessSkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-6 Year"
                },
                {
                  "value": 6,
                  "text": "6-10 Year"
                },
                {
                  "value": 7,
                  "text": "10+ Year"
                },
                {
                  "value": 8,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page6",
      "title": "Support & Operations",
      "description": "Tell us which Support & Operations areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "supportoperationsSkills",
          "visibleIf": "{areas} anyof ['Support & Operations']",
          "title": "Support & Operations",
          "description": "Tell us which Support & Operations areas you like and your level in each.”",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Player Support Specialist"
                },
                {
                  "value": 9,
                  "text": "Customer Support (CS)"
                },
                {
                  "value": 11,
                  "text": "Technical Support"
                },
                {
                  "value": 12,
                  "text": "IT Support"
                },
                {
                  "value": 14,
                  "text": "Live Ops Manager"
                },
                {
                  "value": 15,
                  "text": "Release Manager"
                },
                {
                  "value": 16,
                  "text": "Build & Release Engineer"
                },
                {
                  "value": 17,
                  "text": "DevOps / Infrastructure Engineer"
                },
                {
                  "value": 18,
                  "text": "Tools Support Engineer"
                },
                {
                  "value": 19,
                  "text": "Project Coordinator"
                },
                {
                  "value": 20,
                  "text": "Localization Coordinator"
                },
                {
                  "value": 21,
                  "text": "Office / Studio Operations"
                },
                {
                  "value": 22,
                  "text": "Platform Operations (Steam / console backend)"
                },
                {
                  "value": 25,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 26,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{supportoperationsSkills[0].role} anyof [25]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{supportoperationsSkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-6 Year"
                },
                {
                  "value": 6,
                  "text": "6-10 Year"
                },
                {
                  "value": 7,
                  "text": "10+ Year"
                },
                {
                  "value": 8,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page7",
      "title": "Research & People",
      "description": "Tell us which Research & People areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "researchpeople",
          "visibleIf": "{areas} anyof ['Research & People']",
          "title": "Research & People",
          "description": "Tell us which Research & People areas you like and your level in each.”",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "UX Researcher"
                },
                {
                  "value": 9,
                  "text": "Player / User Researcher"
                },
                {
                  "value": 11,
                  "text": "Game Analytics Researcher"
                },
                {
                  "value": 12,
                  "text": "Data Scientist (Player Behavior)"
                },
                {
                  "value": 14,
                  "text": "Community Insights Researcher"
                },
                {
                  "value": 15,
                  "text": "HR Generalist"
                },
                {
                  "value": 16,
                  "text": "Talent Acquisition / Recruiter"
                },
                {
                  "value": 17,
                  "text": "People Operations Specialist"
                },
                {
                  "value": 18,
                  "text": "Learning & Development Specialist"
                },
                {
                  "value": 19,
                  "text": "Trainer / Coach"
                },
                {
                  "value": 22,
                  "text": "Academic Researcher (Games / Education)"
                },
                {
                  "value": 25,
                  "text": "Education Designer (Serious / Learning Games)"
                },
                {
                  "value": 26,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 27,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{researchpeople[0].role} anyof [26]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{researchpeople[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 4,
                  "text": "0-1 Year"
                },
                {
                  "value": 5,
                  "text": "1-3 Year"
                },
                {
                  "value": 6,
                  "text": "3-5 Year"
                },
                {
                  "value": 7,
                  "text": "5-7 Year"
                },
                {
                  "value": 8,
                  "text": "7-10 Year"
                },
                {
                  "value": 9,
                  "text": "10+ Year"
                },
                {
                  "value": 10,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page8",
      "title": "QA & Testing",
      "description": "Tell us which QA & Testing areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "qatestingSkills",
          "visibleIf": "{areas} anyof ['QA & Testing']",
          "title": "QA & Testing",
          "description": "Tell us which QA & Testing areas you like and your level in each.”",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "QA Tester / Game Tester"
                },
                {
                  "value": 9,
                  "text": "QA Analyst"
                },
                {
                  "value": 11,
                  "text": "QA Engineer (Automation)"
                },
                {
                  "value": 12,
                  "text": "Test Automation Engineer"
                },
                {
                  "value": 14,
                  "text": "Functional Tester"
                },
                {
                  "value": 15,
                  "text": "Playtester"
                },
                {
                  "value": 16,
                  "text": "Compatibility / Platform Tester"
                },
                {
                  "value": 17,
                  "text": "Performance Tester"
                },
                {
                  "value": 18,
                  "text": "Localization QA Tester"
                },
                {
                  "value": 19,
                  "text": "Certification Tester (Console submission)"
                },
                {
                  "value": 20,
                  "text": "Security Tester (Game)"
                },
                {
                  "value": 21,
                  "text": "QA Manager"
                },
                {
                  "value": 25,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 26,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{qatestingSkills[0].role} anyof [25]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{qatestingSkills[0].level} anyof [10]"
            },
            {
              "name": "techstack",
              "title": "Techstack",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 1,
                  "text": "Jira / Confluence"
                },
                {
                  "value": 2,
                  "text": "Trello / Notion / ClickUp"
                },
                {
                  "value": 3,
                  "text": "TestRail / Zephyr / Qase (test case tools)"
                },
                {
                  "value": 4,
                  "text": "Unity Test Framework / Play Mode tests"
                },
                {
                  "value": 5,
                  "text": "Unreal Automation / Gauntlet"
                },
                {
                  "value": 6,
                  "text": "Selenium / Cypress / Playwright (UI automation)"
                },
                {
                  "value": 7,
                  "text": "Appium / mobile device testing tools"
                },
                {
                  "value": 8,
                  "text": "Jenkins / GitHub Actions / other CI"
                },
                {
                  "value": 9,
                  "text": "Postman / Insomnia (API testing)"
                },
                {
                  "value": 10,
                  "text": "Charles / Fiddler / Wireshark (network debugging)"
                },
                {
                  "value": 11,
                  "text": "Unity Profiler / Unreal Insights / performance tools"
                },
                {
                  "value": 12,
                  "text": "Console TRC / XR checklists (Sony / Microsoft / Nintendo)"
                },
                {
                  "value": 13,
                  "text": "Localization tools (Lokalise / Crowdin / memoQ)"
                },
                {
                  "value": 14,
                  "text": "Bug tracking only (no formal test cases)"
                },
                {
                  "value": 15,
                  "text": "Not sure yet"
                },
                {
                  "value": 16,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "colCount": 0,
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-7 Year"
                },
                {
                  "value": 7,
                  "text": "7-10 Year"
                },
                {
                  "value": 8,
                  "text": "10+ Year"
                },
                {
                  "value": 9,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customTechstack",
              "title": "If \"Other Tech\", write here.",
              "cellType": "text",
              "visibleIf": "{qatestingSkills[0].techstack} anyof [16]"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "cellType": "tagbox",
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page9",
      "title": "Marketing & Publishing",
      "description": "Tell us which Marketing & Publishing areas you like and your level in each.”",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "marketingpublishingSkills",
          "visibleIf": "{areas} anyof ['Marketing & Publishing']",
          "title": "Marketing & Publishing",
          "description": "Tell us which Marketing & Publishing areas you like and your level in each.”",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Marketing Manager"
                },
                {
                  "value": 9,
                  "text": "Brand Manager"
                },
                {
                  "value": 11,
                  "text": "Growth / Performance Marketer"
                },
                {
                  "value": 12,
                  "text": "User Acquisition Manager"
                },
                {
                  "value": 14,
                  "text": "Social Media Manager (Marketing)"
                },
                {
                  "value": 15,
                  "text": "Content Marketer"
                },
                {
                  "value": 16,
                  "text": "PR & Communications"
                },
                {
                  "value": 17,
                  "text": "Influencer Marketing Manager"
                },
                {
                  "value": 18,
                  "text": "Creative Producer (Trailers / Key Art)"
                },
                {
                  "value": 19,
                  "text": "Marketing Copywriter"
                },
                {
                  "value": 20,
                  "text": "Publishing Manager"
                },
                {
                  "value": 21,
                  "text": "Product Marketing Manager (Store pages)"
                },
                {
                  "value": 25,
                  "text": "Platform Relations Manager (Steam / console stores)"
                },
                {
                  "value": 26,
                  "text": "Store Page / ASO (Steam / mobile)"
                },
                {
                  "value": 27,
                  "text": "Launch / Release Producer (Publishing)"
                },
                {
                  "value": 28,
                  "text": "Partner Manager (External studios)"
                },
                {
                  "value": 29,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 30,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{marketingpublishingSkills[0].role} anyof [29]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{marketingpublishingSkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "isRequired": true,
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-7 Year"
                },
                {
                  "value": 7,
                  "text": "7-10 Year"
                },
                {
                  "value": 8,
                  "text": "10+ Year"
                },
                {
                  "value": 9,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "techstack",
              "title": "Techstack",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 1,
                  "text": "Meta Ads (Facebook / Instagram)"
                },
                {
                  "value": 2,
                  "text": "Google Ads"
                },
                {
                  "value": 3,
                  "text": "TikTok Ads"
                },
                {
                  "value": 4,
                  "text": "Twitter / X Ads"
                },
                {
                  "value": 5,
                  "text": "Steamworks (store & capsules)"
                },
                {
                  "value": 6,
                  "text": "App Store / Google Play Console"
                },
                {
                  "value": 7,
                  "text": "YouTube Studio / Creator tools"
                },
                {
                  "value": 8,
                  "text": "Mailchimp / Sendgrid (Email)"
                },
                {
                  "value": 9,
                  "text": "HubSpot / CRM tools"
                },
                {
                  "value": 10,
                  "text": "Google Analytics / GA4"
                },
                {
                  "value": 11,
                  "text": "App / game analytics tools (Firebase, GameAnalytics, etc.)"
                },
                {
                  "value": 12,
                  "text": "Social media schedulers (Hootsuite, Buffer, Later…)"
                },
                {
                  "value": 13,
                  "text": "I mostly work on strategy, not tools"
                },
                {
                  "value": 14,
                  "text": "Not sure yet"
                },
                {
                  "value": 15,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customTechStack",
              "title": "If \"Other Tech\", write here.",
              "cellType": "text",
              "visibleIf": "{marketingpublishingSkills[0].techstack} anyof [15]"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page10",
      "title": "Psychology",
      "description": "Tell us which Psychology areas you like and your level in each.",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "psychologySkills",
          "visibleIf": "{areas} anyof ['Item 1']",
          "title": "Psychology",
          "description": "Tell us which Psychology areas you like and your level in each.",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Game Psychologist (Player Experience)"
                },
                {
                  "value": 9,
                  "text": "Player Behavior Psychologist"
                },
                {
                  "value": 11,
                  "text": "Behavioral Scientist (Game & Players)"
                },
                {
                  "value": 12,
                  "text": "Motivation & Engagement Researcher"
                },
                {
                  "value": 14,
                  "text": "Cognitive Scientist (Attention & Learning in Games)"
                },
                {
                  "value": 15,
                  "text": "Player Wellbeing & Ethics Researcher"
                },
                {
                  "value": 16,
                  "text": "Children & Teens Game Specialist (Development Focus)"
                },
                {
                  "value": 17,
                  "text": "Cultural & Values Consultant (Religion / Culture in Games)"
                },
                {
                  "value": 29,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 30,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{psychologySkills[0].role} anyof [29]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{psychologySkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-7 Year"
                },
                {
                  "value": 7,
                  "text": "7-10 Year"
                },
                {
                  "value": 8,
                  "text": "10+ Year"
                },
                {
                  "value": 9,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page11",
      "title": "Islamic",
      "description": "Tell us which Islamic areas you like and your level in each.",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "islamicSkills",
          "visibleIf": "{areas} anyof ['Item 2']",
          "title": "Islamic",
          "description": "Tell us which Islamic areas you like and your level in each.",
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Qur’anic / Tafsir Consultant"
                },
                {
                  "value": 9,
                  "text": "Hadith & Sunnah Consultant"
                },
                {
                  "value": 11,
                  "text": "Fiqh Consultant (Islamic Law & Rulings"
                },
                {
                  "value": 12,
                  "text": "Aqidah / Theology Consultant"
                },
                {
                  "value": 14,
                  "text": "Sirah & Islamic History Consultant"
                },
                {
                  "value": 15,
                  "text": "Maqasid & Usul Consultant"
                },
                {
                  "value": 16,
                  "text": "Tasawwuf / Spirituality Consultant"
                },
                {
                  "value": 17,
                  "text": "Islamic Education Designer"
                },
                {
                  "value": 31,
                  "text": "Kalam Consultant"
                },
                {
                  "value": 29,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 30,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{islamicSkills[0].role} anyof [29]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{islamicSkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-7 Year"
                },
                {
                  "value": 7,
                  "text": "7-10 Year"
                },
                {
                  "value": 8,
                  "text": "10+ Year"
                },
                {
                  "value": 9,
                  "text": "20+ YEar"
                }
              ],
              "storeOthersAsComment": true
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "page12",
      "title": "Philosophy",
      "description": "Tell us which Philosophy areas you like and your level in each.",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "philosophySkills",
          "visibleIf": "{areas} anyof ['Item 3']",
          "title": "Philosophy",
          "description": "Tell us which Philosophy areas you like and your level in each.",
          "isRequired": true,
          "columns": [
            {
              "name": "role",
              "title": "Role",
              "cellType": "tagbox",
              "choices": [
                {
                  "value": 8,
                  "text": "Philosophy Consultant (Game Themes)"
                },
                {
                  "value": 9,
                  "text": "Moral Choices Advisor (Choices & Consequences)"
                },
                {
                  "value": 11,
                  "text": "Worldview & Ideology Consultant"
                },
                {
                  "value": 12,
                  "text": "Political & Social Philosophy Consultant"
                },
                {
                  "value": 14,
                  "text": "Existential Themes Consultant (Meaning & Identity)"
                },
                {
                  "value": 15,
                  "text": "Philosophy of Religion & Metaphysics Consultant"
                },
                {
                  "value": 16,
                  "text": "Philosophical Logic Consultant"
                },
                {
                  "value": 17,
                  "text": "Narrative Philosopher / Philosophical Writer"
                },
                {
                  "value": 31,
                  "text": "Cultural & Values Consultant (Philosophy + Culture)"
                },
                {
                  "value": 29,
                  "text": "Other (I will describe it)"
                },
                {
                  "value": 30,
                  "text": "Not sure yet"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "costumRole",
              "title": "If \"Other Role\", write here.",
              "cellType": "text",
              "visibleIf": "{philosophySkills[0].role} anyof [29]"
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "Learner"
                },
                {
                  "value": 2,
                  "text": "Beginner"
                },
                {
                  "value": 4,
                  "text": "Intermediate"
                },
                {
                  "value": 5,
                  "text": "Advanced"
                },
                {
                  "value": 6,
                  "text": "Expert"
                },
                {
                  "value": 9,
                  "text": "Director"
                },
                {
                  "value": 8,
                  "text": "[For Devs] Lead"
                },
                {
                  "value": 10,
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{philosophySkills[0].level} anyof [10]"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-7 Year"
                },
                {
                  "value": 7,
                  "text": "7-10 Year"
                },
                {
                  "value": 8,
                  "text": "10+ Year"
                },
                {
                  "value": 9,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "otherPage",
      "visibleIf": "{areas} anyof ['Other / Something else']",
      "title": "Other",
      "elements": [
        {
          "type": "matrixdynamic",
          "name": "otherSkills",
          "visibleIf": "{areas} anyof ['Other / Something else']",
          "title": "Other areas – roles and levels",
          "columns": [
            {
              "name": "area",
              "title": "Area (discipline)",
              "cellType": "text"
            },
            {
              "name": "role",
              "title": "Role",
              "cellType": "text",
              "isRequired": true
            },
            {
              "name": "level",
              "title": "Level",
              "cellType": "dropdown",
              "choices": [
                {
                  "value": "Item 1",
                  "text": "Learner"
                },
                {
                  "value": "Item 2",
                  "text": "Beginner"
                },
                {
                  "value": "Item 3",
                  "text": "Intermediate"
                },
                {
                  "value": "Item 4",
                  "text": "Advanced"
                },
                {
                  "value": "Item 5",
                  "text": "Expert"
                },
                {
                  "value": "Item 6",
                  "text": "Director"
                },
                {
                  "value": "Item 7",
                  "text": "Other (I will describe it)"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "customLevel",
              "title": "If \"Other Level\", write here.",
              "cellType": "text",
              "visibleIf": "{otherSkills[0].level} anyof ['Item 7']"
            },
            {
              "name": "experience",
              "title": "Experience",
              "cellType": "dropdown",
              "isRequired": true,
              "choices": [
                {
                  "value": 1,
                  "text": "0"
                },
                {
                  "value": 2,
                  "text": "0-6m"
                },
                {
                  "value": 3,
                  "text": "0-1 Year"
                },
                {
                  "value": 4,
                  "text": "1-3 Year"
                },
                {
                  "value": 5,
                  "text": "3-5 Year"
                },
                {
                  "value": 6,
                  "text": "5-10 Year"
                },
                {
                  "value": 7,
                  "text": "10+ Year"
                },
                {
                  "value": 8,
                  "text": "20+ Year"
                }
              ],
              "storeOthersAsComment": true
            },
            {
              "name": "techstack",
              "title": "Techstack -if you have-",
              "cellType": "text"
            }
          ],
          "choices": [
            1,
            2,
            3,
            4,
            5
          ],
          "cellType": "checkbox",
          "rowCount": 1,
          "addRowText": "ADD"
        }
      ]
    },
    {
      "name": "PInvestor",
      "visibleIf": "{Qstatusrole} anyof ['Item 7'] or {businessSkills[0].role} anyof [27]",
      "title": "Investor",
      "elements": [
        {
          "type": "checkbox",
          "name": "Qprefferedstage",
          "title": "Preferred stage to invest in",
          "choices": [
            {
              "value": "Item 1",
              "text": "Idea / prototype"
            },
            {
              "value": "Item 2",
              "text": "First playable / vertical slice"
            },
            {
              "value": "Item 3",
              "text": "In development (mid-production)"
            },
            {
              "value": "Item 4",
              "text": "Launched game (live / post-launch)"
            },
            {
              "value": "Item 5",
              "text": "I’m flexible about the stage"
            },
            {
              "value": "Item 6",
              "text": "I'm not sure yet"
            },
            {
              "value": "Item 7",
              "text": "Other (I will describe it)"
            },
            {
              "value": "Item 8",
              "text": "I prefer not to say"
            }
          ]
        },
        {
          "type": "text",
          "name": "QOprefferedstage",
          "visibleIf": "{Qprefferedstage} anyof ['Item 7']",
          "title": "Preferred stage to invest in"
        },
        {
          "type": "tagbox",
          "name": "Qdescribehimself",
          "title": "How would you describe yourself as an investor?",
          "choices": [
            {
              "value": "Item 1",
              "text": "Just exploring / learning"
            },
            {
              "value": "Item 2",
              "text": "Small angel investor"
            },
            {
              "value": "Item 3",
              "text": "Active angel investor (I already invested before)"
            },
            {
              "value": "Item 4",
              "text": "Professional / fund investor"
            },
            {
              "value": "Item 5",
              "text": "I prefer not to say"
            },
            {
              "value": "Item 6",
              "text": "Other (I will describe it)"
            },
            {
              "value": "Item 7",
              "text": "I'm not sure yet"
            }
          ]
        },
        {
          "type": "text",
          "name": "QOdescribehimself",
          "visibleIf": "{Qdescribehimself} anyof ['Item 6']",
          "title": "How would you describe yourself as an investor?"
        },
        {
          "type": "checkbox",
          "name": "Qsize",
          "title": "What is your usual investment size per project?",
          "choices": [
            {
              "value": "Item 1",
              "text": "Up to 5,000 USD"
            },
            {
              "value": "Item 2",
              "text": "5,000 – 25,000 USD"
            },
            {
              "value": "Item 3",
              "text": "25,000 – 100,000 USD"
            },
            {
              "value": "Item 4",
              "text": "More than 100,000 USD"
            },
            {
              "value": "Item 7",
              "text": "More than 100,001 USD"
            },
            {
              "value": "Item 5",
              "text": "I prefer not to say"
            },
            {
              "value": "Item 6",
              "text": "Other (I will describe it)"
            },
            {
              "value": "Item 8",
              "text": "I'm not sure yet"
            }
          ]
        },
        {
          "type": "text",
          "name": "QOsize",
          "visibleIf": "{Qsize} anyof ['Item 6']",
          "title": "What is your usual investment size per project?"
        },
        {
          "type": "checkbox",
          "name": "Qhowinvolved",
          "title": "How involved would you like to be in the projects you invest in?",
          "choices": [
            {
              "value": "Item 1",
              "text": "Funding only"
            },
            {
              "value": "Item 2",
              "text": "Funding + mentoring / advising"
            },
            {
              "value": "Item 3",
              "text": "Mentoring only (no funding right now)"
            },
            {
              "value": "Item 4",
              "text": "It depends on the project"
            },
            {
              "value": "Item 5",
              "text": "I prefer not to say"
            },
            {
              "value": "Item 6",
              "text": "Other (I will describe it)"
            },
            {
              "value": "Item 7",
              "text": "I'm not sure yet"
            }
          ]
        },
        {
          "type": "text",
          "name": "QOhowinvolved",
          "visibleIf": "{Qhowinvolved} anyof ['Item 6']",
          "title": "How involved would you like to be in the projects you invest in?"
        },
        {
          "type": "checkbox",
          "name": "QnotsupportGameTypes",
          "title": "Are there any types of games or themes you prefer not to support?",
          "choices": [
            {
              "value": "Item 1",
              "text": "Gambling"
            },
            {
              "value": "Item 2",
              "text": "Adult / explicit content"
            },
            {
              "value": "Item 3",
              "text": "Pay-to-win or heavy monetization"
            },
            {
              "value": "Item 4",
              "text": "Other (I will describe it)"
            },
            {
              "value": "Item 5",
              "text": "No specific limits"
            }
          ]
        },
        {
          "type": "text",
          "name": "QOnotsupportGameTypes",
          "visibleIf": "{QnotsupportGameTypes} anyof ['Item 4']",
          "title": "Are there any types of games or themes you prefer not to support?"
        },
        {
          "type": "text",
          "name": "Qanythingelse",
          "title": "Anything else we should know about your investing preferences?"
        }
      ]
    },
    {
      "name": "page19",
      "title": "Last Questions",
      "elements": [
        {
          "type": "text",
          "name": "Qjoinabletype",
          "title": "Which types of projects would you like to join between January and June 2026? (Jam, part-time)"
        },
        {
          "type": "text",
          "name": "Qaim3yearsago",
          "title": "Where would you like to be in games in 2–3 years?\n"
        },
        {
          "type": "text",
          "name": "Qabouthimself",
          "title": "Anything else we should know about you or your dreams in games or both?"
        },
        {
          "type": "boolean",
          "name": "Qkvkk",
          "title": "I understand that this form is used to match people and organize the community.",
          "isRequired": true
        }
      ]
    }
  ],
  "headerView": "advanced"
}