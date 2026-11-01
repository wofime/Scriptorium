// Etat global de l'application et modes d'edition

// ===== STATE =====
const STORAGE_KEY = 'scriptorium_v4';
const HISTORY_KEY = 'scriptorium_history_v4';

let state = {
  characters: [],
  places: [],
  objects: [],
  encyclopedia: [],
  glossary: [],
  powers: [],
  summons: [],
  arcs: [],
  chapters: [{ id: 'ch1', title: 'Chapitre 1', notes: [] }]
};

let history = [];
let currentChapterId = 'ch1';
let focusMode = false;
let hideSecrets = true;
let draggedNote = null;

// Edit states
let editingCharacterId = null;
let editingPlaceId = null;
let editingObjectId = null;
let editingEncyclopediaId = null;
let editingGlossaryId = null;
let editingNoteId = null;
let editingArcId = null;
const editingSimple = { power: null, summon: null };
