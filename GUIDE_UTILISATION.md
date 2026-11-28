# Manuel d'utilisation — WebBreath

PWA d'entraînement respiratoire neuro-symbolique (**RMT** : POWERbreathe K5, Plus, Smart Adapter, EX1, Isocapnic BWB, Airofit Méca, TymeWear, Oxymètre SpO₂) et télémétrie **Intervals.icu** offline-first.

---

## 1. Rôle de l'application

WebBreath adapte automatiquement vos séances respiratoires à votre fatigue vélo/cardiovasculaire et à votre matériel disponible, tout en calculant un bilan exact (Travail en Joules, Strain respiratoire, Compliance) sans exposer vos jambes au **métaboréflexe** la veille d'une séance clé.

---

## 2. Démarrage rapide (3 étapes)

1. **Configurer le Coffre-Fort** : cliquez sur **Coffre-Fort** en haut à droite pour saisir vos identifiants `Intervals.icu` (Athlete ID + API Key), votre clé `Gemini API` (optionnelle), vos constantes de référence (**S-Index** / MIP, **MEP**, **BOLT**) et cocher votre matériel.
2. **Générer ou importer une séance (Étape 1)** :
   - Sélectionnez un pré-réglage matériel (*Maison complet*, *Voyage / Méca*, *Sans matériel*) ou ajustez les 9 puces matériel.
   - Cliquez sur l'une des 4 cartes **Gatekeeper 1-Tap** selon votre entraînement vélo du lendemain (*Repos ou Z1/Z2*, *Tempo / SV1*, *Seuil / VO₂max*, *Pré-Course / IMW 2×30*), ou passez par **Constructeur Libre**, **Importer Markdown** ou **Importer CSV K5 direct**.
3. **Exécuter & mesurer (Étape 2)** :
   - Lancez le **Pacer Respiratoire** circulaire (avec guidage audio `Audio : ON/OFF`).
   - Mesurez votre tolérance CO₂ avec le **Chrono BOLT & Apnée** (après une expiration nasale calme, stoppez au premier besoin d'inspirer ; plancher de sécurité **SpO₂ ≥ 88 %**).
   - Importez vos fichiers **CSV POWERbreathe K5 (50 Hz)**, **Smart Adapter (CSV/JSON)** et **TymeWear (CSV ou Intervals.icu)** pour obtenir la fusion **Ventilation × Pression**.
   - Saisissez le **RPE Dyspnée Borg (0–10)**, la **SpO₂ min (%)**, le **Score BOLT (s)** et vos notes.
4. **Valider & Synchroniser (Étape 3)** :
   - Vérifiez le **Travail Respiratoire (J)**, le **Strain Respiratoire** (Zone GREEN/AMBER/RED), la **Compliance / Load** et les éventuelles alertes de sécurité.
   - Cliquez sur **Publier sur Intervals.icu**, **Mettre en Outbox** (hors-ligne) ou **Copier Markdown** (`[TELEMETRY_JSON]`).

---

## 3. Onglets et fonctionnalités clés

- **Barre supérieure** :
  - **En ligne / Hors-ligne** : état réseau en temps réel.
  - **Outbox** : file d'attente des séances à synchroniser dès le retour du réseau.
  - **Intervals / Gemini** : état de configuration des clés API.
  - **Catalogue (28)** : annuaire scientifique filtrable (recherche, catégorie, matériel requis, filtre *Uniquement mon matériel*) avec guides techniques SVG animés.
  - **Coffre-Fort** : configuration API, constantes physiologiques, profil matériel, sync Drive et export/import JSON.
- **Étape 1 — Readiness & Gatekeeper** :
  - KPIs sur 7 jours (Readiness / HRV, TSB / Charge Vélo 7j, S-Index / MEP Réf., BOLT & dernière séance).
  - Garde-fou symbolique : bloque la force inspiratoire lourde si **Seuil / VO₂max demain**.
- **Étape 2 — Pacer & Télémétrie K5** :
  - Pacer circulaire animé (cadence inspiratoire/apnée/expiratoire), suivi séries/répétitions.
  - Chrono BOLT avec enregistrement direct dans la séance.
  - Zone Drag & Drop CSV K5 + boutons d'import TymeWear & Smart Adapter affichant les KPIs fusionnés (`VE`, `Rf`, `Vt`, `Ratio Rf/Vt`, `Travail J`, `Pression pic`, `Coût J/L`) et le tableau cycle par cycle.
  - Édition dynamique des exercices (séries, reps, charge, complétion) et ajout depuis le catalogue.
- **Étape 3 — Bilan & Intervals.icu** :
  - Résumé chiffré, alertes physiologiques et aperçu Markdown avec bloc structuré `[TELEMETRY_JSON]`.

---

## 4. Synchronisation Drive, Intervals.icu & Coffre-fort

- **Coffre-fort unifié (`GLOBAL_ATHLETE_VAULT_V1`)** : stocké localement dans votre navigateur et partagé avec WebStrength / PhysioPulse (sans jamais écraser les clés tierces).
- **Champs Intervals.icu** : le bouton **Champs Intervals.icu** dans le coffre-fort provisionne automatiquement les champs personnalisés nécessaires.
- **Google Drive (Apps Script)** : renseignez l'URL du webhook `/exec` et le secret partagé pour synchroniser vos données via **Sync Drive**, ou utilisez **Exporter JSON / Importer JSON** pour sauvegarder manuellement votre coffre-fort.
- **Outbox hors-ligne** : si vous vous entraînez sans connexion, mettez le bilan en **Outbox** puis cliquez sur la pastille **Outbox** une fois connecté.

---

## 5. Astuces & Assistant intégré

- **Bouton `? Aide`** (en bas à droite) : ouvre ce manuel interactif avec un mini-assistant pour poser une question ciblée.
- **Bouton `✨ Gemini`** (en bas à droite) : ouvre le chat Gemini contextualisé sur l'étape active, vos KPIs de Readiness, votre matériel et vos mesures K5/TymeWear.
- **Sécurité SpO₂** : interrompez immédiatement l'apnée si la SpO₂ approche du plancher de **88 %** ou en cas d'étourdissement.
