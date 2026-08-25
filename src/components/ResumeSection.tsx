import React, { useState } from 'react';
import { 
  Award, BookOpen, Film, Wrench, Building2, ExternalLink, ArrowUpRight, GraduationCap, 
  Sparkles, CheckCircle2, Clapperboard, Camera, Eye, Users, Scissors, Palette, Volume2, 
  Megaphone, Cpu, Terminal, Video, Layers, Check, Play, RefreshCw,
  Globe, Brain, Compass, Shield, Zap
} from 'lucide-react';
import { Reveal } from './Reveal';
import { WorksGallery } from './works/WorksGallery';
import { playSubtleClick } from '../utils/audioUtils';

export const ResumeSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'EDUCATION' | 'SKILLS' | 'EXPERIENCE' | 'MY_WORKS'>('EDUCATION');

  const educationList = [
    {
      degree: 'B.E. Cybersecurity Engineering',
      institution: 'Surya Engineering College, Erode',
      period: '2023 — 2027',
      details: 'Pursuing specialized engineering in Cybersecurity, merging network security, system architecture, and technical problem-solving with cinematic story research.',
      highlights: ['Cybersecurity Specialization', 'Technical Story & Cyber Research'],
    },
    {
      degree: 'SSLC & Higher Secondary Education (81%)',
      institution: 'Aanoor Vithyalaya Metric and Higher Secondary School, Muthur',
      period: 'Completed 2020',
      details: 'Completed higher secondary education with an 81% academic score, laying a strong analytical and academic foundation.',
      highlights: ['81% Academic Score', 'Muthur Campus'],
    },
    {
      degree: 'Self-Taught Masterclass: Video Editing, Python & Linux',
      institution: 'YouTube & Open-Source Learning Platforms',
      period: 'Beginning — Present',
      details: 'YouTube and open-source courses serve as my primary learning hub. Independently mastered video editing, Python programming, and Linux system administration from the ground up through self-directed learning.',
      highlights: ['Video Editing & Cutting', 'Python & Linux Administration', 'Continuous Open-Source Learning'],
    },
  ];

  const coreSkillStack = [
    {
      domain: '🎭 Creative Skills',
      color: 'from-amber-500/20 to-amber-900/10 border-amber-500/30 text-amber-200',
      badgeBg: 'bg-amber-400/10 border-amber-400/20 text-amber-200',
      skills: [
        'Storytelling',
        'Visualization',
        'Cinematography Knowledge',
        'Shot Vision & Coverage Planning',
        'Actor Direction',
        'Editing Sense',
        'Color & Mood',
        'Sound Design',
        'Marketing & Audience Psychology',
      ],
    },
    {
      domain: '💻 Technical Skills',
      color: 'from-sky-500/20 to-sky-900/10 border-sky-500/30 text-sky-200',
      badgeBg: 'bg-sky-400/10 border-sky-400/20 text-sky-200',
      skills: [
        'Full Stack Development',
        'Programming',
        'Basic Ethical Hacking',
        'AI Tools & Automation (n8n, OpenClaw)',
        'Website Development',
        'Portfolio Development',
      ],
    },
    {
      domain: '🎥 Film Production & Freelance Skills',
      color: 'from-emerald-500/20 to-emerald-900/10 border-emerald-500/30 text-emerald-200',
      badgeBg: 'bg-emerald-400/10 border-emerald-400/20 text-emerald-200',
      skills: [
        'Script Writing',
        'Storyboarding',
        'Advertisement Direction',
        'Sony A7S III Camera Operation',
        'DaVinci Resolve Video Editing',
        'Basic Sound Design & SFX',
        'Production Coordination',
        'Creative Direction',
      ],
    },
  ];

  const directorialDisciplines = [
    {
      id: '01',
      title: 'Storytelling',
      icon: BookOpen,
      badge: '10 Elements',
      skills: [
        'Story Structure',
        'Screenplay Writing',
        'Character Arc',
        'Conflict',
        'Emotional Payoff',
        'Scene Progression',
        'Pacing',
        'World Building',
        'Dialogue Writing',
        'Theme & Message',
      ],
    },
    {
      id: '02',
      title: 'Visualization',
      icon: Eye,
      badge: '9 Elements',
      skills: [
        'Scene Visualization',
        'Visual Storytelling',
        'Mood Creation',
        'Symbolism',
        'Visual Metaphors',
        'Composition Thinking',
        'Camera Imagination',
        'Transition Ideas',
        'Opening & Closing Scene Design',
      ],
    },
    {
      id: '03',
      title: 'Cinematography Knowledge',
      icon: Camera,
      badge: '11 Elements',
      skills: [
        'Camera Basics',
        'Camera Movement',
        'Lens Psychology',
        'Framing',
        'Composition',
        'Lighting',
        'Exposure',
        'Color Temperature',
        'Depth of Field',
        'Camera Blocking',
        'Visual Continuity',
      ],
    },
    {
      id: '04',
      title: 'Shot Vision (Shot Planning & Coverage)',
      icon: Layers,
      badge: '17 Elements',
      skills: [
        'Shot Division',
        'Shot Listing',
        'Storyboarding',
        'Master Shot Planning',
        'Coverage Planning',
        'Wide / Mid / Close-up Selection',
        'Insert Shots',
        'Cutaway Shots',
        'POV Shots',
        'Reaction Shots',
        'Establishing Shots',
        'Blocking',
        '180° Rule',
        'Eyeline Match',
        'Continuity Planning',
        'Scene Coverage Strategy',
        'Transition Planning',
      ],
    },
    {
      id: '05',
      title: 'Actor Direction',
      icon: Users,
      badge: '13 Elements',
      skills: [
        'Character Explanation',
        'Character Motivation',
        'Emotion Extraction',
        'Improvisation',
        'Body Language',
        'Facial Expressions',
        'Eye Movement',
        'Dialogue Delivery',
        'Performance Correction',
        'Chemistry Between Actors',
        'Beat Breakdown',
        'Subtext Explanation',
        'Character Consistency',
      ],
    },
    {
      id: '06',
      title: 'Editing Sense',
      icon: Scissors,
      badge: '11 Elements',
      skills: [
        'Cut Timing',
        'Rhythm',
        'Scene Pacing',
        'Match Cut',
        'Jump Cut',
        'Montage',
        'Parallel Editing',
        'Emotional Editing',
        'Transition Design',
        'Continuity Editing',
        'Trailer Thinking',
      ],
    },
    {
      id: '07',
      title: 'Color & Mood',
      icon: Palette,
      badge: '8 Elements',
      skills: [
        'Color Psychology',
        'Mood Creation',
        'Color Harmony',
        'Contrast',
        'Tone Consistency',
        'LUT Understanding',
        'Color Grading Basics',
        'Visual Identity',
      ],
    },
    {
      id: '08',
      title: 'Sound Design',
      icon: Volume2,
      badge: '10 Elements',
      skills: [
        'Foley',
        'Ambience',
        'Background Score Placement',
        'Silence Usage',
        'Sound Perspective',
        'Audio Layering',
        'Reverb & Echo',
        'Transition Sounds',
        'Emotional Sound Design',
        'Sound Continuity',
      ],
    },
    {
      id: '09',
      title: 'Marketing & Audience Understanding',
      icon: Megaphone,
      badge: '10 Elements',
      skills: [
        'Audience Psychology',
        'Trailer Strategy',
        'Teaser Design',
        'Poster Thinking',
        'Social Media Promotion',
        'Branding',
        'Market Trend Analysis',
        'Release Strategy',
        'Hook Creation',
        'Viral Content Thinking',
      ],
    },
  ];

  const experienceList = [
    {
      role: 'Ad Director',
      company: 'Twinkle Media Ad Film Agency',
      period: 'Feb 2026 — Present (4 Months)',
      description: 'Helming complete directorial responsibilities for commercial ad films. Executing creative direction, visual pacing, camera staging, and guiding on-set ad production from initial brief to final delivery.',
      tasks: [
        'Commercial Ad Film Direction & Concept Execution',
        'On-Set Directorial Supervision & Visual Storytelling',
        'Directing Camera Shots, Lighting Moods & Performances',
      ],
    },
    {
      role: 'Independent Director & Screenwriter',
      company: 'Independent Film Projects',
      period: '2023 — Present',
      description: 'Helming high-concept feature screenplays (including ONEGRID), short films, and visual teasers. Managing end-to-end creative development from script to pre-vis.',
      tasks: [
        'Feature Screenplay Drafting & Research',
        '3D Pre-visualization & Shot Listing',
      ],
    },
    {
      role: 'Content Writer & Shoot Coordinator',
      company: 'Twinkle Media Digital Marketing Agency',
      period: 'Nov 2024 — Feb 2026 (1.5 Years)',
      description: 'Conceptualized engaging social media reel content, managed artist availability, and handled end-to-end pre-production logistics—acting as the single point of contact bridging Director, Cameraman, Artists, and Clients.',
      tasks: [
        'Reel Content Conceptualization & Scriptwriting',
        'Artist Confirmation & Availability Scheduling',
        'Pre-Production Management & Single Point of Contact (Director, Cameraman, Artists & Clients)',
      ],
    },
    {
      role: 'Freelance Video Editor & Sound Designer',
      company: 'Freelance Services',
      period: 'Ongoing',
      description: 'Providing professional freelance video editing and audio post-production for clients. Delivering tight cut timing, visual rhythm, and layered soundscapes.',
      tasks: [
        'DaVinci Resolve Studio Video Editing',
        'Basic Sound Design & SFX Placement',
        'Narrative Rhythm & Scene Pacing Optimization',
      ],
    },
    {
      role: 'Freelance AI Automation Specialist',
      company: 'Freelance Services',
      period: 'Ongoing',
      description: 'Building intelligent open-source AI workflow automations and integrations to streamline content, technical pipelines, and business processes.',
      tasks: [
        'AI Workflow Automation using n8n & OpenClaw',
        'Custom System Integrations & Automated Pipelines',
        'Open-Source AI Tooling & Automation Setup',
      ],
    },
  ];

  const scrollToMobileSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const EducationView = () => (
    <div className="space-y-6 max-w-4xl">
      {educationList.map((edu, i) => (
        <Reveal key={edu.degree} delay={100 + i * 100}>
          <div className="rounded-2xl glass-panel p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 text-white/60 font-mono text-xs uppercase tracking-widest mb-1">
                  <GraduationCap size={16} />
                  <span>{edu.institution}</span>
                </div>
                <h3 className="text-2xl font-medium text-white">{edu.degree}</h3>
              </div>
              <span className="font-mono text-xs px-3 py-1 rounded-full glass-badge text-white self-start sm:self-auto">
                {edu.period}
              </span>
            </div>

            <p className="text-sm text-white/80 leading-relaxed">
              {edu.details}
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              {edu.highlights.map((hl) => (
                <span key={hl} className="font-mono text-xs text-white/90 glass-badge px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-white/80" />
                  {hl}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );

  const SkillsView = () => (
    <div className="space-y-6 sm:space-y-10">
      {/* Featured Core Mindset & Adaptability Box */}
      <Reveal delay={80}>
        <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-8 bg-gradient-to-r from-amber-950/40 via-purple-950/30 to-zinc-950 border border-amber-400/40 shadow-2xl relative overflow-hidden space-y-4 sm:space-y-6">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 border-b border-white/10 pb-3 sm:pb-4">
            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-amber-300 font-extrabold">
              <Sparkles size={14} className="text-amber-400 animate-pulse" />
              <span>Personal Mindset &amp; Core Strengths</span>
            </div>
            <span className="text-[10px] sm:text-xs font-mono text-emerald-400 font-semibold bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30 w-fit">
              Ready For Global &amp; High-Pressure Projects
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3 hover:border-amber-400/40 transition-all">
              <div className="p-2 sm:p-2.5 rounded-xl bg-amber-400/10 text-amber-300 border border-amber-400/20 shrink-0">
                <Globe size={18} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">Ready to Travel Worldwide 🌍</h4>
                <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed font-mono">
                  100% ready to travel across the world for shoots, global projects &amp; on-location directions.
                </p>
              </div>
            </div>

            <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3 hover:border-amber-400/40 transition-all">
              <div className="p-2 sm:p-2.5 rounded-xl bg-sky-400/10 text-sky-300 border border-sky-400/20 shrink-0">
                <Brain size={18} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">Strong Research Mindset 🧠</h4>
                <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed font-mono">
                  Deep investigative research into stories, worldbuilding, tech domains &amp; audience psychology.
                </p>
              </div>
            </div>

            <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3 hover:border-amber-400/40 transition-all">
              <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-400/10 text-emerald-300 border border-emerald-400/20 shrink-0">
                <Compass size={18} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">Logic Checker (Deep Thinking) 💡</h4>
                <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed font-mono">
                  Strict analytical logic, flaw checking, narrative coherence &amp; structured problem solving.
                </p>
              </div>
            </div>

            <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3 hover:border-amber-400/40 transition-all">
              <div className="p-2 sm:p-2.5 rounded-xl bg-purple-400/10 text-purple-300 border border-purple-400/20 shrink-0">
                <Shield size={18} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">Strong Composure &amp; Patience 🧘‍♂️</h4>
                <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed font-mono">
                  Calm, composed &amp; highly patient under intense set pressure, tight deadlines &amp; complex team dynamics.
                </p>
              </div>
            </div>

            <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3 hover:border-amber-400/40 transition-all sm:col-span-2 lg:col-span-2">
              <div className="p-2 sm:p-2.5 rounded-xl bg-pink-400/10 text-pink-300 border border-pink-400/20 shrink-0">
                <Zap size={18} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white mb-0.5">Easy Adaptability &amp; Effortlessly Flexible 🔄</h4>
                <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed font-mono">
                  Seamless adaptation to sudden shoot updates, multi-role requirements, tech tools &amp; fast-moving environments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Section Header */}
      <Reveal delay={100}>
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-300">
          <Clapperboard size={16} />
          <span>🎬 Darane's Core Skill Stack</span>
        </div>
      </Reveal>

      {/* Core Skill Stack Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {coreSkillStack.map((group, idx) => (
          <Reveal key={group.domain} delay={120 + idx * 80}>
            <div className={`rounded-2xl glass-card p-6 h-full border bg-gradient-to-br ${group.color} space-y-4`}>
              <h3 className="text-base font-bold tracking-tight text-white flex items-center gap-2 border-b border-white/10 pb-3">
                <span>{group.domain}</span>
              </h3>

              <div className="flex flex-wrap gap-2 pt-1">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs font-mono px-3 py-1.5 rounded-xl border flex items-center gap-1.5 ${group.badgeBg}`}
                  >
                    <Check size={12} className="shrink-0 text-white/90" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Deep Directorial Breakdown (9 Disciplines) */}
      <div className="pt-4 space-y-6">
        <Reveal delay={200}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/15 pb-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/80">
              <Sparkles size={16} className="text-amber-300" />
              <span>Directorial & Film Disciplines (9 Core Pillars)</span>
            </div>
            <span className="text-xs font-mono text-white/50">Comprehensive Film Mastery</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {directorialDisciplines.map((disc, i) => {
            const IconComponent = disc.icon;
            return (
              <Reveal key={disc.title} delay={100 + i * 50}>
                <div className="rounded-2xl glass-card p-6 h-full flex flex-col justify-between space-y-4 border border-white/15 hover:border-white/30 transition-all duration-300 group">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-semibold bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                        PILLAR {disc.id}
                      </span>
                      <span className="font-mono text-[10px] text-white/60 bg-black/40 px-2 py-0.5 rounded-md border border-white/10">
                        {disc.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-white/10 text-amber-200 group-hover:bg-white group-hover:text-black transition-colors">
                        <IconComponent size={18} />
                      </div>
                      <h4 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                        {disc.title}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {disc.skills.map((s) => (
                        <span
                          key={s}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/5 text-white/85 border border-white/10 hover:bg-white/15 hover:text-white transition-colors"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );

  const ExperienceView = () => (
    <div className="space-y-6 max-w-4xl">
      {experienceList.map((exp, i) => (
        <Reveal key={exp.role} delay={100 + i * 100}>
          <div className="rounded-2xl glass-panel p-6 sm:p-8 space-y-3 bg-black/60 border border-white/20 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/15 pb-3">
              <div>
                <div className="flex items-center gap-2 text-amber-300 font-mono text-xs uppercase tracking-widest mb-1 font-semibold">
                  <Building2 size={15} className="text-amber-400" />
                  <span>{exp.company}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">{exp.role}</h3>
              </div>
              <span className="font-mono text-xs px-3.5 py-1.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40 font-semibold self-start sm:self-auto shadow-sm">
                {exp.period}
              </span>
            </div>

            <p className="text-sm sm:text-base text-white/95 leading-relaxed pt-1 font-normal">
              {exp.description}
            </p>

            {exp.tasks && (
              <div className="pt-3 border-t border-white/15 flex flex-wrap gap-2">
                {exp.tasks.map((task) => (
                  <span
                    key={task}
                    className="font-mono text-xs text-white font-medium px-3 py-1.5 rounded-xl flex items-center gap-1.5 bg-black/70 border border-white/20 shadow-sm"
                  >
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                    <span>{task}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );

  return (
    <div className="relative z-10 w-full pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 px-4 sm:px-8 md:px-12 max-w-7xl mx-auto min-h-screen flex flex-col justify-start">
      {/* Section Header */}
      <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between border-b border-white/15 pb-6 sm:pb-8 mb-6 sm:mb-12">
        <div>
          <Reveal delay={100}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 glass-badge px-3 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-white mb-2.5 sm:mb-4">
              <Award size={12} className="text-amber-300" />
              <span>Resume &amp; Profile</span>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white drop-shadow-lg">
              Darane's Profile
            </h2>
          </Reveal>
        </div>

        {/* Unified Tab Selection Navigation — Responsive for Mobile & Desktop */}
        <div className="w-full md:w-auto">
          <Reveal delay={300}>
            <div className="flex items-center gap-1 glass-panel p-1 rounded-xl md:rounded-full overflow-x-auto custom-scrollbar">
              <button
                onClick={() => { playSubtleClick(); setActiveTab('EDUCATION'); }}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 rounded-lg md:rounded-full px-2.5 sm:px-4 py-2 md:py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-all duration-300 cursor-pointer shrink-0 active:scale-95 ${
                  activeTab === 'EDUCATION'
                    ? 'bg-white text-black font-bold shadow-lg'
                    : 'text-white/70 hover:text-white bg-white/5 md:bg-transparent'
                }`}
              >
                <GraduationCap size={13} className={activeTab === 'EDUCATION' ? 'text-amber-600' : 'text-white/60'} />
                <span>Edu</span>
              </button>
              <button
                onClick={() => { playSubtleClick(); setActiveTab('SKILLS'); }}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 rounded-lg md:rounded-full px-2.5 sm:px-4 py-2 md:py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-all duration-300 cursor-pointer shrink-0 active:scale-95 ${
                  activeTab === 'SKILLS'
                    ? 'bg-white text-black font-bold shadow-lg'
                    : 'text-white/70 hover:text-white bg-white/5 md:bg-transparent'
                }`}
              >
                <Sparkles size={13} className={activeTab === 'SKILLS' ? 'text-sky-600' : 'text-white/60'} />
                <span>Skills</span>
              </button>
              <button
                onClick={() => { playSubtleClick(); setActiveTab('EXPERIENCE'); }}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 rounded-lg md:rounded-full px-2.5 sm:px-4 py-2 md:py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-all duration-300 cursor-pointer shrink-0 active:scale-95 ${
                  activeTab === 'EXPERIENCE'
                    ? 'bg-white text-black font-bold shadow-lg'
                    : 'text-white/70 hover:text-white bg-white/5 md:bg-transparent'
                }`}
              >
                <Building2 size={13} className={activeTab === 'EXPERIENCE' ? 'text-emerald-600' : 'text-white/60'} />
                <span>Exp</span>
              </button>
              <button
                onClick={() => { playSubtleClick(); setActiveTab('MY_WORKS'); }}
                className={`flex-1 md:flex-initial flex items-center justify-center gap-1.5 rounded-lg md:rounded-full px-2.5 sm:px-4 py-2 md:py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-all duration-300 cursor-pointer shrink-0 active:scale-95 ${
                  activeTab === 'MY_WORKS'
                    ? 'bg-white text-black font-bold shadow-lg'
                    : 'text-white/70 hover:text-white bg-white/5 md:bg-transparent'
                }`}
              >
                <Film size={13} className={activeTab === 'MY_WORKS' ? 'text-purple-600' : 'text-white/60'} />
                <span>Works</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Main Tab Content View for both Mobile & Desktop */}
      <div className="w-full pb-6">
        {activeTab === 'EDUCATION' && <EducationView />}
        {activeTab === 'SKILLS' && <SkillsView />}
        {activeTab === 'EXPERIENCE' && <ExperienceView />}
        {activeTab === 'MY_WORKS' && <WorksGallery />}
      </div>

      {/* Quick Tab Switcher & Step Navigator */}
      <div className="flex items-center justify-between gap-3 pt-4 pb-4 border-t border-white/10">
        <button
          onClick={() => {
            playSubtleClick();
            if (activeTab === 'SKILLS') setActiveTab('EDUCATION');
            else if (activeTab === 'EXPERIENCE') setActiveTab('SKILLS');
            else if (activeTab === 'MY_WORKS') setActiveTab('EXPERIENCE');
          }}
          disabled={activeTab === 'EDUCATION'}
          className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all ${
            activeTab === 'EDUCATION'
              ? 'opacity-30 cursor-not-allowed text-white/40'
              : 'glass-badge hover:bg-white/15 text-white active:scale-95 cursor-pointer'
          }`}
        >
          <span>← Previous Tab</span>
        </button>

        <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-white/50">
          <span className={activeTab === 'EDUCATION' ? 'text-amber-300 font-bold' : ''}>Edu</span>
          <span>•</span>
          <span className={activeTab === 'SKILLS' ? 'text-amber-300 font-bold' : ''}>Skills</span>
          <span>•</span>
          <span className={activeTab === 'EXPERIENCE' ? 'text-amber-300 font-bold' : ''}>Exp</span>
          <span>•</span>
          <span className={activeTab === 'MY_WORKS' ? 'text-amber-300 font-bold' : ''}>Works</span>
        </div>

        {activeTab !== 'MY_WORKS' ? (
          <button
            onClick={() => {
              playSubtleClick();
              if (activeTab === 'EDUCATION') setActiveTab('SKILLS');
              else if (activeTab === 'SKILLS') setActiveTab('EXPERIENCE');
              else if (activeTab === 'EXPERIENCE') setActiveTab('MY_WORKS');
            }}
            className="px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 glass-badge hover:bg-white/15 text-amber-300 active:scale-95 cursor-pointer"
          >
            <span>Next Tab →</span>
          </button>
        ) : (
          <button
            onClick={() => {
              playSubtleClick();
              const el = document.getElementById('upcoming');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 bg-amber-400 text-black font-bold active:scale-95 transition-transform cursor-pointer shadow-md"
          >
            <span>Next: Screenplay →</span>
          </button>
        )}
      </div>

      {/* Bottom helper next CTA for mobile & desktop */}
      <div className="pt-4 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-widest text-white/60 text-center sm:text-left">
          Explore Feature Screenplay Draft &amp; Writing Log
        </span>
        <button
          onClick={() => {
            playSubtleClick();
            const el = document.getElementById('upcoming');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full sm:w-auto py-3 px-6 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform cursor-pointer"
        >
          <span>View Screenplay (ONEGRID)</span>
          <ArrowUpRight size={16} className="text-amber-400" />
        </button>
      </div>
    </div>
  );
};
