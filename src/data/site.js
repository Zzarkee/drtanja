// Centralni podaci ordinacije — izvor istine za ceo sajt.
// Informacije preuzete sa zvaničnog sajta drtanja.rs

export const clinic = {
  name: 'Doktorka Tanja',
  shortName: 'dr Tanja',
  tagline: 'Specijalistička pedijatrijska ordinacija',
  doctor: {
    name: 'dr Tatjana Milošević',
    title: 'specijalista pedijatrije',
    years: 16,
    bio: 'Specijalista pedijatrije sa više od 16 godina iskustva u Opštoj bolnici u Gornjem Milanovcu. Usavršavala se na Institutu za zdravstvenu zaštitu majke i deteta u Beogradu.',
  },
  address: {
    street: 'Kuršulina 39/1',
    city: '32300 Gornji Milanovac',
    note: 'centar grada',
    // koordinate ordinacije za mapu
    lat: 44.0246,
    lng: 20.4603,
  },
  phones: [
    { label: '065 / 848 07 59', href: 'tel:+381658480759', primary: true },
    { label: '032 / 710 510', href: 'tel:+38132710510', primary: false },
  ],
  emails: [
    { label: 'info@drtanja.rs', href: 'mailto:info@drtanja.rs' },
    { label: 'doktorka.tanja.gm@gmail.com', href: 'mailto:doktorka.tanja.gm@gmail.com' },
  ],
  hours: [
    { day: 'Ponedeljak – Petak', time: '09:00 – 13:00' },
    { day: 'Ponedeljak – Petak', time: '16:00 – 19:00' },
    { day: 'Van radnog vremena', time: 'po pozivu' },
  ],
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/doktorkatanja/' },
    { label: 'Instagram', href: 'https://www.instagram.com/pedijatrijskaordinacija/' },
  ],
}

export const stats = [
  { value: '16+', label: 'godina iskustva' },
  { value: '0–18', label: 'godina uzrasta' },
  { value: '1', label: 'lekar, isti kroz sve godine' },
  { value: '6', label: 'dana dostupnosti nedeljno' },
]

// Usluge — ikonice preko lucide-react (naziv ikone kao string)
export const services = [
  {
    icon: 'Stethoscope',
    tone: 'teal',
    title: 'Sistematski preventivni pregledi',
    text: 'Redovno praćenje opšteg zdravlja, ishrane i imunizacije po kalendaru sistematskih pregleda, prilagođeno uzrastu deteta.',
  },
  {
    icon: 'TrendingUp',
    tone: 'green',
    title: 'Praćenje rasta i razvoja',
    text: 'Kontinuirano merenje telesne mase, visine i psihomotornog razvoja — od novorođenčeta nadalje, uz percentilne krive.',
  },
  {
    icon: 'Thermometer',
    tone: 'coral',
    title: 'Pregled i lečenje bolesnog deteta',
    text: 'Dijagnostika i lečenje uobičajenih dečjih oboljenja, uz jasne instrukcije roditeljima i praćenje toka bolesti.',
  },
  {
    icon: 'Wind',
    tone: 'teal',
    title: 'Spirometrija i bronhodilatatorni test',
    text: 'Ispitivanje plućne funkcije (spirometrija) i ventolinski test — za decu sa astmom i drugim respiratornim tegobama.',
  },
  {
    icon: 'HeartHandshake',
    tone: 'green',
    title: 'Savetovanje o razvoju i mentalnom zdravlju',
    text: 'Podrška deci, adolescentima i roditeljima — razgovor o razvoju, ponašanju i emotivnim izazovima odrastanja.',
  },
  {
    icon: 'Users',
    tone: 'coral',
    title: 'Radionice i grupne edukacije',
    text: 'Edukativne radionice za roditelje i grupne sesije o temama važnim za zdravlje i razvoj dece.',
  },
  {
    icon: 'Phone',
    tone: 'teal',
    title: 'Telefonske konsultacije',
    text: 'Brzo dostupan savet telefonom za nedoumice koje ne zahtevaju odmah fizički pregled u ordinaciji.',
  },
  {
    icon: 'ShieldPlus',
    tone: 'green',
    title: 'Dostupnost za hitna stanja',
    text: 'Konsultacije vikendom i praznicima, i termini van radnog vremena kada zdravlje deteta ne trpi odlaganje.',
  },
]

// Vrednosti / filozofija rada
export const values = [
  {
    icon: 'Ear',
    title: 'Slušanje bez osuđivanja',
    text: 'Stavovi roditelja o vaspitanju i lečenju se poštuju. Umesto ocena — objašnjenja koja pomažu da sami donesete odluku.',
  },
  {
    icon: 'Baby',
    title: 'Prilagođeno svakom detetu',
    text: 'Deca sa hroničnim stanjima — astmom, dijabetesom, kašnjenjem u govoru — dobijaju pristup skrojen prema njihovim potrebama.',
  },
  {
    icon: 'MessagesSquare',
    title: 'Razumevanje tinejdžera',
    text: 'Poverljiv prostor za razgovor sa adolescentima, sa razumevanjem i bez brzih ocena njihovih grešaka.',
  },
  {
    icon: 'Clock',
    title: 'Dostupnost kada je važno',
    text: 'Telefonske konsultacije i termini van radnog vremena — jer zdravlje deteta ne bira radne dane.',
  },
  {
    icon: 'Activity',
    title: 'Spremnost za hitna stanja',
    text: 'Prepoznavanje i zbrinjavanje hitnih stanja, uz jasne instrukcije roditeljima šta da rade do dolaska u ordinaciju.',
  },
  {
    icon: 'Infinity',
    title: 'Kontinuitet nege',
    text: 'Isti lekar prati dete iz pregleda u pregled — poznavanje istorije i porodičnog konteksta pravi razliku u savetima.',
  },
]

// Kako izgleda pregled — proces
export const process = [
  {
    step: '01',
    title: 'Zakazivanje',
    text: 'Pozovite ordinaciju telefonom i dogovorite termin koji odgovara vašoj porodici — bez dugog čekanja.',
  },
  {
    step: '02',
    title: 'Pregled bez žurbe',
    text: 'Tokom pregleda ima vremena za sva pitanja roditelja, uz objašnjenje svakog koraka.',
  },
  {
    step: '03',
    title: 'Jasne preporuke',
    text: 'Posle pregleda dobijate konkretne preporuke i dalje korake, napisane razumljivim jezikom.',
  },
  {
    step: '04',
    title: 'Praćenje',
    text: 'Po potrebi — kontrolni termin ili telefonska konsultacija, da pratimo kako dete napreduje.',
  },
]

export const nav = [
  { to: '/', label: 'Naslovna' },
  { to: '/o-nama', label: 'O nama' },
  { to: '/usluge', label: 'Usluge' },
  { to: '/kontakt', label: 'Kontakt' },
]
