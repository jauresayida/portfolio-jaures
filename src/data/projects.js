// ============================================================
//  Tes projets en vitrine complète.
//  Chaque bloc de la liste = un onglet avec miniature sur le portfolio.
//  Pour ajouter un projet : copie le MODÈLE en bas de ce fichier, remplis-le et dépose tes images.
// ============================================================
import { asset, intelliroomLinks, intelliroomMobileShots, intelliroomShots } from './site'

export const projects = [
  {
    // IntelliRoom : ses textes sont dans content.js (section projects → featured)
    id: 'intelliroom',
    fromContent: true,
    shots: intelliroomShots, // captures « ordinateur »
    mobileShots: intelliroomMobileShots, // captures « téléphone » (facultatif)
    links: intelliroomLinks, // { github: '', demo: '' }
    hasCode: true, // bouton « Voir des extraits de code »
  },

  // ---------- PROJETS EN COURS (cartes « En développement », voir content.js) ----------
  // Quand un projet est terminé : copie son bloc ci-dessous dans la liste au-dessus (avant ce commentaire),
  // ajoute ses captures, puis retire-le de `wip` dans content.js (ou laisse : il se masque tout seul).
  //   {
  //     id: 'gestnotes',
  //     // Pas encore de captures : ajoute-les dans mobileShots (voir le MODÈLE plus bas), la vitrine se complète toute seule
  //     shots: [],
  //     mobileShots: [],
  //     links: { github: '', demo: '' },
  //     fr: {
  //       name: 'GestNotes',
  //       kind: 'Application Android',
  //       badge: 'Projet personnel · En cours',
  //       subtitle: 'Carnet de notes pour suivre ses résultats',
  //       context:
  //         'Une application Android pour suivre ses notes et ses moyennes, avec un calcul pondéré adapté au système de notation.',
  //       role: 'Mon rôle : conception du modèle de données et développement de l’application.',
  //       highlightsTitle: 'Ce qui est en place',
  //       highlights: ['Base de données Firebase Firestore et modèle de données complet', 'Calcul pondéré des moyennes'],
  //       nextTitle: 'Prochaines étapes',
  //       next: ['Interface utilisateur', 'Captures d’écran et tests'],
  //       stack: ['Android', 'Java', 'Firebase Firestore'],
  //       shots: [],
  //     },
  //     en: {
  //       name: 'GestNotes',
  //       kind: 'Android app',
  //       badge: 'Personal project · In progress',
  //       subtitle: 'Notebook to track your grades',
  //       context: 'An Android app to track grades and averages, with a weighted calculation that fits the grading system.',
  //       role: 'My role: data model design and app development.',
  //       highlightsTitle: 'What is in place',
  //       highlights: ['Firebase Firestore database and complete data model', 'Weighted average calculation'],
  //       nextTitle: 'Next steps',
  //       next: ['User interface', 'Screenshots and testing'],
  //       stack: ['Android', 'Java', 'Firebase Firestore'],
  //       shots: [],
  //     },
  //   },
  //   {
  //     id: 'vision24',
  //     shots: [],
  //     mobileShots: [],
  //     links: { github: '', demo: '' },
  //     fr: {
  //       name: 'Vision24',
  //       kind: 'Application Android',
  //       badge: 'Projet personnel · En cours',
  //       subtitle: 'Application d’actualités',
  //       context: 'Une application Android d’actualités, pour rester informé en un coup d’œil.',
  //       role: 'Mon rôle : développement de l’application Android.',
  //       highlightsTitle: 'Ce qui est en place',
  //       highlights: ['Navigation par quatre onglets en bas de l’écran', 'Application écrite en Kotlin'],
  //       stack: ['Android', 'Kotlin'],
  //       shots: [],
  //     },
  //     en: {
  //       name: 'Vision24',
  //       kind: 'Android app',
  //       badge: 'Personal project · In progress',
  //       subtitle: 'News app',
  //       context: 'An Android news app to stay informed at a glance.',
  //       role: 'My role: Android app development.',
  //       highlightsTitle: 'What is in place',
  //       highlights: ['Four-tab bottom navigation', 'App written in Kotlin'],
  //       stack: ['Android', 'Kotlin'],
  //       shots: [],
  //     },
  //   },
  //   {
  //     id: 'glowup',
  //     shots: [],
  //     mobileShots: [],
  //     links: { github: '', demo: '' },
  //     fr: {
  //       name: 'GlowUp',
  //       kind: 'Application Android',
  //       badge: 'Projet personnel · En cours',
  //       subtitle: 'Discipline, motivation et gestion du temps',
  //       context:
  //         'Une application Android pour mieux gérer son temps, tenir ses habitudes et couper avec les mauvaises (réseaux sans fin, procrastination). Toutes les données restent sur le téléphone, sans cloud.',
  //       role: 'Mon rôle : conception et développement de l’application.',
  //       highlightsTitle: 'Fonctionnalités prévues',
  //       highlights: [
  //         'Suivi des séries d’habitudes et des rechutes',
  //         'Blocage d’applications distrayantes pendant une plage horaire choisie, sans exception',
  //         'Planning, minuteur Pomodoro et rappels le matin et le soir',
  //         'Suivi du sport, du code, de la lecture et des échecs',
  //         'Objectifs, citations de motivation et journal',
  //         'Widget d’écran d’accueil avec la série en cours',
  //       ],
  //       stack: ['Android', 'Stockage local (hors ligne)'],
  //       shots: [],
  //     },
  //     en: {
  //       name: 'GlowUp',
  //       kind: 'Android app',
  //       badge: 'Personal project · In progress',
  //       subtitle: 'Discipline, motivation and time management',
  //       context:
  //         'An Android app to manage time better, keep good habits and break bad ones (endless scrolling, procrastination). All data stays on the phone, no cloud.',
  //       role: 'My role: app design and development.',
  //       highlightsTitle: 'Planned features',
  //       highlights: [
  //         'Habit streak and relapse tracking',
  //         'Distracting apps blocked during a chosen time window, with no exceptions',
  //         'Planning, Pomodoro timer and morning and evening reminders',
  //         'Tracking of workouts, coding, reading and chess',
  //         'Goals, motivational quotes and a journal',
  //         'Home screen widget showing the current streak',
  //       ],
  //       stack: ['Android', 'Local storage (offline)'],
  //       shots: [],
  //     },
  //   },
  //

  // ---------- MODÈLE : décommente, copie et remplis pour ajouter un projet ----------
  // {
  //   id: 'gestnotes', // identifiant unique, sans espace ni majuscule
  //   // thumb: asset('images/gestnotes/miniature.webp'), // facultatif : sinon la 1re capture est utilisée
  //   shots: [], // captures ordinateur (laisse [] pour une application mobile seule)
  //   mobileShots: [
  //     asset('images/gestnotes/1.webp'),
  //     asset('images/gestnotes/2.webp'),
  //     asset('images/gestnotes/3.webp'),
  //   ],
  //   links: { github: '', demo: '' }, // laisse '' pour masquer un bouton
  //   fr: {
  //     name: 'GestNotes',
  //     kind: 'Application Android', // petite ligne sous le nom dans l'onglet
  //     badge: 'Projet personnel · 2026',
  //     subtitle: 'Carnet de notes pour suivre ses résultats',
  //     context: 'Le problème, ta solution, en 2 ou 3 phrases.',
  //     role: 'Mon rôle : conception, développement, tests.',
  //     highlightsTitle: 'Fonctionnalités clés',
  //     highlights: ['Fonctionnalité 1', 'Fonctionnalité 2'],
  //     nextTitle: 'Prochaines évolutions', // facultatif avec next
  //     next: ['Idée 1'],
  //     stack: ['Android', 'Java'],
  //     shots: ['Légende de la capture 1.', 'Légende de la capture 2.', 'Légende de la capture 3.'],
  //   },
  //   en: {
  //     name: 'GestNotes',
  //     kind: 'Android app',
  //     badge: 'Personal project · 2026',
  //     subtitle: 'Notebook to track your grades',
  //     context: 'The problem, your solution, in 2 or 3 sentences.',
  //     role: 'My role: design, development, testing.',
  //     highlightsTitle: 'Key features',
  //     highlights: ['Feature 1', 'Feature 2'],
  //     nextTitle: 'Next steps',
  //     next: ['Idea 1'],
  //     stack: ['Android', 'Java'],
  //     shots: ['Caption of screenshot 1.', 'Caption of screenshot 2.', 'Caption of screenshot 3.'],
  //   },
  // },
]