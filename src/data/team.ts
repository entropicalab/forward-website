// ============================================================
// team — the expert bench, one source of truth (es/en)
// ------------------------------------------------------------
// rendered on the About page under the founder. forward pairs a
// lead (iván barría) with senior specialists across every critical
// discipline of an energy project. each entry drives one team card.
// slugs stay identical across locales.
//
// note: josé barría (climatización/chiller) is on the roster but
// his bio is pending — add his entry here when it arrives.
// ============================================================
import type { Locale } from '../i18n/strings';

export interface TeamMember {
  slug: string;
  name: string;
  initials: string;
  area: string; // the discipline, shown as the card's eyebrow
  bio: string;
  creds: string[]; // short credential chips
  link?: { url: string; label: string }; // optional external link (e.g. own practice)
}

export const team: Record<Locale, TeamMember[]> = {
  es: [
    {
      slug: 'gustavo-bernal',
      name: 'Gustavo Bernal',
      initials: 'GB',
      area: 'Subestaciones y transmisión',
      bio: 'Ingeniero electromecánico con 39 años en líneas y subestaciones de alta tensión. En ETESA fue subgerente general a cargo de la tercera línea de transmisión, las repotenciaciones de líneas y las nuevas subestaciones. Diseña la conexión a la red con criterio de red real.',
      creds: ['ETESA · Subgerente general', 'Subestaciones GIS 230 kV', 'Ing. electromecánico (UTP) · MBA'],
    },
    {
      slug: 'ebbe-pedersen',
      name: 'Ebbe Ditlev Pedersen',
      initials: 'EP',
      area: 'Plantas de generación',
      bio: 'Ingeniero eléctrico danés, radicado en Panamá desde 2002. 23 años en proyectos EPC de plantas de energía con BWSC y 22 en la industria del cemento con F.L.Smidth. Conoce a los actores y los combustibles del mercado centroamericano — del HFO al GNL.',
      creds: ['BWSC · EPC de plantas', 'Red Latam / Caribe', 'Ing. eléctrico (Aarhus)'],
    },
    {
      slug: 'jose-barria',
      name: 'José Barría',
      initials: 'JB',
      area: 'Climatización y eficiencia',
      bio: 'Arquitecto con más de 10 años en diseño tropical, eficiencia energética y simulación del desempeño de edificios. De 2021 a 2026 dirigió MegaChillers, empresa panameña de sistemas de agua helada para plantas de concreto, hospitales, hotelería y organismos internacionales — experiencia directa en la operación de plantas de enfriamiento que hoy aplica al diseño energético.',
      creds: ['MegaChillers · Gerente general (2021–2026)', 'Agua helada: concreto, salud, hotelería', 'Arquitecto (Isthmus) · MEBD (UPenn)'],
      link: { url: 'https://entropica-lab.com/en/', label: 'Entrópica' },
    },
    {
      slug: 'javier-yap',
      name: 'Javier Yap',
      initials: 'JY',
      area: 'Ambiental y social',
      bio: 'Economista con 29 años en estudios de impacto ambiental y gestión social. Ha administrado EsIA categoría III y planes de gestión ambiental y social para la IFC, el BID y la CAF — de hidroeléctricas a plantas de gas. Especialista en consulta pública y participación ciudadana.',
      creds: ['EsIA categoría III', 'IFC · BID · CAF', 'Economista (U. de Panamá)'],
    },
    {
      slug: 'antonio-perez',
      name: 'Antonio Pérez',
      initials: 'AP',
      area: 'Redes de datos y telecom',
      bio: 'Ingeniero eléctrico con MBA y más de 35 años en telecomunicaciones, radiodifusión e infraestructura tecnológica. Ex director de ingeniería de SerTV y gerente senior en MEDCOM, donde lideró la transición a televisión digital. Diseña redes de fibra y cobre para desarrollos y planes maestros.',
      creds: ['Ex director de ingeniería · SerTV', 'Fibra óptica y telecom', 'Ing. eléctrico (Georgia Tech) · MBA'],
    },
    {
      slug: 'priscilla-alvarez',
      name: 'Priscilla Álvarez',
      initials: 'PA',
      area: 'Tierra y permisos',
      bio: 'Arquitecta con maestría en administración de proyectos de construcción y más de 15 años en desarrollo urbano en Panamá. Ha dirigido proyectos de hasta 300 hectáreas y coordina trámites ante el MIVIOT, MiAMBIENTE, la ACP y los municipios. Define la ruta de aprobación y la sostiene hasta el permiso.',
      creds: ['Directora de proyectos · MRA', 'MIVIOT · MiAMBIENTE · ACP', 'Arquitecta · MSc en gestión'],
    },
  ],
  en: [
    {
      slug: 'gustavo-bernal',
      name: 'Gustavo Bernal',
      initials: 'GB',
      area: 'Substations & transmission',
      bio: 'Electromechanical engineer with 39 years in high-voltage lines and substations. At ETESA he was deputy general manager over the third transmission line, line repowering and new substations. He designs a project’s grid connection with real-grid judgment.',
      creds: ['ETESA · Deputy GM', '230 kV GIS substations', 'Electromech. eng. (UTP) · MBA'],
    },
    {
      slug: 'ebbe-pedersen',
      name: 'Ebbe Ditlev Pedersen',
      initials: 'EP',
      area: 'Power generation plants',
      bio: 'Danish electrical engineer, based in Panama since 2002. 23 years in power-plant EPC projects with BWSC and 22 in the cement industry with F.L.Smidth. He knows Central America’s players and fuels, from HFO to LNG.',
      creds: ['BWSC · plant EPC', 'Latam / Caribbean network', 'Electrical eng. (Aarhus)'],
    },
    {
      slug: 'jose-barria',
      name: 'José Barría',
      initials: 'JB',
      area: 'Cooling & efficiency',
      bio: 'Architect with 10+ years in tropical design, energy efficiency and building-performance simulation. From 2021 to 2026 he ran MegaChillers, a Panamanian chilled-water company serving concrete plants, hospitals, hospitality and international agencies — hands-on experience running cooling plants that he now brings to energy-led design.',
      creds: ['MegaChillers · General manager (2021–2026)', 'Chilled water: concrete, health, hospitality', 'Architect (Isthmus) · MEBD (UPenn)'],
      link: { url: 'https://entropica-lab.com/en/', label: 'Entrópica' },
    },
    {
      slug: 'javier-yap',
      name: 'Javier Yap',
      initials: 'JY',
      area: 'Environmental & social',
      bio: 'Economist with 29 years in environmental impact studies and social management. He has run Category III EIAs and environmental and social management plans for the IFC, IDB and CAF, from hydro plants to gas. A specialist in public consultation and community engagement.',
      creds: ['Category III EIA', 'IFC · IDB · CAF', 'Economist (U. of Panama)'],
    },
    {
      slug: 'antonio-perez',
      name: 'Antonio Pérez',
      initials: 'AP',
      area: 'Data networks & telecom',
      bio: 'Electrical engineer with an MBA and 35+ years in telecom, broadcast and technology infrastructure. Former director of engineering at SerTV and senior manager at MEDCOM, where he led the shift to digital television. He designs fiber and copper networks for developments and master plans.',
      creds: ['Former director of eng. · SerTV', 'Fiber optics & telecom', 'Electrical eng. (Georgia Tech) · MBA'],
    },
    {
      slug: 'priscilla-alvarez',
      name: 'Priscilla Álvarez',
      initials: 'PA',
      area: 'Land & permitting',
      bio: 'Architect with a master’s in construction project management and 15+ years in urban development in Panama. She has led projects up to 300 hectares and coordinates approvals with MIVIOT, MiAMBIENTE, the Panama Canal Authority and municipalities. She maps the approval path and holds it through to the permit.',
      creds: ['Project director · MRA', 'MIVIOT · MiAMBIENTE · ACP', 'Architect · MSc in management'],
    },
  ],
};
