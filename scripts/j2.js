import { Poule, datesJuniors } from "./matches.js";

const j2_1 = new Poule(
  "J2",
  "LABOURSE TT 1",
  "LIBERCOURT CP 1",
  "QUIERY LA MOTTE 1",
  "LABOURSE TT2",
);
const j2_2 = new Poule(
  "J2",
  "BULLY LP 1",
  "BETHUNE-B ASTT 1",
  "NOYEL/GODAU PPC 1",
  "LIBERCOURT CP 2",
  "WINGLES TT 1",
  "CARVIN ATT 1",
  "ESSARS TT 1",
  "ST LAURENT/BLANGY 1",
);

Poule.init(Poule.getFormat(4), datesJuniors, j2_1);
Poule.init(Poule.getFormat(8), datesJuniors, j2_2);

j2_1.addScoreJournee("4-5", "1-9");
j2_1.addScoreJournee("9-1", "10-0");
j2_1.addScoreJournee("7-3", "5-4");
j2_1.addScoreJournee("10-F", "4-6");
j2_1.addScoreJournee("4-6", "0-10");
// j2_1.addScoreJournee("-", "-");
j2_1.getClassement();

j2_2.addScoreJournee("6-4", "6-4", "7-3", "5-5");
j2_2.addScoreJournee("0-10", "9-1", "10-0", "2-8");
j2_2.addScoreJournee("3-7", "4-6", "1-9", "4-6");
j2_2.addScoreJournee("6-4", "8-2", "6-4", "7-3");
j2_2.addScoreJournee("3-7", "5-5", "4-6", "3-7");
// j2_2.addScoreJournee("-", "-", "-", "-");
j2_2.getClassement();
