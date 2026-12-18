import type { PageCopy } from './service-pages'

/**
 * French copy for the service landing pages, keyed by the Spanish slug.
 * Same facts as the Spanish and English versions (all from Youssef's CV); `proof` is filled in
 * from the shared proof points, so it is left out here.
 */
export type FrPage = { slug: string; copy: Omit<PageCopy, 'proof'> }

export const FR_SERVICE_PAGES: Record<string, FrPage> = {
  /* ------------------------------------------------------------------ PRODUIT */
  'consultoria-de-producto': {
    slug: 'conseil-produit',
    copy: {
      title: 'Conseil produit et services de Product Owner',
      metaTitle: 'Consultant produit et Product Owner freelance | Youssef El Karmi',
      metaDescription:
        'Senior Product Owner avec plus de 12 ans en e-commerce, retail et ERP. Discovery, backlog, BRD, recette et intégrations. Mission longue, courte ou au projet.',
      keywords: ['consultant produit', 'product owner freelance', 'product owner en mission', 'conseil produit digital', 'business systems analyst'],
      answer:
        'Youssef El Karmi est Product Owner et consultant produit basé à Mexico, avec plus de 12 ans d’expérience. Il aide les entreprises à décider quoi construire, à prioriser le backlog et à livrer des produits e-commerce, retail et systèmes d’entreprise sans défaut critique.',
      forWho: [
        'Entreprises du retail et de l’e-commerce qui ont besoin d’un Product Owner expérimenté sans recrutement à temps plein.',
        'Équipes tech avec un backlog désordonné ou sans critères d’acceptation clairs.',
        'Projets d’intégration (ERP, CRM, caisse) qui ont besoin de traduire les besoins métier en exigences techniques.',
      ],
      deliverables: ['Backlog priorisé (MoSCoW, RICE) et roadmap', 'User stories avec critères d’acceptation', 'BRD, SDD et spécifications fonctionnelles', 'Plan et exécution de la recette (UAT)', 'Coordination des prestataires et des squads'],
      process: [
        { name: 'Diagnostic', text: 'Je comprends le métier, les utilisateurs et l’état actuel du produit et des systèmes.' },
        { name: 'Cadrage', text: 'Je transforme les objectifs en exigences, en user stories et en roadmap priorisée.' },
        { name: 'Livraison', text: 'J’accompagne les sprints, je lève les blocages et je valide chaque incrément.' },
        { name: 'Lancement', text: 'Je pilote la recette, la mise en production et la mesure des résultats.' },
      ],
      faq: [
        { q: 'Que fait un Product Owner en mission ?', a: 'Il porte le backlog et les décisions produit pendant la période convenue : il priorise, rédige les user stories, travaille avec l’équipe à chaque sprint et valide ce qui est livré.' },
        { q: 'Travaillez-vous à distance ?', a: 'Oui. Je travaille depuis Mexico, à distance ou en hybride, en français, en anglais ou en espagnol.' },
        { q: 'Quelles méthodes utilisez-vous ?', a: 'Scrum, Kanban et SAFe, avec Jira et Confluence. Je priorise avec MoSCoW et RICE et j’aligne le travail sur les OKR.' },
        { q: 'Combien cela coûte-t-il ?', a: 'Cela dépend du format : mission longue, mission courte, au projet ou conseil ponctuel. Prenez rendez-vous et je vous enverrai une proposition claire.' },
      ],
    },
  },
  'product-owner-por-contrato': {
    slug: 'product-owner-freelance',
    copy: {
      title: 'Product Owner en mission (freelance)',
      metaTitle: 'Product Owner freelance ou en mission | Youssef El Karmi',
      metaDescription: 'Engagez un Product Owner senior pour quelques mois, quelques sprints ou un projet. Backlog, user stories, recette et lancements sans défaut critique.',
      keywords: ['product owner freelance', 'product owner en mission', 'recruter un product owner', 'product owner à distance', 'product owner de transition'],
      answer:
        'Un Product Owner en mission rejoint votre équipe aussi longtemps que nécessaire pour piloter le backlog et les livraisons. Youssef El Karmi travaille ainsi avec des entreprises du retail, de l’e-commerce et des services, à distance depuis Mexico.',
      forWho: ['Équipes sans Product Owner ou dont le poste est encore ouvert.', 'Projets avec une date de lancement qui ne peut pas attendre un recrutement.', 'Entreprises qui veulent prioriser de façon plus professionnelle.'],
      deliverables: ['Backlog propre et priorisé', 'Rituels Scrum animés de bout en bout', 'User stories et critères d’acceptation', 'Reporting d’avancement pour la direction', 'Passation ordonnée en fin de mission'],
      process: [
        { name: 'Démarrage', text: 'La première semaine, j’analyse le backlog, la roadmap et l’équipe.' },
        { name: 'Ordre', text: 'Je nettoie et priorise le backlog avec MoSCoW ou RICE.' },
        { name: 'Rythme', text: 'J’anime planning, affinage, revue et rétrospective.' },
        { name: 'Passation', text: 'Je laisse une documentation pour que l’équipe continue sans moi.' },
      ],
      faq: [
        { q: 'Quelle est la durée minimale d’une mission ?', a: 'De quelques semaines (mission courte) à plusieurs mois (mission longue). Nous la fixons selon votre objectif.' },
        { q: 'Pouvez-vous travailler avec une équipe externe ou une agence ?', a: 'Oui, j’ai déjà coordonné des prestataires et des squads de plusieurs entreprises sur un même projet.' },
        { q: 'Quels outils utilisez-vous ?', a: 'Surtout Jira et Confluence ; je m’adapte aux outils de votre équipe.' },
      ],
    },
  },
  'discovery-y-requisitos': {
    slug: 'discovery-et-exigences',
    copy: {
      title: 'Discovery et exigences (BRD, SDD, user stories)',
      metaTitle: 'Discovery produit et documentation BRD/SDD | Youssef El Karmi',
      metaDescription: 'Discovery produit et documentation des exigences : BRD, SDD, spécifications fonctionnelles et user stories prêtes pour le développement.',
      keywords: ['discovery produit', 'cahier des charges', 'expression de besoin', 'spécifications fonctionnelles', 'user stories', 'BRD'],
      answer:
        'La discovery transforme une idée ou un problème métier en exigences claires avant d’écrire la moindre ligne de code. Youssef El Karmi livre des BRD, des SDD, des spécifications fonctionnelles et des user stories que l’équipe technique peut chiffrer et développer.',
      forWho: ['Entreprises sur le point de lancer un développement et qui ont besoin d’un périmètre clair.', 'Équipes qui reçoivent des demandes floues du métier.', 'Projets d’intégration avec de nombreux systèmes et services.'],
      deliverables: ['BRD (exigences métier)', 'SDD et spécifications fonctionnelles', 'Cartographie des systèmes et des flux de données', 'User stories avec critères d’acceptation', 'Backlog de départ chiffrable'],
      process: [
        { name: 'Entretiens', text: 'J’échange avec le métier, les utilisateurs et l’équipe technique.' },
        { name: 'Cartographie', text: 'Je cartographie les processus, systèmes et flux de données actuels et cibles.' },
        { name: 'Documents', text: 'Je rédige le BRD, le SDD et les spécifications.' },
        { name: 'Validation', text: 'Je relis chaque exigence avec les parties prenantes avant de la transmettre.' },
      ],
      faq: [
        { q: 'Quelle différence entre un BRD et un SDD ?', a: 'Le BRD décrit ce dont le métier a besoin et pourquoi ; le SDD décrit comment le système y répondra, avec les intégrations, les données et les règles.' },
        { q: 'Combien de temps dure une discovery ?', a: 'En général de deux à six semaines, selon le nombre de services et de systèmes.' },
        { q: 'Un prestataire peut-il chiffrer à partir de ces documents ?', a: 'Oui, ils sont rédigés pour qu’un prestataire puisse chiffrer et développer sans ambiguïté.' },
      ],
    },
  },
  'analisis-de-sistemas-erp': {
    slug: 'analyse-systemes-erp',
    copy: {
      title: 'Analyse des systèmes et intégrations ERP, CRM et caisse',
      metaTitle: 'Business Systems Analyst : ERP, caisse et CRM | Youssef El Karmi',
      metaDescription: 'Analyse des systèmes pour des déploiements Microsoft Dynamics ERP, NetSuite et Workday, et intégrations caisse, catalogue et CRM avec API et SQL.',
      keywords: ['business systems analyst', 'intégration ERP', 'Microsoft Dynamics ERP', 'intégration caisse ERP', 'analyste ERP', 'NetSuite'],
      answer:
        'Un Business Systems Analyst relie les besoins du métier à la manière dont les systèmes s’intègrent. Youssef El Karmi a documenté et validé des intégrations entre caisse (POS), ERP, catalogue et CRM avec des API REST, JSON, XML et SQL.',
      forWho: ['Entreprises qui déploient ou migrent un ERP.', 'Enseignes dont les données ne concordent pas entre magasins, e-commerce et ERP.', 'Équipes qui doivent diagnostiquer des erreurs d’intégration.'],
      deliverables: ['Cartographie des flux de données entre systèmes', 'Spécifications d’intégration (REST, JSON, XML)', 'Requêtes SQL de validation et de rapprochement', 'Cas de test et recette', 'Supports de formation'],
      process: [
        { name: 'Inventaire', text: 'Je recense les systèmes, les données et les processus concernés.' },
        { name: 'Conception', text: 'Je définis les intégrations, les règles et les responsables.' },
        { name: 'Validation', text: 'Je vérifie les données en SQL et par des tests de bout en bout.' },
        { name: 'Stabilisation', text: 'J’analyse les causes racines et je ferme les défauts.' },
      ],
      faq: [
        { q: 'Avec quels ERP avez-vous travaillé ?', a: 'Microsoft Dynamics ERP, NetSuite et Workday.' },
        { q: 'Écrivez-vous du SQL ?', a: 'Oui, j’utilise SQL pour valider les données, rapprocher les enregistrements et trouver la cause des erreurs d’intégration.' },
        { q: 'Travaillez-vous avec BigQuery ?', a: 'Oui, j’ai conçu un data lake BigQuery qui réunit les données de caisse, des commandes en ligne, du CRM et de l’application.' },
      ],
    },
  },

  /* ------------------------------------------------------------------ SEO */
  'seo-y-geo': {
    slug: 'seo-et-geo',
    copy: {
      title: 'Consultant SEO et GEO',
      metaTitle: 'Consultant SEO et GEO : Google et moteurs IA | Youssef El Karmi',
      metaDescription:
        'Consultant SEO avec plus de 12 ans d’expérience : SEO technique, contenu et GEO pour être visible sur Google, AI Overviews, ChatGPT et Perplexity. +40 % de trafic organique.',
      keywords: ['consultant SEO', 'consultant SEO freelance', 'référencement naturel', 'GEO', 'optimisation pour les moteurs IA', 'SEO ChatGPT', 'audit SEO', 'SEO technique'],
      answer:
        'Youssef El Karmi est consultant SEO et GEO, basé à Mexico, avec plus de 12 ans d’expérience. Il optimise les sites pour Google et pour les moteurs de réponse IA comme Google AI Overviews, ChatGPT et Perplexity, avec des résultats comme +40 % de trafic organique et le top 5 sur 72 mots-clés.',
      cta: 'Parlons de votre SEO',
      forWho: ['Boutiques en ligne qui dépendent du trafic organique.', 'Marques absentes quand on interroge ChatGPT ou Google.', 'Équipes avec des problèmes d’exploration, d’indexation ou de vitesse.'],
      deliverables: ['Audit technique priorisé', 'Recherche de mots-clés et d’intention', 'Stratégie de contenu et de maillage interne', 'Schema JSON-LD et optimisation pour l’IA (GEO)', 'Reporting dans GA4, Search Console et Looker Studio'],
      process: [
        { name: 'Audit', text: 'J’analyse l’exploration, l’indexation, la vitesse, le contenu et les liens.' },
        { name: 'Stratégie', text: 'Je définis les mots-clés, l’intention et les priorités selon l’impact.' },
        { name: 'Exécution', text: 'J’intègre les changements au backlog de l’équipe pour qu’ils soient vraiment publiés.' },
        { name: 'Mesure', text: 'Je suis les positions, le trafic, les citations dans l’IA et les conversions.' },
      ],
      faq: [
        { q: 'Qu’est-ce que le GEO ?', a: 'Le GEO (Generative Engine Optimization) consiste à optimiser votre contenu et votre marque pour que les moteurs IA comme ChatGPT, Perplexity ou Google AI Overviews vous citent dans leurs réponses.' },
        { q: 'Combien de temps le SEO met-il à fonctionner ?', a: 'Les corrections techniques se voient en quelques semaines ; une croissance organique solide prend en général trois à six mois.' },
        { q: 'Quels outils utilisez-vous ?', a: 'Google Search Console, GA4, Semrush, Ahrefs, Screaming Frog, Moz et Looker Studio.' },
        { q: 'Faites-vous du SEO multilingue ?', a: 'Oui, en français, en anglais, en espagnol et en arabe, avec hreflang pour le SEO international.' },
        { q: 'Travaillez-vous avec des entreprises hors du Mexique ?', a: 'Oui. Je suis basé à Mexico et je travaille à distance avec des entreprises au Mexique, aux États-Unis, en Amérique latine et dans les pays francophones.' },
        { q: 'Garantissez-vous la première position sur Google ?', a: 'Non. Personne ne contrôle l’algorithme de Google, et promettre des positions n’est pas honnête. Je m’engage sur un plan priorisé, des changements livrés et des indicateurs de progrès clairs.' },
      ],
      guide: [
        {
          h: 'Le SEO qui fonctionne aujourd’hui',
          p: [
            'Les gens cherchent avec leur propre vocabulaire, comparent les prix sur les places de marché et obtiennent de plus en plus leur réponse directement dans Google AI Overviews ou ChatGPT.',
            'Je travaille en trois couches : une base technique solide pour que Google explore et indexe tout ce qui compte, un contenu qui répond aux vraies questions de vos clients dans leur langue, et des signaux d’entité (données structurées, profils et mentions) pour que les moteurs IA comprennent qui vous êtes et vous citent.',
          ],
        },
        {
          h: 'Pour les marques qui vendent dans plusieurs pays ou langues',
          p: [
            'Si vous vendez sur plusieurs marchés, le hreflang et la structure des URL décident quelle version voit chaque public. J’ai géré du contenu en espagnol, en français et en arabe avec hreflang pour plus de 100 hôtels d’une chaîne internationale, et le SEO d’un portefeuille e-commerce de cinq marques avec +25 % de trafic organique.',
          ],
        },
      ],
    },
  },
  'auditoria-seo-tecnica': {
    slug: 'audit-seo-technique',
    copy: {
      title: 'Audit SEO technique',
      metaTitle: 'Audit SEO technique : exploration, indexation et Core Web Vitals | Youssef El Karmi',
      metaDescription: 'Audit SEO technique avec plan priorisé : exploration, indexation, Core Web Vitals, schema, canonicals, hreflang et migrations sans perte de trafic.',
      keywords: ['audit SEO technique', 'audit SEO', 'Core Web Vitals', 'problèmes d’indexation', 'migration SEO', 'budget de crawl'],
      answer:
        'Un audit SEO technique identifie ce qui empêche Google d’explorer, d’indexer et de bien classer votre site, puis le classe par impact. Youssef El Karmi livre un plan priorisé, prêt pour votre équipe technique.',
      forWho: ['Sites qui ont perdu du trafic sans raison claire.', 'Boutiques avec des milliers d’URL, de filtres ou de produits en double.', 'Entreprises sur le point de migrer ou de changer de plateforme.'],
      deliverables: ['Rapport d’exploration et d’indexation', 'Analyse des Core Web Vitals et de la vitesse', 'Canonicals, hreflang, sitemaps et robots.txt', 'Plan de redirections 301 pour les migrations', 'Liste de tâches priorisée pour les développeurs'],
      process: [
        { name: 'Exploration', text: 'J’explore le site avec Screaming Frog et j’analyse Search Console.' },
        { name: 'Analyse', text: 'Je croise les données d’exploration, de logs, de vitesse et de trafic.' },
        { name: 'Plan', text: 'Je classe chaque constat selon l’impact et l’effort.' },
        { name: 'Suivi', text: 'Je vérifie que chaque correction est bien en ligne.' },
      ],
      faq: [
        { q: 'Combien de temps dure un audit technique ?', a: 'D’une à trois semaines selon la taille du site.' },
        { q: 'L’audit inclut-il la mise en œuvre ?', a: 'L’audit livre le plan ; je peux accompagner la mise en œuvre au projet ou en mission.' },
        { q: 'Est-ce utile avant une migration ?', a: 'Oui, c’est le meilleur moment : le plan de redirections évite de perdre des positions.' },
      ],
    },
  },
  'geo-optimizacion-para-ia': {
    slug: 'geo-optimisation-ia',
    copy: {
      title: 'GEO : optimisation pour ChatGPT, Perplexity et Google AI Overviews',
      metaTitle: 'GEO : être cité par ChatGPT, Perplexity et AI Overviews | Youssef El Karmi',
      metaDescription: 'Generative Engine Optimization (GEO) et AEO : SEO d’entité, schema, llms.txt et contenu citable pour que les moteurs IA mentionnent votre marque.',
      keywords: ['GEO', 'generative engine optimization', 'AEO', 'apparaître dans ChatGPT', 'SEO IA', 'Google AI Overviews', 'llms.txt'],
      answer:
        'Le GEO consiste à optimiser votre marque et votre contenu pour que les moteurs IA vous citent. Youssef El Karmi travaille le SEO d’entité, les données structurées, le fichier llms.txt et un contenu qui répond d’abord à la question, pour que ChatGPT, Perplexity et Google AI Overviews mentionnent votre entreprise.',
      forWho: ['Marques que l’IA confond avec d’autres ou ne connaît pas.', 'Entreprises qui perdent des clics Google au profit des réponses IA.', 'Experts et consultants qui veulent être la source citée.'],
      deliverables: ['Diagnostic de la façon dont l’IA vous décrit aujourd’hui', 'SEO d’entité et profils sameAs', 'Schema JSON-LD (Person, Organization, Service, FAQ)', 'llms.txt et contenu Markdown', 'Réécriture des pages clés en format réponse'],
      process: [
        { name: 'Diagnostic', text: 'Je demande à ChatGPT, Perplexity et Google ce qu’ils savent de votre marque.' },
        { name: 'Entité', text: 'J’unifie le nom, les profils et les faits sur toutes les sources.' },
        { name: 'Contenu', text: 'Je réécris les pages clés avec des réponses claires et citables.' },
        { name: 'Mesure', text: 'Je suis les mentions et les citations dans les moteurs IA.' },
      ],
      faq: [
        { q: 'Le GEO remplace-t-il le SEO ?', a: 'Non. Le GEO s’appuie sur un SEO solide et ajoute un travail sur l’entité, la structure et le contenu citable.' },
        { q: 'Qu’est-ce que llms.txt ?', a: 'Un fichier qui résume votre site pour les modèles de langage, avec des liens vers vos pages clés.' },
        { q: 'Pouvez-vous garantir une présence dans ChatGPT ?', a: 'Personne ne peut le garantir, mais des signaux clairs et cohérents augmentent fortement les chances.' },
      ],
    },
  },
  'seo-para-ecommerce': {
    slug: 'seo-e-commerce',
    copy: {
      title: 'SEO e-commerce',
      metaTitle: 'SEO e-commerce pour Shopify et boutiques en ligne | Youssef El Karmi',
      metaDescription: 'SEO pour boutiques en ligne : catégories, fiches produit, filtres, schema produit et migrations. Shopify, WooCommerce, Magento et Salesforce Commerce Cloud.',
      keywords: ['SEO e-commerce', 'SEO boutique en ligne', 'SEO Shopify', 'SEO WooCommerce', 'SEO fiche produit', 'schema produit'],
      answer:
        'Le SEO e-commerce fait apparaître vos catégories et vos produits quand les gens cherchent à acheter. Youssef El Karmi l’a appliqué à des portefeuilles multimarques, avec +25 % de trafic organique et +20 % de chiffre d’affaires annuel.',
      forWho: ['Boutiques sur Shopify, WooCommerce, Magento ou Salesforce Commerce Cloud.', 'Grands catalogues avec filtres et déclinaisons.', 'Marques trop dépendantes de la publicité payante.'],
      deliverables: ['Architecture des catégories et des URL', 'Gabarits produit et catégorie optimisés', 'Maîtrise des filtres et du contenu dupliqué', 'Schema produit, avis et FAQ', 'Alignement SEO et SEA'],
      process: [
        { name: 'Catalogue', text: 'J’analyse les catégories, les produits, les filtres et les gabarits.' },
        { name: 'Mots-clés', text: 'J’associe une intention d’achat à chaque page.' },
        { name: 'Gabarits', text: 'J’optimise les titres, le contenu et le schema à grande échelle.' },
        { name: 'Revenus', text: 'Je mesure le trafic organique, la conversion et le chiffre d’affaires.' },
      ],
      faq: [
        { q: 'Quelles plateformes connaissez-vous ?', a: 'Shopify, WooCommerce, Adobe Commerce (Magento), BigCommerce et Salesforce Commerce Cloud.' },
        { q: 'Comment gérez-vous les filtres ?', a: 'En décidant quelles combinaisons méritent d’être indexées, et en bloquant ou canonisant les autres.' },
        { q: 'Le SEO et la publicité payante se concurrencent-ils ?', a: 'Bien alignés, ils se renforcent : sur un portefeuille de 5 marques, l’alignement des mots-clés a amélioré le Quality Score de 23 %.' },
      ],
    },
  },

  /* ------------------------------------------------------------------ E-COMMERCE */
  'ecommerce-y-crm': {
    slug: 'e-commerce-et-crm',
    copy: {
      title: 'Conseil en e-commerce, CRM et fidélisation',
      metaTitle: 'Consultant e-commerce, CRM et fidélisation | Youssef El Karmi',
      metaDescription: 'Consultant e-commerce avec plus de 12 ans d’expérience : opérations, CRM, programmes de fidélité et conversion. +20 % de chiffre d’affaires annuel sur un portefeuille de 5 marques.',
      keywords: ['consultant e-commerce', 'conseil e-commerce', 'consultant CRM', 'programme de fidélité', 'e-commerce manager freelance', 'Salesforce Commerce Cloud'],
      answer:
        'Youssef El Karmi est consultant en e-commerce, CRM et fidélisation, basé à Mexico. Il a géré un portefeuille de 5 marques de plus de 10 M USD par an (+20 % par an) et le programme de fidélité d’un distributeur mondial de beauté au Mexique.',
      forWho: ['Marques qui vendent en ligne et veulent une croissance rentable.', 'Enseignes qui veulent mieux connaître et fidéliser leurs clients.', 'Équipes qui gèrent plusieurs boutiques ou marques à la fois.'],
      deliverables: ['Diagnostic du tunnel et des opérations', 'Roadmap e-commerce et CRM', 'Conception ou amélioration du programme de fidélité', 'Intégrations Braze, Salesforce et BigQuery', 'Tableaux de bord ventes, rétention et conversion'],
      process: [
        { name: 'Diagnostic', text: 'J’analyse le trafic, la conversion, les commandes et le réachat.' },
        { name: 'Plan', text: 'Je construis la roadmap selon l’impact sur le chiffre d’affaires.' },
        { name: 'Exécution', text: 'Je coordonne les équipes internes et les prestataires.' },
        { name: 'Optimisation', text: 'Je mesure, je teste et j’ajuste chaque mois.' },
      ],
      faq: [
        { q: 'Avec quelles plateformes travaillez-vous ?', a: 'Salesforce Commerce Cloud, Shopify, Adobe Commerce (Magento), WooCommerce et BigCommerce ; pour le CRM, Braze et Salesforce Marketing Cloud.' },
        { q: 'Pouvez-vous piloter les opérations e-commerce ?', a: 'Oui, en mission longue comme e-commerce manager ou Product Owner.' },
        { q: 'Travaillez-vous avec des marques hors du Mexique ?', a: 'Oui, j’ai travaillé à distance avec des équipes aux États-Unis et en Amérique latine.' },
      ],
    },
  },
  'gestion-de-ecommerce': {
    slug: 'gestion-e-commerce',
    copy: {
      title: 'Gestion e-commerce (Shopify, Salesforce Commerce Cloud, Magento)',
      metaTitle: 'Gestion e-commerce pour boutiques en ligne | Youssef El Karmi',
      metaDescription: 'Gestion e-commerce en mission : roadmap, opérations de commande, prestataires et croissance sur Shopify, Salesforce Commerce Cloud et Magento.',
      keywords: ['gestion e-commerce', 'e-commerce manager', 'e-commerce manager freelance', 'Shopify', 'Salesforce Commerce Cloud', 'Adobe Commerce'],
      answer:
        'La gestion e-commerce couvre le produit, les opérations de commande et la croissance de la boutique. Youssef El Karmi l’a assurée pendant cinq ans pour un portefeuille de 5 marques, avec +20 % de chiffre d’affaires annuel et +15 % de conversion.',
      forWho: ['Marques sans responsable e-commerce expérimenté.', 'Entreprises avec plusieurs boutiques ou marques.', 'Entreprises sur le point de changer de plateforme.'],
      deliverables: ['Roadmap de la boutique', 'Flux de commandes, statuts et notifications', 'Coordination logistique et prestataires', 'Calendrier commercial et landing pages', 'Reporting mensuel du chiffre d’affaires'],
      process: [
        { name: 'Revue', text: 'J’analyse la boutique, le catalogue, les opérations et les chiffres.' },
        { name: 'Priorités', text: 'Je décide quoi faire en premier selon le chiffre d’affaires.' },
        { name: 'Opérations', text: 'Je coordonne la logistique, le merchandising et l’IT.' },
        { name: 'Croissance', text: 'Je livre des améliorations et des campagnes mesurées.' },
      ],
      faq: [
        { q: 'Pouvez-vous aider lors d’un changement de plateforme ?', a: 'Oui, en protégeant le SEO avec un plan de redirections et des audits de migration.' },
        { q: 'Gérez-vous aussi la publicité payante ?', a: 'Je pilote le SEO et le SEA ensemble ; sur un portefeuille de 5 marques, le ROAS moyen était de 3,2x.' },
        { q: 'Format de collaboration ?', a: 'Mission longue, mission courte ou au projet.' },
      ],
    },
  },
  'programas-de-lealtad-crm': {
    slug: 'programmes-fidelite-crm',
    copy: {
      title: 'Programmes de fidélité et CRM (Braze, Salesforce)',
      metaTitle: 'Programmes de fidélité et CRM avec Braze et Salesforce | Youssef El Karmi',
      metaDescription: 'Conception et déploiement de programmes de fidélité et de CRM : Braze, Salesforce Marketing Cloud, segmentation et data lake BigQuery. Expérience dans la distribution mondiale de beauté.',
      keywords: ['programme de fidélité', 'consultant CRM', 'Braze', 'Salesforce Marketing Cloud', 'fidélisation client', 'BigQuery'],
      answer:
        'Un programme de fidélité bien relié au CRM fait progresser le réachat. Youssef El Karmi a été Product Owner du programme de fidélité d’un distributeur mondial de beauté au Mexique, avec Braze sur 5 canaux et un data lake BigQuery pour la segmentation et la personnalisation.',
      forWho: ['Enseignes dont le programme de fidélité ne fait pas progresser le réachat.', 'Marques sur le point de déployer Braze ou Salesforce Marketing Cloud.', 'Équipes dont les données clients sont dispersées.'],
      deliverables: ['Roadmap du programme de fidélité', 'Exigences et intégration Braze ou Salesforce', 'Données unifiées caisse, e-commerce et application', 'Segments et parcours', 'Recette et mises en production par phases'],
      process: [
        { name: 'Données', text: 'J’analyse d’où viennent les données clients et comment elles se relient.' },
        { name: 'Conception', text: 'Je définis les règles du programme, les segments et les parcours.' },
        { name: 'Intégration', text: 'Je rédige les spécifications des payloads et je coordonne les prestataires.' },
        { name: 'Lancement', text: 'Je déploie par phases, avec recette et mesure.' },
      ],
      faq: [
        { q: 'Quels canaux Braze couvre-t-il ?', a: 'E-mail, push, in-app, SMS et d’autres ; chez un distributeur mondial de beauté, nous avons intégré 5 canaux.' },
        { q: 'Pourquoi un data lake ?', a: 'Pour réunir au même endroit les données de caisse, des commandes en ligne, du CRM et de l’application, et segmenter sur des données complètes.' },
        { q: 'Faites-vous la partie technique ?', a: 'Je définis les exigences et les spécifications JSON et je valide les données en SQL ; l’équipe ou le prestataire développe.' },
      ],
    },
  },
  'optimizacion-de-conversion': {
    slug: 'optimisation-conversion',
    copy: {
      title: 'Optimisation du taux de conversion (CRO)',
      metaTitle: 'Optimisation du taux de conversion (CRO) e-commerce | Youssef El Karmi',
      metaDescription: 'CRO pour boutiques et sites de services : analyse du tunnel, tests A/B, landing pages et vitesse. +15 % de conversion sur un portefeuille de 5 marques.',
      keywords: ['optimisation du taux de conversion', 'CRO', 'test A/B', 'taux de conversion e-commerce', 'landing pages', 'UX e-commerce'],
      answer:
        'L’optimisation du taux de conversion (CRO) amène plus de visiteurs à acheter ou à vous contacter, sans plus de trafic. Youssef El Karmi a obtenu +15 % de conversion en e-commerce et a refondu des pages clés pour générer plus de prospects.',
      forWho: ['Boutiques avec du trafic mais peu de ventes.', 'Sites de services avec peu de formulaires remplis.', 'Équipes qui publient des changements sans les mesurer.'],
      deliverables: ['Analyse du tunnel dans GA4', 'Heatmaps et enregistrements (CrazyEgg)', 'Hypothèses priorisées', 'Tests A/B et landing pages', 'Améliorations de vitesse'],
      process: [
        { name: 'Mesure', text: 'Je trouve où les utilisateurs abandonnent.' },
        { name: 'Hypothèses', text: 'Je propose des changements et je les priorise.' },
        { name: 'Test', text: 'Je lance des tests A/B ou des changements mesurés.' },
        { name: 'Déploiement', text: 'J’étends ce qui fonctionne à tout le site.' },
      ],
      faq: [
        { q: 'De combien de trafic ai-je besoin pour un test A/B ?', a: 'Cela dépend de votre taux de conversion ; avec peu de trafic, on mesure avant et après chaque changement.' },
        { q: 'La vitesse influence-t-elle la conversion ?', a: 'Oui, et le SEO aussi ; c’est pourquoi elle fait partie de chaque audit.' },
        { q: 'Est-ce utile pour un site de services ?', a: 'Oui, l’objectif passe des ventes aux formulaires ou aux rendez-vous pris.' },
      ],
    },
  },

  /* ------------------------------------------------------------------ WEB */
  'web-y-software': {
    slug: 'web-et-logiciel',
    copy: {
      title: 'Développement web, logiciel et IA pour les entreprises',
      metaTitle: 'Sites web rapides, IA et logiciel pour entreprises | Youssef El Karmi',
      metaDescription: 'Sites rapides avec Next.js et Payload CMS, automatisation avec l’IA (Claude) et tableaux de bord. Produit et technique réunis dans une seule personne.',
      keywords: ['développement Next.js', 'automatisation IA', 'consultant IA', 'site web rapide SEO', 'Payload CMS', 'tableaux de bord'],
      answer:
        'Youssef El Karmi construit des sites rapides avec Next.js et Payload CMS, des automatisations avec l’IA et des tableaux de bord pour les entreprises. Il allie vision produit et exécution technique, comme avec une plateforme de négociation propulsée par l’IA lancée pour un cabinet d’avocats.',
      forWho: ['Entreprises dont le site est lent ou difficile à mettre à jour.', 'Équipes avec des tâches répétitives que l’IA peut prendre en charge.', 'Directions qui veulent leurs chiffres dans un seul tableau de bord.'],
      deliverables: ['Sites Next.js avec CMS et SEO technique', 'Automatisations et assistants IA', 'Tableaux de bord d’indicateurs avec SQL et API', 'Déploiement sur votre propre serveur (VPS)', 'Documentation et passation'],
      process: [
        { name: 'Périmètre', text: 'Nous définissons quoi résoudre et comment le mesurer.' },
        { name: 'Conception', text: 'Je prototype le parcours et l’architecture.' },
        { name: 'Développement', text: 'Je développe par petits incréments faciles à relire.' },
        { name: 'Lancement', text: 'Je déploie, je mesure et je documente.' },
      ],
      faq: [
        { q: 'Quelles technologies utilisez-vous ?', a: 'Next.js, React, Payload CMS, PostgreSQL, Docker, API REST, SQL, BigQuery et l’API Claude (Anthropic).' },
        { q: 'Le site sera-t-il rapide et bien référencé ?', a: 'Oui, le SEO technique et la vitesse font partie du projet dès le premier jour.' },
        { q: 'Pourrai-je modifier le contenu moi-même ?', a: 'Oui, avec un CMS comme Payload qui permet de modifier les pages, les articles et les produits.' },
      ],
    },
  },
  'desarrollo-web-nextjs': {
    slug: 'developpement-web-nextjs',
    copy: {
      title: 'Développement web avec Next.js et Payload CMS',
      metaTitle: 'Développement web Next.js et Payload CMS | Youssef El Karmi',
      metaDescription: 'Sites rapides avec Next.js et Payload CMS : SEO technique, multilingue, schema, Core Web Vitals et déploiement sur votre propre serveur.',
      keywords: ['développement Next.js', 'Payload CMS', 'site web rapide', 'développement web SEO', 'site multilingue', 'Core Web Vitals'],
      answer:
        'Un site Next.js et Payload CMS se charge vite, se positionne bien et se modifie facilement. Youssef El Karmi construit ce type de site avec SEO technique, plusieurs langues et déploiement sur votre propre serveur.',
      forWho: ['Consultants et marques personnelles.', 'Entreprises avec un site WordPress lent ou peu sécurisé.', 'Entreprises qui ont besoin de plusieurs langues.'],
      deliverables: ['Site Next.js avec Payload CMS', 'SEO technique, schema et sitemaps', 'Version multilingue avec hreflang', 'Modes clair et sombre accessibles', 'Déploiement Docker sur un VPS'],
      process: [
        { name: 'Contenu', text: 'Nous organisons les pages, les messages et les mots-clés.' },
        { name: 'Design', text: 'Je conçois un système visuel sur mesure.' },
        { name: 'Développement', text: 'Je développe avec relecture sur un site de préproduction.' },
        { name: 'Publication', text: 'Je publie, je vérifie la vitesse et j’enregistre le site dans Search Console.' },
      ],
      faq: [
        { q: 'Pourquoi Next.js plutôt que WordPress ?', a: 'Plus de vitesse, plus de sécurité et un contrôle total du SEO technique ; Payload offre une interface d’édition simple.' },
        { q: 'Dois-je payer des licences ?', a: 'Non, Next.js et Payload sont open source ; vous ne payez que le serveur.' },
        { q: 'Combien de temps faut-il pour un site ?', a: 'Un site de marque personnelle ou de services prend en général de deux à six semaines.' },
      ],
    },
  },
  'automatizacion-con-ia': {
    slug: 'automatisation-ia',
    copy: {
      title: 'Automatisation avec l’IA pour les entreprises (Claude, agents vocaux)',
      metaTitle: 'Automatisation avec l’IA pour les entreprises | Youssef El Karmi',
      metaDescription: 'Automatisation avec l’IA : workflows avec Claude (Anthropic), agents vocaux, CRM propulsé par l’IA et plateformes de négociation par IA. Pilotage produit et IA appliquée.',
      keywords: ['automatisation IA', 'consultant IA', 'IA pour les entreprises', 'agents IA', 'API Claude', 'agent vocal IA'],
      answer:
        'L’automatisation avec l’IA supprime le travail répétitif et accélère les décisions. Youssef El Karmi a piloté côté produit des systèmes d’IA en production : une plateforme de négociation par IA, un CRM BDR propulsé par l’IA et des évaluations d’agents vocaux.',
      forWho: ['Équipes avec des tâches manuelles répétitives.', 'Entreprises qui veulent utiliser l’IA sans savoir par où commencer.', 'Services support, ventes ou formation.'],
      deliverables: ['Cartographie des opportunités IA', 'Prototype sur l’API Claude', 'Intégration avec votre CRM ou vos systèmes', 'Évaluation d’agents vocaux', 'Indicateurs de temps gagné et de qualité'],
      process: [
        { name: 'Opportunités', text: 'J’identifie les tâches où l’IA fait gagner le plus de temps.' },
        { name: 'Prototype', text: 'Je construis un test rapide sur des données réelles.' },
        { name: 'Intégration', text: 'Je le connecte à vos outils et processus.' },
        { name: 'Contrôle', text: 'Je mesure la qualité et j’ajuste avec l’équipe.' },
      ],
      faq: [
        { q: 'Quels modèles utilisez-vous ?', a: 'Surtout Claude d’Anthropic ; je suis titulaire du certificat Claude 101.' },
        { q: 'Mes données sont-elles protégées ?', a: 'Nous concevons le flux pour n’envoyer que le nécessaire et respecter vos règles.' },
        { q: 'Combien de temps pour un prototype ?', a: 'En général d’une à trois semaines.' },
      ],
    },
  },
  'dashboards-y-datos': {
    slug: 'tableaux-de-bord-donnees',
    copy: {
      title: 'Tableaux de bord et données (SQL, BigQuery, Looker Studio)',
      metaTitle: 'Tableaux de bord KPI avec SQL, BigQuery et Looker Studio | Youssef El Karmi',
      metaDescription: 'Des tableaux de bord qui réunissent marketing, ventes et opérations : SQL, API REST, BigQuery, GA4 et Looker Studio. Des chiffres clairs pour la direction.',
      keywords: ['tableau de bord KPI', 'Looker Studio', 'BigQuery', 'tableau de bord des ventes', 'business intelligence', 'reporting SQL'],
      answer:
        'Un tableau de bord réunit en un seul endroit vos chiffres de marketing, de ventes et d’opérations. Youssef El Karmi a construit des tableaux de bord qui croisent plusieurs sources avec SQL et des API, présentés directement à la direction.',
      forWho: ['Directions qui construisent leurs rapports à la main chaque semaine.', 'Équipes dont les données sont réparties dans de nombreux outils.', 'Équipes e-commerce qui veulent ventes, trafic et rétention au même endroit.'],
      deliverables: ['Définition des indicateurs', 'Connexion des sources (API, bases de données, GA4)', 'Modèle de données en SQL ou BigQuery', 'Tableau de bord Looker Studio', 'Formation de l’équipe'],
      process: [
        { name: 'Questions', text: 'Nous définissons les décisions que le tableau de bord doit éclairer.' },
        { name: 'Sources', text: 'Je connecte et je nettoie les données.' },
        { name: 'Tableau de bord', text: 'Je conçois des vues claires pour chaque rôle.' },
        { name: 'Adoption', text: 'J’accompagne les premières semaines d’utilisation.' },
      ],
      faq: [
        { q: 'Quels outils utilisez-vous ?', a: 'SQL, BigQuery, GA4, Search Console, API REST et Looker Studio.' },
        { q: 'Se met-il à jour tout seul ?', a: 'Oui, le tableau de bord s’alimente automatiquement depuis les sources connectées.' },
        { q: 'Ai-je besoin de BigQuery ?', a: 'Pas toujours ; avec peu de sources, Looker Studio et ses connecteurs suffisent.' },
      ],
    },
  },
}
