import { Procession, AgendaItem, Sponsor, Screen, Brotherhood, MustSee, CityMustSee, KeyPoint } from './types';

const PLACE_KEY = 'ssz_internal_vector';

export const SPONSORS: Sponsor[] = [
  {
    id: 'effiq',
    name: 'Effiq Soluciones Image',
    logo: 'https://drive.google.com/thumbnail?id=1-qJeva9AWzhg5SbPFOi5A0J9WpMp9KaD&sz=w2000',
    description: 'Soluciones profesionales de imagen y comunicación visual en Zamora.',
    phone: '+34699608772',
    website: 'https://www.effiq.es',
    email: 'info@effiq.es',
    address: 'Amargura 10, Zamora',
    mapsUrl: 'https://maps.app.goo.gl/8AcSARLTexxTXG1LA'
  }
];

export const SPONSOR_BY_SECTION: Partial<Record<Screen, string>> = {
  [Screen.Plan]: 'effiq',
  [Screen.Horarios]: 'effiq',
  [Screen.Mapa]: 'effiq',
  [Screen.Agenda]: 'effiq',
  [Screen.Imprescindibles]: 'effiq',
  [Screen.Consejos]: 'effiq'
};

export const BROTHERHOODS: Brotherhood[] = [
  { id: 'vera-cruz', name: 'Cofradía de la Santa Vera Cruz', processionDay: 'Jueves Santo', foundation: '1508', brothers: '2500', habit: 'Terciopelo morado', pasosOrTitulares: ['La Flagelación', 'La Caída', 'La Urna'] },
  { id: 'espiritu-santo', name: 'Hermandad del Cristo del Espíritu Santo', processionDay: 'Viernes de Dolores', foundation: '1974', brothers: '1000', habit: 'Estameña blanca', pasosOrTitulares: ['Cristo del Espíritu Santo'] },
  { id: 'luz-y-vida', name: 'Hermandad de Jesús, Luz y Vida', processionDay: 'Sábado de Pasión', foundation: '1988', brothers: '700', habit: 'Color hueso', pasosOrTitulares: ['Jesús, Luz y Vida'] },
  { id: 'borriquita', name: 'Real Cofradía de la Borriquita', processionDay: 'Domingo de Ramos', foundation: '1948', brothers: '150', habit: 'Raso blanco y púrpura', pasosOrTitulares: ['Entrada Triunfal'] },
  { id: 'tercera-caida', name: 'Hermandad de la Tercera Caída', processionDay: 'Lunes Santo', foundation: '1942', brothers: '2000', habit: 'Raso negro y blanco', pasosOrTitulares: ['Tercera Caída', 'Virgen de la Amargura'] },
  { id: 'buena-muerte', name: 'Hermandad del Cristo de la Buena Muerte', processionDay: 'Lunes Santo', foundation: '1974', brothers: '350', habit: 'Estameña blanca', pasosOrTitulares: ['Cristo de la Buena Muerte'] },
  { id: 'via-crucis', name: 'Cofradía de Jesús del Vía Crucis', processionDay: 'Martes Santo', foundation: '1938', brothers: '2000', habit: 'Estameña blanca', pasosOrTitulares: ['Nazareno de San Frontis', 'Virgen de la Esperanza'] },
  { id: 'siete-palabras', name: 'Hermandad de las Siete Palabras', processionDay: 'Martes Santo', foundation: '1968', brothers: '1600', habit: 'Estameña blanca y verde', pasosOrTitulares: ['Cristo de la Agonía'] },
  { id: 'silencio', name: 'Hermandad del Silencio', processionDay: 'Miércoles Santo', foundation: '1925', brothers: '2350', habit: 'Estameña blanca y rojo', pasosOrTitulares: ['Cristo de las Injurias'] },
  { id: 'capas-pardas', name: 'Hermandad de las Capas Pardas', processionDay: 'Miércoles Santo', foundation: '1956', brothers: '150', habit: 'Capa alistana', pasosOrTitulares: ['Cristo del Amparo'] },
  { id: 'esperanza', name: 'Cofradía de la Virgen de la Esperanza', processionDay: 'Jueves Santo', foundation: '2010', brothers: '2000', habit: 'Raso blanco y verde', pasosOrTitulares: ['Virgen de la Esperanza'] },
  { id: 'yacente', name: 'Hermandad de Jesús Yacente', processionDay: 'Jueves Santo', foundation: '1941', brothers: '1700', habit: 'Estameña blanca', pasosOrTitulares: ['Jesús Yacente'] },
  { id: 'congregacion', name: 'Cofradía de Jesús Nazareno (Congregación)', processionDay: 'Viernes Santo', foundation: '1651', brothers: '11500', habit: 'Percal negro', pasosOrTitulares: ['Camino del Calvario', 'Jesús Nazareno', 'Virgen de la Soledad'] },
  { id: 'santo-entierro', name: 'Real Cofradía del Santo Entierro', processionDay: 'Viernes Santo', foundation: '1593', brothers: '3400', habit: 'Terciopelo negro', pasosOrTitulares: ['La Urna', 'Virgen de los Clavos'] },
  { id: 'angustias', name: 'Cofradía de Nuestra Madre de las Angustias', processionDay: 'Viernes Santo', foundation: '1412', brothers: '4500', habit: 'Estameña blanca y negro', pasosOrTitulares: ['Nuestra Madre'] },
  { id: 'damas-soledad', name: 'Damas de la Virgen de la Soledad', processionDay: 'Sábado Santo', foundation: '1946', brothers: '3500', habit: 'Luto riguroso', pasosOrTitulares: ['Virgen de la Soledad'] },
  { id: 'resurreccion', name: 'Cofradía de la Resurrección', processionDay: 'Domingo de Resurrección', foundation: '1562', brothers: '1400', habit: 'Ropa de domingo', pasosOrTitulares: ['Jesús Resucitado', 'Virgen del Encuentro'] }
];

const RAW_PROCESSIONS: Procession[] = [
  { id: '2025_01', name: 'Traslado del Nazareno de San Frontis', time: '20:00', location: 'Iglesia de San Frontis', startPlace: 'San Frontis', dayLabel: 'Jueves de Pasión', period: 'Tarde', description: 'El inicio sentimental cruzando el puente.', image: PLACE_KEY, brotherhoodId: 'via-crucis', routeText: "LA CALLE FERMOSELLE, AVDA. DEL NAZARENO DE SAN FRONTIS, PUENTE DE PIEDRA, AVDA. DE VIGO, CUESTA DEL PIZARRO, CALLE SAN PEDRO, PLAZA FRAY DIEGO DE DEZA, PLAZA ARIAS GONZALO, CALLE OBISPO MANSO, PLAZA DE PÍO XII Y S.I. CATEDRAL." },
  { id: '2025_02', name: 'Cristo del Espíritu Santo', time: '22:30', location: 'Iglesia del Espíritu Santo', startPlace: 'Espíritu Santo', dayLabel: 'Viernes de Dolores', period: 'Noche', description: 'Canto del Christus Factus Est.', image: PLACE_KEY, brotherhoodId: 'espiritu-santo', routeText: "LA CALLE ESPÍRITU SANTO, AVDA. DE LA FRONTERA, CALLE ALMARAZ, CALLE DE LA VEGA, SILLÓN DE LA REINA, CUESTA DEL MERCADILLO, RÚA DE LOS NOTARIOS, PLAZA DE LOS CIENTO, CALLE ARCIPRESTE, PLAZA FRAY DIEGO DE DEZA, PLAZA DE ARIAS GONZALO, TRAVESÍA DEL TRONCOSO, CALLE DEL TRONCOSO, PLAZA DE ANTONIO DEL ÁGUILA Y PLAZA DE LA CATEDRAL..." },
  { id: '2025_03', name: 'Jesús, Luz y Vida', time: '20:00', location: 'Catedral', startPlace: 'Catedral', dayLabel: 'Sábado de Pasión', period: 'Tarde', description: 'Homenaje en el cementerio.', image: PLACE_KEY, brotherhoodId: 'luz-y-vida', routeText: "LA PLAZA DE LA CATEDRAL, CALLE PUERTA DEL OBISPO, PEÑAS DE SANTA MARTA BAJANDO HACIA LA AVENIDA DE VIGO, AVENIDA DE VIGO, PUENTE DE PIEDRA, PLAZA DE BELÉN, CABAÑALES, SEPULCRO Y CEMENTERIO DONDE SE CELEBRARÁ EL ACTO “ORACIÓN-OFRENDA”." },
  { id: '2025_04', name: 'La Borriquita', time: '17:30', location: 'Museo de Semana Santa', startPlace: 'Museo', dayLabel: 'Domingo de Ramos', period: 'Tarde', description: 'La alegría de los niños.', image: PLACE_KEY, brotherhoodId: 'borriquita', routeText: "LA CALLE SAN BERNABÉ, LA CALLE SAN MARTÍN, RÚA DE LOS NOTARIOS, PLAZA DE VIRIATO, RAMOS CARRIÓN, PLAZA MAYOR, CALLE RENOVA, PLAZA MAYOR..." },
  { id: '2025_05', name: 'Tercera Caída', time: '20:00', location: 'Iglesia de San Lázaro', startPlace: 'San Lázaro', dayLabel: 'Lunes Santo', period: 'Tarde', description: 'Desfile por la rúa principal.', image: PLACE_KEY, brotherhoodId: 'tercera-caida', routeText: "CALLE PUEBLA DE SANABRIA, CALLE LA FERIA, CALLE EL RIEGO, CALLE SAN TORCUATO, CALLE BENAVENTE, CALLE SANTA CLARA, PLAZA DE SAGASTA, CALLE RENOVA, PLAZA MAYOR..." },
  { id: '2025_06', name: 'Cristo de la Buena Muerte', time: '00:00', location: 'San Vicente', startPlace: 'San Vicente', dayLabel: 'Lunes Santo', period: 'Noche', description: 'Canto del Jerusalén, Jerusalén.', image: PLACE_KEY, brotherhoodId: 'buena-muerte', routeText: "LA CALLE DE SAN VICENTE, PLAZA DEL FRESCO, CALLE DE MARIANO BENLLIURE, PLAZA MAYOR, BALBORRAZ, ZAPATERÍA, PLAZA DE SANTA LUCÍA..." },
  { id: '2025_07', name: 'Jesús del Vía Crucis', time: '20:15', location: 'San Frontis', startPlace: 'San Frontis', dayLabel: 'Martes Santo', period: 'Tarde', description: 'Despedida en la Plaza de la Catedral.', image: PLACE_KEY, brotherhoodId: 'via-crucis', routeText: "LA SANTA IGLESIA CATEDRAL, PLAZA DE LA CATEDRAL, RÚA DE LOS NOTARIOS, PLAZA DE LOS CIENTO, RÚA DE LOS FRANCOS, PLAZA VIRIATO..." },
  { id: '2025_08', name: 'Siete Palabras', time: '00:00', location: 'Santa María la Nueva', startPlace: 'Santa María', dayLabel: 'Martes Santo', period: 'Noche', description: 'Silencio and estameña.', image: PLACE_KEY, brotherhoodId: 'siete-palabras', routeText: "CALLE HORTA, PLAZA DE SAN LEONARDO, CALLE CALDEREROS, CALLE PLATA, CALLE BALBORRAZ, PLAZA MAYOR..." },
  { id: '2025_09', name: 'El Silencio', time: '20:30', location: 'Catedral', startPlace: 'Catedral', dayLabel: 'Miércoles Santo', period: 'Tarde', description: 'Juramento en la Plaza Mayor.', image: PLACE_KEY, brotherhoodId: 'silencio', routeText: "PLAZA DE ANTONIO DEL ÁGUILA, CALLE OBISPO MANSO, PLAZA DE ARIAS GONZALO, RÚA DEL SILENCIO, PLAZA DE LOS CIENTO, RÚA DE LOS NOTARIOS, RÚA DE LOS FRANCOS..." },
  { id: '2025_10', name: 'Las Capas Pardas', time: '00:00', location: 'San Claudio de Olivares', startPlace: 'San Claudio', dayLabel: 'Miércoles Santo', period: 'Noche', description: 'El sonar de las carracas.', image: PLACE_KEY, brotherhoodId: 'capas-pardas', routeText: "PLAZA DE SAN CLAUDIO, CALLE CABILDO, AVDA. DE VIGO, CUESTA DE PIZARRO, CALLE PIZARRO, RÚA DE LOS FRANCOS..." },
  { id: '2025_11', name: 'Virgen de la Esperanza', time: '10:30', location: 'San Andrés', startPlace: 'San Andrés', dayLabel: 'Jueves Santo', period: 'Mañana', description: 'Verde esperanza sobre el blanco.', image: PLACE_KEY, brotherhoodId: 'esperanza', routeText: "CONVENTO DE LAS DOMINICAS DUEÑAS DE CABAÑALES, PUENTE DE PIEDRA, AVENIDA DEL MENGUE, CALLE LA PLATA, BALBORRAZ, PLAZA MAYOR..." },
  { id: '2025_12', name: 'Santa Vera Cruz', time: '16:30', location: 'Museo de Semana Santa', startPlace: 'Museo', dayLabel: 'Jueves Santo', period: 'Tarde', description: 'La cofradía más antigua.', image: PLACE_KEY, brotherhoodId: 'vera-cruz', routeText: "CALLE SAN ANDRÉS, CALLE SAN ATILANO, PLAZA DE LA CONSTITUCIÓN, SANTA CLARA, PLAZA DE SAGASTA, RENOVA, PLAZA MAYOR..." },
  { id: '2025_13', name: 'Jesús Yacente', time: '23:00', location: 'Santa María la Nueva', startPlace: 'Santa María', dayLabel: 'Jueves Santo', period: 'Noche', description: 'Canto del Miserere.', image: PLACE_KEY, brotherhoodId: 'yacente', routeText: "PUERTA DEL OBISPO, PEÑAS DE SANTA MARTA, AVENIDA DE VIGO, PUENTE, PLAZA DE SANTA LUCÍA, CUESTA DE SAN CIPRIANO..." },
  { id: '2025_14', name: 'La Congregación', time: '05:00', location: 'San Juan de Puerta Nueva', startPlace: 'Iglesia de San Juan de Puerta Nueva', dayLabel: 'Viernes Santo', period: 'Mañana', description: 'Salida con el Baile del Cinco de Copas.', image: PLACE_KEY, brotherhoodId: 'congregacion', routeText: "PLAZA MAYOR, CALLE RENOVA, PLAZA DE SAGASTA, CALLE SAN TORCUATO, PLAZA DE ALEMANIA, AVENIDA DE VICTOR GALLEGO, AVENIDA TRES CRUCES..." },
  { id: '2025_15', name: 'Santo Entierro', time: '16:30', location: 'Museo de Semana Santa', startPlace: 'Museo', dayLabel: 'Viernes Santo', period: 'Tarde', description: 'El desfile oficial de la Pasión.', image: PLACE_KEY, brotherhoodId: 'santo-entierro', routeText: "CALLE SAN BERNABÉ, CALLE SAN MARTÍN, RÚA DE LOS FRANCOS, CALLE SOR DOSITEA ANDRÉS, CALLE DAMAS, CALLE HOSPITAL..." },
  { id: '2025_16', name: 'Nuestra Madre de las Angustias', time: '23:00', location: 'San Vicente', startPlace: 'San Vicente', dayLabel: 'Viernes Santo', period: 'Noche', description: 'Canto de la Salve en la Plaza Mayor.', image: PLACE_KEY, brotherhoodId: 'angustias', routeText: "CALLE CUESTA DE SAN VICENTE, CALLE DEL RIEGO, CALLE SAN TORCUATO, PLAZA DE ALEMANIA, ALFONSO IX, CALLE SANTA CLARA, PLAZA SAGASTA..." },
  { id: '2025_17', name: 'Las Damas de la Soledad', time: '20:00', location: 'San Juan', startPlace: 'San Juan', dayLabel: 'Sábado Santo', period: 'Tarde', description: 'Luto y recogimiento.', image: PLACE_KEY, brotherhoodId: 'damas-soledad', routeText: "PLAZA MAYOR, CALLE RENOVA, PLAZA SAGASTA, CALLE SANTA CLARA, ALFONSO IX, PLAZA DE ALEMANIA..." },
  { id: '2025_18', name: 'La Resurrección', time: '09:00', location: 'Santa María de la Horta', startPlace: 'San Juan', dayLabel: 'Domingo de Resurrección', period: 'Mañana', description: 'El Encuentro y la alegría.', image: PLACE_KEY, brotherhoodId: 'resurreccion', routeText: "LA CALLE DE LA HORTA, PLAZA DE SAN JULIÁN DEL MERCADO, CALLE LA PLATA, CALLE ZAPATERÍA, PLAZA DE SANTA LUCÍA..." }
];

const KEYPOINTS_2025_BY_MATCH = [
  {
    "canonicalTitle": "Traslado procesional del Nazareno de San Frontis",
    "matchAny": ["san frontis","frontis","nazareno de san frontis","traslado"],
    "keyPoints": [
      {"label":"Iglesia de San Frontis","description":"liturgia de la Palabra y salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Frontis%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Puente de Piedra","description":"cruce hacia el casco histórico","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Fray Diego de Deza","description":"paso","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Fray%20Diego%20de%20Deza%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"S.I. Catedral","description":"llegada","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Catedral%20de%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad del Santísimo Cristo del Espíritu Santo",
    "matchAny": ["espíritu santo","espiritu santo","cristo del espiritu santo"],
    "keyPoints": [
      {"label":"Iglesia del Stmo. Cristo del Espíritu Santo","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20del%20Stmo.%20Cristo%20del%20Esp%C3%ADritu%20Santo%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral (atrio)","description":"lectura de la Pasión + interpretación de «Christus Factus Est»","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"reanudación del recorrido tras el acto","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia del Stmo. Cristo del Espíritu Santo","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20del%20Stmo.%20Cristo%20del%20Esp%C3%ADritu%20Santo%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad Penitencial de Nuestro Señor Jesús de Luz y Vida",
    "matchAny": ["luz y vida"],
    "keyPoints": [
      {"label":"Plaza de la Catedral","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Puente de Piedra","description":"paso hacia Cabañales","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Cementerio","description":"acto «Oración-Ofrenda»","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Cementerio%20Municipal%20de%20Zamora%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"regreso (fin del recorrido urbano)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Real Cofradía de Jesús en su Entrada Triunfal en Jerusalén (La Borriquita)",
    "matchAny": ["entrada triunfal","borriquita","jerusalén","jerusalen"],
    "keyPoints": [
      {"label":"Calle San Bernabé","description":"bendición de palmas (inicio)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Calle%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de Viriato","description":"paso","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Viriato%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Carpa de San Bernabé","description":"final/recogida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Parque%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad de Jesús en su Tercera Caída",
    "matchAny": ["tercera caída","tercera caida"],
    "keyPoints": [
      {"label":"Iglesia de San Lázaro","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20L%C3%A1zaro%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"acto en recuerdo a los fallecidos","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Lázaro","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20L%C3%A1zaro%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad Penitencial del Santísimo Cristo de la Buena Muerte",
    "matchAny": ["buena muerte"],
    "keyPoints": [
      {"label":"Iglesia de San Vicente Mártir","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de Santa Lucía","description":"canto «Jerusalem, Jerusalem»","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Santa%20Luc%C3%ADa%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Vicente Mártir","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía de Jesús del Vía Crucis",
    "matchAny": ["vía crucis","via crucis"],
    "keyPoints": [
      {"label":"Iglesia de San Andrés","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Andr%C3%A9s%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de Belén","description":"despedida del Nazareno a la Virgen de la Esperanza","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Bel%C3%A9n%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Rúa del Silencio","description":"paso emblemático","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=R%C3%BAa%20del%20Silencio%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Andrés","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Andr%C3%A9s%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad Penitencial de las Siete Palabras",
    "matchAny": ["siete palabras"],
    "keyPoints": [
      {"label":"Iglesia de Santa María la Nueva","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20la%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de Viriato","description":"rezo","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20Viriato%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de Santa María la Nueva","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20la%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Real Hermandad del Santísimo Cristo de las Injurias («Cofradía del Silencio»)",
    "matchAny": ["injurias","silencio","cofradía del silencio","cofradia del silencio"],
    "keyPoints": [
      {"label":"S.I. Catedral (Seo)","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Catedral%20de%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"ofrenda de silencio y juramento","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Rúa del Silencio","description":"paso emblemático","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=R%C3%BAa%20del%20Silencio%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"S.I. Catedral (Seo)","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Catedral%20de%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Hermandad de Penitencia del Santísimo Cristo del Amparo (Capas Pardas)",
    "matchAny": ["capas pardas","cristo del amparo","amparo","hermandad de penitencia"],
    "keyPoints": [
      {"label":"Iglesia de San Claudio de Olivares","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Claudio%20de%20Olivares%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de San Claudio","description":"canto del Miserere castellano","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20San%20Claudio%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Puente de Piedra","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Claudio de Olivares","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Claudio%20de%20Olivares%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía «Virgen de la Esperanza»",
    "matchAny": ["virgen de la esperanza","esperanza"],
    "keyPoints": [
      {"label":"Convento de las Dominicas Dueñas de Cabañales","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Convento%20de%20las%20Dominicas%20Due%C3%B1as%20de%20Caba%C3%B1ales%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Puente de Piedra","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Puente%20de%20Piedra%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"Salve popular","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Convento de las Dominicas Dueñas de Cabañales","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Convento%20de%20las%20Dominicas%20Due%C3%B1as%20de%20Caba%C3%B1ales%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía de la Santa Vera Cruz («Disciplina y Penitencia»)",
    "matchAny": ["vera cruz","vera-cruz","disciplina y penitencia"],
    "keyPoints": [
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"estación (20 min)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"paso destacado","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Penitente Hermandad de Jesús Yacente (Procesión penitencial del Jubileo)",
    "matchAny": ["yacente","jesús yacente","jesus yacente"],
    "keyPoints": [
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"rezo del Miserere","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Rúa del Silencio","description":"paso emblemático","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=R%C3%BAa%20del%20Silencio%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía de Jesús Nazareno Vulgo Congregación",
    "matchAny": ["nazareno","vulgo congregación","vulgo congregacion","congregación","congregacion"],
    "keyPoints": [
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"salida (madrugada)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Avenida Tres Cruces","description":"descanso estatutario de 35 minutos","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Avenida%20Tres%20Cruces%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Crucero de las Tres Cruces","description":"reanudación con la tradicional reverencia","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Crucero%20de%20las%20Tres%20Cruces%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"final; la Virgen de la Soledad efectúa su entrada en el templo de salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Real Cofradía del Santo Entierro",
    "matchAny": ["santo entierro"],
    "keyPoints": [
      {"label":"Parque de San Bernabé","description":"Sermón del Descendimiento (16:00)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Parque%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Construcción temporal del Parque de San Bernabé","description":"salida procesión (16:30)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Parque%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor (por el centro)","description":"paso","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza de la Catedral","description":"relevo de unidades de caballería (Policía Nacional y Guardia Civil)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20de%20la%20Catedral%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Construcción temporal (Parque de San Bernabé)","description":"final","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Parque%20de%20San%20Bernab%C3%A9%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Real Cofradía de Nuestra Madre de las Angustias",
    "matchAny": ["angustias"],
    "keyPoints": [
      {"label":"Iglesia parroquial de San Vicente Mártir","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20parroquial%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor (por el centro)","description":"canto popular de la Salve (Coro Sacro Jerónimo Aguado)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia parroquial de San Vicente Mártir","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20parroquial%20de%20San%20Vicente%20M%C3%A1rtir%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Procesión de la Santísima Virgen de la Soledad",
    "matchAny": ["soledad"],
    "keyPoints": [
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"salida","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor","description":"canto de la Salve en honor de la Santísima Virgen","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de San Juan de Puerta Nueva","description":"retorno","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20San%20Juan%20de%20Puerta%20Nueva%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  },
  {
    "canonicalTitle": "Cofradía de la Santísima Resurrección",
    "matchAny": ["resurrección","resurreccion","encuentro"],
    "keyPoints": [
      {"label":"Iglesia de Santa María de la Horta","description":"salidas (09:00 y 09:15)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20de%20la%20Horta%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Fray Diego de Deza","description":"descanso 20 min (Jesús Resucitado)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Fray%20Diego%20de%20Deza%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Calle Santiago","description":"descanso 30 min (Virgen del Encuentro)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Calle%20Santiago%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Plaza Mayor (centro)","description":"El Encuentro, sobre las 11:15","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Plaza%20Mayor%2C%20Zamora%2C%20Espa%C3%B1a"},
      {"label":"Iglesia de Santa María de la Horta","description":"regreso (final)","mapOpenUrl":"https://www.google.com/maps/search/?api=1&query=Iglesia%20de%20Santa%20Mar%C3%ADa%20de%20la%20Horta%2C%20Zamora%2C%20Espa%C3%B1a"}
    ]
  }
];

export function normalize(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quitar tildes
    .replace(/\(.*?\)/g, "")         // eliminar paréntesis y su contenido
    .replace(/[«»"'“”]/g, "")        // eliminar comillas
    .replace(/\s+/g, " ")            // colapsar espacios
    .trim();
}

function matchKeyPoints(procName: string): KeyPoint[] | undefined {
  const normProc = normalize(procName);
  for (const entry of KEYPOINTS_2025_BY_MATCH) {
    const hasMatch = entry.matchAny.some(token => {
      const normToken = normalize(token);
      return normProc.includes(normToken) || normToken.includes(normProc);
    });
    if (hasMatch) return entry.keyPoints;
  }
  return undefined;
}

export const PROCESSIONS_2025: Procession[] = RAW_PROCESSIONS.map(proc => {
  const matchedPoints = matchKeyPoints(proc.name);
  if (!matchedPoints) {
    console.warn("No match keyPoints for:", proc.id, proc.name);
  }
  
  const updatedProc = { ...proc, keyPoints: matchedPoints };

  // Opcional seguro: si p.mapOpenUrl está vacío y p.keyPoints tiene elementos
  if (!updatedProc.mapOpenUrl && updatedProc.keyPoints && updatedProc.keyPoints.length > 0) {
    const firstPoint = updatedProc.keyPoints[0];
    updatedProc.keyPointTitle = firstPoint.label + (firstPoint.description ? " — " + firstPoint.description : "");
    updatedProc.mapOpenUrl = firstPoint.mapOpenUrl;
  }

  return updatedProc;
});

export const AGENDA: AgendaItem[] = PROCESSIONS_2025.map(p => ({
  id: p.id, title: p.name, time: p.time, location: p.location, type: 'procesion', date: p.dayLabel, dayLabel: p.dayLabel, startPlace: p.startPlace
}));

export const MUST_SEE_DATA: MustSee[] = [
  { id: 'i1', titleShort: '1. Luz y Vida al cementerio', whatIs: "Procesión al cementerio.", when: "Sábado de Pasión tarde.", where: "Puente de Piedra.", whySpecial: ["Momento de oración.", "Entorno fluvial."], practicalTip: ["Ir con antelación."], alternativeNearby: "Catedral.", sources: ["Turismo Zamora"], image: PLACE_KEY },
  { id: 'i2', titleShort: '2. Juramento del Silencio', whatIs: "Promesa de silencio de los cofrades.", when: "Miércoles Santo tarde.", where: "Plaza Mayor.", whySpecial: ["Impactante silencio absoluto.", "Entorno monumental."], practicalTip: ["Difícil acceso, llegar muy temprano."], alternativeNearby: "Calle rúa los Francos.", sources: ["Junta Pro Semana Santa"], image: PLACE_KEY },
  { id: 'i3', titleShort: '3. Miserere del Yacente', whatIs: "Canto coral solemne.", when: "Jueves Santo noche.", where: "Plaza de Viriato.", whySpecial: ["Uno de los momentos más emocionantes.", "Coro de cientos de hombres."], practicalTip: ["Silencio total exigido."], alternativeNearby: "Salida de Santa María.", sources: ["Hermandad Yacente"], image: PLACE_KEY },
  { id: 'i4', titleShort: '4. Capas Pardas en Olivares', whatIs: "Procesión de estética alistana.", when: "Miércoles Santo noche.", where: "Barrio de Olivares.", whySpecial: ["Estética única de capas de lana.", "Sonido de matracas."], practicalTip: ["Poca luz, cuidado con el suelo."], alternativeNearby: "Plaza de la Catedral.", sources: ["Capas Pardas"], image: PLACE_KEY },
  { id: 'i5', titleShort: '5. Baile de los Pasos', whatIs: "Balanceo rítmico de las cargadores.", when: "Viernes Santo mañana.", where: "Plaza de las Tres Cruces.", whySpecial: ["Esfuerzo físico y fe.", "Tradición del 'Cinco de Copas'."], practicalTip: ["Ambiente muy familiar."], alternativeNearby: "Plaza Mayor.", sources: ["La Congregación"], image: PLACE_KEY },
  { id: 'i6', titleShort: '6. El Merlú', whatIs: "Llamada a los hermanos con trompeta y tambor.", when: "Viernes Santo madrugada.", where: "Toda la ciudad.", whySpecial: ["Sonido característico de Zamora.", "Inicio de la gran mañana."], practicalTip: ["Se oye por todas partes."], alternativeNearby: "San Juan.", sources: ["Zamora News"], image: PLACE_KEY },
  { id: 'i7', titleShort: '7. Desnudez en la rúa', whatIs: "Paso emblemático de la Vera Cruz.", when: "Jueves Santo tarde.", where: "Rúa de los Notarios.", whySpecial: ["Paso de gran calidad artística.", "Escoltado por la Guardia Civil."], practicalTip: ["Zona estrecha y vistosa."], alternativeNearby: "Plaza de la Catedral.", sources: ["Vera Cruz"], image: PLACE_KEY },
  { id: 'i8', titleShort: '8. Retorno de la Soledad', whatIs: "Regreso de la Virgen tras el desfile.", when: "Viernes Santo tarde.", where: "Plaza Mayor.", whySpecial: ["Canto de la Salve popular.", "Devoción masiva."], practicalTip: ["Muchísima gente."], alternativeNearby: "Iglesia de San Juan.", sources: ["Soledad Zamora"], image: PLACE_KEY },
  { id: 'i9', titleShort: '9. Encuentro del Resucitado', whatIs: "Encuentro de Jesús con su Madre.", when: "Domingo de Resurrección mañana.", where: "Plaza Mayor.", whySpecial: ["Alegría tras la pasión.", "Disparos de salvas."], practicalTip: ["Llevar algo de abrigo por si refresca."], alternativeNearby: "San Juan.", sources: ["Cofradía Resurrección"], image: PLACE_KEY },
  { id: 'i10', titleShort: '10. Sopas de Ajo', whatIs: "Desayuno tradicional.", when: "Viernes Santo mañana.", where: "Tres Cruces.", whySpecial: ["Símbolo de la mañana de Viernes Santo.", "Gastronomía típica."], practicalTip: ["Se suelen comer en las Tres Cruces."], alternativeNearby: "Restaurantes del centro.", sources: ["Gastronomía Zamora"], image: PLACE_KEY }
];

export const CITY_MUST_SEE_DATA: CityMustSee[] = [
  { id: 'city-1', title: 'Museo de Semana Santa', description: 'Hogar de los pasos durante el año.', sources: ['https://museosemanasanta.com'] },
  { id: 'city-2', title: 'Catedral de Zamora', description: 'La Perla del Duero, punto clave de procesiones.' }
];