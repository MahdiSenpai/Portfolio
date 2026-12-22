import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'fr' | 'en' | 'ja' | 'it' | 'es';

const translations: Record<Language, Record<string, string>> = {
  fr: {},
  en: {
    'Accueil':'Home','À propos':'About','Expériences':'Experience','Formation':'Education','Projets':'Projects','Contact':'Contact',
    "À L'ÉCOUTE DE NOUVELLES OPPORTUNITÉS":'OPEN TO NEW OPPORTUNITIES','Chef de projet SI':'IT Project Manager','Data Analyst & BI':'Data Analyst & BI','Data Manager':'Data Manager',
    "Je fais le lien entre les enjeux métiers, les systèmes d'information et la donnée pour\n            concevoir des solutions de pilotage fiables, faciliter la prise de décision et accompagner\n            la transformation digitale.":'I connect business needs, information systems and data to build reliable reporting solutions, support decision-making and drive digital transformation.',
    'Ouvert aux opportunités en CDI':'Open to permanent opportunities','Projets informatiques':'IT projects',"Ans d'études en informatique":'Years of IT studies',"Ans d'expérience professionnelle en tant que Data Manager & BI":'Years of professional experience in Data Management & BI','Télécharger mon CV':'Download my CV','Me contacter':'Contact me','Scroll':'Scroll',
    'Découvrez qui je suis et ce qui me passionne':'Discover who I am and what I am passionate about','Compétences Techniques':'Technical Skills','Centres d’intérêt':'Interests','Mon objectif professionnel':'Career Objective',
    'Mes':'My','Expériences professionnelles':'Professional Experience','Un parcours entre data, systèmes d’information, industrie et management.':'A career spanning data, information systems, industry and management.','EN POSTE':'CURRENT','Missions et réalisations':'Responsibilities & Achievements','Alternance':'Apprenticeship','Expérience professionnelle':'Professional experience',
    'Ma':'My','Formation':'Education','Mon parcours académique':'My academic background','EN COURS':'IN PROGRESS','Résumé du Parcours':'Career Summary',
    'Découvrez les projets sur lesquels j\'ai travaillé':'Explore the projects I have worked on','Tous':'All','Gestion':'Management','Algorithmes':'Algorithms','Voir':'View','Code':'Code',
    'Entrons en':'Get in','Contact':'Touch','Parlons de vos projets et opportunités':'Let’s discuss your projects and opportunities','Réseaux Sociaux':'Social Networks','Votre nom':'Your name','Votre email':'Your email','Votre message':'Your message','Envoyer le message':'Send message','Envoi en cours...':'Sending...','Message envoyé avec succès ! Merci de m\'avoir contacté.':'Message sent successfully! Thank you for contacting me.','Tous droits réservés':'All rights reserved','Liens rapides':'Quick links','Me suivre':'Follow me',
    'Data Manager & Business Intelligence':'Data Manager & Business Intelligence','Agent de production / Qualité':'Production / Quality Operator','Superviseur de cantine':'Catering Supervisor',
    'Hasparren, France':'Hasparren, France','Itxassou, France':'Itxassou, France','Casablanca, Maroc':'Casablanca, Morocco','Montpellier, France':'Montpellier, France','Anglet, France':'Anglet, France','Mohammadia, Maroc':'Mohammedia, Morocco',
    'Avril 2024 – Aujourd’hui':'April 2024 – Present','Août 2021 – Août 2022':'August 2021 – August 2022','Septembre 2018 – Août 2020':'September 2018 – August 2020',
    'Au sein du pôle Data du groupe, contribution au pilotage de la donnée et au développement de solutions décisionnelles destinées aux équipes métiers.':'Contribute to data management and the development of business intelligence solutions for business teams.',
    'Référent Data et BI au sein du pôle Data du groupe LAUAK.':'Data and BI point of contact within LAUAK’s Data team.','Maintenance et évolution d’un portefeuille de près de 70 rapports de pilotage publiés sur Power BI Service.':'Maintained and improved a portfolio of nearly 70 management reports published on Power BI Service.','Conception et développement de nouveaux rapports Power BI, de l’analyse du besoin jusqu’à la mise en production.':'Designed and developed Power BI reports, from requirements analysis to production.','Recueil des besoins métiers et rédaction des cahiers des charges.':'Gathered business requirements and drafted specifications.','Rédaction des spécifications fonctionnelles et techniques.':'Wrote functional and technical specifications.','Collecte, transformation et intégration des données opérationnelles avec Talend (ETL), en vue de leur alimentation dans les Data Warehouses et Data Marts.':'Collected, transformed and integrated operational data using Talend (ETL) to feed Data Warehouses and Data Marts.','Réalisation des tests, validation des livrables avec les équipes métiers et déploiement des rapports.':'Tested and validated deliverables with business teams and deployed reports.',
    'Participation aux activités de production et au contrôle qualité dans un environnement agroalimentaire.':'Contributed to production activities and quality control in the food industry.','Supervision des opérations quotidiennes, encadrement d’équipe et suivi de la qualité de service et des indicateurs de performance.':'Supervised daily operations, managed a team and monitored service quality and performance indicators.',
    'Mon parcours a commencé au':'My journey began in','Maroc':'Morocco','France':'France','Mon objectif professionnel':'My career objective',
    'Fait avec':'Made with','par El Mahdi DIRCHAOUI':'by El Mahdi DIRCHAOUI'
  },
  ja: {
    'Accueil':'ホーム','À propos':'プロフィール','Expériences':'職務経験','Formation':'学歴','Projets':'プロジェクト','Contact':'お問い合わせ',
    "À L'ÉCOUTE DE NOUVELLES OPPORTUNITÉS":'新しい仕事の機会を探しています','Chef de projet SI':'ITプロジェクトマネージャー','Data Analyst & BI':'データアナリスト・BI','Data Manager':'データマネージャー',
    'Ouvert aux opportunités en CDI':'正社員の機会を探しています','Projets informatiques':'ITプロジェクト',"Ans d'études en informatique":'IT分野の学習年数',"Ans d'expérience professionnelle en tant que Data Manager & BI":'データ管理・BIの実務経験','Télécharger mon CV':'履歴書をダウンロード','Me contacter':'お問い合わせ','Scroll':'スクロール',
    'Découvrez qui je suis et ce qui me passionne':'私の経歴と関心をご紹介します','Compétences Techniques':'技術スキル','Centres d’intérêt':'関心分野','Mon objectif professionnel':'キャリア目標',
    'Mes':'私の','Expériences professionnelles':'職務経験','Un parcours entre data, systèmes d’information, industrie et management.':'データ、情報システム、産業、マネジメントにわたる経験。','EN POSTE':'在職中','Missions et réalisations':'担当業務・実績','Alternance':'見習い契約','Expérience professionnelle':'職務経験',
    'Ma':'私の','Mon parcours académique':'学歴','EN COURS':'在学中','Résumé du Parcours':'経歴の概要','Découvrez les projets sur lesquels j\'ai travaillé':'これまでに取り組んだプロジェクト','Tous':'すべて','Gestion':'マネジメント','Algorithmes':'アルゴリズム','Voir':'見る','Code':'コード',
    'Entrons en':'お気軽に','Contact':'お問い合わせ','Parlons de vos projets et opportunités':'プロジェクトや機会についてお話ししましょう','Réseaux Sociaux':'ソーシャルメディア','Votre nom':'お名前','Votre email':'メールアドレス','Votre message':'メッセージ','Envoyer le message':'メッセージを送信','Envoi en cours...':'送信中...','Tous droits réservés':'無断転載を禁じます','Liens rapides':'クイックリンク','Me suivre':'フォロー',
    'Data Manager & Business Intelligence':'データマネージャー・BI','Agent de production / Qualité':'製造・品質担当','Superviseur de cantine':'食堂スーパーバイザー','EN POSTE':'在職中','Missions et réalisations':'業務内容・実績'
  },
  it: {
    'Accueil':'Home','À propos':'Chi sono','Expériences':'Esperienze','Formation':'Formazione','Projets':'Progetti','Contact':'Contatti',
    "À L'ÉCOUTE DE NOUVELLES OPPORTUNITÉS":'APERTO A NUOVE OPPORTUNITÀ','Chef de projet SI':'Project Manager IT','Data Analyst & BI':'Data Analyst & BI','Data Manager':'Data Manager',
    'Ouvert aux opportunités en CDI':'Disponibile per opportunità a tempo indeterminato','Projets informatiques':'Progetti IT',"Ans d'études en informatique":'Anni di studi informatici',"Ans d'expérience professionnelle en tant que Data Manager & BI":'Anni di esperienza in Data Management & BI','Télécharger mon CV':'Scarica il CV','Me contacter':'Contattami','Scroll':'Scorri',
    'Découvrez qui je suis et ce qui me passionne':'Scopri chi sono e cosa mi appassiona','Compétences Techniques':'Competenze tecniche','Centres d’intérêt':'Interessi','Mon objectif professionnel':'Obiettivo professionale',
    'Mes':'Le mie','Expériences professionnelles':'Esperienze professionali','Un parcours entre data, systèmes d’information, industrie et management.':'Un percorso tra dati, sistemi informativi, industria e management.','EN POSTE':'ATTUALMENTE IN RUOLO','Missions et réalisations':'Responsabilità e risultati','Alternance':'Apprendistato','Expérience professionnelle':'Esperienza professionale',
    'Ma':'La mia','Mon parcours académique':'Il mio percorso accademico','EN COURS':'IN CORSO','Résumé du Parcours':'Riepilogo del percorso','Découvrez les projets sur lesquels j\'ai travaillé':'Scopri i progetti a cui ho lavorato','Tous':'Tutti','Gestion':'Gestione','Algorithmes':'Algoritmi','Voir':'Visualizza','Code':'Codice',
    'Entrons en':'Mettiamoci in','Contact':'contatto','Parlons de vos projets et opportunités':'Parliamo dei vostri progetti e delle opportunità','Réseaux Sociaux':'Social network','Votre nom':'Il tuo nome','Votre email':'La tua email','Votre message':'Il tuo messaggio','Envoyer le message':'Invia messaggio','Envoi en cours...':'Invio in corso...','Message envoyé avec succès ! Merci de m\'avoir contacté.':'Messaggio inviato con successo! Grazie per avermi contattato.','Tous droits réservés':'Tutti i diritti riservati','Liens rapides':'Link rapidi','Me suivre':'Seguimi',
    'Data Manager & Business Intelligence':'Data Manager & Business Intelligence','Agent de production / Qualité':'Operatore produzione / Qualità','Superviseur de cantine':'Supervisore mensa'
  },
  es: {
    'Accueil':'Inicio','À propos':'Sobre mí','Expériences':'Experiencia','Formation':'Formación','Projets':'Proyectos','Contact':'Contacto',
    "À L'ÉCOUTE DE NOUVELLES OPPORTUNITÉS":'ABIERTO A NUEVAS OPORTUNIDADES','Chef de projet SI':'Jefe de proyectos TI','Data Analyst & BI':'Analista de datos & BI','Data Manager':'Data Manager',
    'Ouvert aux opportunités en CDI':'Abierto a oportunidades de empleo indefinido','Projets informatiques':'Proyectos informáticos',"Ans d'études en informatique":'Años de estudios en informática',"Ans d'expérience professionnelle en tant que Data Manager & BI":'Años de experiencia en gestión de datos y BI','Télécharger mon CV':'Descargar mi CV','Me contacter':'Contactarme','Scroll':'Desplazar',
    'Découvrez qui je suis et ce qui me passionne':'Descubre quién soy y qué me apasiona','Compétences Techniques':'Competencias técnicas','Centres d’intérêt':'Intereses','Mon objectif professionnel':'Objetivo profesional',
    'Mes':'Mis','Expériences professionnelles':'Experiencias profesionales','Un parcours entre data, systèmes d’information, industrie et management.':'Una trayectoria entre datos, sistemas de información, industria y gestión.','EN POSTE':'EN EL PUESTO','Missions et réalisations':'Responsabilidades y logros','Alternance':'Prácticas','Expérience professionnelle':'Experiencia profesional',
    'Ma':'Mi','Mon parcours académique':'Mi trayectoria académica','EN COURS':'EN CURSO','Résumé du Parcours':'Resumen de trayectoria','Découvrez les projets sur lesquels j\'ai travaillé':'Descubre los proyectos en los que he trabajado','Tous':'Todos','Gestion':'Gestión','Algorithmes':'Algoritmos','Voir':'Ver','Code':'Código',
    'Entrons en':'Pongámonos en','Contact':'contacto','Parlons de vos projets et opportunités':'Hablemos de tus proyectos y oportunidades','Réseaux Sociaux':'Redes sociales','Votre nom':'Tu nombre','Votre email':'Tu correo electrónico','Votre message':'Tu mensaje','Envoyer le message':'Enviar mensaje','Envoi en cours...':'Enviando...','Message envoyé avec succès ! Merci de m\'avoir contacté.':'¡Mensaje enviado correctamente! Gracias por contactar conmigo.','Tous droits réservés':'Todos los derechos reservados','Liens rapides':'Enlaces rápidos','Me suivre':'Sígueme',
    'Data Manager & Business Intelligence':'Data Manager & Business Intelligence','Agent de production / Qualité':'Operario de producción / Calidad','Superviseur de cantine':'Supervisor de comedor'
  }
};

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (text: string) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio-language') as Language | null;
    return saved && ['fr', 'en', 'ja', 'it', 'es'].includes(saved) ? saved : 'fr';
  });
  const setLanguage = (next: Language) => {
    setLanguageState(next);
    localStorage.setItem('portfolio-language', next);
  };
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const t = (text: string) => translations[language][text] || text;
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
