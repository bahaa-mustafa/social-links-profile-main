"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Language = "ar" | "en";

export default function Home() {
  const [lang, setLang] = useState<Language>("ar");
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const sectionsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") as Language;
    if (savedLang === "ar" || savedLang === "en") {
      setLang(savedLang);
    }
  }, []);

  // Update document direction and lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const toggleLanguage = () => {
    const newLang = lang === "ar" ? "en" : "ar";
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  };

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    Object.keys(sectionsRef.current).forEach((key) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsVisible((prev) => ({ ...prev, [key]: true }));
            }
          });
        },
        { threshold: 0.1 }
      );

      if (sectionsRef.current[key]) {
        observer.observe(sectionsRef.current[key]!);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Translations
  const translations = {
    ar: {
      hero: {
        title: "مطور Full-Stack وFrontend",
        subtitle: "شغوف ببناء واجهات مستخدم تفاعلية وتطوير تطبيقات ويب كاملة",
        contactBtn: "تواصل معي",
        hireBtn: "وظفني"
      },
      about: {
        title: "👤 نبذة تعريفية",
        p1: "مطور Full-Stack وFrontend جونيور، شغوف ببناء واجهات مستخدم تفاعلية وتطوير تطبيقات ويب كاملة من الفكرة للتنفيذ.",
        p2: "بشتغل على تحويل الأفكار لمنتجات حقيقة باستخدام تقنيات حديثة، وبركز دايمًا على تحسين تجربة المستخدم، الأداء، وتنظيم الكود.",
        p3: "ساعتي كبيرة في مشاركة المعرفة وبناء براند تقني قوي من خلال المشاريع العملية، الحلول الإبداعية، والتعلم المستمر."
      },
      skills: {
        title: "🛠 المهارات التقنية",
        frontend: "Frontend",
        backend: "Backend",
        tools: "Tools",
        softSkills: "Soft Skills"
      },
      projects: {
        title: "📂 أهم المشاريع",
        project1: {
          title: "نظام إدارة مهام Task Manager",
          description: "واجهة تفاعلية بـ React + إدارة State، API كاملة بـ Node.js + MongoDB، تسجيل دخول + صلاحيات + Dashboard"
        },
        project2: {
          title: "متجر إلكتروني E-Commerce",
          description: "منتجات + سلة مشتريات + فلاتر، Backend للتعامل مع الطلبات، تصميم احترافي + Responsive"
        },
        project3: {
          title: "Portfolio احترافي شخصي",
          description: "Next.js، Motion Animations، SEO Ready، PageSpeed عالي"
        },
        viewProject: "عرض المشروع →"
      },
      contact: {
        title: "📧 وسائل التواصل",
        subtitle: "يمكنك التواصل معي عبر أي من الوسائل التالية"
      },
      footer: {
        codedBy: "Coded by"
      }
    },
    en: {
      hero: {
        title: "Full-Stack & Frontend Developer",
        subtitle: "Passionate about building interactive user interfaces and complete web applications",
        contactBtn: "Contact Me",
        hireBtn: "Hire Me"
      },
      about: {
        title: "👤 About Me",
        p1: "I am a Junior Full-Stack and Frontend Developer passionate about building interactive user interfaces and complete web applications.",
        p2: "I enjoy turning ideas into real products using modern technologies, with strong focus on clean code, performance, and user experience.",
        p3: "I'm currently working on growing my personal brand by sharing valuable projects, continuous learning, and solving real-world problems through code."
      },
      skills: {
        title: "🛠 Technical Skills",
        frontend: "Frontend",
        backend: "Backend",
        tools: "Tools",
        softSkills: "Soft Skills"
      },
      projects: {
        title: "📂 Highlighted Projects",
        project1: {
          title: "Task Manager Application",
          description: "Built with React, Node.js, and MongoDB. Includes authentication, role management, and a full dashboard."
        },
        project2: {
          title: "Complete E-Commerce Platform",
          description: "Product system, filtering, cart, and backend order management."
        },
        project3: {
          title: "Personal Portfolio Website",
          description: "Developed with Next.js + animations + SEO + fully responsive."
        },
        viewProject: "View Project →"
      },
      contact: {
        title: "📧 Contact",
        subtitle: "You can reach me through any of the following channels"
      },
      footer: {
        codedBy: "Coded by"
      }
    }
  };

  const t = translations[lang];

  const frontendSkills = [
    "HTML", "CSS", "JavaScript", "React", "Next.js", 
    "TailwindCSS", "Bootstrap", "Redux", "Zustand"
  ];

  const backendSkills = [
    "Node.js", "Express", "MongoDB", "Mongoose", 
    "JWT Authentication", "REST APIs"
  ];

  const tools = [
    "Git & GitHub", "Docker", "Postman", 
    "Vercel", "Netlify", "Render"
  ];

  const softSkills = {
    ar: [
      "حل المشكلات", "التفكير المنطقي", "العمل ضمن فريق", 
      "إدارة الوقت", "القدرة على التعلم السريع"
    ],
    en: [
      "Problem-solving", "Logical thinking", "Teamwork", 
      "Time management", "Fast learning"
    ]
  };

  const projects = [
    {
      title: t.projects.project1.title,
      description: t.projects.project1.description,
      tech: ["React", "Node.js", "MongoDB", "JWT"],
      link: "#"
    },
    {
      title: t.projects.project2.title,
      description: t.projects.project2.description,
      tech: ["React", "Node.js", "MongoDB", "Express"],
      link: "#"
    },
    {
      title: t.projects.project3.title,
      description: t.projects.project3.description,
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "#"
    },
  ];

  const socialLinks = [
    { 
      href: "https://github.com/bahaa-mustafa", 
      label: "GitHub",
      icon: "🔗"
    },
    { 
      href: "https://www.linkedin.com/in/bahaa-badr", 
      label: "LinkedIn",
      icon: "💼"
    },
    { 
      href: "mailto:bahaa.mustafa@example.com", 
      label: "Email",
      icon: "📧"
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Language Toggle Button */}
      <button
        onClick={toggleLanguage}
        className={`fixed top-6 z-50 glass-strong px-4 py-2 rounded-lg font-bold text-white hover:scale-105 transition-all duration-300 hover-glow border border-purple-primary/30 hover:border-purple-primary ${
          lang === "ar" ? "left-6" : "right-6"
        }`}
      >
        {lang === "ar" ? "EN" : "عربي"}
      </button>

      {/* Hero Section */}
      <section 
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden"
      >
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 gradient-animated opacity-20"></div>
        
        <div 
          ref={(el) => (sectionsRef.current.hero = el)}
          className={`relative z-10 text-center max-w-4xl mx-auto ${
            isVisible.hero ? "animate-slide-up opacity-100" : "opacity-0"
          }`}
        >
          {/* Profile Image with Glow */}
          <div className="relative mb-8 inline-block">
            <div className="absolute inset-0 rounded-full bg-gradient-hero blur-2xl opacity-50 animate-glow"></div>
            <Image
              src="/avatar4.jpg"
              alt="Bahaa Badr"
              width={150}
              height={150}
              className="relative rounded-full border-4 border-purple-primary/50 shadow-2xl hover:scale-110 transition-transform duration-300"
              priority
            />
          </div>

          {/* Name with Gradient Text */}
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            Bahaa Badr
          </h1>

          {/* Headline */}
          <p className="text-xl md:text-2xl text-gray-300 mb-2">
            {t.hero.title}
          </p>
          <p className="text-lg md:text-xl text-gray-400 mb-8">
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 bg-gradient-purple-blue rounded-lg font-bold text-white hover:scale-105 transition-all duration-300 hover-glow shadow-lg"
            >
              {t.hero.contactBtn}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 bg-gradient-blue-pink rounded-lg font-bold text-white hover:scale-105 transition-all duration-300 hover-glow shadow-lg"
            >
              {t.hero.hireBtn}
            </button>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section 
        id="about"
        className="section-padding relative"
      >
        <div 
          ref={(el) => (sectionsRef.current.about = el)}
          className={`max-w-4xl mx-auto glass-strong rounded-2xl p-8 md:p-12 ${
            isVisible.about ? "animate-slide-up opacity-100" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl font-bold mb-6 gradient-text-purple text-center">
            {t.about.title}
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              {t.about.p1}
            </p>
            <p>
              {t.about.p2}
            </p>
            <p>
              {t.about.p3}
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section 
        id="skills"
        className="section-padding"
      >
        <div className="max-w-6xl mx-auto">
          <h2 
            ref={(el) => (sectionsRef.current.skills = el)}
            className={`text-4xl font-bold mb-12 gradient-text-cyan text-center ${
              isVisible.skills ? "animate-slide-up opacity-100" : "opacity-0"
            }`}
          >
            {t.skills.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Frontend Skills */}
          <div 
            className={`glass rounded-xl p-6 hover:scale-105 transition-all duration-300 hover-glow ${
              isVisible.skills ? "opacity-100" : "opacity-0"
            }`}
            style={{ 
              animation: isVisible.skills ? "slideUp 0.6s ease-out 0.1s both" : "none"
            }}
          >
              <h3 className="text-xl font-bold mb-4 gradient-text-purple">{t.skills.frontend}</h3>
              <div className="flex flex-wrap gap-2">
                {frontendSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-purple-primary/20 text-purple-primary rounded-full text-sm border border-purple-primary/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend Skills */}
            <div 
              className={`glass rounded-xl p-6 hover:scale-105 transition-all duration-300 hover-glow ${
                isVisible.skills ? "opacity-100" : "opacity-0"
              }`}
              style={{ 
                animation: isVisible.skills ? "slideUp 0.6s ease-out 0.2s both" : "none"
              }}
            >
              <h3 className="text-xl font-bold mb-4 gradient-text-cyan">{t.skills.backend}</h3>
              <div className="flex flex-wrap gap-2">
                {backendSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-cyan-primary/20 text-cyan-primary rounded-full text-sm border border-cyan-primary/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div 
              className={`glass rounded-xl p-6 hover:scale-105 transition-all duration-300 hover-glow ${
                isVisible.skills ? "opacity-100" : "opacity-0"
              }`}
              style={{ 
                animation: isVisible.skills ? "slideUp 0.6s ease-out 0.3s both" : "none"
              }}
            >
              <h3 className="text-xl font-bold mb-4 gradient-text-cyan">{t.skills.tools}</h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-primary/20 text-blue-primary rounded-full text-sm border border-blue-primary/30"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div 
              className={`glass rounded-xl p-6 hover:scale-105 transition-all duration-300 hover-glow ${
                isVisible.skills ? "opacity-100" : "opacity-0"
              }`}
              style={{ 
                animation: isVisible.skills ? "slideUp 0.6s ease-out 0.4s both" : "none"
              }}
            >
              <h3 className="text-xl font-bold mb-4 gradient-text-purple">{t.skills.softSkills}</h3>
              <div className="flex flex-wrap gap-2">
                {softSkills[lang].map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-pink-primary/20 text-pink-primary rounded-full text-sm border border-pink-primary/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        id="projects"
        className="section-padding"
      >
        <div className="max-w-6xl mx-auto">
          <h2 
            ref={(el) => (sectionsRef.current.projects = el)}
            className={`text-4xl font-bold mb-12 gradient-text text-center ${
              isVisible.projects ? "animate-slide-up opacity-100" : "opacity-0"
            }`}
          >
            {t.projects.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`glass-strong rounded-xl p-6 hover:scale-105 transition-all duration-300 hover-glow border-2 border-transparent hover:border-purple-primary/50 ${
                  isVisible.projects ? "opacity-100" : "opacity-0"
                }`}
                style={{ 
                  animation: isVisible.projects ? `slideUp 0.6s ease-out ${idx * 0.1}s both` : "none"
                }}
              >
                <h3 className="text-xl font-bold mb-3 gradient-text-purple">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-2 py-1 bg-gradient-purple-blue text-white rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={project.link}
                  className="text-purple-primary hover:text-purple-dark font-semibold text-sm"
                >
                  {t.projects.viewProject}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact"
        className="section-padding"
      >
        <div 
          ref={(el) => (sectionsRef.current.contact = el)}
          className={`max-w-2xl mx-auto text-center ${
            isVisible.contact ? "animate-slide-up opacity-100" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl font-bold mb-8 gradient-text">
            {t.contact.title}
          </h2>
          <p className="text-gray-300 mb-8">
            {t.contact.subtitle}
          </p>
          <div className="flex flex-col gap-4">
            {socialLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                target={link.href.startsWith("mailto:") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="w-full"
              >
                <button className="w-full glass-strong py-4 px-6 rounded-lg font-bold text-white hover:scale-105 transition-all duration-300 hover-glow border border-purple-primary/30 hover:border-purple-primary">
                  <span className={lang === "ar" ? "ml-2" : "mr-2"}>{link.icon}</span>
                  {link.label}
                </button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-sm">
        <p>
          {t.footer.codedBy}{" "}
          <Link
            href="https://github.com/bahaa-mustafa?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-text hover:underline font-bold"
          >
            Bahaa Badr
          </Link>
        </p>
      </footer>
    </main>
  );
}
