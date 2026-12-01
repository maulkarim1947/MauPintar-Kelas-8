import { BAHASA_INDONESIA_QUESTIONS } from './subjects/bahasaIndonesia';
import { BAHASA_INGGRIS_QUESTIONS } from './subjects/bahasaInggris';
import { BAHASA_JAWA_QUESTIONS } from './subjects/bahasaJawa';
import { BTQ_QUESTIONS } from './subjects/btq';
import { INFORMATIKA_QUESTIONS } from './subjects/informatika';
import { IPA_QUESTIONS } from './subjects/ipa';
import { IPS_QUESTIONS } from './subjects/ips';
import { MATEMATIKA_QUESTIONS } from './subjects/matematika';
import { PAI_QUESTIONS } from './subjects/pai';
import { PJOK_QUESTIONS } from './subjects/pjok';
import { PKN_QUESTIONS } from './subjects/pkn';
import { PRAKARYA_QUESTIONS } from './subjects/prakarya';
import { SENI_BUDAYA_QUESTIONS } from './subjects/seniBudaya';

export interface QuestionItem {
  number: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctKey: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface SubjectBank {
  id: string;
  name: string;
  shortName: string;
  lang: "id-ID" | "en-US";
  blockColor: "emerald" | "diamond" | "oak" | "gold" | "lapis" | "redstone" | "iron";
  rawTitle: string;
  questions: QuestionItem[];
}

export const SUBJECT_BANKS: SubjectBank[] = [
  {
    id: "bahasa-indonesia",
    name: "Bahasa Indonesia",
    shortName: "B. Indonesia",
    lang: "id-ID",
    blockColor: "emerald",
    rawTitle: "BAHASA INDONESIA",
    questions: BAHASA_INDONESIA_QUESTIONS,
  },
  {
    id: "bahasa-inggris",
    name: "Bahasa Inggris",
    shortName: "B. Inggris",
    lang: "en-US",
    blockColor: "diamond",
    rawTitle: "BAHASA INGGRIS",
    questions: BAHASA_INGGRIS_QUESTIONS,
  },
  {
    id: "bahasa-jawa",
    name: "Bahasa Jawa",
    shortName: "B. Jawa",
    lang: "id-ID",
    blockColor: "oak",
    rawTitle: "BAHASA JAWA / MULOK PROV. JAWA TIMUR",
    questions: BAHASA_JAWA_QUESTIONS,
  },
  {
    id: "btq",
    name: "Baca Tulis Al-Qur’an (BTQ)",
    shortName: "BTQ",
    lang: "id-ID",
    blockColor: "gold",
    rawTitle: "BACA TULIS AL-QUR'AN / BTQ",
    questions: BTQ_QUESTIONS,
  },
  {
    id: "informatika",
    name: "Informatika",
    shortName: "Informatika",
    lang: "id-ID",
    blockColor: "lapis",
    rawTitle: "INFORMATIKA",
    questions: INFORMATIKA_QUESTIONS,
  },
  {
    id: "ipa",
    name: "Ilmu Pengetahuan Alam (IPA)",
    shortName: "IPA",
    lang: "id-ID",
    blockColor: "emerald",
    rawTitle: "ILMU PENGETAHUAN ALAM / IPA",
    questions: IPA_QUESTIONS,
  },
  {
    id: "ips",
    name: "Ilmu Pengetahuan Sosial (IPS)",
    shortName: "IPS",
    lang: "id-ID",
    blockColor: "oak",
    rawTitle: "ILMU PENGETAHUAN SOSIAL / IPS",
    questions: IPS_QUESTIONS,
  },
  {
    id: "matematika",
    name: "Matematika",
    shortName: "Matematika",
    lang: "id-ID",
    blockColor: "diamond",
    rawTitle: "MATEMATIKA",
    questions: MATEMATIKA_QUESTIONS,
  },
  {
    id: "pai",
    name: "Pendidikan Agama Islam (PAI)",
    shortName: "PAI",
    lang: "id-ID",
    blockColor: "gold",
    rawTitle: "PENDIDIKAN AGAMA ISLAM & BUDI PEKERTI / PAI",
    questions: PAI_QUESTIONS,
  },
  {
    id: "pjok",
    name: "PJOK",
    shortName: "PJOK",
    lang: "id-ID",
    blockColor: "redstone",
    rawTitle: "PENDIDIKAN JASMANI, OLAHRAGA, DAN KESEHATAN / PJOK",
    questions: PJOK_QUESTIONS,
  },
  {
    id: "pkn",
    name: "Pendidikan Pancasila (PKN)",
    shortName: "PKN",
    lang: "id-ID",
    blockColor: "iron",
    rawTitle: "PENDIDIKAN PANCASILA / PKN",
    questions: PKN_QUESTIONS,
  },
  {
    id: "prakarya",
    name: "Prakarya",
    shortName: "Prakarya",
    lang: "id-ID",
    blockColor: "oak",
    rawTitle: "PRAKARYA (KERAJINAN, REKAYASA, & PENGOLAHAN)",
    questions: PRAKARYA_QUESTIONS,
  },
  {
    id: "seni-budaya",
    name: "Seni Budaya",
    shortName: "Seni Budaya",
    lang: "id-ID",
    blockColor: "lapis",
    rawTitle: "SENI BUDAYA (SENI RUPA, MUSIK, & TARI)",
    questions: SENI_BUDAYA_QUESTIONS,
  },
];
