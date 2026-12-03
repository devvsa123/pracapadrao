// Relação de pessoal (03DEZ2026). NIP armazenado só com dígitos.
// Quem votar com NIP fora desta lista é considerado OFICIAL.

export const CATEGORIES = [
  { id: "CBMN", label: "CB/MN" },
  { id: "SOSG", label: "SO/SG" },
  { id: "TTC", label: "TTC" },
  { id: "SC", label: "Servidor Civil" },
];

export const ROSTER = [
  {cat:"SOSG",posto:"SO",esp:"PL",nip:"97015164",nome:"MARCELO FERNANDO ALVARENGA CARDOSO"},
  {cat:"SOSG",posto:"SO",esp:"AD",nip:"98020099",nome:"ALLAN BARBOSA DE SOUZA"},
  {cat:"SOSG",posto:"SO",esp:"PL",nip:"99186233",nome:"SILTON DA SILVA MAURICIO JUNIOR"},
  {cat:"SOSG",posto:"SO",esp:"PL",nip:"99185504",nome:"RICHARD CRUZ BASILIO"},
  {cat:"SOSG",posto:"SO",esp:"PL",nip:"00056863",nome:"LEANDRO FERNANDES CRUZ"},
  {cat:"SOSG",posto:"SO",esp:"PL",nip:"01024159",nome:"ROBSON DE ANDRADE MATTOS"},
  {cat:"SOSG",posto:"SO",esp:"MR",nip:"01061551",nome:"LEONARDO SOUZA DE ALMEIDA"},
  {cat:"SOSG",posto:"SO",esp:"MR",nip:"01026909",nome:"MICHAEL CLAYTON BELARMINO DA SILVA PEREIRA"},
  {cat:"SOSG",posto:"1S",esp:"CN",nip:"02145472",nome:"DIEGO JOSÉ MOURA SOUZA"},
  {cat:"SOSG",posto:"1S",esp:"MO",nip:"05030528",nome:"ISMAILE DOS SANTOS LEMOS"},
  {cat:"SOSG",posto:"1S",esp:"PL",nip:"06033440",nome:"RENAN DA SILVA PINHEIRO"},
  {cat:"SOSG",posto:"2S",esp:"PL",nip:"08033579",nome:"SAMUEL NERY ALBINO"},
  {cat:"SOSG",posto:"2S",esp:"MT",nip:"09019502",nome:"ARTHUR DA SILVA ABRAHÃO"},
  {cat:"SOSG",posto:"2S",esp:"CA",nip:"09017674",nome:"IVONALDO BARBOSA DOS SANTOS"},
  {cat:"SOSG",posto:"2S",esp:"PL",nip:"09016775",nome:"CELSO AUGUSTO VIEIRA MACHADO"},
  {cat:"SOSG",posto:"2S",esp:"PL",nip:"10016503",nome:"CARLOS MAGNO LIMA DE SOUSA JÚNIOR"},
  {cat:"SOSG",posto:"2S",esp:"MA",nip:"07449984",nome:"MARCIO SANTOS DE SOUZA"},
  {cat:"SOSG",posto:"2S",esp:"ES",nip:"11030771",nome:"EVERSSON FELIPE FREIRE COIMBRA"},
  {cat:"SOSG",posto:"2S",esp:"QI",nip:"13126458",nome:"FILIPE SANTANA SILVA"},
  {cat:"SOSG",posto:"3S",esp:"AD",nip:"14147289",nome:"LARISSA DOS SANTOS CORREIA"},
  {cat:"SOSG",posto:"3S",esp:"AM",nip:"12030040",nome:"LUÃ DIAS DA ROCHA"},
  {cat:"SOSG",posto:"3S",esp:"EL",nip:"15028542",nome:"FERNANDO LEANDRO SILVA PINTO"},
  {cat:"CBMN",posto:"CB",esp:"PL",nip:"19008457",nome:"DYONATHAS BRAGA FONSECA"},
  {cat:"CBMN",posto:"CB-RM2",esp:"PL",nip:"25445529",nome:"RAYSSA ARAUJO BATISTA"},
  {cat:"CBMN",posto:"MN-RM2",esp:"",nip:"19056753",nome:"MATHEUS DA FONSECA LOPES"},
  {cat:"CBMN",posto:"MN-RM2",esp:"",nip:"24332526",nome:"SEVERINO NICÁCIO RODRIGUES FILHO"},
  {cat:"CBMN",posto:"MN-RM2",esp:"",nip:"25112121",nome:"CARLOS HENRIQUE DE SOUZA FERREIRA MONTEIRO"},
  {cat:"CBMN",posto:"MN-RM2",esp:"",nip:"25293125",nome:"ANDREY BLEY LIMA"},
  {cat:"TTC",posto:"SO",esp:"RM1-ES",nip:"86966120",nome:"MARCOS ALEXANDRE MORONARE"},
  {cat:"TTC",posto:"SO",esp:"RM1-PL",nip:"83864474",nome:"REGINALDO RAMOS DE LIMA FILHO"},
  {cat:"TTC",posto:"2ºSG",esp:"RM1-CP",nip:"86297686",nome:"CLAUDIO HILTON DO NASCIMENTO"},
  {cat:"TTC",posto:"SO",esp:"RM1-FN-IF",nip:"85775061",nome:"DELMARIO PAIVA DE ALMEIDA JUNIOR"},
  {cat:"TTC",posto:"SO",esp:"RM1-ES",nip:"06898068",nome:"VAGNER DE OLIVEIRA SILVA"},
  {cat:"TTC",posto:"SO",esp:"RM1-AD",nip:"87196344",nome:"CARLOS EDUARDO EXPEDITO DE SOUZA MOSCA"},
  {cat:"TTC",posto:"SO",esp:"RM1-QI",nip:"86582593",nome:"MARCIO SOARES DE SOUZA"},
  {cat:"TTC",posto:"SO",esp:"RM1-CP",nip:"86922793",nome:"MARCELO AZEVEDO LEITE"},
  {cat:"TTC",posto:"SO",esp:"RM1-CO",nip:"85744867",nome:"JOSÉ CLEBER COSTA MEIRELES"},
  {cat:"TTC",posto:"SO",esp:"RM1-FN-MO",nip:"85001805",nome:"FRANCISCO HENRIQUE DO NASCIMENTO"},
  {cat:"TTC",posto:"SO",esp:"RM1-FN-IF",nip:"06409369",nome:"MARCELO SANTOS LIMA"},
  {cat:"TTC",posto:"SO",esp:"RM1-FN-IF",nip:"85774642",nome:"FRANCISCO JOSÉ DE MATTOS ALVES"},
  {cat:"TTC",posto:"SO",esp:"RM1-PL",nip:"95087842",nome:"JEAN CARLOS DANTAS ALVES"},
  {cat:"TTC",posto:"SO",esp:"RM1-OR",nip:"86163281",nome:"MARCELO LEONINO PEREIRA VOGADO"},
  {cat:"TTC",posto:"SO",esp:"RM1-EL",nip:"87354667",nome:"LUCIANO CAETANO DA SILVA"},
  {cat:"TTC",posto:"2°SG",esp:"RM1-AR",nip:"86404415",nome:"RUBEM LEÔNCIO DA MOTA FILHO"},
  {cat:"SC",posto:"SC",esp:"NI",nip:"82110654",nome:"CRISTINA CID BARBOSA"},
  {cat:"SC",posto:"SC",esp:"NI",nip:"86129813",nome:"FERNANDO RIBEIRO"},
  {cat:"SC",posto:"SC",esp:"NI",nip:"86593455",nome:"JOSÉ HENRIQUE DE SOUZA SILVA"},
  {cat:"SC",posto:"SC",esp:"NI",nip:"86170872",nome:"MARINEZ XAVIER DE OLIVEIRA"},
  {cat:"SC",posto:"SC",esp:"NI",nip:"86058045",nome:"PAULO HENRIQUE DE ALMEIDA VAZ"},
  {cat:"SC",posto:"SC",esp:"NI",nip:"80106501",nome:"SERGIO DE OLIVEIRA MOURA"},
  {cat:"SC",posto:"SC",esp:"NI",nip:"86184580",nome:"WALDIR VINAGRE GOMES"},
];

export const BY_NIP = new Map(ROSTER.map((p) => [p.nip, p]));

export function normalizeNip(v) {
  return String(v ?? "").replace(/\D/g, "");
}

export function formatNip(n) {
  return n.length === 8 ? `${n.slice(0, 2)}.${n.slice(2, 6)}.${n.slice(6)}` : n;
}
