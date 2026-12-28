// Portfolio Marcel Richter – Übersetzungen und Seitenlogik
// ============================================
// Translations
// ============================================
const translations = {
  de: {
    // Navigation
    navHome: "Portfolio",
    navCV: "Lebenslauf",
    navContact: "Kontakt",
    navLinkedIn: "LinkedIn",

    // Toggle Buttons
    darkModeLight: "Dark Mode",
    darkModeDark: "Light Mode",
    languageDE: "English",
    languageEN: "Deutsch",
    mobileMenuClose: "Schließen",

    // Hero
    heroGreeting: "Hi, ich bin",
    heroSubtitle: "Masterstudent der Informatik an der LMU München",
    heroTagline:
      "Ich interessiere mich für hardwarenahe Software, zuverlässige Systeme und Kommunikation zwischen Geräten. Hier zeige ich Projekte und Skills, die ich im Studium und in eigenen Arbeiten aufgebaut habe.",

    // About
    aboutTitle: "Kurzprofil",
    aboutItem1: "Embedded Entwicklung mit Fokus auf C und C++",
    aboutItem2: "Grundlagen digitaler Systeme und Mikroprozessortechnik",
    aboutItem3: "Sensorik und Peripherie, Interrupts, Timer, Zustandsmaschinen",
    aboutItem4: "Embedded Linux Grundlagen und Tooling im Alltag",

    // Skills
    skillsTitle: "Skills & Tools",
    skillsHint:
      "Hinweis: Ich liste hier nur Dinge, die ich praktisch genutzt habe. Tiefe und Details zeige ich in den Projekten.",

    // Projects
    projectsTitle: "Projekte",

    // IoT Project (Automatic Light Controller)
    projectIoTTitle: "Automatic Light Controller",
    projectIoTSummary:
      "Automatische Lichtsteuerung basierend auf Umgebungshelligkeit. MQTT Telemetrie via HiveMQ, Auswertung und Visualisierung in Datacake.",
    projectIoTFeature1:
      "Helligkeit messen, Schwellwerte prüfen, Licht ein oder aus und Dimmen für Sunrise und Sunset",
    projectIoTFeature2:
      "MQTT Datenfluss: Arduino Nano sendet Payload an HiveMQ, Datacake decodiert und zeigt die Werte",

    projectMakeNowTitle: "DayFlow. GitHub Projekt",
    projectMakeNowSummary:
      "Open Source Projekt auf GitHub. Ein kleines Tool, das meinen Workflow automatisiert und wiederholbare Schritte vereinfacht.",

    projectRaidTitle: "Firmware Simulation. RAID Benchmarks",
    projectRaidSummary:
      "Praxisprojekt aus meiner Zeit bei Hyperstone. Simulation und Performance Tests im Umfeld von RAID Konfigurationen.",
    projectRaidFeature1:
      "Simulation der Firmware, strukturierte Auswertung von Testergebnissen",
    projectRaidFeature2:
      "Implementierung verschiedener RAID Konfigurationen für Leistungstests",
    projectRaidFeature3: "Automatisierung von Test-Szenarien und Datensammlung",
    projectRaidFeature4: "Dokumentation der Ergebnisse und Performance-Analysen",
    projectRaidGoal: "Entwicklung einer Firmware-Simulation zur Durchführung von Performance Tests und Benchmarks für verschiedene RAID-Konfigurationen. Das Projekt sollte es ermöglichen, die Auswirkungen unterschiedlicher RAID-Setups auf die Performance zu verstehen und zu quantifizieren.",
    projectRaidImplementation: "Die Implementierung begann mit der Analyse der verschiedenen RAID-Level und deren Charakteristiken. Es wurde eine Simulationsumgebung aufgebaut, die es ermöglichte, realistische Szenarien zu testen. Anschließend wurden automatisierte Test-Läufe für verschiedene Konfigurationen durchgeführt und die Performance-Metriken systematisch erfasst. Die Ergebnisse wurden dokumentiert und analysiert, um Optimierungsmöglichkeiten zu identifizieren.",
    projectRaidLesson1: "Performance-Tests erfordern sorgfältige Planung und Kontrolle von Variablen.",
    projectRaidLesson2: "Automatisierung ist essentiell für reproduzierbare und zuverlässige Ergebnisse.",
    projectRaidLesson3: "Gute Dokumentation der Test-Ergebnisse ist für die Nachvollziehbarkeit wichtig.",

    // Footer
    footerContact: "Kontakt",
    footerLinkedIn: "LinkedIn",
    footerImpressum: "Impressum",
    footerDatenschutz: "Datenschutz",

    // Contact Page
    contactTitle: "Kontakt aufnehmen",
    contactIntro:
      "Schreib mir gern eine Nachricht oder nutze das Kontaktformular. Ich freue mich auf deine Nachricht.",
    contactEmail: "E-Mail",
    contactName: "Name",
    contactNamePlaceholder: "Dein Name",
    contactEmailPlaceholder: "Deine E-Mail",
    contactMessage: "Nachricht",
    contactMessagePlaceholder: "Deine Nachricht",
    contactSubmit: "Nachricht senden",
    contactSending: "Wird gesendet...",
    contactError:
      "Fehler beim Senden. Bitte versuche es später erneut oder schreibe mir direkt per E-Mail.",
    contactValidation:
      "Bitte prüfe deine Eingaben und fülle alle Pflichtfelder aus.",
    contactBackHome: "Zurück zum Portfolio",
    contactHoneypotLabel: "Website",
    contactSuccessMessage: "Nachricht wurde gesendet. Weiterleitung läuft...",

    // Thank You Page
    thankYouTitle: "Danke für deine Nachricht",
    thankYouMessage:
      "Ich habe deine Nachricht erhalten und melde mich so bald wie möglich.",
    thankYouHome: "Zurück zum Portfolio",
    thankYouContact: "Noch eine Nachricht",
    thankYouLinkedIn: "LinkedIn",

    // CV Page
    cvTitle: "Lebenslauf",
    cvEducationTitle: "Ausbildung",
    cvEducationMasterDegree: "Master of Science - Informatik",
    cvEducationMasterDegreeShort: "Master of Science, Informatik",
    cvEducationMasterSchool: "LMU München",
    cvEducationMasterDescription:
      "Masterstudent der Informatik an der LMU München.",
    cvEducationBachelorDegree: "Bachelor of Science - Angewandte Informatik",
    cvEducationBachelorDegreeShort: "Bachelor of Science, Angewandte Informatik",
    cvEducationBachelorSchool: "HTWG Konstanz",
    cvEducationBachelorFocus: "Vertiefung: Embedded Systems",
    cvEducationBachelorDescription:
      "Abschluss in Angewandter Informatik mit Schwerpunkt auf Embedded Systems.",
    cvEducationDateBachelor: "02/2026",
    cvEduFhrDate: "2019",
    cvExperienceTitle: "Professionelle Erfahrung",
    cvExpWerkstudent: "Werkstudent",
    cvExpWerkstudentDate: "03/2023 - 02/2024",
    cvExpWerkstudentCompany: "Hyperstone GmbH, Konstanz",
    cvExpWerkstudentTask1: "RAID-Simulation und Konzeptüberarbeitung",
    cvExpWerkstudentTask2: "Simulation der Firmware",
    cvExpWerkstudentTask3: "Implementierung verschiedener RAID-Konfigurationen zum Leistungstest",
    cvExpWerkstudentDesc: "Schwerpunkt auf RAID Simulation und Konzeptüberarbeitung. Dazu habe ich die Firmware Simulation unterstützt und verschiedene RAID Konfigurationen implementiert, um Leistungsunterschiede messbar zu machen.",
    cvExpPraktikum: "Praktikum",
    cvExpPraktikumDate: "09/2022 - 02/2023",
    cvExpPraktikumCompany: "Hyperstone GmbH, Konstanz",
    cvExpPraktikumDesc: "Einstieg in das Firmware Umfeld. Fokus auf nachvollziehbares Testen, Dokumentation und sauberes Vorgehen im Team.",
    cvSkillsTitle: "Technische Skills",
    cvSkillC: "C",
    cvSkillCpp: "C++",
    cvSkillPython: "Python",
    cvSkillJava: "Java",
    cvSkillScala: "Scala",
    cvSkillVhdlBasics: "VHDL (Grundlagen)",
    cvSkillEmbeddedLinuxBasics: "Embedded Linux (Grundlagen)",
    cvSkillGit: "Git",
    cvSkillVSCode: "VS Code",
    cvSkillDebugging: "Debugging",
    cvEduFhrTitle: "Fachhochschulreife",
    cvEduFhrSchool: "Karl-Maybach-Gymnasium, Friedrichshafen",
    cvSkillCatSoftwareDev: "Softwareentwicklung",
    cvSkillGitVersioning: "Git Versionierung",
    cvSkillAgile: "Agiles Arbeiten",
    cvSkillCommunicationTech: "Kommunikationstechnik",
    cvSkillUbiquitousComputing: "Ubiquitous Computing",
    cvSkillDigitalSystems: "Digitale Systeme",
    cvSkillCatProgrammingLanguages: "Programmiersprachen",
    cvSkillCatEmbeddedSystems: "Embedded Systems",
    cvLanguagesTitle: "Sprachkenntnisse",
    cvLangGerman: "Deutsch",
    cvLangEnglish: "Englisch",
    cvLangFrench: "Französisch",
    cvLangSpanish: "Spanisch",
    cvDownload: "CV als PDF herunterladen",
    cvContactBtn: "Kontakt aufnehmen",
    cvPreviewTitle: "Lebenslauf",
    cvViewFull: "Vollständigen Lebenslauf ansehen",

    // Project Detail (shared)
    projectGoalTitle: "Ziel",
    projectContributionTitle: "Mein Beitrag",
    projectTechTitle: "Tech Stack",
    projectImplementationTitle: "Umsetzung",
    projectScreenshotsTitle: "Screenshots",
    projectLessonsTitle: "Lessons Learned",
    projectLinksTitle: "Links",
    projectBackToProjects: "← Zurück zu Projekten",
    projectContactCTA: "Kontakt",
    projectRepo: "GitHub Repository",
    projectDemo: "Live Demo",

    // IoT Project Details (Automatic Light Controller)
    projectIoTGoal:
      "Ziel des Projekts ist eine einfache, robuste Automatisierung für Raumlicht. Ein LDR misst die Umgebungshelligkeit. Bei niedriger Helligkeit schaltet das System das Licht ein, bei hoher Helligkeit wieder aus. Zusätzlich wird ein Sunrise und Sunset Use Case abgebildet, mit schrittweisem Dimmen bis aus oder bis volle Helligkeit.",
    projectIoTContrib1:
      "Sensoranbindung und Auslesen der Helligkeitswerte mit LDR am Arduino Nano",
    projectIoTContrib2:
      "Implementierung eines MQTT Clients und Versand strukturierter Payloads an einen HiveMQ Broker",
    projectIoTContrib3:
      "Schwellwertlogik, Dimmen für Sunrise und Sunset sowie einfache Fehlerfälle wie ungültige Messwerte",
    projectIoTImplementation:
      "Der Ablauf ist klar getrennt. Zuerst werden die Sensorwerte ausgelesen und plausibilisiert. Danach werden die Werte geprüft und als Payload per MQTT an den Broker gesendet. In Datacake wird die Payload decodiert und als Dashboard dargestellt. Auf Basis der Helligkeit wird der Lichtzustand gesetzt, inklusive Dimmverlauf für Sunrise und Sunset.",

    projectIoTImpl1:
      "Read and handle values: Messwertaufnahme und einfache Plausibilisierung",
    projectIoTImpl2:
      "Check values and send: Schwellwertprüfung, Payload erzeugen, MQTT Publish an HiveMQ",
    projectIoTImpl3:
      "Datacake decode: Payload decoding und Visualisierung als Dashboard",

    projectUseCaseTitle: "Use Case",
    projectIoTUseCase1:
      "Sunrise: Licht schrittweise dimmen, bis es komplett aus ist",
    projectIoTUseCase2:
      "Sunset: Licht einschalten und schrittweise auf volle Helligkeit dimmen",

    projectChallengesTitle: "Herausforderungen",
    projectIoTChallenge1:
      "Integration in ein Smart Home Setup mit mehreren Lampen war unerwartet aufwendig",
    projectIoTChallenge2:
      "Viele mögliche Komponenten und Ansätze. Zwei volle Tage gingen für Integrationsthemen verloren",

    projectIoTLesson1:
      "Systemintegration kostet oft mehr Zeit als die reine Sensorlogik. Eine klare Architektur spart Debugging",
    projectIoTLesson2:
      "Gute Dokumentation und eindeutige Schnittstellen sind entscheidend, wenn mehrere Tools zusammenspielen",

    projectFutureTitle: "Ausblick",
    projectIoTFuture1: "Integration in ioBroker weiterverfolgen",
    projectIoTFuture2:
      "Licht automatisch deaktivieren, wenn niemand zu Hause ist. Aktivieren bei Heimkehr",
    projectIoTFuture3:
      "Optionaler Weckmodus, z.B. sanftes Aufdimmen am Morgen",

    // Embedded Project Details
    projectEmbeddedGoal:
      "Entwicklung einer hardwarenahen Anwendung mit präzisem Timing. Das Projekt soll Interrupts, Timer und eine Zustandsmaschine nutzen, um echtzeitnahes Verhalten zu erreichen. Der Fokus liegt auf nachvollziehbarer Struktur und systematischem Debugging.",
    projectEmbeddedContrib1:
      "Design und Implementierung einer ereignisgesteuerten Zustandsmaschine",
    projectEmbeddedContrib2: "Konfiguration von Interrupts und Hardware-Timern",
    projectEmbeddedContrib3:
      "Systematisches Debugging mit Oszilloskop und Logausgaben",
    projectEmbeddedImplementation:
      "Die Umsetzung begann mit der Definition der Zustandsmaschine und der benötigten Events. Anschließend wurden die Hardware-Timer konfiguriert und Interrupt-Handler implementiert. Besonderes Augenmerk wurde auf minimale Interrupt-Laufzeiten und sichere Datenübergabe zwischen Interrupt- und Hauptkontext gelegt. Das Debugging erfolgte durch gezielte Logausgaben und Messungen mit dem Oszilloskop.",
    projectEmbeddedLesson1:
      "Klare Trennung zwischen Interrupt- und Hauptkontext ist essentiell.",
    projectEmbeddedLesson2:
      "Zustandsmaschinen machen komplexe Abläufe nachvollziehbar und testbar.",

    // CAN Project Details
    projectCANGoal:
      "Das Projekt beschäftigt sich mit der Erfassung von Temperaturdaten und deren Austausch zwischen mehreren Knoten über einen CAN-Bus. Der Fokus liegt auf einem strukturierten Nachrichtenformat, nachvollziehbarem Logging und sicherer Fehlerbehandlung bei Kommunikationsproblemen.",
    projectCANContrib1:
      "Definition eines strukturierten Nachrichtenformats für Sensordaten",
    projectCANContrib2: "Implementierung der CAN-Schnittstelle und Fehlerbehandlung",
    projectCANContrib3:
      "Logging-Mechanismus zur Nachvollziehbarkeit von Nachrichten und Fehlern",
    projectCANImplementation:
      "Die Umsetzung begann mit der Definition des Nachrichtenformats. Es wurde ein einfaches Protokoll definiert, das Sensor-ID, Temperaturwert und Checksumme enthält. Die CAN-Schnittstelle wurde konfiguriert und ein Empfangs- und Sendemechanismus implementiert. Besonderes Augenmerk wurde auf Fehlerszenarien wie verlorene Nachrichten und falsche Checksummen gelegt. Ein Logging-System protokolliert alle Nachrichten und Fehler für spätere Analyse.",
    projectCANLesson1:
      "Strukturierte Nachrichtenformate erleichtern Debugging und Wartung.",
    projectCANLesson2:
      "Logging ist unverzichtbar für die Analyse von Kommunikationsproblemen.",

    // Impressum (existing)
    impressumTitle: "Impressum",
    impressumTMGTitle: "Angaben gemäß § 5 TMG",
    impressumContactTitle: "Kontakt",

    // Datenschutz (existing)
    datenschutzTitle: "Datenschutz",

    // Shared legal buttons
    legalBackHome: "← Zurück zum Portfolio",

    // Impressum extra keys
    impressumAddressPlaceholder: "[Adresse Platzhalter]",
    impressumCityPlaceholder: "[PLZ Ort Platzhalter]",
    impressumDisclaimerTitle: "Haftungsausschluss",
    impressumContentLiabilityTitle: "Haftung für Inhalte",
    impressumContentLiabilityText:
      "Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann ich jedoch keine Gewähr übernehmen. Als Diensteanbieter bin ich gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.",
    impressumLinksLiabilityTitle: "Haftung für Links",
    impressumLinksLiabilityText:
      "Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Deshalb kann ich für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.",
    impressumCopyrightTitle: "Urheberrecht",
    impressumCopyrightText:
      "Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.",
    impressumExternalServicesTitle: "Externe Dienste",
    impressumExternalServicesIntro:
      "Diese Website nutzt folgende externe Dienste:",
    impressumServiceFormSubmit:
      "Kontaktformular-Service zur Übermittlung von Nachrichten",
    impressumServiceAOS: "JavaScript-Bibliothek für Scroll-Animationen",
    impressumServiceGitHubPages: "Hosting-Plattform für statische Websites",

    // Datenschutz page extra keys
    privacyIntroTitle: "Datenschutzerklärung",
    privacyIntroText:
      "Der Schutz deiner Daten ist mir wichtig. Diese Datenschutzerklärung informiert dich über die Verarbeitung personenbezogener Daten bei der Nutzung dieser Website.",
    privacyControllerTitle: "Verantwortlicher",
    privacyHostingTitle: "Hosting",
    privacyHostingText:
      "Diese Website wird auf GitHub Pages gehostet. GitHub kann technische Logdaten wie IP-Adressen, Browser-Typ und Zugriffszeiten erfassen. Weitere Informationen findest du in der Datenschutzerklärung von GitHub.",
    privacyGithubLinkText: "Datenschutzerklärung von GitHub",
    privacyContactFormTitle: "Kontaktformular",
    privacyContactFormText:
      "Das Kontaktformular nutzt den Dienst FormSubmit.co. Wenn du das Formular verwendest, werden folgende Daten übermittelt:",
    privacyContactFormItem1: "Name",
    privacyContactFormItem2: "E-Mail-Adresse",
    privacyContactFormItem3: "Nachrichteninhalt",
    privacyContactFormMoreText:
      "Diese Daten werden ausschließlich zur Bearbeitung deiner Anfrage verwendet. FormSubmit.co leitet die Nachricht per E-Mail an meine Adresse weiter. Weitere Informationen findest du in der Datenschutzerklärung von FormSubmit.",
    privacyFormSubmitLinkText: "Datenschutzerklärung von FormSubmit",
    privacyExternalResourcesTitle: "Externe Ressourcen",
    privacyExternalResourcesText:
      "Diese Website nutzt externe Ressourcen von Content Delivery Networks (CDNs). Beim Laden dieser Ressourcen kann deine IP-Adresse an den jeweiligen Anbieter übermittelt werden.",
    privacyExternalResourcesItem1: "AOS (Animate On Scroll) Bibliothek",
    privacyLegalBasisText:
      "Die Nutzung dieser Ressourcen erfolgt auf Grundlage einer Interessenabwägung gemäß Art. 6 Abs. 1 lit. f DSGVO, um eine optimale Bereitstellung der Website zu gewährleisten.",
    privacyLocalStorageTitle: "Lokale Speicherung (LocalStorage)",
    privacyLocalStorageText:
      "Diese Website nutzt den lokalen Speicher deines Browsers (LocalStorage) zur Speicherung deiner Einstellungen. Diese Daten verbleiben auf deinem Gerät und werden nicht an Server übermittelt.",
    privacyLocalStorageItem1Title: "Dark Mode Einstellung",
    privacyLocalStorageItem1Text:
      "Speichert deine Präferenz für den Dark Mode",
    privacyLocalStorageItem2Title: "Spracheinstellung",
    privacyLocalStorageItem2Text: "Speichert deine bevorzugte Sprache",
    privacyLocalStorageDeleteText:
      "Du kannst diese Daten jederzeit über die Browser-Einstellungen löschen.",
    privacyExternalLinksTitle: "Externe Links",
    privacyExternalLinksText:
      "Diese Website enthält Links zu externen Websites. Für die Inhalte und Datenschutzpraktiken dieser externen Seiten ist der jeweilige Anbieter verantwortlich.",
    privacyRightsTitle: "Deine Rechte",
    privacyRightsText:
      "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch bezüglich deiner personenbezogenen Daten. Bei Fragen zum Datenschutz kannst du dich jederzeit an mich wenden.",
    privacyChangesTitle: "Änderungen der Datenschutzerklärung",
    privacyChangesText:
      "Diese Datenschutzerklärung kann gelegentlich angepasst werden, um Änderungen der Website oder gesetzlicher Anforderungen zu berücksichtigen. Die aktuelle Version findest du stets auf dieser Seite.",
    privacyStatusDate: "Stand: Februar 2026"
  },

  en: {
    // Navigation
    navHome: "Portfolio",
    navCV: "CV",
    navContact: "Contact",
    navLinkedIn: "LinkedIn",

    // Toggle Buttons
    darkModeLight: "Dark Mode",
    darkModeDark: "Light Mode",
    languageDE: "English",
    languageEN: "Deutsch",
    mobileMenuClose: "Close",

    // Hero
    heroGreeting: "Hi, I'm",
    heroSubtitle: "Master's student in Computer Science at LMU Munich",
    heroTagline:
      "I'm interested in low-level software, reliable systems, and device communication. Here I showcase projects and skills I've developed during my studies and personal work.",

    // About
    aboutTitle: "Profile",
    aboutItem1: "Embedded development with focus on C and C++",
    aboutItem2:
      "Fundamentals of digital systems and microprocessor technology",
    aboutItem3: "Sensors and peripherals, interrupts, timers, state machines",
    aboutItem4: "Embedded Linux fundamentals and everyday tooling",

    // Skills
    skillsTitle: "Skills & Tools",
    skillsHint:
      "Note: I only list things I've used practically. Depth and details are shown in the projects.",

    // Projects
    projectsTitle: "Projects",

    // IoT Project (Automatic Light Controller)
    projectIoTTitle: "Automatic Light Controller",
    projectIoTSummary:
      "Automatic lighting control based on ambient brightness. MQTT telemetry via HiveMQ, processing and visualization in Datacake.",
    projectIoTFeature1:
      "Measure brightness, check thresholds, switch light on or off, plus dimming for sunrise and sunset",
    projectIoTFeature2:
      "MQTT data flow: Arduino Nano publishes payload to HiveMQ, Datacake decodes and visualizes the values",

    projectMakeNowTitle: "DayFlow. GitHub Project",
    projectMakeNowSummary:
      "Open Source project on GitHub. A small tool that automates my workflow and simplifies repetitive steps.",

    projectRaidTitle: "Firmware Simulation. RAID Benchmarks",
    projectRaidSummary:
      "Practical project from my time at Hyperstone. Simulation and performance testing in the RAID configuration environment.",
    projectRaidFeature1:
      "Firmware simulation, structured evaluation of test results",
    projectRaidFeature2:
      "Implementation of various RAID configurations for performance testing",
    projectRaidFeature3: "Automation of test scenarios and data collection",
    projectRaidFeature4: "Documentation of results and performance analysis",
    projectRaidGoal: "Development of a firmware simulation for conducting performance tests and benchmarks for various RAID configurations. The project should enable understanding and quantifying the impact of different RAID setups on performance.",
    projectRaidImplementation: "Implementation began with analyzing various RAID levels and their characteristics. A simulation environment was built that enabled testing realistic scenarios. Subsequently, automated test runs for various configurations were performed and performance metrics systematically captured. Results were documented and analyzed to identify optimization opportunities.",
    projectRaidLesson1: "Performance tests require careful planning and control of variables.",
    projectRaidLesson2: "Automation is essential for reproducible and reliable results.",
    projectRaidLesson3: "Good documentation of test results is important for traceability.",

    // Footer
    footerContact: "Contact",
    footerLinkedIn: "LinkedIn",
    footerImpressum: "Legal Notice",
    footerDatenschutz: "Privacy",

    // Contact Page
    contactTitle: "Get in Touch",
    contactIntro:
      "Feel free to send me a message or use the contact form. I'm looking forward to hearing from you.",
    contactEmail: "Email",
    contactName: "Name",
    contactNamePlaceholder: "Your Name",
    contactEmailPlaceholder: "Your Email",
    contactMessage: "Message",
    contactMessagePlaceholder: "Your Message",
    contactSubmit: "Send Message",
    contactSending: "Sending...",
    contactError:
      "Error sending message. Please try again later or email me directly.",
    contactValidation:
      "Please check your inputs and fill all required fields.",
    contactBackHome: "Back to Portfolio",
    contactHoneypotLabel: "Website",
    contactSuccessMessage: "Message sent. Redirecting...",

    // Thank You Page
    thankYouTitle: "Thank You for Your Message",
    thankYouMessage:
      "I've received your message and will get back to you as soon as possible.",
    thankYouHome: "Back to Portfolio",
    thankYouContact: "Send Another Message",
    thankYouLinkedIn: "LinkedIn",

    // CV Page
    cvTitle: "Curriculum Vitae",
    cvEducationTitle: "Education",
    cvEducationMasterDegree: "Master of Science - Computer Science",
    cvEducationMasterDegreeShort: "Master of Science, Computer Science",
    cvEducationMasterSchool: "LMU Munich",
    cvEducationMasterDescription:
      "Master's student in Computer Science at LMU Munich.",
    cvEducationBachelorDegree: "Bachelor of Science - Applied Computer Science",
    cvEducationBachelorDegreeShort: "Bachelor of Science, Applied Computer Science",
    cvEducationBachelorSchool: "HTWG Konstanz",
    cvEducationBachelorFocus: "Focus: Embedded Systems",
    cvEducationBachelorDescription:
      "Bachelor's degree in Applied Computer Science with a focus on Embedded Systems.",
    cvEducationDateBachelor: "02/2026",
    cvEduFhrTitle: "Fachhochschulreife",
    cvEduFhrSchool: "Karl-Maybach-Gymnasium, Friedrichshafen",
    cvEduFhrDate: "2019",
    cvExperienceTitle: "Professional Experience",
    cvExpWerkstudent: "Working Student",
    cvExpWerkstudentDate: "03/2023 - 02/2024",
    cvExpWerkstudentCompany: "Hyperstone GmbH, Konstanz",
    cvExpWerkstudentTask1: "RAID simulation and concept revision",
    cvExpWerkstudentTask2: "Firmware simulation",
    cvExpWerkstudentTask3: "Implementation of various RAID configurations for performance testing",
    cvExpWerkstudentDesc: "Focus on RAID simulation and concept revision. I supported firmware simulation and implemented various RAID configurations to measure performance differences.",
    cvExpPraktikum: "Internship",
    cvExpPraktikumDate: "09/2022 - 02/2023",
    cvExpPraktikumCompany: "Hyperstone GmbH, Konstanz",
    cvExpPraktikumDesc: "Entry into the firmware field. Focus on comprehensible testing, documentation and clean teamwork.",
    cvSkillsTitle: "Technical Skills",
    cvSkillC: "C",
    cvSkillCpp: "C++",
    cvSkillPython: "Python",
    cvSkillJava: "Java",
    cvSkillScala: "Scala",
    cvSkillVhdlBasics: "VHDL (basics)",
    cvSkillEmbeddedLinuxBasics: "Embedded Linux (basics)",
    cvSkillGit: "Git",
    cvSkillVSCode: "VS Code",
    cvSkillDebugging: "Debugging",
    cvEduFhrTitle: "University entrance qualification",
    cvEduFhrSchool: "Karl-Maybach-Gymnasium, Friedrichshafen",
    cvSkillCatSoftwareDev: "Software Development",
    cvSkillGitVersioning: "Git version control",
    cvSkillAgile: "Agile work",
    cvSkillCommunicationTech: "Communication Technology",
    cvSkillUbiquitousComputing: "Ubiquitous Computing",
    cvSkillDigitalSystems: "Digital Systems",
    cvSkillCatProgrammingLanguages: "Programming Languages",
    cvSkillCatEmbeddedSystems: "Embedded Systems",
    cvLanguagesTitle: "Languages",
    cvLangGerman: "German",
    cvLangEnglish: "English",
    cvLangFrench: "French",
    cvLangSpanish: "Spanish",
    cvDownload: "Download CV as PDF",
    cvContactBtn: "Get in Touch",
    cvPreviewTitle: "Curriculum Vitae",
    cvViewFull: "View Full CV",

    // Project Detail (shared)
    projectGoalTitle: "Goal",
    projectContributionTitle: "My Contribution",
    projectTechTitle: "Tech Stack",
    projectImplementationTitle: "Implementation",
    projectScreenshotsTitle: "Screenshots",
    projectLessonsTitle: "Lessons Learned",
    projectLinksTitle: "Links",
    projectBackToProjects: "← Back to Projects",
    projectContactCTA: "Contact",
    projectRepo: "GitHub Repository",
    projectDemo: "Live Demo",

    // IoT Project Details (Automatic Light Controller)
    projectIoTGoal:
      "The goal of this project is a simple and robust room lighting automation. An LDR measures ambient brightness. When brightness is low, the system turns the light on, and when it is high, it turns it off. In addition, the project implements sunrise and sunset use cases with stepwise dimming either down to off or up to full brightness.",
    projectIoTContrib1:
      "Sensor integration and reading ambient brightness via an LDR on an Arduino Nano",
    projectIoTContrib2:
      "Implemented an MQTT client and published structured payloads to a HiveMQ broker",
    projectIoTContrib3:
      "Threshold logic, sunrise and sunset dimming, plus basic error handling such as invalid sensor readings",
    projectIoTImplementation:
      "The flow is clearly separated. First, sensor values are read and validated. Then values are evaluated and sent as an MQTT payload to the broker. In Datacake, the payload is decoded and shown on a dashboard. Based on brightness, the light state is set, including dimming behavior for sunrise and sunset.",

    projectIoTImpl1:
      "Read and handle values: capture readings and basic validation",
    projectIoTImpl2:
      "Check values and send: threshold check, build payload, MQTT publish to HiveMQ",
    projectIoTImpl3:
      "Datacake decode: payload decoding and dashboard visualization",

    projectUseCaseTitle: "Use case",
    projectIoTUseCase1:
      "Sunrise: dim the light step by step until it is fully off",
    projectIoTUseCase2:
      "Sunset: turn the light on and dim up step by step to full brightness",

    projectChallengesTitle: "Challenges",
    projectIoTChallenge1:
      "Integrating into a smart home setup with multiple lamps was unexpectedly time consuming",
    projectIoTChallenge2:
      "Many possible components and approaches. Two full days were lost due to integration topics",

    projectIoTLesson1:
      "System integration often takes more time than sensor logic. A clear architecture reduces debugging",
    projectIoTLesson2:
      "Good documentation and clear interfaces are essential when multiple tools interact",

    projectFutureTitle: "Next steps",
    projectIoTFuture1: "Continue the integration with ioBroker",
    projectIoTFuture2:
      "Automatically disable the light when nobody is home and enable it when returning",
    projectIoTFuture3:
      "Optional wake up mode, for example gentle dim up in the morning",

    // Embedded Project Details
    projectEmbeddedGoal:
      "Development of a hardware-oriented application with precise timing. The project uses interrupts, timers, and a state machine to achieve real-time behavior. The focus is on comprehensible structure and systematic debugging.",
    projectEmbeddedContrib1:
      "Design and implementation of an event-driven state machine",
    projectEmbeddedContrib2:
      "Configuration of interrupts and hardware timers",
    projectEmbeddedContrib3:
      "Systematic debugging with oscilloscope and log outputs",
    projectEmbeddedImplementation:
      "Implementation began with defining the state machine and required events. Then hardware timers were configured and interrupt handlers implemented. Special attention was paid to minimal interrupt runtimes and safe data transfer between interrupt and main context. Debugging was done through targeted log outputs and oscilloscope measurements.",
    projectEmbeddedLesson1:
      "Clear separation between interrupt and main context is essential.",
    projectEmbeddedLesson2:
      "State machines make complex processes comprehensible and testable.",

    // CAN Project Details
    projectCANGoal:
      "The project deals with capturing temperature data and exchanging it between multiple nodes via a CAN bus. The focus is on structured message format, traceable logging, and safe error handling for communication problems.",
    projectCANContrib1:
      "Definition of a structured message format for sensor data",
    projectCANContrib2: "Implementation of CAN interface and error handling",
    projectCANContrib3:
      "Logging mechanism for traceability of messages and errors",
    projectCANImplementation:
      "Implementation began with defining the message format. A simple protocol was defined containing sensor ID, temperature value, and checksum. The CAN interface was configured and a receive and transmit mechanism implemented. Special attention was paid to error scenarios like lost messages and incorrect checksums. A logging system records all messages and errors for later analysis.",
    projectCANLesson1:
      "Structured message formats facilitate debugging and maintenance.",
    projectCANLesson2:
      "Logging is indispensable for analyzing communication problems.",

    // Impressum (existing)
    impressumTitle: "Legal Notice",
    impressumTMGTitle: "Information according to § 5 TMG",
    impressumContactTitle: "Contact",

    // Datenschutz (existing)
    datenschutzTitle: "Privacy Policy",

    // Shared legal buttons
    legalBackHome: "← Back to Portfolio",

    // Impressum extra keys
    impressumAddressPlaceholder: "[Address placeholder]",
    impressumCityPlaceholder: "78462 Constance",
    impressumDisclaimerTitle: "Disclaimer",
    impressumContentLiabilityTitle: "Liability for content",
    impressumContentLiabilityText:
      "The contents of these pages were created with great care. However, I cannot guarantee the accuracy, completeness, or timeliness of the content. As a service provider, I am responsible for my own content on these pages in accordance with general laws.",
    impressumLinksLiabilityTitle: "Liability for links",
    impressumLinksLiabilityText:
      "This website contains links to external third-party websites. I have no influence on their content. Therefore, I cannot assume any liability for this external content. The respective provider or operator of the linked pages is always responsible for their content.",
    impressumCopyrightTitle: "Copyright",
    impressumCopyrightText:
      "The content and works created by the site operator on these pages are subject to German copyright law. Duplication, processing, distribution, or any form of exploitation beyond the limits of copyright law require the written consent of the respective author or creator.",
    impressumExternalServicesTitle: "External services",
    impressumExternalServicesIntro:
      "This website uses the following external services:",
    impressumServiceFormSubmit:
      "Contact form service for message delivery",
    impressumServiceAOS: "JavaScript library for scroll animations",
    impressumServiceGitHubPages: "Hosting platform for static websites",

    // Datenschutz page extra keys
    privacyIntroTitle: "Privacy policy",
    privacyIntroText:
      "Protecting your data is important to me. This privacy policy informs you about the processing of personal data when using this website.",
    privacyControllerTitle: "Controller",
    privacyHostingTitle: "Hosting",
    privacyHostingText:
      "This website is hosted on GitHub Pages. GitHub may collect technical log data such as IP addresses, browser type, and access times. For more information, see GitHub's privacy statement.",
    privacyGithubLinkText: "GitHub privacy statement",
    privacyContactFormTitle: "Contact form",
    privacyContactFormText:
      "The contact form uses the service FormSubmit.co. When you use the form, the following data is transmitted:",
    privacyContactFormItem1: "Name",
    privacyContactFormItem2: "Email address",
    privacyContactFormItem3: "Message content",
    privacyContactFormMoreText:
      "This data is used exclusively to process your request. FormSubmit.co forwards the message to my email address. For more information, see FormSubmit's privacy policy.",
    privacyFormSubmitLinkText: "FormSubmit privacy policy",
    privacyExternalResourcesTitle: "External resources",
    privacyExternalResourcesText:
      "This website uses external resources from content delivery networks (CDNs). When these resources are loaded, your IP address may be transmitted to the respective provider.",
    privacyExternalResourcesItem1: "AOS (Animate On Scroll) library",
    privacyLegalBasisText:
      "These resources are used based on legitimate interests pursuant to Art. 6(1)(f) GDPR to ensure optimal delivery of the website.",
    privacyLocalStorageTitle: "Local storage (LocalStorage)",
    privacyLocalStorageText:
      "This website uses your browser's local storage (LocalStorage) to store your settings. This data remains on your device and is not transmitted to servers.",
    privacyLocalStorageItem1Title: "Dark mode setting",
    privacyLocalStorageItem1Text: "Stores your dark mode preference",
    privacyLocalStorageItem2Title: "Language setting",
    privacyLocalStorageItem2Text: "Stores your preferred language",
    privacyLocalStorageDeleteText:
      "You can delete this data at any time in your browser settings.",
    privacyExternalLinksTitle: "External links",
    privacyExternalLinksText:
      "This website contains links to external websites. The respective providers are responsible for the content and privacy practices of those sites.",
    privacyRightsTitle: "Your rights",
    privacyRightsText:
      "You have the right to access, rectification, erasure, restriction of processing, data portability, and objection regarding your personal data. If you have questions about privacy, you can contact me at any time.",
    privacyChangesTitle: "Changes to this privacy policy",
    privacyChangesText:
      "This privacy policy may be updated occasionally to reflect changes to the website or legal requirements. The current version is always available on this page.",
    privacyStatusDate: "Status: February 2026"
  }
};

// ============================================
// Inhalte Startseite + Lebenslauf (Stand 11/2026)
// Überschreibt bzw. ergänzt die Einträge oben.
// ============================================
Object.assign(translations.de, {
  navHome: "Portfolio",
  navCV: "Lebenslauf",
  navContact: "Kontakt",

  heroEyebrow: "M.Sc. Informatik · LMU München",
  heroLead:
    "Ich entwickle Software nah an der Hardware: Firmware, Speichersysteme und parallele Systeme. Im Master an der LMU vertiefe ich Systems, Embedded und Security.",
  heroStatus: "Offen für Werkstudentenstellen in München · Embedded, Firmware, Security",
  heroBtnProjects: "Projekte ansehen",
  heroBtnCV: "Lebenslauf (PDF)",
  portraitTag: "München, DE",

  fact1Value: "1,5 Jahre",
  fact1Label: "Firmware-Erfahrung bei Hyperstone",
  fact2Value: "B.Sc.",
  fact2Label: "Angewandte Informatik, HTWG Konstanz",
  fact3Value: "M.Sc.",
  fact3Label: "Informatik, LMU München, seit 2026",
  fact4Value: "Tutor",
  fact4Label: "Digitaltechnik an der HTWG",

  focusTitle: "Schwerpunkte",
  focusIntro: "Woran ich arbeite und was ich gerade vertiefe.",
  focus1Title: "Embedded & Firmware",
  focus1Text:
    "Firmware-Simulation, NAND-Flash-Speicherarchitekturen und RAID aus der Praxis bei Hyperstone. Dazu Cross-Compilation und Testen von Firmware-Tools.",
  focus2Title: "Parallele & verteilte Systeme",
  focus2Text:
    "Parallel Computing im Bachelor und Master, aktuell Grid- und Cloud-Computing sowie die Verifikation paralleler Programme.",
  focus3Title: "Security & Programmanalyse",
  focus3Text:
    "Im Master vertiefe ich Programmanalyse für Security und will sie mit hardwarenaher Entwicklung zusammenbringen.",

  expTitle: "Erfahrung",
  expWsTitle: "Werkstudent",
  expWsOrg: "Hyperstone GmbH · Konstanz",
  expWs1: "Simulation der Firmware zur Analyse und Optimierung der RAID-Performance",
  expWs2: "Implementierung und Test verschiedener RAID-Konfigurationen",
  expWs3: "Entwicklung und Einsatz eines Python-Modells zur Evaluierung des Firmware-Verhaltens",
  expPrTitle: "Praktikum",
  expPrOrg: "Hyperstone GmbH · Konstanz",
  expPr1: "Cross-Compilation und Testing von Firmware-Tools (hsfmt)",
  expPr2: "Einarbeitung in NAND-Flash-basierte Speicherarchitekturen und RAID-Konzepte",
  expTuTitle: "Tutor Digitaltechnik",
  expTuOrg: "HTWG Konstanz",
  expTuDate: "Während des Bachelors",
  expTu1: "Betreuung von Studierenden in der Lehrveranstaltung Digitaltechnik",

  projectsTitle: "Projekte",
  projectsIntro: "Aus Beruf, Studium und eigener Initiative.",
  projectMore: "Details ansehen",
  kindWork: "Beruf",
  kindThesis: "Bachelorarbeit",
  kindOpenSource: "Eigenes Projekt",
  kindIoT: "IoT",
  projectRaidTitle: "Firmware-Simulation & RAID-Performance",
  projectRaidSummary:
    "Bei Hyperstone: Firmware-Simulation und ein Python-Modell, um verschiedene RAID-Konfigurationen auf NAND-Flash-Basis zu bewerten und zu vergleichen.",
  projectThesisTitle: "Automatisierte Bewertung von Chatnachrichten",
  projectThesisSummary:
    "Bachelorarbeit an der HTWG: klassische ML-Modelle bewerten Chatnachrichten, LLM-gestützte Datenerweiterung vergrößert die Trainingsbasis.",
  projectMakeNowTitle: "DayFlow – KI-Tagesplaner",
  projectMakeNowSummary:
    "Macht aus freien Notizen per KI Aufgaben und realistische Tagespläne, jeder Vorschlag wird vom Nutzer bestätigt. Monorepo mit getesteter Scheduling-Engine.",
  projectIoTTitle: "Automatic Light Controller",
  projectIoTSummary:
    "Lichtsteuerung nach Umgebungshelligkeit mit Sunrise- und Sunset-Dimmung. Sensordaten gehen per MQTT über HiveMQ an ein Datacake-Dashboard.",

  skillsTitle: "Skills",
  skillsIntro: "Was ich praktisch eingesetzt habe. Den Kontext dazu findest du bei Erfahrung und Projekten.",
  skRowLang: "Programmiersprachen",
  skRowLangSub: "Schwerpunkt C, C++ und Python",
  skRowSys: "Systems & Embedded",
  skRowSysSub: "Beruf und Studium",
  skRowData: "Daten & ML",
  skRowDataSub: "Bachelorarbeit",
  skRowTools: "Tools & Methoden",
  skRowToolsSub: "Alltag und Projekte",

  ctaTitle: "Lass uns sprechen",
  ctaText: "Ich suche eine Werkstudentenstelle in München, gerne in IT, Softwareentwicklung, Embedded oder Security.",
  ctaBtn: "Nachricht schreiben",

  // Lebenslauf
  cvTitle: "Lebenslauf",
  cvSub: "Marcel Richter · Stand November 2026",
  cvDownload: "PDF herunterladen",
  cvEducationTitle: "Ausbildung",
  cvExperienceTitle: "Erfahrung",
  cvSkillsTitle: "Skills",
  cvToday: "heute",
  cvMscTitle: "M.Sc. Informatik",
  cvMscOrg: "LMU München",
  cvMscText: "Schwerpunkt auf parallelen und verteilten Systemen sowie IT-Security. Module (Auswahl, teils laufend):",
  cvBscTitle: "B.Sc. Angewandte Informatik",
  cvBscOrg: "HTWG Konstanz · Vertiefung Embedded Systems",
  cvBsc1: "Bachelorarbeit: automatisierte Bewertung von Chatnachrichten mit klassischen ML-Modellen und LLM-gestützter Datenerweiterung",
  cvBsc2: "Module u. a. Mikroprozessorsysteme, Digitale Systeme, Kommunikationstechnik, Ubiquitous Computing und Parallel Computing",
  cvBsc3: "Tutor für Digitaltechnik",
  cvEduFhrTitle: "Fachhochschulreife",
  cvEduFhrSchool: "Karl-Maybach-Gymnasium, Friedrichshafen",
  cvAsideContact: "Kontakt",
  cvAsideMessage: "Nachricht schreiben",
  cvLanguagesTitle: "Sprachen",
  cvLangGerman: "Deutsch",
  cvLangEnglish: "Englisch",
  cvLangFrench: "Französisch",
  cvLangSpanish: "Spanisch",
  cvLvlNative: "Muttersprache",
  cvInterestsTitle: "Interessen",
  cvInt1: "Wandern",
  cvInt2: "Rennradfahren",
  cvInt3: "Foto- und Videografie",
  cvInt4: "Digitale Innovationen",

  // Projektseite RAID
  projectRaidFeature1: "Simulation der Firmware zur Analyse und Optimierung der RAID-Performance",
  projectRaidFeature2: "Implementierung und Test verschiedener RAID-Konfigurationen",
  projectRaidFeature3: "Entwicklung und Einsatz eines Python-Modells zur Evaluierung des Firmware-Verhaltens",
  projectRaidFeature4: "Grundlage aus dem Praktikum: NAND-Flash-Speicherarchitekturen, RAID-Konzepte und Cross-Compilation von Firmware-Tools",
  projectRaidGoal:
    "Verstehen und messbar machen, wie sich unterschiedliche RAID-Konfigurationen auf die Performance von NAND-Flash-basierten Speichern auswirken, ohne dafür jedes Setup auf echter Hardware aufbauen zu müssen.",
  projectRaidImplementation:
    "Ausgangspunkt waren die RAID-Konzepte und die NAND-Flash-Architektur. Auf Basis der Firmware-Simulation habe ich verschiedene RAID-Konfigurationen umgesetzt und getestet und die Ergebnisse mit einem eigenen Python-Modell ausgewertet, um Leistungsunterschiede vergleichbar zu machen.",

  // Datenschutz/Impressum: AOS entfernt
  privacyExternalResourcesText:
    "Diese Website lädt keine Skripte, Schriften oder Stylesheets von externen Servern. Alle Ressourcen werden direkt über GitHub Pages ausgeliefert.",
  privacyStatusDate: "Stand: November 2026"
});

Object.assign(translations.en, {
  navHome: "Portfolio",
  navCV: "CV",
  navContact: "Contact",

  heroEyebrow: "M.Sc. Computer Science · LMU Munich",
  heroLead:
    "I build software close to the hardware: firmware, storage systems and parallel systems. In my Master's at LMU Munich I'm going deeper into systems, embedded and security.",
  heroStatus: "Open to working-student roles in Munich · Embedded, firmware, security",
  heroBtnProjects: "View projects",
  heroBtnCV: "CV (PDF)",
  portraitTag: "Munich, DE",

  fact1Value: "1.5 years",
  fact1Label: "Firmware experience at Hyperstone",
  fact2Value: "B.Sc.",
  fact2Label: "Applied Computer Science, HTWG Konstanz",
  fact3Value: "M.Sc.",
  fact3Label: "Computer Science, LMU Munich, since 2026",
  fact4Value: "Tutor",
  fact4Label: "Digital logic at HTWG",

  focusTitle: "Focus areas",
  focusIntro: "What I work on and what I'm digging into right now.",
  focus1Title: "Embedded & firmware",
  focus1Text:
    "Firmware simulation, NAND flash storage architectures and RAID from hands-on work at Hyperstone. Plus cross-compiling and testing firmware tools.",
  focus2Title: "Parallel & distributed systems",
  focus2Text:
    "Parallel computing in my Bachelor's and Master's, currently grid and cloud computing and the verification of parallel programs.",
  focus3Title: "Security & program analysis",
  focus3Text:
    "In my Master's I'm studying program analysis for security and want to combine it with low-level development.",

  expTitle: "Experience",
  expWsTitle: "Working Student",
  expWsOrg: "Hyperstone GmbH · Konstanz",
  expWs1: "Simulated firmware to analyse and optimise RAID performance",
  expWs2: "Implemented and tested different RAID configurations",
  expWs3: "Built and used a Python model to evaluate firmware behaviour",
  expPrTitle: "Intern",
  expPrOrg: "Hyperstone GmbH · Konstanz",
  expPr1: "Cross-compilation and testing of firmware tools (hsfmt)",
  expPr2: "Got up to speed on NAND flash storage architectures and RAID concepts",
  expTuTitle: "Tutor, Digital Logic",
  expTuOrg: "HTWG Konstanz",
  expTuDate: "During my Bachelor's",
  expTu1: "Supported students in the digital logic course",

  projectsTitle: "Projects",
  projectsIntro: "From work, university and my own initiative.",
  projectMore: "View details",
  kindWork: "Work",
  kindThesis: "Bachelor thesis",
  kindOpenSource: "Side project",
  kindIoT: "IoT",
  projectRaidTitle: "Firmware simulation & RAID performance",
  projectRaidSummary:
    "At Hyperstone: firmware simulation and a Python model to evaluate and compare RAID configurations on NAND flash.",
  projectThesisTitle: "Automated rating of chat messages",
  projectThesisSummary:
    "Bachelor thesis at HTWG: classical ML models rate chat messages, LLM-based data augmentation enlarges the training set.",
  projectMakeNowTitle: "DayFlow – AI day planner",
  projectMakeNowSummary:
    "Turns free-form notes into tasks and realistic day plans with AI, and the user confirms every suggestion. Monorepo with a tested scheduling engine.",
  projectIoTTitle: "Automatic Light Controller",
  projectIoTSummary:
    "Light control based on ambient brightness with sunrise and sunset dimming. Sensor data travels via MQTT and HiveMQ to a Datacake dashboard.",

  skillsTitle: "Skills",
  skillsIntro: "What I've actually used. You'll find the context under experience and projects.",
  skRowLang: "Programming languages",
  skRowLangSub: "Mainly C, C++ and Python",
  skRowSys: "Systems & embedded",
  skRowSysSub: "Work and university",
  skRowData: "Data & ML",
  skRowDataSub: "Bachelor thesis",
  skRowTools: "Tools & methods",
  skRowToolsSub: "Day-to-day and projects",

  ctaTitle: "Let's talk",
  ctaText: "I'm looking for a working-student role in Munich, ideally in IT, software development, embedded or security.",
  ctaBtn: "Send a message",

  cvTitle: "Curriculum Vitae",
  cvSub: "Marcel Richter · as of November 2026",
  cvDownload: "Download PDF",
  cvEducationTitle: "Education",
  cvExperienceTitle: "Experience",
  cvSkillsTitle: "Skills",
  cvToday: "present",
  cvMscTitle: "M.Sc. Computer Science",
  cvMscOrg: "LMU Munich",
  cvMscText: "Focus on parallel and distributed systems and IT security. Modules (selection, some in progress):",
  cvBscTitle: "B.Sc. Applied Computer Science",
  cvBscOrg: "HTWG Konstanz · Specialisation: Embedded Systems",
  cvBsc1: "Thesis: automated rating of chat messages using classical ML models and LLM-based data augmentation",
  cvBsc2: "Modules include microprocessor systems, digital systems, communications engineering, ubiquitous computing and parallel computing",
  cvBsc3: "Tutor for digital logic",
  cvEduFhrTitle: "University entrance qualification (Fachhochschulreife)",
  cvEduFhrSchool: "Karl-Maybach-Gymnasium, Friedrichshafen",
  cvAsideContact: "Contact",
  cvAsideMessage: "Send a message",
  cvLanguagesTitle: "Languages",
  cvLangGerman: "German",
  cvLangEnglish: "English",
  cvLangFrench: "French",
  cvLangSpanish: "Spanish",
  cvLvlNative: "Native",
  cvInterestsTitle: "Interests",
  cvInt1: "Hiking",
  cvInt2: "Road cycling",
  cvInt3: "Photography and videography",
  cvInt4: "Digital innovation",

  projectRaidFeature1: "Simulated firmware to analyse and optimise RAID performance",
  projectRaidFeature2: "Implemented and tested different RAID configurations",
  projectRaidFeature3: "Built and used a Python model to evaluate firmware behaviour",
  projectRaidFeature4: "Foundation from my internship: NAND flash storage architectures, RAID concepts and cross-compiling firmware tools",
  projectRaidGoal:
    "Understand and measure how different RAID configurations affect the performance of NAND flash storage, without building every setup on real hardware.",
  projectRaidImplementation:
    "I started from the RAID concepts and the NAND flash architecture. On top of the firmware simulation I implemented and tested different RAID configurations and evaluated the results with my own Python model to make performance differences comparable.",

  privacyExternalResourcesText:
    "This website does not load scripts, fonts or stylesheets from external servers. All resources are served directly by GitHub Pages.",
  privacyStatusDate: "As of November 2026"
});

// Stand FlowCV-Export 11/2026
Object.assign(translations.de, {
 "heroLead": "Ich entwickle Software nah an der Hardware: Firmware für NAND-Flash-Controller, Mikrocontroller in C und Assembler, parallele Systeme. Im Master an der LMU vertiefe ich Systems und Security.",
 "heroStatus": "Ab sofort verfügbar · Vollzeit oder als Werkstudent",
 "focus1Text": "1,5 Jahre Firmware für NAND-Flash-Controller bei Hyperstone: Simulation, RAID, Cross-Compilation. Dazu Mikrocontroller in C und Assembler aus den Embedded-Laboren.",
 "focus3Text": "Program Analysis for Security im Master, dazu Grundlagen in Kryptographie, Secure Coding, Fuzzing und Pentesting.",
 "expWsTitle": "Werkstudent Software/Firmware",
 "expWs1": "Simulation von Controller-Firmware zur Analyse und Optimierung der RAID-Performance",
 "expWs2": "Implementierung und Test verschiedener RAID-Konfigurationen für NAND-Flash-Speicher",
 "expWs3": "Entwicklung eines Python-Modells zur Bewertung des Firmware-Verhaltens",
 "expPrTitle": "Praktikant (Praxissemester)",
 "expTuDate": "WiSe 2024/25",
 "kindLab": "Labor",
 "kindTeam": "Teamprojekt · 1,0",
 "projectLabTitle": "Embedded-Laborprojekte",
 "projectLabSummary": "Vertiefung Embedded Systems an der HTWG: MSP430-Mikrocontroller in C und Assembler, Peripherie über UART, SPI und I²C, Embedded Linux auf dem Raspberry Pi und Schaltungsentwurf in VHDL für FPGAs.",
 "projectFlowTitle": "flowculate – Kundenlaufweg-Analyse",
 "projectFlowSummary": "Web-App aus einem 5er-Team an der HTWG, mit 1,0 bewertet. Ich habe das Frontend mit Umfrage-Flow und Layout-Editor umgesetzt.",
 "projectThesisTitle": "ML-Pipeline zur Bewertung von Chatnachrichten",
 "projectThesisSummary": "Bachelorarbeit: leakage-freie Python-Pipeline für rund 2.500 Nachrichten mit 20 Kriterien. Synthetische Trainingsdaten mit lokalem LLM (Gemma 3 via Ollama), vier Modelle mit 6-facher Kreuzvalidierung verglichen.",
 "skRowLang": "Programmierung",
 "skRowSys": "Embedded & Systems",
 "skRowSysSub": "Beruf, Labor und Studium",
 "skRowSec": "Security",
 "skRowSecSub": "Grundlagen",
 "skRowTools": "Tools",
 "ctaText": "Ich bin ab sofort offen für Vollzeitstellen in München, Konstanz, der Schweiz, Kopenhagen, Stockholm oder Oslo und für Werkstudentenstellen in München (bis 16 h/Woche). Für eine Vollzeitstelle würde ich meinen Master pausieren. Mich interessieren Embedded Software, Softwareentwicklung und Security.",
 "cvMscDate": "04/2026 – 09/2028 (vsl.)",
 "cvMscText": "Schwerpunkt auf parallelen und verteilten Systemen sowie IT-Security. Module (Auswahl, teils laufend):",
 "cvBsc1": "Bachelorarbeit: ML-Pipeline zur Bewertung von Chatnachrichten (scikit-learn, Sentence Transformers, synthetische Daten mit Gemma 3 via Ollama)",
 "cvBsc2": "Embedded-Labore: MSP430 in C und Assembler, UART/SPI/I²C, Embedded Linux auf dem Raspberry Pi, VHDL für FPGAs",
 "cvBsc3": "Tutor für Digitaltechnik (WiSe 2024/25)",
 "cvBsc4": "Teamprojekt flowculate (Note 1,0): Frontend in Next.js und TypeScript",
 "cvLvlEn": "C1",
 "cvLvlFr": "A2"
});
Object.assign(translations.en, {
 "heroLead": "I build software close to the hardware: firmware for NAND flash controllers, microcontrollers in C and assembly, parallel systems. In my Master's at LMU Munich I'm going deeper into systems and security.",
 "heroStatus": "Available now · full-time or as a working student",
 "focus1Text": "1.5 years of firmware for NAND flash controllers at Hyperstone: simulation, RAID, cross-compilation. Plus microcontrollers in C and assembly from the embedded labs.",
 "focus3Text": "Program Analysis for Security in my Master's, plus basics in cryptography, secure coding, fuzzing and pentesting.",
 "expWsTitle": "Working Student, Software/Firmware",
 "expWs1": "Simulated controller firmware to analyse and optimise RAID performance",
 "expWs2": "Implemented and tested different RAID configurations for NAND flash storage",
 "expWs3": "Built a Python model to evaluate firmware behaviour",
 "expPrTitle": "Intern (practical semester)",
 "expTuDate": "Winter 2024/25",
 "kindLab": "Lab",
 "kindTeam": "Team project · 1.0",
 "projectLabTitle": "Embedded lab projects",
 "projectLabSummary": "Embedded systems specialisation at HTWG: MSP430 microcontrollers in C and assembly, peripherals via UART, SPI and I²C, embedded Linux on the Raspberry Pi and circuit design in VHDL for FPGAs.",
 "projectFlowTitle": "flowculate – customer path analysis",
 "projectFlowSummary": "Web app built by a team of five at HTWG, graded 1.0 (top grade). I built the frontend with the survey flow and layout editor.",
 "projectThesisTitle": "ML pipeline for rating chat messages",
 "projectThesisSummary": "Bachelor thesis: leakage-free Python pipeline for about 2,500 messages across 20 criteria. Synthetic training data from a local LLM (Gemma 3 via Ollama), four models compared with 6-fold cross-validation.",
 "skRowLang": "Programming",
 "skRowSys": "Embedded & systems",
 "skRowSysSub": "Work, labs and university",
 "skRowSec": "Security",
 "skRowSecSub": "Fundamentals",
 "skRowTools": "Tools",
 "ctaText": "I'm open to full-time roles in Munich, Konstanz, Switzerland, Copenhagen, Stockholm or Oslo, and to working-student positions in Munich (up to 16 h/week), starting now. For a full-time role, I would pause my Master's. I'm interested in embedded software, software development and security.",
 "cvMscDate": "04/2026 – 09/2028 (expected)",
 "cvMscText": "Focus on parallel and distributed systems and IT security. Modules (selection, some in progress):",
 "cvBsc1": "Thesis: ML pipeline for rating chat messages (scikit-learn, Sentence Transformers, synthetic data with Gemma 3 via Ollama)",
 "cvBsc2": "Embedded labs: MSP430 in C and assembly, UART/SPI/I²C, embedded Linux on the Raspberry Pi, VHDL for FPGAs",
 "cvBsc3": "Tutor for digital logic (winter 2024/25)",
 "cvBsc4": "Team project flowculate (grade 1.0): frontend in Next.js and TypeScript",
 "cvLvlEn": "C1",
 "cvLvlFr": "A2"
});

// Projektseiten DayFlow + Bachelorarbeit (12/2026)
Object.assign(translations.de, {
 "projectNext": "Nächstes Projekt:",
 "dfProblem": "To-do-Listen sagen, was ansteht, aber nicht, wann es in den Tag passt. DayFlow nimmt freie Notizen oder Sprache, macht daraus Aufgaben und Termine und legt die Aufgaben in die Lücken zwischen den Kalenderterminen.",
 "dfBefore": "Der Vorgänger war eine Flutter-App mit derselben Idee, an der ich von Juni bis November 2025 gearbeitet habe. DayFlow ist der Neubau mit React und TypeScript.",
 "dfProblemH": "Problem",
 "dfF1T": "Notiz oder Sprache",
 "dfF1S": "„Morgen Übungsblatt, etwa 1,5 Stunden“",
 "dfF2T": "KI schlägt vor",
 "dfF2S": "Sprachmodell liefert Aufgabe oder Termin als JSON",
 "dfF3T": "Nutzer bestätigt",
 "dfF3S": "Ohne Bestätigung wird nichts übernommen",
 "dfF4T": "Planer legt ein",
 "dfF4S": "Fester Algorithmus sucht die passende Lücke",
 "dfShotChatAlt": "DayFlow-Assistent: Aus einer Chatnachricht werden Vorschläge für eine Aufgabe und einen Termin",
 "dfShotChatCap": "Der Assistent macht aus einem Satz eine Aufgabe und einen Termin.",
 "dfHowH": "So funktioniert es",
 "dfDecision1": "Das Sprachmodell versteht nur den Text. Wann etwas stattfindet, entscheidet ein eigener Algorithmus: Er sortiert nach Frist und Wichtigkeit, hält Puffer zu Terminen ein, begrenzt die geplante Zeit pro Tag und teilt lange Aufgaben auf, wenn keine Lücke groß genug ist.",
 "dfDecision2": "Der Planer kommt ohne Netzwerk und Zufall aus. Gleiche Eingaben ergeben immer denselben Plan, deshalb lässt er sich gut testen, auch mit Zeitumstellung und Zeitzonen.",
 "dfShotWeekAlt": "Wochenansicht: Aufgaben liegen in den Lücken zwischen Terminen",
 "dfShotWeekCap": "Gelb-orange sind Termine, graugrün die Aufgaben, die der Planer in die Lücken gelegt hat. Beispieldaten.",
 "dfDecisionH": "Wichtigste Entscheidung: Die KI plant nicht",
 "dfT1": "Frontend: React und TypeScript, als App installierbar und offline nutzbar (PWA)",
 "dfT2": "Server: Vercel Functions für Kalender, KI, Spracheingabe und Push-Nachrichten",
 "dfT3": "Daten: Firestore mit Zugriffsregeln, jedes Konto sieht nur die eigenen Daten",
 "dfT4": "Sicherheit: Eigene KI-Schlüssel der Nutzer werden mit AES-256-GCM verschlüsselt, Kalender-Tokens bleiben auf dem Server",
 "dfT5": "Qualität: über 400 automatische Tests, die bei jedem Pull Request laufen",
 "dfTechH": "Technik",
 "dfDemo": "Demo ausprobieren",
 "dfDemoTop": "Demo ausprobieren, ohne Konto",
 "dfLiveNote": "Die Demo läuft ohne Konto mit Beispieldaten. Geplant wird mit dem echten Algorithmus, der Assistent antwortet dort nach festen Regeln statt mit KI. Die Live-App braucht ein kostenloses Konto.",
 "dfLinksH": "Ansehen",
 "dfLive": "Live-App öffnen",
 "dfCode": "Code auf GitHub",
 "dfH1": "DayFlow: Der Tag plant sich selbst",
 "dfOne": "Ein Tagesplaner, der Aufgaben selbst in die freien Lücken des Kalenders legt.",
 "dfShotTodayAlt": "DayFlow, Ansicht Heute: laufende Aufgabe mit Restzeit und Zeitleiste des Tages",
 "dfShotTodayCap": "Ansicht „Heute“: Was jetzt dran ist und was noch kommt. Beispieldaten.",
 "dfRoleL": "Rolle",
 "dfRoleV": "Eigenes Projekt, allein umgesetzt",
 "dfTimeL": "Zeitraum",
 "dfTimeV": "Seit Januar 2026",
 "dfStateL": "Stand",
 "dfStateV": "Live, kostenlos nutzbar",
 "dfTestsL": "Tests",
 "dfTestsV": "Über 400, automatisch",
 "nextRaid": "RAID-Simulation",
 "thC1": "Mittlerer Fehler ohne synthetische Daten (MAE, kleiner ist besser)",
 "thM0": "Mehrheits-Baseline",
 "thM1": "Ordinale log. Regression*",
 "thM2": "Random Forest",
 "thM3": "Ridge-Regression",
 "thM4": "Lineare SVM",
 "thC1n": "Skala von −3 bis +3, sechsfache Kreuzvalidierung. * Mittel über 19 statt 20 Kriterien.",
 "thC2": "So viel größer wird der Fehler mit synthetischen Daten",
 "thM1b": "Ordinale log. Regression",
 "thC2n": "Spanne von der besten zur schlechtesten der drei Strategien, die auf allen sechs Folds gelaufen sind, verglichen mit denselben Folds ohne synthetische Daten. Der linke Rand steht für 0 %.",
 "thTo": "bis",
 "thProblem": "In Softwareprojekten an der Hochschule läuft viel Teamarbeit über Chat. Lehrende bewerten diese Nachrichten von Hand nach 20 Kriterien, das kostet Zeit. Können klassische ML-Modelle diese Bewertung übernehmen? Und helfen Trainingsdaten, die ein Sprachmodell erzeugt?",
 "thProblemH": "Frage",
 "thF1T": "Daten",
 "thF1S": "2.591 bewertete Discord-Nachrichten",
 "thF2T": "Embeddings",
 "thF2S": "Mehrsprachiges Sentence-Transformer-Modell",
 "thF3T": "Synthetische Daten",
 "thF3S": "16 Strategien mit Gemma 3, lokal über Ollama",
 "thF4T": "Vergleich",
 "thF4S": "Vier ML-Modelle und zwei einfache Baselines",
 "thHowH": "Aufbau",
 "thRes1": "Die synthetischen Daten haben geschadet: In allen 16 Strategien wurden alle vier ML-Modelle im Schnitt schlechter. Am stabilsten blieb die ordinale logistische Regression, die die Reihenfolge der Notenstufen berücksichtigt.",
 "thRes2": "Genauso wichtig: Wer immer nur die häufigste Note vorhersagt, liegt im Schnitt näher dran als jedes ML-Modell. Der Grund sind die Daten. Bei 14 von 20 Kriterien haben über 95 % der Nachrichten dieselbe Note. Einen Vorteil hatte das beste ML-Modell dort, wo die Noten stärker streuen, etwa bei „Fachliches Eingehen“ (Fehler 0,379 statt 0,433).",
 "thResH": "Ergebnis",
 "thWhyIntro": "Meine Erklärungen aus der Arbeit:",
 "thW1": "Das Modell schreibt formal und fehlerfrei, Studierende schreiben „ok mach ich“",
 "thW2": "Der Unterschied zwischen zwei Notenstufen ist für das Sprachmodell unscharf, die erzeugten Noten sind ungenau",
 "thW3": "Auch mit vielen Prompt-Varianten klingen die erzeugten Texte ähnlich",
 "thWhyH": "Warum die LLM-Daten geschadet haben",
 "thL1": "Immer zuerst gegen eine triviale Baseline messen, sonst sieht ein niedriger Fehler nach Lernen aus",
 "thL2": "Eine Kennzahl reicht nicht: Neben dem Fehler habe ich Rangkorrelation und Quadratic Weighted Kappa ausgewertet",
 "thL3": "Trainings- und Testdaten strikt trennen, auch beim Erzeugen neuer Daten",
 "thLearnH": "Was ich mitnehme",
 "thH1": "Mehr Trainingsdaten vom LLM? Hier hat es geschadet.",
 "thOne": "Bachelorarbeit: ML-Modelle bewerten Chatnachrichten aus Studierendenprojekten.",
 "thRoleL": "Art",
 "thRoleV": "Bachelorarbeit, HTWG Konstanz",
 "thTimeL": "Zeitraum",
 "thTimeV": "10/2025 – 02/2026",
 "thDataL": "Daten",
 "thDataV": "2.591 Nachrichten, 20 Kriterien",
 "thTechL": "Technik",
 "thTechV": "Python, scikit-learn, Ollama",
 "nextDay": "DayFlow",
 "projectThesisSummary": "Vier ML-Modelle bewerten rund 2.600 Chatnachrichten nach 20 Kriterien. Überraschendes Ergebnis: Zusätzliche Trainingsdaten von einem lokalen LLM machten alle vier schlechter.",
 "projectMakeNowSummary": "Macht aus Notizen Aufgaben und legt sie in die freien Lücken des Kalenders. Die KI schlägt vor, der Nutzer bestätigt, ein getesteter Algorithmus plant. Live nutzbar."
});

Object.assign(translations.en, {
 "projectNext": "Next project:",
 "dfProblem": "To-do lists tell you what is due, but not when it fits into your day. DayFlow takes free-form notes or speech, turns them into tasks and events, and places the tasks in the gaps between calendar appointments.",
 "dfBefore": "Its predecessor was a Flutter app with the same idea, which I worked on from June to November 2025. DayFlow is the rebuild with React and TypeScript.",
 "dfProblemH": "Problem",
 "dfF1T": "Note or speech",
 "dfF1S": "“Problem set tomorrow, about 1.5 hours”",
 "dfF2T": "AI suggests",
 "dfF2S": "Language model returns a task or event as JSON",
 "dfF3T": "User confirms",
 "dfF3S": "Nothing happens without the user’s OK",
 "dfF4T": "Planner schedules",
 "dfF4S": "A deterministic algorithm finds a matching gap",
 "dfShotChatAlt": "DayFlow assistant: a chat message becomes suggestions for a task and an event",
 "dfShotChatCap": "The assistant turns one message into a task and an event (UI in German).",
 "dfHowH": "How it works",
 "dfDecision1": "The language model only interprets text. When something happens is decided by my own algorithm: it sorts by deadline and importance, keeps buffers around appointments, caps planned time per day and splits long tasks if no gap is big enough.",
 "dfDecision2": "The planner uses no network and no randomness. The same input always gives the same plan, which makes it easy to test, including daylight saving time and time zones.",
 "dfShotWeekAlt": "Week view: tasks sit in the gaps between appointments",
 "dfShotWeekCap": "Yellow-orange blocks are appointments, grey-green blocks are tasks placed by the planner. Sample data.",
 "dfDecisionH": "Key decision: the AI does not do the planning",
 "dfT1": "Frontend: React and TypeScript, installable and usable offline (PWA)",
 "dfT2": "Server: Vercel Functions for calendar, AI, speech input and push notifications",
 "dfT3": "Data: Firestore with security rules, each account only sees its own data",
 "dfT4": "Security: users’ own AI keys are encrypted with AES-256-GCM, calendar tokens stay on the server",
 "dfT5": "Quality: more than 400 automated tests that run on every pull request",
 "dfTechH": "Under the hood",
 "dfDemo": "Try the demo",
 "dfDemoTop": "Try the demo, no account needed",
 "dfLiveNote": "The demo runs without an account, with sample data and a German interface. It uses the real planning algorithm; the assistant follows fixed rules there instead of AI. The live app needs a free account.",
 "dfLinksH": "Take a look",
 "dfLive": "Open live app",
 "dfCode": "Code on GitHub",
 "dfH1": "DayFlow: a day that plans itself",
 "dfOne": "A day planner that places tasks in the free gaps of your calendar.",
 "dfShotTodayAlt": "DayFlow Today view: current task with time left and a timeline of the day",
 "dfShotTodayCap": "“Today” view: what to do now and what comes next. Sample data, UI in German.",
 "dfRoleL": "Role",
 "dfRoleV": "Personal project, built solo",
 "dfTimeL": "Period",
 "dfTimeV": "Since January 2026",
 "dfStateL": "Status",
 "dfStateV": "Live, free to use",
 "dfTestsL": "Tests",
 "dfTestsV": "400+, automated",
 "nextRaid": "RAID simulation",
 "thC1": "Mean error without synthetic data (MAE, lower is better)",
 "thM0": "Majority baseline",
 "thM1": "Ordinal logistic regr.*",
 "thM2": "Random forest",
 "thM3": "Ridge regression",
 "thM4": "Linear SVM",
 "thC1n": "Scale from −3 to +3, 6-fold cross-validation. * Mean over 19 instead of 20 criteria.",
 "thC2": "How much the error grows with synthetic data",
 "thM1b": "Ordinal logistic regr.",
 "thC2n": "Range from best to worst of the three strategies that ran on all six folds, compared with the same folds without synthetic data. The left edge is 0%.",
 "thTo": "to",
 "thProblem": "In university software projects, much of the teamwork happens in chat. Lecturers rate these messages by hand on 20 criteria, which takes time. Can classical ML models take over this rating? And does training data generated by a language model help?",
 "thProblemH": "Question",
 "thF1T": "Data",
 "thF1S": "2,591 rated Discord messages",
 "thF2T": "Embeddings",
 "thF2S": "Multilingual sentence transformer model",
 "thF3T": "Synthetic data",
 "thF3S": "16 strategies with Gemma 3, run locally via Ollama",
 "thF4T": "Comparison",
 "thF4S": "Four ML models and two simple baselines",
 "thHowH": "Setup",
 "thRes1": "The synthetic data hurt: in all 16 strategies, all four ML models got worse on average. Ordinal logistic regression, which respects the order of the rating levels, was the most stable.",
 "thRes2": "Just as important: always predicting the most common rating is closer on average than any ML model. The reason is the data. For 14 of 20 criteria, more than 95% of messages share the same rating. The best ML model did have an edge where ratings vary more, for example “technical engagement” (error 0.379 instead of 0.433).",
 "thResH": "Results",
 "thWhyIntro": "My explanations from the thesis:",
 "thW1": "The model writes formal, flawless sentences, while students write “ok will do”",
 "thW2": "The difference between two rating levels is fuzzy to the language model, so generated ratings are noisy",
 "thW3": "Even with many prompt variants, the generated texts sound alike",
 "thWhyH": "Why the LLM data hurt",
 "thL1": "Always measure against a trivial baseline first, or a low error looks like learning",
 "thL2": "One metric is not enough: besides the error I evaluated rank correlation and quadratic weighted kappa",
 "thL3": "Keep training and test data strictly apart, including when generating new data",
 "thLearnH": "What I took away",
 "thH1": "More training data from an LLM? Here it hurt.",
 "thOne": "Bachelor thesis: ML models rate chat messages from student projects.",
 "thRoleL": "Type",
 "thRoleV": "Bachelor thesis, HTWG Konstanz",
 "thTimeL": "Period",
 "thTimeV": "10/2025 – 02/2026",
 "thDataL": "Data",
 "thDataV": "2,591 messages, 20 criteria",
 "thTechL": "Tech",
 "thTechV": "Python, scikit-learn, Ollama",
 "nextDay": "DayFlow",
 "projectThesisSummary": "Four ML models rate about 2,600 chat messages on 20 criteria. Surprising result: extra training data from a local LLM made all four worse.",
 "projectMakeNowSummary": "Turns notes into tasks and places them in the free gaps of your calendar. The AI suggests, the user confirms, a tested algorithm schedules. Live."
});

// Weitere GitHub-Projekte auf der Startseite
Object.assign(translations.de, {
 "reposTitle": "Weitere Projekte auf GitHub",
 "repoYugiWebTitle": "Yu-Gi-Oh! im Browser spielen",
 "repoYugiWebText": "Spielbare Webversion des Uni-Projekts, neu gebaut: gegen den Computer oder zu zweit, direkt im Browser. MVC mit reinen Funktionen für die Regeln, 500 automatische Testpartien.",
 "repoYugiTitle": "Yu-Gi-Oh! in Scala",
 "repoYugiText": "Kartenspiel für zwei Spieler aus der Vorlesung Software Engineering, zu zweit entwickelt. Bedienung über Terminal und grafische Oberfläche, Aufbau nach MVC mit Dependency Injection. Mein Schwerpunkt: Speichern als XML und JSON, Tests und CI.",
 "repoVpnTitle": "HTWG VPN Connect",
 "repoVpnText": "Verbindet per Doppelklick mit dem Hochschul-VPN und erzeugt den Einmalcode für die Zwei-Faktor-Anmeldung selbst. Baut auf einem Skript von Tanguy Le Moan auf, ergänzt um Start- und Stopp-Skripte, Prüfungen und Protokoll."
});

Object.assign(translations.en, {
 "reposTitle": "More projects on GitHub",
 "repoYugiWebTitle": "Play Yu-Gi-Oh! in the browser",
 "repoYugiWebText": "Playable web version of the university project, rebuilt from scratch: against the computer or with two players, right in the browser. MVC with pure functions for the rules, 500 automated test games.",
 "repoYugiTitle": "Yu-Gi-Oh! in Scala",
 "repoYugiText": "Two-player card game from the software engineering course, built in a team of two. Terminal and graphical interface, MVC architecture with dependency injection. My focus: saving as XML and JSON, tests and CI.",
 "repoVpnTitle": "HTWG VPN Connect",
 "repoVpnText": "Connects to the university VPN with a double click and generates the one-time code for two-factor login. Builds on a script by Tanguy Le Moan, with added start and stop scripts, checks and logging."
});

// ============================================
// Auto-Translation Dictionary
// ============================================
const autoTranslationDict = {
  // projekt-raid.html
  "Automatisierung von Test-Szenarien und Datensammlung": "Automation of test scenarios and data collection",
  "Automatisierung ist essentiell für reproduzierbare und zuverlässige Tests": "Automation is essential for reproducible and reliable tests",
  "Dokumentation der Ergebnisse und Performance-Analysen": "Documentation of results and performance analysis",
  
  // cv.html
  "Fachhochschulreife": "Fachhochschulreife",
  "Werkstudent": "Working Student",
  "Praktikum": "Internship",
  "RAID-Simulation und Konzeptüberarbeitung": "RAID simulation and concept revision",
  "Simulation der Firmware": "Firmware simulation",
  "Implementierung verschiedener RAID-Konfigurationen zum Leistungstest": "Implementation of various RAID configurations for performance testing",
  "Programmiersprachen": "Programming Languages",
  "Softwareentwicklung": "Software Development",
  "Kommunikationstechnik": "Communication Technology",
  "Ubiquitous Computing": "Ubiquitous Computing",
  "Digitale Systeme": "Digital Systems",
  "Sprachkenntnisse": "Languages",
  "Deutsch": "German",
  "Englisch": "English",
  "Französisch": "French",
  "Spanisch": "Spanish",
  
  // Verschiedenes
  "Kern-Features": "Core Features",
  "Mein Beitrag": "My Contribution",
  "MVP Feature-Set": "MVP Feature Set",
  "Architektur": "Architecture",
  "AI & Planung": "AI & Planning",
  "Persistierung": "Persistence",
  "Deployment": "Deployment",
  
  // CV Preview - Praxiserfahrung
  "Werkstudent, Hyperstone GmbH": "Working Student, Hyperstone GmbH",
  "Praktikum, Hyperstone GmbH": "Internship, Hyperstone GmbH",
  "03/2023 bis 02/2024, Konstanz": "03/2023 to 02/2024, Konstanz",
  "09/2022 bis 02/2023, Konstanz": "09/2022 to 02/2023, Konstanz",
  "Schwerpunkt auf RAID Simulation und Konzeptüberarbeitung. Dazu habe ich die Firmware Simulation unterstützt und verschiedene RAID Konfigurationen implementiert, um Leistungsunterschiede messbar zu machen.": "Focus on RAID simulation and concept revision. I supported firmware simulation and implemented various RAID configurations to measure performance differences.",
  "Einstieg in das Firmware Umfeld. Fokus auf nachvollziehbares Testen, Dokumentation und sauberes Vorgehen im Team.": "Entry into the firmware field. Focus on comprehensible testing, documentation and clean teamwork.",
};

// Automatische Text-Übersetzung für nicht-markierte Elemente (bidirektional)
function autoTranslatePageContent() {
  const currentLang = localStorage.getItem("language") || "de";

  // Erstelle inverse Dictionary für DE->EN und EN->DE
  const deToEn = autoTranslationDict;
  const enToDe = {};
  
  for (const [de, en] of Object.entries(autoTranslationDict)) {
    enToDe[en] = de;
  }

  const translationMap = currentLang === "en" ? deToEn : enToDe;

  // Hilfsfunktion zum Durchsuchen und Ersetzen von TextNodes
  function traverseText(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent.trim();
      if (text.length > 5 && translationMap[text]) {
        node.textContent = translationMap[text];
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      // Überspringe bestimmte Tags
      if (["SCRIPT", "STYLE", "NOSCRIPT", "META", "LINK", "TITLE"].includes(node.tagName)) {
        return;
      }

      // Überspringe Elemente mit data-i18n
      if (node.hasAttribute("data-i18n")) {
        return;
      }

      // Durchsuche Kinder
      Array.from(node.childNodes).forEach(traverseText);

      // Übersetze title attribute
      if (node.title && translationMap[node.title]) {
        node.title = translationMap[node.title];
      }

      // Übersetze placeholder
      if (node.placeholder && translationMap[node.placeholder]) {
        node.placeholder = translationMap[node.placeholder];
      }
    }
  }

  traverseText(document.body);
}

// ============================================
// Laufzeit: Theme, Sprache, Header, Menü, Reveal
// ============================================
function safeGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
}

function getCurrentLanguage() {
  return safeGet("language") === "en" ? "en" : "de";
}

function setLanguage(lang) {
  safeSet("language", lang);
  updatePageLanguage();
  autoTranslatePageContent();
  updateLanguageButton();
}

function updatePageLanguage() {
  const lang = getCurrentLanguage();
  const t = translations[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!key || !t[key]) return;
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = t[key];
    } else {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(el => {
    const key = el.getAttribute("data-i18n-alt");
    if (t[key]) el.alt = t[key];
  });

  // Zahlen in Diagrammen: 0,102 auf Deutsch, 0.102 auf Englisch
  document.querySelectorAll("[data-num]").forEach(el => {
    const raw = el.dataset.num;
    const digits = (raw.split(".")[1] || "").length;
    const text = Number(raw).toLocaleString(lang === "de" ? "de-DE" : "en-US", { minimumFractionDigits: digits });
    const unit = el.dataset.suffix ? (lang === "de" ? "\u00a0" : "") + el.dataset.suffix : "";
    el.textContent = (el.hasAttribute("data-plus") ? "+" : "") + text + unit;
  });

  document.querySelectorAll("[data-cv-link]").forEach(a => {
    a.href = lang === "en" ? "assets/CV_Marcel_Richter_EN.pdf" : "assets/CV_Marcel_Richter.pdf";
    a.setAttribute("download", lang === "en" ? "Marcel_Richter_CV_EN.pdf" : "Marcel_Richter_Lebenslauf.pdf");
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key && t[key]) el.placeholder = t[key];
  });
}

function updateLanguageButton() {
  const btn = document.getElementById("languageToggle");
  if (!btn) return;
  const lang = getCurrentLanguage();
  btn.textContent = lang === "de" ? "EN" : "DE";
  btn.setAttribute("aria-label", lang === "de" ? "Switch to English" : "Auf Deutsch wechseln");
}

function applyTheme() {
  const saved = safeGet("darkMode");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = saved === null ? prefersDark : saved === "true";
  document.body.classList.toggle("dark", dark);
}

function initControls() {
  const themeBtn = document.getElementById("darkModeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const dark = !document.body.classList.contains("dark");
      document.body.classList.toggle("dark", dark);
      safeSet("darkMode", String(dark));
    });
  }

  const langBtn = document.getElementById("languageToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      setLanguage(getCurrentLanguage() === "de" ? "en" : "de");
    });
  }

  const burger = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  if (burger && menu) {
    const setOpen = open => {
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    };
    burger.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("resize", () => { if (window.innerWidth > 760) setOpen(false); });
  }
}

function setActiveNavLink() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  const isProject = current.startsWith("projekt-");
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(a => {
    const href = a.getAttribute("href");
    const active = href === current || (isProject && href === "index.html");
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
  });
}

function initReveal() {
  const items = document.querySelectorAll("[data-aos]");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  items.forEach(el => io.observe(el));
}

async function loadHeaderComponent() {
  const placeholder = document.getElementById("header-placeholder");
  if (!placeholder) return;
  try {
    const res = await fetch("_header.html");
    placeholder.outerHTML = await res.text();
  } catch (e) {
    console.warn("Header konnte nicht geladen werden:", e);
  }
}

document.documentElement.classList.add("js");
if (document.body) applyTheme();

document.addEventListener("DOMContentLoaded", async () => {
  applyTheme();
  initReveal();
  await loadHeaderComponent();
  initControls();
  setActiveNavLink();
  updatePageLanguage();
  autoTranslatePageContent();
  updateLanguageButton();
});
