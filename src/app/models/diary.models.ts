export type SectionId =
  | 'children'
  | 'medications'
  | 'medication_doses'
  | 'medicine_cabinet'
  | 'orthoses'
  | 'health_events'
  | 'calendar_events'
  | 'therapies'
  | 'documents'
  | 'expenses'
  | 'contacts'
  | 'reports';
export type FieldKind = 'text' | 'number' | 'date' | 'time' | 'textarea' | 'select' | 'file';
export interface FieldDefinition {
  key: string;
  label: string;
  kind: FieldKind;
  options?: string[];
  required?: boolean;
  placeholder?: string;
}
export interface SectionDefinition {
  id: SectionId;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  icon: string;
  fields: FieldDefinition[];
}
export interface DiaryRow {
  id: string;
  user_id?: string;
  child_id?: string;
  created_at?: string;
  [key: string]: unknown;
}
export interface MedicationSchedulePeriod {
  start_date: string | null;
  end_date: string | null;
  start_time?: string | null;
  end_time?: string | null;
  dosage: string;
  formulation: string | null;
  spray_count: number | null;
  administration_duration_seconds: number | null;
  schedule_times: string | null;
  planned_pause: string | null;
}
export interface ChildRow extends DiaryRow {
  name: string;
  birth_date: string;
  trial_id: string;
}
export interface ExpenseRow extends DiaryRow {
  title: string;
  category: string;
  amount: number;
  distance_km?: number;
  rate_per_km?: number;
  date: string;
}
export interface ReportSummary {
  label: string;
  value: string;
  detail: string;
  icon: string;
}

export const SECTIONS: SectionDefinition[] = [
  {
    id: 'children',
    label: 'Bambini',
    shortLabel: 'Bimbi',
    title: 'Profili bambini',
    description: 'Tieni a portata di mano i dati del bambino e i riferimenti del trial.',
    icon: 'users',
    fields: [
      { key: 'name', label: 'Nome e cognome', kind: 'text', required: true },
      { key: 'birth_date', label: 'Data di nascita', kind: 'date', required: true },
      { key: 'trial_id', label: 'ID trial clinico', kind: 'text' },
      { key: 'blood_group', label: 'Gruppo sanguigno', kind: 'select', options: ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', '0+', '0−', 'Non noto'] },
      { key: 'allergies', label: 'Allergie e reazioni avverse', kind: 'textarea' },
      { key: 'medical_conditions', label: 'Condizioni cliniche rilevanti', kind: 'textarea' },
      { key: 'medical_alerts', label: 'Indicazioni importanti per le emergenze', kind: 'textarea' },
      { key: 'emergency_contact', label: 'Contatto di emergenza', kind: 'text' },
      { key: 'clinical_team', label: 'Team clinico', kind: 'textarea' },
    ],
  },
  {
    id: 'medications',
    label: 'Terapia farmacologica',
    shortLabel: 'Terapia farmacologica',
    title: 'Terapia farmacologica',
    description: 'Dosaggi, orari e pause programmate, organizzati in un unico posto.',
    icon: 'pill',
    fields: [
      { key: 'name', label: 'Farmaco', kind: 'text', required: true },
      { key: 'dosage', label: 'Dosaggio', kind: 'text', required: true },
      {
        key: 'formulation',
        label: 'Formulazione',
        kind: 'select',
        options: ['Compressa', 'Sciroppo', 'Gocce', 'Spray', 'Aerosol', 'Crema', 'Doccia nasale', 'Altro'],
      },
      { key: 'spray_count', label: 'Puff o spruzzi per somministrazione', kind: 'number' },
      {
        key: 'administration_duration_seconds',
        label: 'Durata della somministrazione (secondi)',
        kind: 'number',
      },
      { key: 'start_date', label: 'Dal', kind: 'date' },
      { key: 'end_date', label: 'Al', kind: 'date' },
      {
        key: 'schedule_times',
        label: 'Orari o fasce orarie prescritte',
        kind: 'text',
        placeholder: 'Es. 08:00-10:00, 14:00-16:00',
      },
      { key: 'planned_pause', label: 'Pause programmate', kind: 'textarea' },
      { key: 'notes', label: 'Note', kind: 'textarea' },
    ],
  },
  {
    id: 'medicine_cabinet',
    label: 'Farmaci in casa',
    shortLabel: 'Scorte',
    title: 'Inventario dei farmaci in casa',
    description:
      'Tieni sotto controllo confezioni, dosaggio previsto, prezzo e scadenze, anche dopo l’apertura.',
    icon: 'pill',
    fields: [
      { key: 'name', label: 'Nome del farmaco', kind: 'text', required: true },
      {
        key: 'quantity',
        label: 'Confezioni o quantità disponibili',
        kind: 'text',
        placeholder: 'Es. 1 confezione, 20 ml',
      },
      {
        key: 'planned_dosage',
        label: 'Dosaggio previsto',
        kind: 'text',
        placeholder: 'Come indicato dal team clinico',
      },
      { key: 'price', label: 'Prezzo (€)', kind: 'number' },
      { key: 'purchase_date', label: 'Data di acquisto', kind: 'date' },
      { key: 'opened_date', label: 'Data di apertura', kind: 'date' },
      {
        key: 'inventory_status',
        label: 'Stato della confezione',
        kind: 'select',
        options: ['Disponibile', 'Buttato', 'Terminato'],
      },
      {
        key: 'opened_expiry_days',
        label: 'Durata dopo apertura (giorni)',
        kind: 'number',
        placeholder: 'Es. 28',
      },
      { key: 'expiry_precision', label: 'Precisione scadenza', kind: 'select', options: ['Data completa', 'Mese e anno'] },
      { key: 'expiry_date', label: 'Scadenza riportata sulla confezione', kind: 'date' },
      { key: 'notes', label: 'Note', kind: 'textarea' },
    ],
  },
  {
    id: 'orthoses',
    label: 'Ortesi e ausili',
    shortLabel: 'Ortesi',
    title: 'Ortesi e ausili',
    description: 'Tieni traccia di tutori, scarpe ortopediche, tutine, pantaloncini e altri ausili.',
    icon: 'accessibility',
    fields: [
      { key: 'name', label: 'Nome dell’ortesi o ausilio', kind: 'text', required: true, placeholder: 'Es. tutore caviglia-piede' },
      { key: 'category', label: 'Tipologia', kind: 'select', required: true, options: ['Tutore', 'Deambulatore', 'Scarpe ortopediche', 'Tutina', 'Pantaloncini', 'Plantare', 'Altro'] },
      { key: 'brand', label: 'Marca', kind: 'text' },
      { key: 'model', label: 'Modello', kind: 'text' },
      { key: 'size', label: 'Taglia o misura', kind: 'text', placeholder: 'Es. 28, 10 cm' },
      { key: 'laterality', label: 'Lato', kind: 'select', options: ['Destro', 'Sinistro', 'Entrambi'] },
      { key: 'purchase_date', label: 'Data di acquisto', kind: 'date' },
      { key: 'start_date', label: 'In uso dal', kind: 'date' },
      { key: 'end_date', label: 'Non più in uso dal', kind: 'date' },
      { key: 'notes', label: 'Note', kind: 'textarea' },
    ],
  },
  {
    id: 'health_events',
    label: 'Eventi e sintomi',
    shortLabel: 'Eventi',
    title: 'Eventi di salute',
    description: 'Annota sintomi, traumi ed eventi inattesi da condividere con il medico.',
    icon: 'activity',
    fields: [
      { key: 'title', label: 'Evento', kind: 'text', required: true },
      {
        key: 'category',
        label: 'Ambito del contatto',
        kind: 'select',
        options: [
          'Febbre',
          'Tosse',
          'Broncospasmo',
          'Trauma',
          'Evento avverso',
          'Altro',
        ],
      },
      { key: 'date', label: 'Data', kind: 'date', required: true },
      { key: 'time', label: 'Ora', kind: 'time' },
      { key: 'location', label: 'Luogo', kind: 'text', placeholder: 'Dove è avvenuto' },
      { key: 'medication', label: 'Farmaco associato', kind: 'text', placeholder: 'Nome del farmaco (facoltativo)' },
      {
        key: 'severity',
        label: 'Intensità',
        kind: 'select',
        options: ['Lieve', 'Moderata', 'Intensa'],
      },
      { key: 'notes', label: 'Note cliniche', kind: 'textarea' },
    ],
  },
  {
    id: 'therapies',
    label: 'Percorsi terapeutici',
    shortLabel: 'Percorsi terapeutici',
    title: 'Percorsi terapeutici',
    description: 'Registra sedute, professionisti e indicazioni utili.',
    icon: 'heart-handshake',
    fields: [
      { key: 'name', label: 'Tipologia di terapia', kind: 'text', required: true },
      { key: 'therapist', label: 'Terapista', kind: 'text' },
      { key: 'facility', label: 'Centro o struttura', kind: 'text' },
      { key: 'frequency', label: 'Frequenza', kind: 'text' },
      { key: 'start_date', label: 'Data inizio', kind: 'date' },
      { key: 'notes', label: 'Note', kind: 'textarea' },
    ],
  },
  {
    id: 'documents',
    label: 'Documenti',
    shortLabel: 'File',
    title: 'Documenti clinici',
    description: 'Conserva la documentazione sanitaria e del percorso di cura in uno spazio protetto.',
    icon: 'folder',
    fields: [
      { key: 'title', label: 'Titolo documento', kind: 'text', required: true },
      {
        key: 'category',
        label: 'Tipo documento',
        kind: 'select',
        options: [
          'Prescrizione farmaceutica / Ricetta',
          'Piano terapeutico',
          'Referto specialistico',
          'Esame di laboratorio',
          'Esame diagnostico o immagine',
          'Lettera di dimissione',
          'Cartella clinica',
          'Modulo richiesta di ausilio o dispositivo medico',
          'Prescrizione di ausilio o dispositivo medico',
          'Scheda tecnica ausilio o dispositivo medico',
          'Preventivo ausilio o dispositivo medico',
          'Collaudo di ausilio o dispositivo medico',
          'Certificato medico',
          'Consenso informato',
          'Documento del trial clinico',
          'Lettera clinica',
          'Altro',
        ],
      },
      { key: 'date', label: 'Data documento', kind: 'date' },
      { key: 'file', label: 'Allegato', kind: 'file', required: true },
      { key: 'notes', label: 'Note', kind: 'textarea' },
    ],
  },
  {
    id: 'expenses',
    label: 'Spese e rimborsi',
    shortLabel: 'Spese',
    title: 'Note spese',
    description: 'Calcola chilometri e pasti rimborsabili per ogni visita.',
    icon: 'receipt',
    fields: [
      { key: 'title', label: 'Descrizione', kind: 'text', required: true },
      {
        key: 'category',
        label: 'Voce di spesa',
        kind: 'select',
        options: ['Viaggio', 'Colazione', 'Pranzo', 'Cena', 'Pedaggio', 'Parcheggio', 'Altro'],
      },
      { key: 'date', label: 'Data', kind: 'date', required: true },
      { key: 'amount', label: 'Importo (€)', kind: 'number' },
      { key: 'distance_km', label: 'Chilometri', kind: 'number' },
      { key: 'rate_per_km', label: 'Tariffa €/km', kind: 'number' },
      { key: 'receipt', label: 'Scontrino o ricevuta', kind: 'file' },
      { key: 'notes', label: 'Note', kind: 'textarea' },
    ],
  },
  {
    id: 'contacts',
    label: 'Contatti',
    shortLabel: 'Contatti',
    title: 'Contatti utili',
    description:
      'Foto, numeri e riferimenti del team clinico, dei servizi e delle persone da raggiungere al volo.',
    icon: 'contacts',
    fields: [
      { key: 'name', label: 'Nome e cognome', kind: 'text', required: true },
      {
        key: 'role',
        label: 'Professione o ruolo',
        kind: 'text',
        required: true,
        placeholder: 'Es. medico, chirurgo, coordinatore trial',
      },
      {
        key: 'category',
        label: 'Categoria',
        kind: 'select',
        options: ['Team clinico', 'Centro trial', 'Emergenze', 'Farmacia', 'Terapista', 'Altro'],
        required: true,
      },
      { key: 'phone', label: 'Telefono', kind: 'text', placeholder: '+39 …' },
      { key: 'email', label: 'Email', kind: 'text' },
      { key: 'website', label: 'Sito web', kind: 'text', placeholder: 'https://www.esempio.it' },
      { key: 'facility', label: 'Struttura', kind: 'text' },
      { key: 'notes', label: 'Note utili', kind: 'textarea' },
    ],
  },
  {
    id: 'reports',
    label: 'Report',
    shortLabel: 'Report',
    title: 'Report per il team clinico',
    description:
      'Riepiloga farmaci, eventi, terapie, documenti e spese da condividere durante la visita.',
    icon: 'report',
    fields: [],
  },
];

export function sectionById(id: string): SectionDefinition | undefined {
  return SECTIONS.find((section) => section.id === id);
}
