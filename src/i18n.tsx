import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Lang, Dir } from "./types";

/* ============================================================
   TRANSLATION DICTIONARY
   ============================================================ */
export const translations = {
  fr: {
    locale: "fr-MA",
    dir: "ltr" as Dir,
    nav: {
      product: "Produit",
      pricing: "Tarifs",
      proof: "Références",
      faq: "Questions",
      demo: "Demander une démo",
    },
    hero: {
      eyebrow: "Conçu à Agadir · Pour le Maroc",
      title1: "Gérez votre école",
      title2: "depuis un seul écran.",
      lead:
        "Site internet, CRM et hébergement — un forfait clé en main pour digitaliser les inscriptions, les paiements et la communication avec les parents. Pensé pour les écoles privées marocaines.",
      ctaPrimary: "Demander la démo gratuite",
      ctaSecondary: "Voir les forfaits",
      microproof: "Déjà utilisé par EducaZenKids · Agadir",
    },
    problem: {
      eyebrow: "Le problème, sans détour",
      title: "Si l'un de ces matins vous rappelle quelque chose…",
      items: [
        { stat: "4–6h", text: "perdues chaque mois à relancer des parents pour des paiements en retard." },
        { stat: "1 sur 3", text: "des dossiers d'élèves est introuvable au moment où vous en avez besoin." },
        { stat: "60%", text: "des parents qui s'inscrivent en ligne ne reçoivent jamais de suivi." },
        { stat: "0", text: "vue d'ensemble sur les inscriptions, les paiements et les communications." },
      ],
      close:
        "Vous n'avez pas besoin de plus de personnel. Vous avez besoin d'un système qui fait ce travail à votre place.",
    },
    solution: {
      eyebrow: "La solution, en trois pièces",
      title: "Un forfait. Trois composantes. Une seule promesse.",
      lead:
        "Tout ce dont une école a besoin pour fonctionner sereinement — assemblé, testé, prêt à l'emploi. Pas de plateforme à choisir, pas de freelance à coordonner, pas de surprises.",
      modules: [
        {
          tag: "01",
          name: "Site internet",
          subtitle: "Le tunnel parents",
          desc:
            "Un site élégant et performant qui transforme les visiteurs en inscriptions. Formulaires de pré-inscription, prise de rendez-vous, lien WhatsApp — tout est connecté au CRM.",
          bullets: [
            "Pages personnalisées (FR + AR)",
            "Formulaire de pré-inscription",
            "Module de prise de rendez-vous",
            "Optimisé mobile et SEO",
          ],
        },
        {
          tag: "02",
          name: "CRM scolaire",
          subtitle: "Le cerveau de l'école",
          desc:
            "Toute la vie de l'élève dans une seule interface — du premier contact parent jusqu'à la fin d'année. Pensé pour ceux qui font tourner l'école au quotidien.",
          bullets: [
            "Pipeline inscriptions (Kanban)",
            "Dossiers élèves & documents",
            "Paiements & échéanciers",
            "Emails automatiques (paiements, retards, absences)",
            "5 comptes utilisateurs inclus",
          ],
        },
        {
          tag: "03",
          name: "Hébergement géré",
          subtitle: "Tout l'infra, invisible",
          desc:
            "On s'occupe du serveur, du domaine, des sauvegardes et des emails professionnels. Vous n'ouvrez jamais un panneau d'administration.",
          bullets: [
            "5 emails @votre-école",
            "Domaine + DNS gérés",
            "SSL & sauvegardes nocturnes",
            "Objectif 99,5% de disponibilité",
          ],
        },
      ],
    },
    features: {
      eyebrow: "Aperçu du CRM",
      title: "Tout ce que vous faites manuellement aujourd'hui — automatisé demain.",
      blocks: [
        {
          title: "Pipeline d'inscriptions",
          text: "De la pré-inscription à l'élève inscrit, en un seul tableau visuel. Plus jamais une famille qui passe entre les mailles.",
        },
        {
          title: "Paiements & échéanciers",
          text: "Configurez vos frais une fois. Le CRM crée les échéanciers, envoie les reçus, relance les retards — tout seul.",
        },
        {
          title: "Dossiers élèves",
          text: "ID, certificats médicaux, photos, contrats — un coffre par élève, accessible en deux clics, par les bonnes personnes uniquement.",
        },
        {
          title: "Communication parents",
          text: "Emails de bienvenue, notifications de paiement, alertes d'absence, bulletins. Modèles prêts, déclenchement automatique.",
        },
        {
          title: "Accès par rôle",
          text: "Le directeur voit tout. Les enseignants voient leur classe. La comptable voit les paiements. Personne ne voit ce qui ne le concerne pas.",
        },
        {
          title: "Rapports en un clic",
          text: "Inscriptions par mois, paiements collectés, élèves en retard — les chiffres dont vous avez besoin, sans Excel.",
        },
      ],
      mockup: {
        sidebarTitle: "Mon école",
        menu: ["Tableau de bord", "Élèves", "Inscriptions", "Paiements", "Communication", "Rapports"],
        tableTitle: "Inscriptions du mois",
        col1: "Élève",
        col2: "Classe",
        col3: "Statut",
        col4: "Solde",
        rows: [
          { name: "Yasmine Alami", grade: "CP", status: "À jour", balance: "0 MAD", ok: true },
          { name: "Imran Bensaid", grade: "GS", status: "Retard 5j", balance: "1 200 MAD", ok: false },
          { name: "Lina Chakir", grade: "CE1", status: "À jour", balance: "0 MAD", ok: true },
          { name: "Adam El Kohen", grade: "PS", status: "Nouveau", balance: "—", ok: true },
        ],
        stat1: { label: "Élèves actifs", value: "184" },
        stat2: { label: "Paiements (mois)", value: "142k MAD" },
        stat3: { label: "Nouveaux", value: "+12" },
      },
    },
    pricing: {
      eyebrow: "Tarifs · clairs et publiés",
      title: "Trois forfaits. Aucune surprise.",
      lead:
        "La même grille pour toutes les écoles. Le forfait annuel est notre recommandation par défaut — moins cher et plus simple à comptabiliser.",
      monthly: "Mensuel",
      annual: "Annuel",
      annualSave: "≈ 3 mois offerts",
      perMonth: "/ mois",
      perYear: "/ an",
      oneShot: "paiement unique",
      cta: "Demander une démo",
      mostPopular: "Recommandé",
      plans: [
        {
          name: "Starter",
          priceLabel: "21 000 MAD",
          priceNote: "année 1 · CRM mensuel",
          subtitle: "Pour démarrer sans engager toute la trésorerie d'un coup.",
          features: [
            "Site internet (7 500 MAD une fois)",
            "CRM 1 000 MAD / mois",
            "Hébergement + 5 emails (1 500 MAD / an)",
            "5 comptes utilisateurs",
            "Onboarding + formation 2h",
            "Support email · 1 jour ouvré",
          ],
          year2: "13 500 MAD / an à partir de l'année 2",
        },
        {
          name: "Growth",
          priceLabel: "18 500 MAD",
          priceNote: "année 1 · CRM annuel · facture unique",
          subtitle: "Le forfait que choisissent 7 écoles sur 10. Le moins cher annualisé.",
          features: [
            "Site internet (8 500 MAD une fois)",
            "CRM 8 500 MAD / an (≈ 3 mois offerts)",
            "Hébergement + 5 emails (1 500 MAD / an)",
            "5 comptes utilisateurs",
            "Onboarding + formation 2h",
            "Support email prioritaire",
          ],
          year2: "10 000 MAD / an à partir de l'année 2",
          featured: true,
        },
        {
          name: "Pro",
          priceLabel: "~ 22 000 MAD",
          priceNote: "année 1 · multi-utilisateurs · sur mesure",
          subtitle: "Pour les écoles plus grandes ou les besoins multilingues.",
          features: [
            "Site internet premium (10 000 MAD)",
            "CRM 8 500 MAD / an",
            "Hébergement + 5 emails (1 500 MAD / an)",
            "2 comptes supplémentaires inclus",
            "Onboarding + formation 4h",
            "Support email + WhatsApp",
          ],
          year2: "à partir de 11 000 MAD / an",
        },
      ],
      addons: {
        title: "Modules complémentaires",
        text:
          "Demandes spécifiques (intégration de paiement en ligne, modules supplémentaires, comptes additionnels) : devis séparé sur la base de notre grille publique.",
      },
    },
    proof: {
      eyebrow: "Une école qui l'utilise déjà",
      quote:
        "On a divisé par trois le temps passé sur l'administratif. Les parents reçoivent leurs reçus automatiquement, et nous savons en un coup d'œil qui a payé et qui n'a pas payé.",
      author: "Directrice, EducaZenKids — Agadir",
      stats: [
        { num: "3×", lbl: "Moins de temps sur l'administratif" },
        { num: "100%", lbl: "Reçus envoyés automatiquement" },
        { num: "0", lbl: "Inscription perdue depuis la mise en service" },
      ],
    },
    howItWorks: {
      eyebrow: "Mise en service",
      title: "De la signature à la mise en ligne — en 10 jours.",
      steps: [
        {
          n: "01",
          title: "Démo personnalisée",
          text: "30 minutes. Nous chargeons les données de votre école dans la démo et vous montrez ce que cela donne, en vrai.",
        },
        {
          n: "02",
          title: "Signature et préparation",
          text: "Contrat clair, une page. Nous préparons votre site, votre domaine et vos emails pendant que vous nous transmettez le contenu.",
        },
        {
          n: "03",
          title: "Formation 2h",
          text: "Votre équipe est formée en une session unique, sur les cas concrets de votre école.",
        },
        {
          n: "04",
          title: "Mise en ligne",
          text: "Site, CRM et emails sont en ligne. Nous restons disponibles tous les jours pendant les 30 premiers jours.",
        },
      ],
    },
    faq: {
      eyebrow: "Questions fréquentes",
      title: "Tout ce que vous voulez savoir avant la démo.",
      items: [
        {
          q: "Combien de temps avant que ce soit en ligne ?",
          a: "Environ 10 jours ouvrés entre la signature et la mise en service. Si vous nous transmettez le contenu rapidement, cela peut aller plus vite.",
        },
        {
          q: "Que se passe-t-il si je veux des fonctionnalités spécifiques ?",
          a: "Tout ce qui sort du forfait standard est devisé séparément, sur la base d'une grille publique. Vous savez toujours ce que vous payez avant que nous commencions.",
        },
        {
          q: "Mes données sont-elles en sécurité ?",
          a: "Oui. Sauvegardes nocturnes, SSL sur toutes les pages, accès par rôle, hébergement sur un serveur dédié. Vous gardez la propriété de vos données.",
        },
        {
          q: "Puis-je annuler à tout moment ?",
          a: "Oui, sans pénalité. Si vous payez à l'année et arrêtez en cours, les mois restants ne sont pas remboursés — mais vous gardez l'accès jusqu'à la fin de la période payée.",
        },
        {
          q: "Comment se passent les paiements pour nous ?",
          a: "Vous nous payez par virement bancaire, chèque, ou carte (CMI). Facture marocaine standard, payable en MAD.",
        },
        {
          q: "Et si j'ai déjà un site internet ?",
          a: "Vous pouvez prendre uniquement le CRM + l'hébergement. Nous pouvons aussi connecter votre site existant au CRM (selon faisabilité technique, devis séparé).",
        },
      ],
    },
    demo: {
      eyebrow: "Réserver la démo",
      title: "Voyez Qalam dans votre école — en moins de 30 minutes.",
      lead:
        "Laissez-nous vos informations et nous vous envoyons par email un lien vers une démo en direct, configurée avec le nom de votre école.",
      form: {
        name: "Nom complet",
        namePh: "Mme. Fatima Alami",
        phone: "Téléphone",
        phonePh: "06 12 34 56 78",
        email: "Email",
        emailPh: "vous@votre-école.com",
        school: "Nom de l'école",
        schoolPh: "École Les Cèdres",
        city: "Ville",
        cityPh: "Agadir",
        role: "Votre rôle",
        roleOpts: ["Directeur·trice", "Propriétaire", "Administration", "Comptabilité", "Autre"],
        submit: "Envoyer ma demande",
        sending: "Envoi en cours…",
        privacy: "Nous ne partageons jamais vos informations. Réponse sous 24h, jour ouvré.",
        successTitle: "C'est noté.",
        successText:
          "Nous vous envoyons un email dans les prochaines heures avec le lien vers la démo configurée pour votre école.",
        successAction: "Retour à l'accueil",
        required: "Ce champ est requis",
        invalidEmail: "Email non valide",
        invalidPhone: "Téléphone non valide",
      },
    },
    footer: {
      tagline: "Le système d'exploitation des écoles modernes — conçu au Maroc, pour le Maroc.",
      columns: [
        {
          title: "Produit",
          links: ["Site internet", "CRM scolaire", "Hébergement", "Tarifs"],
        },
        {
          title: "Société",
          links: ["À propos", "Références", "Blog", "Contact"],
        },
        {
          title: "Légal",
          links: ["Mentions légales", "Confidentialité", "Conditions générales"],
        },
      ],
      contact: "contact@qalam.school · +212 6 00 00 00 00",
      city: "Agadir, Maroc",
      copyright: "© 2026 Qalam. Tous droits réservés.",
    },
  },

  /* ============================================================
     ENGLISH
     ============================================================ */
  en: {
    locale: "en",
    dir: "ltr" as Dir,
    nav: {
      product: "Product",
      pricing: "Pricing",
      proof: "Proof",
      faq: "FAQ",
      demo: "Request demo",
    },
    hero: {
      eyebrow: "Built in Agadir · For Morocco",
      title1: "Run your school",
      title2: "from one screen.",
      lead:
        "Website, CRM, and hosting — one turnkey package to digitise enrolments, payments, and parent communication. Made for Moroccan private schools.",
      ctaPrimary: "Request the free demo",
      ctaSecondary: "See pricing",
      microproof: "Already running at EducaZenKids · Agadir",
    },
    problem: {
      eyebrow: "Honest problem statement",
      title: "If any of these mornings sounds familiar…",
      items: [
        { stat: "4–6h", text: "lost every month chasing parents for late tuition payments." },
        { stat: "1 in 3", text: "student files cannot be located when you actually need them." },
        { stat: "60%", text: "of parents who fill out the online form never get a follow-up." },
        { stat: "0", text: "single view across enrolments, payments, and communications." },
      ],
      close:
        "You don't need more staff. You need a system that does the work for you.",
    },
    solution: {
      eyebrow: "The fix, in three pieces",
      title: "One package. Three components. A single promise.",
      lead:
        "Everything a school needs to run well — assembled, tested, ready to go. No platform to pick, no freelancers to wrangle, no surprises.",
      modules: [
        {
          tag: "01",
          name: "Website",
          subtitle: "The parent funnel",
          desc:
            "An elegant, fast site that turns visitors into enrolments. Pre-registration forms, visit booking, WhatsApp link — all wired into the CRM.",
          bullets: ["Custom pages (FR + AR)", "Pre-registration form", "Visit-booking module", "Mobile + SEO optimised"],
        },
        {
          tag: "02",
          name: "School CRM",
          subtitle: "The operating brain",
          desc:
            "The whole student lifecycle in one interface — from first parent contact to year-end. Built for the people running the school day-to-day.",
          bullets: [
            "Enrolment pipeline (Kanban)",
            "Student files & documents",
            "Payments & schedules",
            "Automated emails (paid / overdue / absences)",
            "5 user seats included",
          ],
        },
        {
          tag: "03",
          name: "Managed hosting",
          subtitle: "Infrastructure, invisible",
          desc:
            "We handle the server, the domain, the backups, and your professional emails. You never open an admin panel.",
          bullets: ["5 @your-school emails", "Domain + DNS managed", "SSL & nightly backups", "99.5% uptime target"],
        },
      ],
    },
    features: {
      eyebrow: "Inside the CRM",
      title: "Everything you do manually today — automated tomorrow.",
      blocks: [
        {
          title: "Enrolment pipeline",
          text: "From pre-registration to enrolled student, on one visual board. No family slips through the cracks again.",
        },
        {
          title: "Payments & schedules",
          text: "Set up your fees once. The CRM creates schedules, sends receipts, chases late payments — automatically.",
        },
        {
          title: "Student files",
          text: "ID, medical, photos, contracts — one vault per student, accessible in two clicks, only by the right people.",
        },
        {
          title: "Parent communication",
          text: "Welcome emails, payment notifications, absence alerts, bulletins. Templates ready, automatic triggers.",
        },
        {
          title: "Role-based access",
          text: "Director sees everything. Teachers see their class. Accountant sees payments. Nobody sees what isn't theirs.",
        },
        {
          title: "One-click reports",
          text: "Monthly enrolments, payments collected, overdue students — the numbers you need, without Excel.",
        },
      ],
      mockup: {
        sidebarTitle: "My school",
        menu: ["Dashboard", "Students", "Enrolments", "Payments", "Communication", "Reports"],
        tableTitle: "This month's enrolments",
        col1: "Student",
        col2: "Grade",
        col3: "Status",
        col4: "Balance",
        rows: [
          { name: "Yasmine Alami", grade: "Year 1", status: "Up to date", balance: "0 MAD", ok: true },
          { name: "Imran Bensaid", grade: "K2", status: "5d overdue", balance: "1,200 MAD", ok: false },
          { name: "Lina Chakir", grade: "Year 2", status: "Up to date", balance: "0 MAD", ok: true },
          { name: "Adam El Kohen", grade: "Nursery", status: "New", balance: "—", ok: true },
        ],
        stat1: { label: "Active students", value: "184" },
        stat2: { label: "Payments (month)", value: "142k MAD" },
        stat3: { label: "New this month", value: "+12" },
      },
    },
    pricing: {
      eyebrow: "Pricing · clear and published",
      title: "Three plans. Zero surprises.",
      lead:
        "Same grid for every school. The annual plan is what we recommend by default — cheapest blended, simplest to account for.",
      monthly: "Monthly",
      annual: "Annual",
      annualSave: "≈ 3 months free",
      perMonth: "/ month",
      perYear: "/ year",
      oneShot: "one-time",
      cta: "Request demo",
      mostPopular: "Recommended",
      plans: [
        {
          name: "Starter",
          priceLabel: "21,000 MAD",
          priceNote: "Year 1 · monthly CRM",
          subtitle: "Start without committing the full year's cash up front.",
          features: [
            "Website (7,500 MAD one-time)",
            "CRM 1,000 MAD / month",
            "Hosting + 5 emails (1,500 MAD / year)",
            "5 user seats",
            "Onboarding + 2h training",
            "Email support · 1 business day",
          ],
          year2: "13,500 MAD / year from Year 2",
        },
        {
          name: "Growth",
          priceLabel: "18,500 MAD",
          priceNote: "Year 1 · annual CRM · single invoice",
          subtitle: "What 7 out of 10 schools choose. Cheapest blended.",
          features: [
            "Website (8,500 MAD one-time)",
            "CRM 8,500 MAD / year (≈ 3 months free)",
            "Hosting + 5 emails (1,500 MAD / year)",
            "5 user seats",
            "Onboarding + 2h training",
            "Priority email support",
          ],
          year2: "10,000 MAD / year from Year 2",
          featured: true,
        },
        {
          name: "Pro",
          priceLabel: "~ 22,000 MAD",
          priceNote: "Year 1 · multi-user · tailored",
          subtitle: "For larger schools or multilingual setups.",
          features: [
            "Premium website (10,000 MAD)",
            "CRM 8,500 MAD / year",
            "Hosting + 5 emails (1,500 MAD / year)",
            "2 extra seats included",
            "Onboarding + 4h training",
            "Email + WhatsApp support",
          ],
          year2: "from 11,000 MAD / year",
        },
      ],
      addons: {
        title: "Add-ons",
        text:
          "Specific requests (online payment integration, extra modules, additional seats) — separately quoted off our public grid.",
      },
    },
    proof: {
      eyebrow: "A school already running it",
      quote:
        "We've cut admin time by two-thirds. Parents get receipts automatically, and we know at a glance who has paid and who hasn't.",
      author: "Director, EducaZenKids — Agadir",
      stats: [
        { num: "3×", lbl: "Less time on admin" },
        { num: "100%", lbl: "Receipts sent automatically" },
        { num: "0", lbl: "Enrolments lost since go-live" },
      ],
    },
    howItWorks: {
      eyebrow: "Onboarding",
      title: "From signature to live — in 10 days.",
      steps: [
        {
          n: "01",
          title: "Custom demo",
          text: "30 minutes. We load your school's data into the demo and show you what it looks like, for real.",
        },
        {
          n: "02",
          title: "Sign + prep",
          text: "One-page contract. We prepare your site, domain, and emails while you send us your content.",
        },
        {
          n: "03",
          title: "2h training",
          text: "Your team is trained in a single session, on the real workflows of your school.",
        },
        {
          n: "04",
          title: "Go live",
          text: "Site, CRM, emails — all live. We stay on hand daily for the first 30 days.",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently asked",
      title: "Everything you want to know before the demo.",
      items: [
        {
          q: "How long until we're live?",
          a: "About 10 business days from signing to go-live. Faster if you send us your content quickly.",
        },
        {
          q: "What if I need specific features?",
          a: "Anything outside the standard package is quoted separately, off a public price list. You always know what you're paying before we start.",
        },
        {
          q: "Is our data secure?",
          a: "Yes. Nightly backups, SSL everywhere, role-based access, hosting on a dedicated server. You own your data.",
        },
        {
          q: "Can I cancel any time?",
          a: "Yes, with no penalty. If you paid annually and stop mid-year, the remaining months aren't refunded — but you keep access through the paid period.",
        },
        {
          q: "How does payment work for us?",
          a: "You pay by bank transfer, cheque, or card (CMI). Standard Moroccan invoice, in MAD.",
        },
        {
          q: "What if we already have a website?",
          a: "You can take just the CRM + hosting. We can also connect your existing site to the CRM (subject to technical feasibility, quoted separately).",
        },
      ],
    },
    demo: {
      eyebrow: "Book the demo",
      title: "See Qalam in your school — in under 30 minutes.",
      lead:
        "Leave us your details and we'll email you a link to a live demo, pre-configured with your school's name.",
      form: {
        name: "Full name",
        namePh: "Mrs. Fatima Alami",
        phone: "Phone",
        phonePh: "06 12 34 56 78",
        email: "Email",
        emailPh: "you@your-school.com",
        school: "School name",
        schoolPh: "Les Cèdres School",
        city: "City",
        cityPh: "Agadir",
        role: "Your role",
        roleOpts: ["Director", "Owner", "Administration", "Accounting", "Other"],
        submit: "Send my request",
        sending: "Sending…",
        privacy: "We never share your information. Reply within 24h on business days.",
        successTitle: "Got it.",
        successText:
          "We'll email you in the next few hours with the link to a demo configured for your school.",
        successAction: "Back to top",
        required: "This field is required",
        invalidEmail: "Invalid email",
        invalidPhone: "Invalid phone number",
      },
    },
    footer: {
      tagline: "The operating system for modern schools — built in Morocco, for Morocco.",
      columns: [
        { title: "Product", links: ["Website", "School CRM", "Hosting", "Pricing"] },
        { title: "Company", links: ["About", "References", "Blog", "Contact"] },
        { title: "Legal", links: ["Legal notice", "Privacy", "Terms"] },
      ],
      contact: "contact@qalam.school · +212 6 00 00 00 00",
      city: "Agadir, Morocco",
      copyright: "© 2026 Qalam. All rights reserved.",
    },
  },

  /* ============================================================
     ARABIC
     ============================================================ */
  ar: {
    locale: "ar-MA",
    dir: "rtl" as Dir,
    nav: {
      product: "المنتج",
      pricing: "الأسعار",
      proof: "مراجع",
      faq: "أسئلة",
      demo: "اطلب العرض التجريبي",
    },
    hero: {
      eyebrow: "صُمّم في أكادير · للمغرب",
      title1: "أدر مدرستك",
      title2: "من شاشة واحدة.",
      lead:
        "موقع إلكتروني، نظام CRM، واستضافة — باقة جاهزة لرقمنة التسجيلات والأداءات والتواصل مع الآباء. مصمّم للمدارس الخاصة المغربية.",
      ctaPrimary: "اطلب العرض المجاني",
      ctaSecondary: "اطّلع على الأسعار",
      microproof: "مستعمل من طرف EducaZenKids · أكادير",
    },
    problem: {
      eyebrow: "المشكلة، بكل وضوح",
      title: "إذا كان أحد هذه الأمور يبدو مألوفاً لك…",
      items: [
        { stat: "4–6 س", text: "تُهدر كل شهر في تتبّع الآباء بشأن الأداءات المتأخّرة." },
        { stat: "1 من 3", text: "ملفّات التلاميذ يصعب إيجادها وقت الحاجة." },
        { stat: "60%", text: "من الآباء الذين يملؤون استمارة التسجيل لا يتلقّون أيّ متابعة." },
        { stat: "0", text: "نظرة شاملة على التسجيلات والأداءات والتواصل." },
      ],
      close: "لا تحتاج إلى موظّفين إضافيين. تحتاج إلى نظام يقوم بالعمل عنك.",
    },
    solution: {
      eyebrow: "الحل، في ثلاثة مكوّنات",
      title: "باقة واحدة. ثلاثة مكوّنات. وعد واحد.",
      lead:
        "كلّ ما تحتاجه مدرستك للعمل بسلاسة — مُجمَّع، مُختبَر، جاهز للاستعمال. لا منصّة لاختيارها، لا مستقلّين للتنسيق معهم، لا مفاجآت.",
      modules: [
        {
          tag: "01",
          name: "موقع إلكتروني",
          subtitle: "قمع التسجيلات",
          desc:
            "موقع أنيق وسريع يحوّل الزوّار إلى تسجيلات. استمارات تسجيل أولي، حجز مواعيد، رابط واتساب — كلّ شيء متّصل بالـ CRM.",
          bullets: ["صفحات مخصّصة (فرنسية + عربية)", "استمارة تسجيل أوّلي", "وحدة حجز المواعيد", "محسّن للجوّال ومحرّكات البحث"],
        },
        {
          tag: "02",
          name: "نظام CRM مدرسي",
          subtitle: "دماغ المدرسة",
          desc:
            "كلّ حياة التلميذ في واجهة واحدة — من أوّل تواصل مع الأب حتى نهاية السنة. مصمّم لمن يدير المدرسة يومياً.",
          bullets: [
            "مسار التسجيلات (Kanban)",
            "ملفّات التلاميذ والوثائق",
            "الأداءات وجداولها",
            "رسائل بريد آليّة (دفع/تأخّر/غياب)",
            "5 حسابات مستخدمين مشمولة",
          ],
        },
        {
          tag: "03",
          name: "استضافة مُدارة",
          subtitle: "البنية التحتية، خفيّة",
          desc:
            "نتولّى الخادم، النطاق، النسخ الاحتياطية، والبريد الإلكتروني المهني. لا تفتح أبداً لوحة إدارة.",
          bullets: ["5 عناوين @مدرستك", "النطاق و DNS مُدارَين", "SSL ونسخ احتياطية ليلية", "هدف توفّر 99.5%"],
        },
      ],
    },
    features: {
      eyebrow: "داخل الـ CRM",
      title: "كلّ ما تقوم به يدويّاً اليوم — آلياً غداً.",
      blocks: [
        { title: "مسار التسجيلات", text: "من التسجيل الأوّلي إلى التلميذ المسجَّل، في لوحة بصرية واحدة. لا تفلت أيّ عائلة بعد الآن." },
        { title: "الأداءات والجداول", text: "تُحدّد رسومك مرّة واحدة. الـ CRM ينشئ الجداول، يرسل الإيصالات، ويتابع المتأخّرات — تلقائيّاً." },
        { title: "ملفّات التلاميذ", text: "بطاقة الهويّة، الشهادات الطبية، الصور، العقود — خزانة لكلّ تلميذ، يُوصل إليها بنقرتين، من قبل الأشخاص المخوّلين فقط." },
        { title: "التواصل مع الآباء", text: "رسائل ترحيب، إشعارات الأداء، تنبيهات الغياب، النشرات. قوالب جاهزة، تشغيل آلي." },
        { title: "صلاحيّات حسب الدور", text: "المدير يرى كلّ شيء. الأساتذة يرون فصلهم. المحاسب يرى الأداءات. لا أحد يرى ما لا يخصّه." },
        { title: "تقارير بنقرة واحدة", text: "التسجيلات الشهرية، الأداءات المحصّلة، التلاميذ المتأخّرون — الأرقام التي تحتاجها، بدون Excel." },
      ],
      mockup: {
        sidebarTitle: "مدرستي",
        menu: ["لوحة التحكم", "التلاميذ", "التسجيلات", "الأداءات", "التواصل", "التقارير"],
        tableTitle: "تسجيلات هذا الشهر",
        col1: "التلميذ",
        col2: "المستوى",
        col3: "الحالة",
        col4: "الرصيد",
        rows: [
          { name: "ياسمين العلمي", grade: "السنة 1", status: "محدّث", balance: "0 درهم", ok: true },
          { name: "عمران بنسعيد", grade: "التحضيري 2", status: "متأخر 5 أيام", balance: "1 200 درهم", ok: false },
          { name: "لينا الشاكر", grade: "السنة 2", status: "محدّث", balance: "0 درهم", ok: true },
          { name: "آدم الكوهين", grade: "روض", status: "جديد", balance: "—", ok: true },
        ],
        stat1: { label: "تلاميذ نشطون", value: "184" },
        stat2: { label: "أداءات الشهر", value: "142 ألف درهم" },
        stat3: { label: "تسجيلات جديدة", value: "+12" },
      },
    },
    pricing: {
      eyebrow: "الأسعار · واضحة ومنشورة",
      title: "ثلاث باقات. صفر مفاجآت.",
      lead: "نفس الشبكة لكلّ المدارس. الباقة السنوية هي ما ننصح به افتراضياً — الأرخص والأبسط محاسبياً.",
      monthly: "شهرياً",
      annual: "سنوياً",
      annualSave: "≈ 3 أشهر مجانية",
      perMonth: "/ شهر",
      perYear: "/ سنة",
      oneShot: "دفعة واحدة",
      cta: "اطلب عرضاً تجريبياً",
      mostPopular: "موصى به",
      plans: [
        {
          name: "Starter",
          priceLabel: "21 000 درهم",
          priceNote: "السنة 1 · CRM شهري",
          subtitle: "ابدأ دون رهن كلّ ميزانية السنة دفعة واحدة.",
          features: [
            "موقع إلكتروني (7 500 درهم دفعة واحدة)",
            "CRM بـ 1 000 درهم / شهر",
            "استضافة + 5 إيميلات (1 500 درهم / سنة)",
            "5 حسابات مستخدمين",
            "تأهيل + تدريب لمدة ساعتين",
            "دعم بالبريد · يوم عمل واحد",
          ],
          year2: "13 500 درهم / سنة ابتداء من السنة 2",
        },
        {
          name: "Growth",
          priceLabel: "18 500 درهم",
          priceNote: "السنة 1 · CRM سنوي · فاتورة واحدة",
          subtitle: "خيار 7 مدارس من أصل 10. الأرخص حسابياً.",
          features: [
            "موقع إلكتروني (8 500 درهم دفعة واحدة)",
            "CRM بـ 8 500 درهم / سنة (≈ 3 أشهر مجاناً)",
            "استضافة + 5 إيميلات (1 500 درهم / سنة)",
            "5 حسابات مستخدمين",
            "تأهيل + تدريب لمدة ساعتين",
            "دعم بريدي ذو أولوية",
          ],
          year2: "10 000 درهم / سنة ابتداء من السنة 2",
          featured: true,
        },
        {
          name: "Pro",
          priceLabel: "~ 22 000 درهم",
          priceNote: "السنة 1 · متعدّد المستخدمين · مخصّص",
          subtitle: "للمدارس الأكبر أو ذات الاحتياجات متعدّدة اللغات.",
          features: [
            "موقع إلكتروني متقدّم (10 000 درهم)",
            "CRM بـ 8 500 درهم / سنة",
            "استضافة + 5 إيميلات (1 500 درهم / سنة)",
            "حسابان إضافيّان مشمولان",
            "تأهيل + تدريب 4 ساعات",
            "دعم بالبريد + واتساب",
          ],
          year2: "ابتداء من 11 000 درهم / سنة",
        },
      ],
      addons: {
        title: "إضافات اختيارية",
        text: "الطلبات الخاصة (إدماج أداء عبر الإنترنت، وحدات إضافية، حسابات إضافية) — يتمّ تسعيرها بشكل منفصل وفق شبكتنا العلنية.",
      },
    },
    proof: {
      eyebrow: "مدرسة تستعمله بالفعل",
      quote:
        "قسّمنا الوقت المُخصّص للإدارة على ثلاثة. الآباء يستقبلون الإيصالات تلقائياً، ونعرف بنظرة واحدة من أدّى ومن لم يؤدِّ.",
      author: "مديرة، EducaZenKids — أكادير",
      stats: [
        { num: "3×", lbl: "وقت أقل في الإدارة" },
        { num: "100%", lbl: "إيصالات تُرسَل آلياً" },
        { num: "0", lbl: "تسجيل ضائع منذ التشغيل" },
      ],
    },
    howItWorks: {
      eyebrow: "التشغيل",
      title: "من التوقيع إلى البثّ الحيّ — في 10 أيام.",
      steps: [
        { n: "01", title: "عرض تجريبي مخصّص", text: "30 دقيقة. نُحمِّل بيانات مدرستك في العرض، فترى المنتج بشكل واقعي." },
        { n: "02", title: "توقيع وتحضير", text: "عقد من صفحة واحدة. نحضّر موقعك، نطاقك، بريدك، بينما ترسل لنا المحتوى." },
        { n: "03", title: "تدريب لساعتين", text: "يُدرَّب فريقك في جلسة واحدة، على سيناريوهات مدرستك الحقيقية." },
        { n: "04", title: "التشغيل المباشر", text: "الموقع، الـ CRM، الإيميلات — كلّها مباشرة. نظلّ متاحين يوميّاً خلال الـ 30 يوماً الأولى." },
      ],
    },
    faq: {
      eyebrow: "أسئلة شائعة",
      title: "كلّ ما تودّ معرفته قبل العرض.",
      items: [
        { q: "كم من الوقت حتى نكون مباشرين؟", a: "حوالي 10 أيام عمل بين التوقيع والإطلاق. أسرع إن أرسلت المحتوى بسرعة." },
        { q: "ماذا لو احتجت ميزات خاصّة؟", a: "كلّ ما هو خارج الباقة القياسية يُسعَّر بشكل منفصل وفق شبكة علنية. تعرف دائماً ما تدفعه قبل أن نبدأ." },
        { q: "هل بياناتنا آمنة؟", a: "نعم. نسخ احتياطية ليلية، SSL على كلّ الصفحات، صلاحيّات حسب الدور، استضافة على خادم مخصّص. أنت تملك بياناتك." },
        { q: "هل يمكنني الإلغاء في أيّ وقت؟", a: "نعم، دون أيّ عقوبة. في حالة الدفع السنوي والتوقّف منتصف السنة، لا تُسترَدّ الأشهر المتبقّية — لكنّك تحتفظ بالوصول إلى نهاية الفترة المدفوعة." },
        { q: "كيف يتمّ الأداء عندكم؟", a: "عبر تحويل بنكي، شيك، أو بطاقة (CMI). فاتورة مغربية معيارية، بالدرهم." },
        { q: "ماذا لو كان لديّ موقع بالفعل؟", a: "يمكنك أخذ الـ CRM + الاستضافة فقط. يمكننا أيضاً ربط موقعك الحالي بالـ CRM (حسب الجدوى التقنية، يُسعَّر بشكل منفصل)." },
      ],
    },
    demo: {
      eyebrow: "احجز العرض",
      title: "اكتشف Qalam داخل مدرستك — في أقلّ من 30 دقيقة.",
      lead: "اترك لنا معلوماتك ونرسل إليك عبر البريد رابطاً لعرض مباشر، مُهيَّأ باسم مدرستك.",
      form: {
        name: "الاسم الكامل",
        namePh: "السيدة فاطمة العلمي",
        phone: "الهاتف",
        phonePh: "06 12 34 56 78",
        email: "البريد الإلكتروني",
        emailPh: "you@your-school.com",
        school: "اسم المدرسة",
        schoolPh: "مدرسة الأرز",
        city: "المدينة",
        cityPh: "أكادير",
        role: "دوركم",
        roleOpts: ["مدير·ة", "مالك·ة", "الإدارة", "المحاسبة", "آخر"],
        submit: "إرسال الطلب",
        sending: "جارٍ الإرسال…",
        privacy: "لا نشارك معلوماتكم أبداً. ردّ خلال 24 ساعة في أيّام العمل.",
        successTitle: "تمّ تسجيل طلبك.",
        successText: "سنرسل إليك بريداً إلكترونياً خلال الساعات القادمة برابط العرض المُهيَّأ لمدرستك.",
        successAction: "العودة إلى الأعلى",
        required: "هذا الحقل مطلوب",
        invalidEmail: "بريد إلكتروني غير صالح",
        invalidPhone: "رقم هاتف غير صالح",
      },
    },
    footer: {
      tagline: "نظام التشغيل للمدارس العصرية — صُمّم في المغرب، للمغرب.",
      columns: [
        { title: "المنتج", links: ["موقع إلكتروني", "CRM مدرسي", "استضافة", "الأسعار"] },
        { title: "الشركة", links: ["من نحن", "مراجع", "المدوّنة", "اتّصلوا بنا"] },
        { title: "قانوني", links: ["شروط قانونية", "الخصوصية", "الشروط العامة"] },
      ],
      contact: "contact@qalam.school · +212 6 00 00 00 00",
      city: "أكادير، المغرب",
      copyright: "© 2026 Qalam. جميع الحقوق محفوظة.",
    },
  },
} as const;

/* ============================================================
   I18N CONTEXT + HOOK
   ============================================================ */
type Dict = (typeof translations)["fr"];

interface I18nContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  dir: Dir;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const LS_KEY = "qalam_lang";

function detectInitialLang(): Lang {
  if (typeof window === "undefined") return "fr";
  const saved = window.localStorage.getItem(LS_KEY);
  if (saved === "fr" || saved === "ar" || saved === "en") return saved;
  const nav = window.navigator.language.toLowerCase();
  if (nav.startsWith("ar")) return "ar";
  if (nav.startsWith("en")) return "en";
  return "fr";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(LS_KEY, l);
    } catch {
      /* noop */
    }
  }, []);

  // Reflect language + direction onto <html>
  useEffect(() => {
    const t = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang]);

  const value = useMemo<I18nContextValue>(() => {
    const t = translations[lang];
    return { lang, setLang, t: t as Dict, dir: t.dir };
  }, [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
