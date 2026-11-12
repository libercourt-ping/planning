import { Poule, datesDepartementales } from "./matches.js";

const d4_1 = new Poule(
  "D4",
  "NOYELLES/LENS 3",
  "/",
  "HAISNES-HULLUCH TT 5",
  "LIBERCOURT CP 4",
  "BILLY-MONTIGNY 4",
  "NOY/GODAUL TTSM 4",
  "CARVIN ATT 14",
  "BIACHE TT 4",
);

const d4_2 = new Poule(
  "D4",
  "BILLY-MONTIGNY 5",
  "BILLY BERCLAU 6",
  "DAINVILLE ASTT 9",
  "ST LAURENT/BLANGY 15",
  "LOISON/LENS 3",
  "FOUQUIÈRES/LENS 7",
  "LEFOREST TT 7",
  "LIBERCOURT CP 5",
);

Poule.init(Poule.getFormat(8), datesDepartementales, d4_1, d4_2);
d4_1.addScoreJournee("10-4", "/", "11-3", "0-14");
d4_1.addScoreJournee("9-5", "/", "7-7", "0-14");
d4_1.addScoreJournee("5-9", "/", "12-2", "10-4");
d4_1.addScoreJournee("8-6", "/", "13-1", "11-3");
d4_1.addScoreJournee("8-6", "/", "1-13", "F-14");
// d4_1.addScoreJournee("-", "/", "-", "-");
d4_1.getClassement();

d4_2.addScoreJournee("8-6", "5-9", "3-11", "14-P");
d4_2.addScoreJournee("P-14", "14-F", "10-4", "8-6");
d4_2.addScoreJournee("11-3", "5-9", "5-9", "11-3");
d4_2.addScoreJournee("10-4", "4-10", "5-9", "4-10");
d4_2.addScoreJournee("5-9", "8-6", "6-8", "10-4");
// d4_2.addScoreJournee("-", "-", "-", "-");
d4_2.getClassement();
