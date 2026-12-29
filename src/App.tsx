import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'

const sections = ['Portada', 'Galicia', 'España', 'Internacional', 'Economía', 'Deportes', 'Cultura', 'Sociedad', 'Opinión']
const editions = ['Toda Galicia', 'A Coruña', 'Vigo', 'Santiago', 'Lugo', 'Ourense', 'Pontevedra', 'Ferrol']
const localEditions = ['A Coruña', 'A Mariña', 'Arousa', 'Barbanza', 'Carballo', 'Deza', 'Ferrol', 'Lemos', 'Lugo', 'Ourense', 'Pontevedra', 'Santiago', 'Vigo']

type Story = { id: string; section: string; place: string; title: string; summary: string; time: string; image?: string; alt?: string; body: string }

const stories: Story[] = [
  { id: 'atlantico', section: 'Galicia', place: 'A Coruña', title: 'Galicia mira al Atlántico: una costa que no deja de reinventarse', summary: 'De la Torre de Hércules a las rías, un recorrido por el litoral que explica quiénes somos y hacia dónde queremos ir.', time: '08:30', image: 'torre', alt: 'La Torre de Hércules sobre el litoral atlántico de A Coruña', body: 'Desde el paseo que sube a la Torre de Hércules, la ciudad se abre al océano. El paisaje cambia con cada marea, pero el mar sigue marcando el ritmo de los barrios y de los oficios que crecieron a su orilla. Mirar esta costa de cerca es también preguntarse cómo cuidarla y cómo compartirla.' },
  { id: 'puerto', section: 'Economía', place: 'Vigo', title: 'El puerto de Vigo traza su hoja de ruta hacia una pesca más sostenible', summary: 'La transición del sector pasa por los barcos, los mercados y los oficios de la ría.', time: '10:42', image: 'puerto', alt: 'Barcos pesqueros amarrados en el puerto de Vigo', body: 'La actividad comienza temprano en el puerto. Entre la lonja y los muelles, la modernización de la flota convive con gestos cotidianos que llevan generaciones repitiéndose. Reducir el consumo de combustible y aprovechar mejor las capturas son dos de los retos que se plantean en el sector.' },
  { id: 'riazor', section: 'Deportes', place: 'A Coruña', title: 'Riazor se prepara para otra gran tarde de fútbol', summary: 'La afición blanquiazul vuelve a encontrarse en las gradas.', time: '09:58', image: 'riazor', alt: 'Futbolistas blanquiazules frente a una grada de Riazor', body: 'El partido empieza mucho antes del pitido inicial. En los alrededores de Riazor se mezclan camisetas de distintas épocas y conversaciones sobre el próximo once. Para muchos aficionados, el estadio es tanto una cita deportiva como un lugar de encuentro.' },
  { id: 'camino', section: 'Cultura', place: 'Santiago', title: 'Los caminos menos conocidos que llevan a Santiago', summary: 'Más allá de las rutas más populares, hay otras maneras de llegar a Compostela.', time: '09:15', image: 'santiago', alt: 'Paseantes entre los edificios de piedra del casco antiguo de Santiago', body: 'No todos los peregrinos llegan por las mismas calles. Los itinerarios que atraviesan la costa y el interior ofrecen un ritmo distinto, con pequeñas aldeas, puentes y tramos de bosque. Conviene preparar cada etapa con antelación y consultar la señalización local.' },
  { id: 'vivienda', section: 'España', place: 'Toda Galicia', title: 'El acceso a la vivienda, un reto que va más allá de las grandes ciudades', summary: 'El mercado del alquiler también condiciona la vida en los municipios pequeños.', time: '08:15', body: 'El debate sobre la vivienda se cuenta a menudo desde las capitales. Fuera de ellas, la falta de oferta y la distancia a los servicios plantean problemas propios. Una misma medida puede tener efectos distintos según el lugar en que se aplique.' },
  { id: 'mar', section: 'Internacional', place: 'Toda Galicia', title: 'Las ciudades atlánticas comparten sus retos frente al cambio climático', summary: 'Puertos y municipios buscan maneras de adaptarse a un litoral cambiante.', time: '08:00', body: 'Las ciudades costeras tienen mucho que aprender unas de otras. La gestión del agua, el diseño de los paseos y la protección de las zonas más expuestas son algunas de las cuestiones que comparten, incluso cuando sus paisajes son muy diferentes.' },
  { id: 'rural', section: 'Sociedad', place: 'Lugo', title: 'Volver a la aldea: nuevas maneras de vivir en el rural gallego', summary: 'Quienes regresan al rural dibujan un mapa de oportunidades y retos cotidianos.', time: '07:55', body: 'Volver a un pueblo no siempre significa retomar la vida que se dejó atrás. Trabajar a distancia, compartir servicios y organizar el transporte cambian la experiencia de quienes se instalan hoy en el rural.' },
  { id: 'opinion', section: 'Opinión', place: 'Toda Galicia', title: 'El valor de mirar despacio lo que tenemos cerca', summary: 'Una mirada a los paisajes cotidianos que dejamos de ver por costumbre.', time: '07:30', body: 'El camino de todos los días también admite una segunda lectura. Basta caminar más despacio para descubrir un detalle en una fachada, un cambio en el mercado o una conversación que normalmente pasaría de largo.' },
]

const localStories: Story[] = [
  { id: 'coruna-ruta', section: 'Galicia', place: 'A Coruña', title: 'Una ruta accesible conecta el paseo marítimo con los barrios de A Coruña', summary: 'Un recorrido para descubrir la ciudad a pie y disfrutar de sus espacios junto al mar.', time: '11:20', body: 'Esta noticia forma parte del contenido de demostración de la edición local. El recorrido propone mirar con otros ojos los espacios cotidianos de la ciudad y acercarlos a quienes la visitan.' },
  { id: 'coruna-mercados', section: 'Sociedad', place: 'A Coruña', title: 'Los mercados de barrio ponen en valor el producto de temporada', summary: 'Comerciantes y productores acercan sus propuestas a los vecinos.', time: '10:55', body: 'Esta noticia forma parte del contenido de demostración. Los mercados son un punto de encuentro para conocer los productos de temporada y las iniciativas de proximidad.' },
  { id: 'vigo-barrios', section: 'Sociedad', place: 'Vigo', title: 'Los barrios de Vigo preparan una nueva agenda de actividades al aire libre', summary: 'La programación reúne propuestas para encontrarse y disfrutar de los espacios públicos.', time: '10:35', body: 'Esta noticia forma parte del contenido de demostración de la edición local. La agenda invita a participar en actividades abiertas en distintos puntos de la ciudad.' },
  { id: 'santiago-plazas', section: 'Cultura', place: 'Santiago', title: 'Las plazas de Santiago se llenan de propuestas culturales para todos los públicos', summary: 'Música, encuentros y actividades acercan la cultura a las calles.', time: '10:10', body: 'Esta noticia forma parte del contenido de demostración. Las plazas y espacios de encuentro sirven de escenario para una programación cultural pensada para públicos diversos.' },
  { id: 'lugo-servicios', section: 'Sociedad', place: 'Lugo', title: 'Nuevas iniciativas buscan acercar servicios a los vecinos del rural lucense', summary: 'La colaboración local explora fórmulas para conectar las parroquias.', time: '09:45', body: 'Esta noticia forma parte del contenido de demostración de la edición local. Las iniciativas ponen el foco en la vida cotidiana y en la importancia de mantener servicios próximos.' },
  { id: 'ferrol-ria', section: 'Galicia', place: 'Ferrol', title: 'La ría de Ferrol inspira nuevas formas de disfrutar del litoral', summary: 'Un recorrido por los paisajes y espacios que unen la ciudad con el mar.', time: '09:30', body: 'Esta noticia forma parte del contenido de demostración. El litoral ofrece distintos itinerarios para conocer el entorno y su relación con la vida de la ciudad.' },
  { id: 'ourense-miño', section: 'Sociedad', place: 'Ourense', title: 'Un paseo junto al Miño invita a redescubrir los espacios verdes de Ourense', summary: 'El río y sus riberas ofrecen una alternativa para recorrer la ciudad con calma.', time: '09:05', body: 'Esta noticia forma parte del contenido de demostración de la edición local. La propuesta recorre espacios verdes y lugares de encuentro junto al río.' },
  { id: 'pontevedra-recorridos', section: 'Cultura', place: 'Pontevedra', title: 'Nuevos recorridos a pie descubren rincones del casco histórico de Pontevedra', summary: 'Una invitación a explorar la ciudad y sus historias cotidianas.', time: '08:50', body: 'Esta noticia forma parte del contenido de demostración. Los recorridos ponen en primer plano el patrimonio urbano y las historias de sus calles.' },
  { id: 'agenda-galicia', section: 'Cultura', place: 'Toda Galicia', title: 'La agenda cultural gallega reúne música, teatro y planes para el fin de semana', summary: 'Una selección de actividades para disfrutar en distintas localidades.', time: '08:40', body: 'Esta noticia forma parte del contenido de demostración. La agenda reúne propuestas culturales de distintos formatos para consultar y planificar el fin de semana.' },
  { id: 'movilidad-comarcas', section: 'Galicia', place: 'Toda Galicia', title: 'La movilidad entre comarcas, clave para conectar el día a día', summary: 'Los desplazamientos cotidianos centran nuevas conversaciones sobre servicios y conexiones.', time: '08:25', body: 'Esta noticia forma parte del contenido de demostración. La movilidad conecta centros urbanos, villas y parroquias, y condiciona el acceso a servicios y oportunidades.' },
  { id: 'producto-temporada', section: 'Economía', place: 'Toda Galicia', title: 'Mercados y productores acercan los sabores de temporada', summary: 'El producto local y los pequeños comercios protagonizan nuevas iniciativas.', time: '08:05', body: 'Esta noticia forma parte del contenido de demostración. Productores y comercios de proximidad comparten propuestas para poner en valor los alimentos de temporada.' },
  { id: 'prioridades-locales', section: 'Opinión', place: 'Toda Galicia', title: 'Vivienda, servicios y movilidad: las prioridades que se repiten en las comarcas', summary: 'Una mirada a los temas que forman parte de la conversación local.', time: '07:45', body: 'Esta noticia forma parte del contenido de demostración. Cada comarca vive estos retos de manera distinta, pero todos influyen en la calidad de vida de sus vecinos.' },
  { id: 'marina-rutas', section: 'Galicia', place: 'A Mariña', title: 'A Mariña invita a descubrir sus rutas entre costa, villas y naturaleza', summary: 'Una selección de planes para recorrer la comarca a otro ritmo.', time: '11:30', body: 'Esta noticia forma parte del contenido de demostración de la edición de A Mariña. La propuesta reúne rutas y espacios para conocer mejor el entorno.' },
  { id: 'marina-comercio', section: 'Sociedad', place: 'A Mariña', title: 'Comercios y asociaciones preparan nuevas actividades para A Mariña', summary: 'Las iniciativas locales buscan crear más espacios de encuentro.', time: '10:50', body: 'Esta noticia forma parte del contenido de demostración. Comercios y asociaciones imaginan actividades para compartir y dinamizar la vida de la comarca.' },
  { id: 'arousa-ria', section: 'Galicia', place: 'Arousa', title: 'La ría de Arousa marca el ritmo de la vida entre sus localidades', summary: 'Un recorrido por los paisajes y oficios que miran al mar.', time: '11:25', body: 'Esta noticia forma parte del contenido de demostración de la edición de Arousa. El mar y las localidades de la ría componen un paisaje en constante movimiento.' },
  { id: 'arousa-cultura', section: 'Cultura', place: 'Arousa', title: 'La agenda cultural de Arousa acerca música y tradición a sus villas', summary: 'Encuentros y actividades llenan de propuestas los próximos días.', time: '10:45', body: 'Esta noticia forma parte del contenido de demostración. La agenda reúne actividades culturales para disfrutar en las distintas localidades de Arousa.' },
  { id: 'barbanza-caminos', section: 'Galicia', place: 'Barbanza', title: 'Los caminos de Barbanza conectan mar, monte y pequeñas villas', summary: 'Una guía para descubrir el paisaje de la comarca paso a paso.', time: '11:15', body: 'Esta noticia forma parte del contenido de demostración de la edición de Barbanza. Los caminos permiten enlazar espacios naturales y núcleos de población.' },
  { id: 'barbanza-producto', section: 'Economía', place: 'Barbanza', title: 'Productores de Barbanza acercan el sabor local a nuevos mercados', summary: 'El trabajo de proximidad gana espacio en la conversación de la comarca.', time: '10:40', body: 'Esta noticia forma parte del contenido de demostración. La iniciativa pone el foco en los productores y en los circuitos de proximidad.' },
  { id: 'carballo-agenda', section: 'Sociedad', place: 'Carballo', title: 'Carballo prepara una agenda de actividades para disfrutar en familia', summary: 'La programación reúne propuestas culturales y encuentros al aire libre.', time: '11:10', body: 'Esta noticia forma parte del contenido de demostración de la edición de Carballo. La agenda propone actividades abiertas para distintos públicos.' },
  { id: 'carballo-comercio', section: 'Economía', place: 'Carballo', title: 'El comercio local de Carballo comparte nuevas iniciativas de temporada', summary: 'Los establecimientos de la villa presentan ideas para dinamizar sus calles.', time: '10:35', body: 'Esta noticia forma parte del contenido de demostración. Los comercios locales exploran nuevas maneras de acercarse a vecinos y visitantes.' },
  { id: 'deza-rural', section: 'Sociedad', place: 'Deza', title: 'Las parroquias de Deza ponen en común sus proyectos para el rural', summary: 'Vecinos y colectivos comparten ideas para cuidar los servicios de proximidad.', time: '11:05', body: 'Esta noticia forma parte del contenido de demostración de la edición de Deza. La conversación recorre proyectos y necesidades de la vida en el rural.' },
  { id: 'deza-cultura', section: 'Cultura', place: 'Deza', title: 'Deza reúne propuestas culturales en sus localidades para los próximos días', summary: 'Una selección de actividades invita a recorrer la comarca.', time: '10:30', body: 'Esta noticia forma parte del contenido de demostración. La programación acerca actividades culturales a distintas localidades de Deza.' },
  { id: 'ferrol-puerto', section: 'Economía', place: 'Ferrol', title: 'Ferrol mira al futuro de su entorno portuario y sus barrios', summary: 'La relación entre la ciudad, la ría y sus espacios de trabajo vuelve al primer plano.', time: '11:00', body: 'Esta noticia forma parte del contenido de demostración de la edición de Ferrol. La noticia propone una mirada a la relación entre el puerto y la vida urbana.' },
  { id: 'lemos-villas', section: 'Galicia', place: 'Lemos', title: 'Las villas de Lemos comparten su patrimonio y sus historias', summary: 'Un recorrido por lugares y tradiciones que forman parte de la comarca.', time: '10:55', body: 'Esta noticia forma parte del contenido de demostración de la edición de Lemos. El recorrido reúne patrimonio, paisaje e historias de sus localidades.' },
  { id: 'lemos-servicios', section: 'Sociedad', place: 'Lemos', title: 'Nuevas ideas para acercar servicios a las localidades de Lemos', summary: 'La colaboración local busca responder a las necesidades del día a día.', time: '10:20', body: 'Esta noticia forma parte del contenido de demostración. Las propuestas abordan cómo mantener servicios accesibles en las distintas localidades de Lemos.' },
  { id: 'ourense-agenda', section: 'Cultura', place: 'Ourense', title: 'Ourense suma nuevas propuestas para disfrutar de la ciudad y sus riberas', summary: 'Una agenda para explorar espacios culturales y paseos junto al río.', time: '10:50', body: 'Esta noticia forma parte del contenido de demostración de la edición de Ourense. La selección reúne ideas para descubrir espacios de la ciudad.' },
  { id: 'pontevedra-mercado', section: 'Economía', place: 'Pontevedra', title: 'El mercado de Pontevedra reúne producto local y propuestas de temporada', summary: 'Los puestos y productores acercan sus novedades a la ciudad.', time: '10:45', body: 'Esta noticia forma parte del contenido de demostración de la edición de Pontevedra. La propuesta pone en valor el producto local y el comercio de proximidad.' },
]

const allStories = [...stories, ...localStories]
const popular = [stories[0], stories[3], stories[2]]
const premiumIds = new Set(['puerto', 'camino', 'opinion'])
const subscriptionKey = 'lavoz.demo.subscription'
const subscriptionPlanKey = 'lavoz.demo.subscription.plan'
const newsletterKey = 'lavoz.demo.newsletter'
const topics = [{ label: 'Costa gallega', id: 'atlantico' }, { label: 'Deportivo', id: 'riazor' }, { label: 'Camino de Santiago', id: 'camino' }, { label: 'Vivienda', id: 'vivienda' }]
const homeSectionGroups = [
  { title: 'Actualidad', sections: ['Galicia', 'España', 'Internacional'] },
  { title: 'Economía', sections: ['Economía'] },
  { title: 'Opinión', sections: ['Opinión'] },
  { title: 'Sociedad', sections: ['Sociedad'] },
  { title: 'Deportes', sections: ['Deportes'] },
  { title: 'Cultura', sections: ['Cultura'] },
]
const liveUpdates = [
  { minute: 62, score: '1–0', title: 'El portero visitante evita el segundo', body: 'El Deportivo vuelve a acercarse al área y obliga al guardameta a intervenir.' },
  { minute: 56, score: '1–0', title: '¡Gol del Deportivo!', body: 'Una llegada por la banda termina con el primer tanto del encuentro en esta simulación.' },
  { minute: 48, score: '0–0', title: 'Comienza la segunda parte', body: 'Los dos equipos regresan al campo para reanudar el partido.' },
  { minute: 45, score: '0–0', title: 'Descanso en Riazor', body: 'El árbitro señala el final de una primera parte con ocasiones en ambas áreas.' },
  { minute: 32, score: '0–0', title: 'Primera ocasión clara para los locales', body: 'El Deportivo encuentra espacio por la derecha, pero el remate se marcha fuera.' },
  { minute: 1, score: '0–0', title: 'Rueda el balón en Riazor', body: 'Arranca el partido de demostración entre el Deportivo y el Racing de Ferrol.' },
]
const demoMatchStats: { label: string; home: string; away: string; homeShare?: number }[] = [
  { label: 'Posesión', home: '58%', away: '42%', homeShare: 58 },
  { label: 'Remates', home: '11', away: '7' },
  { label: 'A puerta', home: '4', away: '2' },
  { label: 'Córneres', home: '5', away: '3' },
  { label: 'Faltas', home: '12', away: '15' },
  { label: 'Tarjetas amarillas', home: '2', away: '1' },
  { label: 'Tarjetas rojas', home: '0', away: '0' },
]
const demoLeagues = [
  {
    name: 'LaLiga EA Sports',
    rows: [
      { position: 1, team: 'Real Madrid', played: 30, points: 68 },
      { position: 2, team: 'FC Barcelona', played: 30, points: 66 },
      { position: 3, team: 'Atlético de Madrid', played: 30, points: 61 },
      { position: 4, team: 'Athletic Club', played: 30, points: 55 },
      { position: 5, team: 'Villarreal CF', played: 30, points: 49 },
    ],
  },
  {
    name: 'LaLiga Hypermotion',
    rows: [
      { position: 1, team: 'Deportivo', played: 30, points: 62 },
      { position: 2, team: 'Racing de Santander', played: 30, points: 59 },
      { position: 3, team: 'UD Almería', played: 30, points: 56 },
      { position: 4, team: 'Racing de Ferrol', played: 30, points: 53 },
      { position: 5, team: 'Granada CF', played: 30, points: 50 },
    ],
  },
]
const demoRecentMatches = [
  { league: 'LaLiga Hypermotion', round: 'Jornada 30', home: 'Deportivo', homeScore: 2, away: 'Racing de Ferrol', awayScore: 1 },
  { league: 'LaLiga EA Sports', round: 'Jornada 30', home: 'Real Madrid', homeScore: 3, away: 'Getafe CF', awayScore: 0 },
  { league: 'LaLiga EA Sports', round: 'Jornada 30', home: 'FC Barcelona', homeScore: 2, away: 'Atlético de Madrid', awayScore: 2 },
  { league: 'LaLiga Hypermotion', round: 'Jornada 30', home: 'UD Almería', homeScore: 1, away: 'Granada CF', awayScore: 0 },
]
const demoStandings: { position: number; team: string; logo?: 'deportivo' | 'racing'; played: number; wins: number; draws: number; losses: number; goalsFor: number; goalsAgainst: number; points: number }[] = [
  { position: 1, team: 'Deportivo', logo: 'deportivo', played: 30, wins: 18, draws: 8, losses: 4, goalsFor: 56, goalsAgainst: 26, points: 62 },
  { position: 2, team: 'Racing de Ferrol', logo: 'racing', played: 30, wins: 17, draws: 7, losses: 6, goalsFor: 49, goalsAgainst: 28, points: 58 },
  { position: 3, team: 'Lugo', played: 30, wins: 16, draws: 6, losses: 8, goalsFor: 45, goalsAgainst: 30, points: 54 },
  { position: 4, team: 'Celta Fortuna', played: 30, wins: 15, draws: 7, losses: 8, goalsFor: 49, goalsAgainst: 36, points: 52 },
  { position: 5, team: 'Ourense CF', played: 30, wins: 14, draws: 7, losses: 9, goalsFor: 38, goalsAgainst: 31, points: 49 },
  { position: 6, team: 'Pontevedra CF', played: 30, wins: 13, draws: 8, losses: 9, goalsFor: 41, goalsAgainst: 34, points: 47 },
]
const liveCoverageTitle = 'Deportivo - Racing de Ferrol: minuto a minuto'
const paths: Record<string, ReactNode> = {
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  search: <><circle cx="10.8" cy="10.8" r="5.8" /><path d="m15 15 4.4 4.4" /></>,
  bookmark: <path d="M6 4h12v16l-6-4-6 4z" />,
  lock: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2" /></>,
  down: <path d="m6 9 6 6 6-6" />,
  right: <path d="M4 12h15m-6-6 6 6-6 6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  camera: <><path d="M4 7h4l2-2h4l2 2h4v12H4z" /><circle cx="12" cy="13" r="3" /></>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
  play: <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none" />,
}

function Icon({ name, size = 19 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Logo({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className={`block font-news text-xl font-bold leading-none text-voz ${className}`}>La Voz de Galicia</span>
    : <img src="/la-voz-de-galicia.webp" alt="La Voz de Galicia" width={1280} height={193} onError={() => setFailed(true)} className={`block h-auto max-w-full ${className}`} />
}

function SiteFooter({ onHome }: { onHome: () => void }) {
  const path = window.location.pathname
  const sectionUrl = (section: string) => section === 'Portada' ? path : `${path}?seccion=${encodeURIComponent(section)}`
  const editionUrl = (edition: string) => `${path}?edicion=${encodeURIComponent(edition)}`
  const accountUrl = `${path}?cuenta`
  const subscriptionUrl = `${path}?suscripcion`
  const columnGroups = [
    [
      { title: 'Suscriptores', links: [['Mi suscripción', `${accountUrl}#suscripcion`], ['Réplica en PDF', subscriptionUrl], ['Hemeroteca', subscriptionUrl], ['Suscríbete', subscriptionUrl]] },
      { title: 'Registrados', links: [['Mi perfil', accountUrl], ['Newsletters', `${accountUrl}#newsletters`], ['Regístrate', `${path}?cuenta&registro=1`]] },
      { title: 'Contacto', links: [['Cartas al director', `${accountUrl}#contacto`], ['Contacta con nosotros', `${accountUrl}#contacto`]] },
      { title: 'Publicidad', links: [['Tarifas publicitarias', `${accountUrl}#contacto`], ['Servicios', `${accountUrl}#contacto`], ['Contacto', `${accountUrl}#contacto`]] },
      { title: 'Responsabilidad social', links: [['Eficiencia energética', `${accountUrl}#contacto`], ['Ayudas para inversores', `${accountUrl}#contacto`]] },
    ],
    [{ title: 'Ediciones', links: [...localEditions.map(edition => [edition, editionUrl(edition)]), ['Galicia en 313 concellos', editionUrl('Toda Galicia')]] }],
    [{ title: 'Secciones', links: [['Portada', sectionUrl('Portada')], ...sections.slice(1).map(section => [section, sectionUrl(section)]), ['Gráficos', sectionUrl('Galicia')], ['Somos Agro', sectionUrl('Galicia')], ['Somos Mar', sectionUrl('Galicia')], ['Obituarios', sectionUrl('Sociedad')], ['El tiempo', sectionUrl('Galicia')]] }],
    [{ title: 'Verticales', links: [['La Voz de la Salud', sectionUrl('Sociedad')], ['Vinos y Gastro', sectionUrl('Economía')], ['Global Galicia', sectionUrl('Galicia')], ['Estudiar en Galicia', sectionUrl('Sociedad')], ['La Cocina de Frabisa', sectionUrl('Cultura')], ['En A Galicia', sectionUrl('Galicia')], ['Enfoque', sectionUrl('Opinión')], ['Vive el Camino', sectionUrl('Cultura')], ['La Mochila Roja', sectionUrl('Cultura')], ['Galicia Innova', sectionUrl('Economía')], ['Mercados', sectionUrl('Economía')], ['Fugas', sectionUrl('Cultura')], ['Yes', sectionUrl('Cultura')], ['Escuela', sectionUrl('Sociedad')], ['La Voz Motor', sectionUrl('Economía')]] }],
  ]
  const highlights = [stories[0], stories[1], stories[3], localStories[6], stories[4], stories[2]]
  const socialLinks = ['f', '𝕏', '◎', 'in', '▶', '♪']

  return <footer className="mt-10 border-t border-rule bg-white text-ink">
    <div className="mx-auto max-w-[1328px] px-5 sm:px-8 lg:px-12">
      <div className="grid gap-6 border-b border-rule py-7 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0">
        {columnGroups.map((groups, index) => <div key={index} className={`space-y-4 ${index > 0 ? 'xl:border-l xl:border-rule xl:pl-5' : 'xl:pr-5'}`}>
          {groups.map(group => <section key={group.title}>
            <h2 className="mb-1.5 text-xs font-extrabold tracking-wide text-ink uppercase">{group.title}</h2>
            <ul className="space-y-0.5">
              {group.links.map(([label, href]) => <li key={label}><a href={href} className="inline-flex min-h-7 items-center text-xs text-muted transition-colors hover:text-voz hover:underline">{label}</a></li>)}
            </ul>
          </section>)}
        </div>)}
      </div>

      <section aria-labelledby="footer-news-title" className="border-b border-rule py-5">
        <h2 id="footer-news-title" className="mb-3 text-xs font-extrabold tracking-wide uppercase">News</h2>
        <div className="grid gap-x-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((story, index) => <StoryLink key={story.id} id={story.id} className="flex min-h-[64px] items-center gap-3 border-t border-rule py-2.5">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f3f4f4] font-news text-lg font-bold text-voz">{['H', 'D', '7', 'E', 'A', 'F'][index]}</span>
            <span className="min-w-0"><span className="block text-xs font-bold">{story.title}</span><span className="mt-0.5 block line-clamp-2 text-[10px] leading-snug text-muted">{story.summary}</span></span>
          </StoryLink>)}
        </div>
      </section>

      <div className="grid gap-5 border-b border-rule py-5 md:grid-cols-[1fr_auto] md:items-center">
        <div className="grid gap-4 sm:grid-cols-2">
          <a href={subscriptionUrl} className="block rounded-lg px-2 py-2 hover:bg-voz-wash">
            <span className="block text-xs font-extrabold uppercase">Aplicaciones móviles</span>
            <span className="mt-1 block text-xs text-muted">La Voz de Galicia · Noticias en cualquier lugar</span>
          </a>
          <a href={subscriptionUrl} className="block rounded-lg px-2 py-2 hover:bg-voz-wash">
            <span className="block text-xs font-extrabold uppercase">Periódico en PDF</span>
            <span className="mt-1 block text-xs text-muted">Lee la edición impresa en formato digital</span>
          </a>
        </div>
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase">Redes sociales</p>
          <div className="flex gap-2" aria-label="Redes sociales">
            {socialLinks.map(name => <span key={name} aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-[#f2f3f4] text-xs font-bold text-muted">{name}</span>)}
          </div>
        </div>
      </div>

      <section id="contacto" className="my-4 grid gap-2 border-y border-rule bg-[#f7f7f7] px-4 py-4 text-center sm:grid-cols-2 sm:items-center">
        <div>
          <p className="text-[10px] font-bold uppercase">Atención al suscriptor</p>
          <a href="tel:900154218" className="font-sans text-3xl font-bold tracking-tight text-ink">900 154 218</a>
        </div>
        <div className="border-t border-rule pt-2 text-xs text-muted sm:border-t-0 sm:border-l sm:pt-0">
          <p>Consultas sobre tu cuenta y suscripción</p>
          <a href={accountUrl} className="font-semibold text-voz hover:underline">Accede a tu cuenta</a>
        </div>
      </section>

      <div id="legal" className="flex flex-wrap items-center justify-between gap-3 border-b border-rule py-4">
        <button type="button" onClick={onHome} aria-label="Volver a portada" className="min-h-10 text-left text-voz"><Logo className="w-36" /></button>
        <nav aria-label="Información legal" className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-muted">
          {['Aviso legal', 'Política de privacidad', 'Política de cookies', 'Condiciones generales', 'Configuración de cookies'].map(label => <a key={label} href="#legal" className="hover:text-voz hover:underline">{label}</a>)}
        </nav>
      </div>
      <p className="py-3 text-center text-[10px] leading-relaxed text-muted">© Copyright La Voz de Galicia, S.A. · Propuesta de rediseño con contenido de demostración.</p>
    </div>
  </footer>
}

function LocalEditionSection({ selectedEdition, onSelect }: { selectedEdition: string; onSelect: (edition: string) => void }) {
  const localFeed = allStories.filter(story => story.place === selectedEdition)
  const galiciaFeed = allStories.filter(story => story.place === 'Toda Galicia')
  const editionStories = [...localFeed, ...galiciaFeed].slice(0, 4)
  const [lead, ...sideStories] = editionStories

  return <section aria-labelledby="local-edition-title" className="mt-10 rounded-2xl border border-voz-line bg-voz-wash p-4 sm:p-6 lg:p-7">
    <h2 id="local-edition-title" className="mb-4 border-b border-voz-line pb-3 font-news text-2xl font-semibold text-ink sm:text-[28px]">En tu edición</h2>
    <div className="grid gap-4 lg:grid-cols-[148px_minmax(0,1fr)] lg:gap-5">
      <nav aria-label="Ediciones locales" className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
        {localEditions.map(name => <button key={name} type="button" onClick={() => onSelect(name)} aria-pressed={name === selectedEdition} className={`min-h-10 shrink-0 rounded-lg px-3 text-sm font-semibold transition-colors lg:w-full lg:text-left ${name === selectedEdition ? 'bg-voz text-white' : 'text-muted hover:bg-white hover:text-voz'}`}>{name}</button>)}
      </nav>
      <div className="grid gap-4 rounded-xl bg-white p-3 sm:p-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:gap-5">
        {lead && <>
          <article className="min-w-0">
            <StoryLink id={lead.id} label={`Leer: ${lead.title}`} className="block rounded-lg">
              <Photo story={lead} className="aspect-[1.8] rounded-lg" />
            </StoryLink>
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              <span className={kicker}>{lead.section}</span>
              <span aria-hidden="true" className="text-muted">·</span>
              <span className="text-muted">{lead.place}</span>
            </div>
            <h3 className="mt-1 font-news text-[clamp(1.65rem,2.7vw,2.35rem)] font-semibold leading-[1.06] tracking-tight">
              <StoryLink id={lead.id} className={titleButton}>{lead.title}</StoryLink>
            </h3>
            <p className="mt-2 text-sm text-muted">Redacción <span aria-hidden="true">·</span> {lead.time} h</p>
          </article>
          <div className="divide-y divide-rule border-t border-rule lg:border-t-0 lg:border-l lg:pl-5">
            {sideStories.map(story => <article key={story.id} className="py-4 first:pt-1 lg:first:pt-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
                <span className={kicker}>{story.section}</span>
                <span aria-hidden="true">·</span>
                <span>{story.place === 'Toda Galicia' ? 'Galicia' : story.place}</span>
              </div>
              <h3 className="mt-1 font-news text-[clamp(1.35rem,2vw,1.7rem)] font-medium leading-tight">
                <StoryLink id={story.id} className={titleButton}>{story.title}</StoryLink>
              </h3>
              <p className="mt-2 text-sm text-muted">{story.time} h</p>
            </article>)}
          </div>
        </>}
      </div>
    </div>
  </section>
}

function MoreSectionNews() {
  return <section aria-labelledby="more-sections-title" className="mt-12">
    <div className="mb-5 border-b border-rule pb-3">
      <h2 id="more-sections-title" className="font-news text-3xl font-semibold text-voz">Más secciones</h2>
    </div>
    <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
      {homeSectionGroups.map(group => {
        const groupStories = allStories.filter(story => group.sections.includes(story.section)).slice(0, 3)
        if (!groupStories.length) return null

        return <section key={group.title} aria-labelledby={`section-${normalize(group.title).replace(/\s+/g, '-')}`} className="min-w-0 border-t-[3px] border-brand pt-3">
          <h3 id={`section-${normalize(group.title).replace(/\s+/g, '-')}`} className="mb-1 font-news text-[26px] font-semibold text-ink">{group.title}</h3>
          <div className="divide-y divide-rule border-t border-rule">
            {groupStories.map(story => <article key={story.id} className="py-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className={kicker}>{story.section}</span>
                <PremiumBadge id={story.id} />
              </div>
              <h4 className="mt-1 font-news text-xl font-semibold leading-tight">
                <StoryLink id={story.id} className={titleButton}>{story.title}</StoryLink>
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-muted">{story.summary}</p>
            </article>)}
          </div>
        </section>
      })}
    </div>
  </section>
}

function SportsSection() {
  return <section aria-labelledby="sports-data-title" className="mt-10 border-t border-rule pt-6">
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className={kicker}>Fútbol · Primera y Segunda</p>
        <h2 id="sports-data-title" className="mt-1 font-news text-3xl font-semibold text-voz">Clasificaciones y últimos encuentros</h2>
      </div>
      <span className="inline-flex min-h-7 items-center rounded-full bg-voz-wash px-3 text-[10px] font-bold tracking-wide text-voz">DATOS DE MUESTRA</span>
    </div>
    <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted">Tablas y resultados de ejemplo para mostrar el diseño. No son datos oficiales ni se actualizan en directo.</p>
    <div className="grid items-start gap-5 xl:grid-cols-3">
      {demoLeagues.map(league => <section key={league.name} aria-label={`Clasificación de ${league.name}`} className="overflow-hidden rounded-2xl border border-rule bg-white shadow-sm">
        <div className="border-b border-rule px-4 py-4 sm:px-5">
          <h3 className="font-news text-2xl font-semibold">{league.name}</h3>
          <p className="mt-1 text-xs text-muted">Clasificación · muestra</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">Clasificación ficticia de {league.name}</caption>
            <thead className="bg-[#f7f8fa] text-[10px] font-bold tracking-wide text-muted uppercase">
              <tr>
                <th scope="col" className="px-3 py-2.5 text-center">Pos.</th>
                <th scope="col" className="px-3 py-2.5 text-left">Equipo</th>
                <th scope="col" className="px-2 py-2.5 text-center">PJ</th>
                <th scope="col" className="px-3 py-2.5 text-center">Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {league.rows.map(row => <tr key={row.team}>
                <td className="px-3 py-3 text-center font-semibold text-muted">{row.position}</td>
                <th scope="row" className={`border-l-4 px-3 py-3 text-left ${row.team === 'Deportivo' || row.team === 'Racing de Ferrol' ? 'border-brand font-bold text-ink' : 'border-transparent font-medium text-ink'}`}>{row.team}</th>
                <td className="px-2 py-3 text-center tabular-nums">{row.played}</td>
                <td className="px-3 py-3 text-center"><span className="inline-flex min-w-9 justify-center rounded-full bg-[#f2f3f5] px-2 py-1 font-bold tabular-nums">{row.points}</span></td>
              </tr>)}
            </tbody>
          </table>
        </div>
      </section>)}
      <section aria-labelledby="recent-matches-title" className="overflow-hidden rounded-2xl border border-rule bg-white shadow-sm">
        <div className="border-b border-rule px-4 py-4 sm:px-5">
          <h3 id="recent-matches-title" className="font-news text-2xl font-semibold">Últimos encuentros</h3>
          <p className="mt-1 text-xs text-muted">Resultados · muestra</p>
        </div>
        <ol className="divide-y divide-rule px-4 sm:px-5">
          {demoRecentMatches.map(match => <li key={`${match.home}-${match.away}`} className="py-3">
            <div className="mb-2 flex items-center justify-between gap-2 text-[10px] font-semibold tracking-wide text-muted uppercase">
              <span>{match.league}</span><span>{match.round}</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-sm">
              <span className={match.home === 'Deportivo' ? 'font-bold text-voz' : 'font-medium'}>{match.home}</span><span className="row-span-2 rounded-md bg-[#f2f3f5] px-2.5 py-1 font-bold tabular-nums">{match.homeScore} – {match.awayScore}</span>
              <span className={match.away === 'Racing de Ferrol' ? 'font-bold text-voz' : 'font-medium'}>{match.away}</span>
            </div>
          </li>)}
        </ol>
      </section>
    </div>
  </section>
}

function VideoSection() {
  const [selectedVideo, setSelectedVideo] = useState<{ story: Story; title: string } | null>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const videos = [
    { story: stories[0], duration: '00:23', title: 'Un recorrido por la costa de A Coruña' },
    { story: stories[1], duration: '00:18', title: 'Así empieza el día en el puerto de Vigo' },
    { story: stories[3], duration: '00:31', title: 'Paseo por las calles de Santiago' },
    { story: stories[2], duration: '00:13', title: 'El ambiente antes del partido en Riazor' },
    { story: localStories[6], duration: '00:27', title: 'Un paseo junto al Miño en Ourense' },
  ]

  return <section aria-labelledby="video-section-title" className="mt-10">
    <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-rule pb-3">
      <div>
        <h2 id="video-section-title" className="font-news text-3xl font-semibold text-voz">En vídeo</h2>
        <p className="mt-1 text-sm text-muted">Historias para ver · contenido de demostración</p>
      </div>
      <button type="button" aria-label="Ver más vídeos" onClick={() => railRef.current?.scrollBy({ left: 240, behavior: 'smooth' })} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-voz-line px-3 text-sm font-semibold text-voz transition-colors hover:bg-voz-wash">
        <span>Más vídeos</span><Icon name="right" size={16} />
      </button>
    </div>
    <div ref={railRef} className="flex snap-x gap-3 overflow-x-auto pb-3">
      {videos.map(({ story, duration, title }) => <button key={story.id} type="button" onClick={() => setSelectedVideo({ story, title })} aria-label={`Reproducir: ${title}`} className="group relative aspect-[.72] w-[190px] shrink-0 snap-start overflow-hidden rounded-xl bg-ink text-left text-white sm:w-[220px]">
        <Photo story={story} className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:scale-105" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#08121de8] via-[#08121d1f] to-[#08121d38]" />
        <img src="/logo-little.png" alt="" aria-hidden="true" className="absolute top-3 right-3 size-8 rounded-full bg-white object-contain shadow-sm" />
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center"><span className="grid size-12 place-items-center rounded-full bg-white text-voz shadow-lg transition-transform group-hover:scale-110"><Icon name="play" size={22} /></span></span>
        <span className="absolute inset-x-0 bottom-0 p-3">
          <span className="block font-semibold leading-snug">{title}</span>
          <span className="mt-2 flex items-center gap-1.5 text-xs font-medium"><Icon name="play" size={12} /> {duration}</span>
        </span>
      </button>)}
    </div>
    {selectedVideo && <Dialog title={selectedVideo.title} onClose={() => setSelectedVideo(null)}>
      <Photo story={selectedVideo.story} className="aspect-video rounded-xl" />
      <p className="mt-3 text-sm text-muted">Esta es una vista previa de demostración; el archivo de vídeo no está disponible.</p>
    </Dialog>}
  </section>
}

function TeamLogo({ team, size = 'small' }: { team: 'deportivo' | 'racing'; size?: 'small' | 'large' }) {
  const isDeportivo = team === 'deportivo'
  const image = isDeportivo ? '/RC_Deportivo_A_Coruña_logo_2026.svg.webp' : '/Racing_de_Ferrol_logo.svg'
  const name = isDeportivo ? 'Real Club Deportivo de La Coruña' : 'Racing Club de Ferrol'
  const dimension = size === 'large' ? 64 : 32

  return <img src={image} alt={`Escudo del ${name}`} width={dimension} height={dimension} className={`${size === 'large' ? 'size-16' : 'size-8'} shrink-0 object-contain`} />
}

function GlobalLiveBar() {
  const liveUrl = `${window.location.pathname}?directo=deportivo`

  return <div role="region" aria-label="Partido en directo de demostración" className="sticky top-0 z-50 border-b border-white/10 bg-[#151e29] text-white shadow-md">
    <div className="mx-auto flex min-h-12 max-w-[1328px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
      <div className="flex shrink-0 items-center gap-2">
        <span className="inline-flex min-h-8 items-center gap-2 rounded-full bg-brand px-3 text-[11px] font-bold tracking-wide">
          <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-white" />
          EN DIRECTO
        </span>
        <span className="hidden text-[10px] font-bold tracking-[0.12em] text-white/50 uppercase sm:inline">Demo</span>
      </div>
      <a href={liveUrl} aria-label="Ver Deportivo contra Racing de Ferrol, marcador de demostración 1 a 0, minuto 62" className="inline-flex min-h-11 min-w-0 items-center justify-end gap-2 text-xs font-semibold transition-colors hover:text-[#ffb8c2] sm:gap-3 sm:text-sm">
        <TeamLogo team="deportivo" />
        <span className="truncate">Deportivo</span>
        <strong className="shrink-0 font-news text-lg tracking-wide sm:text-xl">1–0</strong>
        <span className="truncate sm:hidden">Racing</span>
        <span className="hidden truncate sm:inline">Racing de Ferrol</span>
        <TeamLogo team="racing" />
        <span className="shrink-0 rounded bg-white/10 px-2 py-1 text-[10px] font-bold sm:text-xs">62&apos;</span>
        <Icon name="right" size={16} />
      </a>
    </div>
  </div>
}

function LiveCoverageTeaser() {
  const liveUrl = `${window.location.pathname}?directo=deportivo`

  return <section aria-labelledby="live-coverage-title" className="mt-10 overflow-hidden rounded-2xl border border-voz-line bg-white shadow-sm">
    <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex min-h-7 items-center gap-2 rounded-full bg-voz px-3 text-[11px] font-bold tracking-wide text-white">
            <span aria-hidden="true" className="size-2 rounded-full bg-white" />
            DIRECTO · DEMO
          </span>
          <span className={kicker}>Deportes</span>
        </div>
        <h2 id="live-coverage-title" className="font-news text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{liveCoverageTitle}</h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">Sigue las jugadas y los momentos clave del encuentro con actualizaciones ordenadas por minuto.</p>
        <p className="mt-2 text-xs text-muted">Cobertura de demostración: marcador e incidencias ficticios, sin actualización en tiempo real.</p>
        <ol aria-label="Últimas actualizaciones de demostración" className="mt-5 space-y-3 border-t border-rule pt-4">
          {liveUpdates.slice(0, 2).map(update => <li key={update.minute} className="flex gap-3">
            <span className="shrink-0 rounded bg-voz-wash px-2 py-1 text-xs font-bold text-voz">{update.minute}&apos;</span>
            <span><strong className="block text-sm">{update.title}</strong><span className="mt-0.5 block text-sm text-muted">{update.body}</span></span>
          </li>)}
        </ol>
      </div>
      <aside className="flex flex-col justify-between gap-5 bg-[#151e29] p-5 text-white sm:p-7">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] text-white/55 uppercase">Marcador de muestra · 62&apos;</p>
          <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            <div className="flex flex-col items-center gap-1.5"><TeamLogo team="deportivo" /><span className="text-center text-xs font-bold">Deportivo</span></div>
            <span className="font-news text-4xl font-semibold tracking-wider">1 <span className="text-white/40">–</span> 0</span>
            <div className="flex flex-col items-center gap-1.5"><TeamLogo team="racing" /><span className="text-center text-xs font-bold">Racing</span></div>
          </div>
          <p className="mt-2 text-xs text-white/55">Partido ficticio de demostración</p>
        </div>
        <a href={liveUrl} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-ink transition-colors hover:bg-voz-wash">
          Seguir el minuto a minuto <Icon name="right" size={16} />
        </a>
      </aside>
    </div>
  </section>
}

function LiveCoveragePage() {
  const path = window.location.pathname

  useEffect(() => {
    document.title = `${liveCoverageTitle} — La Voz de Galicia`
  }, [])

  return <div className="min-h-screen">
    <header className="border-t-4 border-brand border-b border-rule bg-white">
      <div className="mx-auto flex min-h-[72px] max-w-[1328px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a href={path} className="inline-flex min-h-11 min-w-0 items-center text-voz"><Logo className="w-[clamp(10rem,35vw,15rem)]" /></a>
        <a href={path} className="inline-flex min-h-11 items-center text-sm font-bold text-voz hover:underline">Volver a portada</a>
      </div>
    </header>
    <main className="mx-auto max-w-[920px] px-5 py-9 sm:px-8 sm:py-12">
      <article>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span className="inline-flex min-h-7 items-center gap-2 rounded-full bg-voz px-3 text-[11px] font-bold tracking-wide text-white"><span aria-hidden="true" className="size-2 rounded-full bg-white" />DIRECTO · DEMO</span>
          <span className={kicker}>Deportes · A Coruña</span>
        </div>
        <h1 className="font-news text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[.99] tracking-[-.04em]">{liveCoverageTitle}</h1>
        <p className="mt-4 max-w-[700px] text-lg leading-relaxed text-muted sm:text-xl">Todas las jugadas y momentos clave del encuentro, ordenados minuto a minuto.</p>
        <p className="mt-5 rounded-lg border border-voz-line bg-voz-wash px-4 py-3 text-sm leading-relaxed text-muted">Esta es una cobertura de demostración. El marcador, los minutos y las incidencias son ficticios; no se actualizan en tiempo real.</p>

        <section aria-label="Marcador de demostración" className="mt-6 rounded-2xl bg-[#151e29] p-5 text-white sm:p-7">
          <p className="text-center text-[11px] font-bold tracking-[0.14em] text-white/55 uppercase">Marcador de muestra · minuto 62</p>
          <div className="mx-auto mt-3 grid max-w-lg grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="flex flex-col items-center gap-2"><TeamLogo team="deportivo" size="large" /><span className="text-center text-sm font-bold sm:text-base">Deportivo</span></div>
            <span className="font-news text-5xl font-semibold tracking-wider">1 <span className="text-white/40">–</span> 0</span>
            <div className="flex flex-col items-center gap-2"><TeamLogo team="racing" size="large" /><span className="text-center text-sm font-bold sm:text-base">Racing de Ferrol</span></div>
          </div>
        </section>

        <section aria-labelledby="match-info-title" className="mt-5 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-2xl border border-rule bg-white p-5 shadow-sm sm:p-6">
            <p className={kicker}>Sede del encuentro</p>
            <h2 id="match-info-title" className="mt-2 font-news text-2xl font-semibold">Estadio ABANCA-RIAZOR</h2>
            <p className="mt-1 text-sm text-muted">A Coruña · Galicia</p>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-rule pt-4">
              <span className="text-sm text-muted">Asistencia estimada</span>
              <span className="font-semibold tabular-nums text-ink">23.412</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">Sede real; asistencia y estadísticas de este partido son datos ficticios.</p>
          </div>
          <div className="rounded-2xl border border-rule bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className={kicker}>Comparativa · minuto 62</p>
                <h2 className="mt-1 font-news text-2xl font-semibold">Estadísticas del partido</h2>
              </div>
              <span className="rounded-full bg-voz-wash px-3 py-1 text-[10px] font-bold tracking-wide text-voz">DEMO</span>
            </div>
            <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-rule pb-3 text-xs font-bold">
              <span className="flex items-center gap-2"><TeamLogo team="deportivo" /> Deportivo</span>
              <span className="text-[10px] font-semibold tracking-wide text-muted">DATO</span>
              <span className="flex items-center justify-end gap-2 text-right">Racing <TeamLogo team="racing" /></span>
            </div>
            <dl className="divide-y divide-rule">
              {demoMatchStats.map(stat => <div key={stat.label} className="py-2.5">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-sm">
                  <dd className="font-semibold tabular-nums">{stat.home}</dd>
                  <dt className="text-center text-xs text-muted">{stat.label}</dt>
                  <dd className="text-right font-semibold tabular-nums">{stat.away}</dd>
                </div>
                {stat.homeShare !== undefined && <div aria-hidden="true" className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-[#e8ebef]">
                  <span className="bg-brand" style={{ width: `${stat.homeShare}%` }} />
                  <span className="bg-[#26364a]" style={{ width: `${100 - stat.homeShare}%` }} />
                </div>}
              </div>)}
            </dl>
          </div>
        </section>

        <section aria-labelledby="live-timeline-title" className="mt-9">
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-rule pb-3">
            <h2 id="live-timeline-title" className="font-news text-3xl font-semibold">El partido, minuto a minuto</h2>
            <span className="text-xs font-semibold text-muted">Más reciente primero</span>
          </div>
          <ol className="ml-2 border-l border-voz-line pl-6">
            {liveUpdates.map(update => <li key={update.minute} className="relative pb-7 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[31px] top-1 size-3 rounded-full border-2 border-white bg-brand ring-1 ring-brand" />
              <article>
                <div className="mb-1 flex flex-wrap items-center gap-2 text-sm">
                  <time className="font-bold text-voz">{update.minute}&apos;</time>
                  <span aria-hidden="true" className="text-muted">·</span>
                  <span className="font-semibold text-muted">Marcador {update.score}</span>
                </div>
                <h3 className="font-news text-2xl font-semibold leading-tight">{update.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{update.body}</p>
              </article>
            </li>)}
          </ol>
        </section>
        <section aria-labelledby="standings-title" className="mt-10 overflow-hidden rounded-2xl border border-rule bg-white shadow-sm">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-rule px-5 py-4 sm:px-6">
            <div>
              <p className={kicker}>Clasificación · muestra</p>
              <h2 id="standings-title" className="mt-1 font-news text-2xl font-semibold">Así estaría la tabla</h2>
              <p className="mt-1 text-sm text-muted">Deportivo y Racing de Ferrol, destacados en la clasificación.</p>
            </div>
            <span className="inline-flex min-h-7 items-center rounded-full bg-voz-wash px-3 text-[10px] font-bold tracking-wide text-voz">DATOS FICTICIOS</span>
          </div>
          <div role="region" aria-label="Tabla de clasificación de demostración" tabIndex={0} className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-voz">
            <table className="w-full min-w-[700px] border-collapse text-sm">
              <caption className="sr-only">Clasificación ficticia para la demostración del seguimiento en directo.</caption>
              <thead className="bg-[#f7f8fa] text-[10px] font-bold tracking-wide text-muted uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3 text-center">Pos.</th>
                  <th scope="col" className="px-4 py-3 text-left">Equipo</th>
                  <th scope="col" className="px-3 py-3 text-center">PJ</th>
                  <th scope="col" className="px-3 py-3 text-center">G</th>
                  <th scope="col" className="px-3 py-3 text-center">E</th>
                  <th scope="col" className="px-3 py-3 text-center">P</th>
                  <th scope="col" className="px-3 py-3 text-center">GF</th>
                  <th scope="col" className="px-3 py-3 text-center">GC</th>
                  <th scope="col" className="px-4 py-3 text-center">Pts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {demoStandings.map(row => {
                  const featured = row.logo !== undefined
                  return <tr key={row.team} className={featured ? 'bg-voz-wash/70' : 'bg-white'}>
                    <td className="px-4 py-3 text-center font-semibold text-muted">{row.position}</td>
                    <th scope="row" className={`border-l-4 px-4 py-3 text-left ${featured ? 'border-brand font-bold text-ink' : 'border-transparent font-medium text-ink'}`}>
                      <span className="flex items-center gap-2.5">
                        {row.logo && <TeamLogo team={row.logo} />}
                        {row.team}
                      </span>
                    </th>
                    <td className="px-3 py-3 text-center tabular-nums">{row.played}</td>
                    <td className="px-3 py-3 text-center tabular-nums">{row.wins}</td>
                    <td className="px-3 py-3 text-center tabular-nums">{row.draws}</td>
                    <td className="px-3 py-3 text-center tabular-nums">{row.losses}</td>
                    <td className="px-3 py-3 text-center tabular-nums">{row.goalsFor}</td>
                    <td className="px-3 py-3 text-center tabular-nums">{row.goalsAgainst}</td>
                    <td className="px-4 py-3 text-center"><span className={`inline-flex min-w-9 justify-center rounded-full px-2 py-1 font-bold tabular-nums ${featured ? 'bg-voz text-white' : 'bg-[#f2f3f5] text-ink'}`}>{row.points}</span></td>
                  </tr>
                })}
              </tbody>
            </table>
          </div>
          <p className="border-t border-rule px-5 py-3 text-xs leading-relaxed text-muted sm:px-6">Equipos, posiciones y estadísticas son ficticios: esta tabla solo representa el diseño, no una clasificación oficial.</p>
        </section>
        <p className="mt-8 border-t border-rule pt-4 text-sm text-muted">Seguimiento de demostración para la propuesta de rediseño.</p>
      </article>
    </main>
    <SiteFooter onHome={() => { window.location.href = path }} />
  </div>
}

function Photo({ story, className = '' }: { story: Story; className?: string }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative overflow-hidden bg-voz-wash ${className}`}>
    {story.image && !failed
      ? <img src={`/editorial/${story.image}.webp`} alt={story.alt} onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      : <span className="absolute inset-0 grid place-items-center p-4"><Logo className="w-36" /></span>}
  </div>
}

function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => { dialog?.close() }
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-auto rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-[#071e35]/50">
    <div className="p-5 sm:p-8">
      <div className="mb-5 flex items-center justify-between gap-4 border-b border-rule pb-3">
        <h2 id="dialog-title" className="font-news text-[29px] font-semibold leading-tight text-voz">{title}</h2>
        <button onClick={onClose} aria-label="Cerrar" className={iconButton}><Icon name="close" /></button>
      </div>
      {children}
    </div>
  </dialog>
}

const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full text-voz transition-colors hover:bg-voz-wash'
const titleButton = 'block w-full cursor-pointer text-left transition-colors hover:text-voz'
const kicker = 'text-sm font-bold tracking-[.09em] text-voz uppercase'
const normalize = (value: string) => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '')

function PremiumBadge({ id }: { id: string }) {
  if (!premiumIds.has(id)) return null
  return <span className="inline-flex items-center align-middle" title="Solo para suscriptores"><span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#d9aa38]" /><span className="sr-only">Solo para suscriptores</span></span>
}

function StoryLink({ id, className, label, children }: { id: string; className?: string; label?: string; children: ReactNode }) {
  return <a href={`?noticia=${encodeURIComponent(id)}`} target="_blank" rel="noopener" className={className} aria-label={label ? `${label} (se abre en otra pestaña)` : undefined}>
    {children}{!label && <span className="sr-only"> (se abre en otra pestaña)</span>}
  </a>
}

function readDemoAccess() {
  try { return window.localStorage.getItem(subscriptionKey) === 'active' } catch { return false }
}

function readDemoPlan() {
  try { return window.localStorage.getItem(subscriptionPlanKey) } catch { return null }
}

function readDemoNewsletter() {
  try { return window.localStorage.getItem(newsletterKey) === 'active' } catch { return false }
}

function ArticlePage({ story }: { story?: Story }) {
  const [subscribed, setSubscribed] = useState(readDemoAccess)
  const unlockedHeading = useRef<HTMLHeadingElement>(null)
  const shouldFocus = useRef(false)
  const premium = !!story && premiumIds.has(story.id)
  useEffect(() => {
    document.title = story ? `${story.title} — La Voz de Galicia` : 'Noticia no encontrada — La Voz de Galicia'
    const sync = (event: StorageEvent) => {
      if (event.key === subscriptionKey || event.key === null) setSubscribed(readDemoAccess())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [story])
  useEffect(() => {
    if (subscribed && shouldFocus.current) {
      unlockedHeading.current?.focus()
      shouldFocus.current = false
    }
  }, [subscribed])

  function activateDemo() {
    try { window.localStorage.setItem(subscriptionKey, 'active') } catch { /* The demo still works in this tab. */ }
    shouldFocus.current = true
    setSubscribed(true)
  }

  return <div className="min-h-screen">
    <header className="border-t-4 border-brand border-b border-rule bg-white">
      <div className="mx-auto flex min-h-[72px] max-w-[1328px] flex-wrap items-center justify-between gap-x-4 px-5 sm:px-8 lg:px-12">
        <a href={window.location.pathname} className="inline-flex min-h-11 min-w-0 items-center text-voz"><Logo className="w-[clamp(10rem,35vw,15rem)]" /></a>
        <a href={window.location.pathname} className="inline-flex min-h-11 items-center text-sm font-bold text-voz hover:underline">Volver a portada</a>
      </div>
    </header>
    <main className="mx-auto max-w-[920px] px-5 py-9 sm:px-8 sm:py-13">
      {story ? <article>
        <div className="mb-3 flex flex-wrap items-center gap-3"><span className={kicker}>{story.section}</span><PremiumBadge id={story.id} /></div>
        <h1 className="font-news text-[clamp(2.45rem,6vw,4.5rem)] font-semibold leading-[.99] tracking-[-.04em]">{story.title}</h1>
        <p className="mt-4 max-w-[700px] text-lg leading-relaxed text-muted sm:text-xl">{story.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2 border-y border-rule py-3 text-sm text-muted"><strong className="text-ink">Redacción</strong><span aria-hidden="true">·</span><span>{story.place}</span><span aria-hidden="true">·</span><time>{story.time} h</time></div>
        {story.image && <figure className="mt-5"><Photo story={story} className="aspect-video rounded-xl" /><figcaption className="mt-2 text-sm text-muted">Imagen ilustrativa</figcaption></figure>}
        {premium && !subscribed ? <section aria-labelledby="suscripcion" className="mx-auto mt-8 max-w-[660px] rounded-xl border border-voz-line bg-voz-wash p-5 sm:p-8">
          <div className="mb-3 grid size-11 place-items-center rounded-full bg-voz-tint text-voz"><Icon name="lock" size={22} /></div>
          <h2 id="suscripcion" className="font-news text-3xl font-semibold leading-tight">Sigue leyendo con tu suscripción</h2>
          <p className="mt-2 leading-relaxed text-muted">Este artículo es exclusivo para suscriptores. Activa la prueba para leerlo completo y acceder al resto de los artículos exclusivos.</p>
          <button onClick={activateDemo} className="mt-5 min-h-11 rounded-lg bg-voz px-5 py-2 text-sm font-bold text-white hover:bg-[#95152d]">Activar suscripción de prueba</button>
          <p className="mt-3 text-sm text-muted">Es una demostración en este navegador. No requiere cuenta ni datos de pago.</p>
        </section> : <div className="mx-auto mt-7 max-w-[660px]">
          {premium && <h2 ref={unlockedHeading} tabIndex={-1} className="mb-3 text-sm font-bold text-voz">Suscripción de prueba activa</h2>}
          <p className="text-lg leading-relaxed">{story.body}</p>
        </div>}
        <p className="mt-8 border-t border-rule pt-4 text-sm text-muted">Artículo de demostración de la propuesta de rediseño.</p>
      </article> : <><h1 className="font-news text-5xl font-semibold">Noticia no encontrada</h1><p className="mt-3 text-muted">Puedes volver a portada desde el enlace de la cabecera.</p></>}
    </main>
    <SiteFooter onHome={() => { window.location.href = window.location.pathname }} />
  </div>
}

function ProductPageHeader() {
  const path = window.location.pathname
  return <header className="border-t-4 border-brand border-b border-rule bg-white">
    <div className="mx-auto flex min-h-[72px] max-w-[1328px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
      <a href={path} className="inline-flex min-h-11 items-center text-voz"><Logo className="w-[clamp(10rem,35vw,15rem)]" /></a>
      <nav aria-label="Cuenta y suscripción" className="flex items-center gap-2 sm:gap-4">
        <a href={`${path}?cuenta`} className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-muted hover:text-voz">Mi cuenta</a>
        <a href={`${path}?suscripcion`} className="inline-flex min-h-11 items-center rounded-lg bg-voz px-4 text-sm font-bold text-white hover:bg-[#95152d]">Suscríbete</a>
      </nav>
    </div>
  </header>
}

function AccountPage({ register = false }: { register?: boolean }) {
  const [message, setMessage] = useState('')
  const [newsletter, setNewsletter] = useState(readDemoNewsletter)
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const path = window.location.pathname
  const plan = readDemoPlan()

  useEffect(() => {
    document.title = `${register ? 'Regístrate' : 'Mi cuenta'} — La Voz de Galicia`
  }, [register])

  function handleAccountSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('El acceso de cuentas no está conectado en esta demo. No se envió ni guardó ningún dato.')
  }

  function handleNewsletterChange(event: ChangeEvent<HTMLInputElement>) {
    const enabled = event.currentTarget.checked
    setNewsletter(enabled)
    try {
      window.localStorage.setItem(newsletterKey, enabled ? 'active' : 'inactive')
      setNewsletterMessage('Preferencia de demostración guardada en este navegador. No se enviarán correos.')
    } catch {
      setNewsletterMessage('No se pudo guardar la preferencia en este navegador.')
    }
  }

  return <div className="min-h-screen">
    <ProductPageHeader />
    <main className="mx-auto max-w-[1120px] px-5 py-9 sm:px-8 sm:py-12">
      <p className={kicker}>Zona personal</p>
      <h1 className="mt-2 font-news text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tight">{register ? 'Crea tu cuenta' : 'Mi cuenta'}</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">Gestiona tu acceso, tu suscripción y tus preferencias de lectura.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)]">
        <section aria-labelledby="account-access-title" className="rounded-2xl border border-rule bg-white p-5 sm:p-7">
          <h2 id="account-access-title" className="font-news text-2xl font-semibold">{register ? 'Regístrate' : 'Inicia sesión'}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">Acceso de demostración. La autenticación todavía no está conectada.</p>
          <form onSubmit={handleAccountSubmit} className="mt-5 space-y-4">
            {register && <div>
              <label htmlFor="account-name" className="mb-1.5 block text-sm font-semibold">Nombre</label>
              <input id="account-name" name="name" autoComplete="name" required className="min-h-11 w-full rounded-lg border border-[#cdb7bd] px-3" />
            </div>}
            <div>
              <label htmlFor="account-email" className="mb-1.5 block text-sm font-semibold">Correo electrónico</label>
              <input id="account-email" name="email" type="email" autoComplete="email" required className="min-h-11 w-full rounded-lg border border-[#cdb7bd] px-3" />
            </div>
            <div>
              <label htmlFor="account-password" className="mb-1.5 block text-sm font-semibold">Contraseña</label>
              <input id="account-password" name="password" type="password" autoComplete={register ? 'new-password' : 'current-password'} required className="min-h-11 w-full rounded-lg border border-[#cdb7bd] px-3" />
            </div>
            <button type="submit" className="min-h-11 rounded-lg bg-voz px-5 py-2 text-sm font-bold text-white hover:bg-[#95152d]">{register ? 'Crear cuenta de demostración' : 'Iniciar sesión'}</button>
            <p role="status" aria-live="polite" className="text-sm text-muted">{message || 'Los datos del formulario no se envían ni se guardan.'}</p>
          </form>
          <p className="mt-4 border-t border-rule pt-4 text-sm text-muted">
            {register ? '¿Ya tienes cuenta?' : '¿Aún no tienes cuenta?'}{' '}
            <a href={register ? `${path}?cuenta` : `${path}?cuenta&registro=1`} className="font-semibold text-voz hover:underline">{register ? 'Inicia sesión' : 'Regístrate'}</a>
          </p>
        </section>

        <div className="space-y-5">
          <section id="suscripcion" aria-labelledby="account-subscription-title" className="rounded-2xl border border-voz-line bg-voz-wash p-5 sm:p-7">
            <h2 id="account-subscription-title" className="font-news text-2xl font-semibold">Mi suscripción</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{readDemoAccess() ? `Suscripción de prueba activa${plan ? ` · Plan ${plan}` : ''}.` : 'Todavía no tienes una suscripción activa.'}</p>
            <a href={`${path}?suscripcion`} className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-voz px-5 text-sm font-bold text-white hover:bg-[#95152d]">{readDemoAccess() ? 'Ver opciones' : 'Descubrir la suscripción'}</a>
          </section>
          <section id="newsletters" aria-labelledby="newsletter-preferences-title" className="rounded-2xl border border-rule bg-white p-5 sm:p-7">
            <h2 id="newsletter-preferences-title" className="font-news text-2xl font-semibold">Newsletters</h2>
            <label className="mt-3 flex items-start gap-3 text-sm leading-relaxed">
              <input type="checkbox" checked={newsletter} onChange={handleNewsletterChange} className="mt-1 size-4 accent-brand" />
              <span>Quiero recibir la selección de noticias de La Voz en mi correo.</span>
            </label>
            <p role="status" aria-live="polite" className="mt-2 text-xs text-muted">{newsletterMessage || 'Preferencia de demostración: no se enviarán correos.'}</p>
          </section>
        </div>
      </div>
    </main>
    <SiteFooter onHome={() => { window.location.href = path }} />
  </div>
}

function SubscriptionPage() {
  const [plan, setPlan] = useState<'mensual' | 'anual'>('mensual')
  const [message, setMessage] = useState('')
  const path = window.location.pathname

  useEffect(() => {
    document.title = 'Suscríbete — La Voz de Galicia'
  }, [])

  function activateDemoSubscription(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      window.localStorage.setItem(subscriptionKey, 'active')
      window.localStorage.setItem(subscriptionPlanKey, plan)
      setMessage(`Suscripción de prueba activada con el plan ${plan}. No se realizó ningún cobro.`)
    } catch {
      setMessage('No se pudo activar la prueba en este navegador. No se realizó ningún cobro.')
    }
  }

  return <div className="min-h-screen">
    <ProductPageHeader />
    <main className="mx-auto max-w-[1120px] px-5 py-9 sm:px-8 sm:py-12">
      <p className={kicker}>Suscriptores</p>
      <h1 className="mt-2 max-w-3xl font-news text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-tight tracking-tight">La información de Galicia, contigo</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">Accede a las noticias exclusivas, sigue la actualidad de tu edición y recibe nuestras newsletters.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)]">
        <section className="rounded-2xl border border-rule bg-white p-5 sm:p-7">
          <h2 className="font-news text-2xl font-semibold">Tu suscripción incluye</h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
            {['Acceso a las noticias y reportajes exclusivos', 'Toda la actualidad local y gallega', 'Newsletters para seguir los temas que te interesan', 'Lectura en móvil, tableta y ordenador'].map(item => <li key={item} className="flex gap-2"><span aria-hidden="true" className="font-bold text-voz">✓</span>{item}</li>)}
          </ul>
          <p className="mt-6 border-t border-rule pt-4 text-sm text-muted">Elige un plan para ver el resumen de tu suscripción.</p>
        </section>
        <form onSubmit={activateDemoSubscription} className="rounded-2xl border border-voz-line bg-voz-wash p-5 sm:p-7">
          <h2 className="font-news text-2xl font-semibold">Elige tu plan</h2>
          <div className="mt-4 space-y-3">
            <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${plan === 'mensual' ? 'border-voz bg-white' : 'border-rule bg-white/70'}`}>
              <input type="radio" name="plan" value="mensual" checked={plan === 'mensual'} onChange={() => setPlan('mensual')} className="mt-1 accent-brand" />
              <span className="flex-1"><span className="block font-bold">Mensual</span><span className="mt-1 block text-sm text-muted">6,99 €/mes · precio ilustrativo</span></span>
            </label>
            <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${plan === 'anual' ? 'border-voz bg-white' : 'border-rule bg-white/70'}`}>
              <input type="radio" name="plan" value="anual" checked={plan === 'anual'} onChange={() => setPlan('anual')} className="mt-1 accent-brand" />
              <span className="flex-1"><span className="block font-bold">Anual</span><span className="mt-1 block text-sm text-muted">69,90 €/año · precio ilustrativo</span></span>
            </label>
          </div>
          <button type="submit" className="mt-5 min-h-12 w-full rounded-lg bg-voz px-5 py-3 text-sm font-bold text-white hover:bg-[#95152d]">Activar suscripción de prueba</button>
          <p role="status" aria-live="polite" className="mt-3 text-sm leading-relaxed text-muted">{message || 'Demo sin pasarela de pago: no introduzcas datos bancarios, no se hará ningún cargo.'}</p>
          <a href={`${path}?cuenta`} className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-voz hover:underline">¿Ya tienes cuenta? Accede</a>
        </form>
      </div>
    </main>
    <SiteFooter onHome={() => { window.location.href = path }} />
  </div>
}

function Save({ story, active, onToggle }: { story: Story; active: boolean; onToggle: (id: string) => void }) {
  return <button className={`${iconButton} ${active ? 'bg-voz-tint [&_svg]:fill-current' : ''}`} aria-label={`${active ? 'Quitar de guardados' : 'Guardar'}: ${story.title}`} aria-pressed={active} onClick={() => onToggle(story.id)}><Icon name="bookmark" /></button>
}

function FrontPage() {
  const route = new URLSearchParams(window.location.search)
  const routeSection = route.get('seccion')
  const routeEdition = route.get('edicion')
  const [section, setSection] = useState(() => sections.find(name => name === routeSection) ?? 'Portada')
  const [edition, setEdition] = useState(() => [...editions, ...localEditions].find(name => name === routeEdition) ?? 'Toda Galicia')
  const [selectedLocalEdition, setSelectedLocalEdition] = useState('Carballo')
  const [panel, setPanel] = useState<'menu' | 'edition' | 'search' | 'saved' | null>(null)
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const date = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())
  const home = section === 'Portada' && edition === 'Toda Galicia'
  const filtered = allStories.filter(story => (section === 'Portada' || section === story.section) && (edition === 'Toda Galicia' || edition === story.place))
  const searchResults = allStories.filter(story => normalize(`${story.title} ${story.section} ${story.place} ${story.summary}`).includes(normalize(query.trim())))
  const toggleSaved = (id: string) => setSaved(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  const goTo = (name: string) => { setSection(name); setPanel(null) }
  const selectHome = () => { goTo('Portada'); setEdition('Toda Galicia') }
  const selectLocalEdition = (name: string) => setSelectedLocalEdition(name)

  const saveButton = (story: Story) => <Save story={story} active={saved.includes(story.id)} onToggle={toggleSaved} />

  function resultList(items: Story[]) {
    return <ul className="divide-y divide-rule">{items.map(story => <li key={story.id} className="flex items-center gap-3">
      <StoryLink id={story.id} className={`${titleButton} py-3`}><span className="flex flex-wrap items-center gap-2"><span className={kicker}>{story.section}</span><PremiumBadge id={story.id} /></span><strong className="mt-1 block font-news text-[23px] leading-tight">{story.title}</strong></StoryLink>{saveButton(story)}
    </li>)}</ul>
  }

  return (
    <div className="min-h-screen">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-white focus:p-3">Saltar a las noticias</a>
      <header className="border-t-4 border-brand bg-white">
        <div className="mx-auto max-w-[1328px] px-5 sm:px-8 lg:px-12">
          <div className="flex min-h-[47px] items-center justify-between gap-2 border-b border-rule text-sm text-muted">
            <time className="first-letter:uppercase">{date}</time>
            <button className="flex min-h-11 shrink-0 items-center gap-1.5 font-semibold text-voz hover:underline" onClick={() => setPanel('edition')}><Icon name="pin" size={16} /><span>{edition === 'Toda Galicia' ? 'Edición Galicia' : edition}</span><Icon name="down" size={14} /></button>
          </div>
          <div className="grid min-h-[110px] grid-cols-[auto_1fr_auto] items-center gap-1 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
            <div className="flex items-center">
              <button aria-label="Abrir menú" className={iconButton} onClick={() => setPanel('menu')}><Icon name="menu" size={22} /></button>
              <button aria-label="Buscar" className={`${iconButton} hidden sm:inline-flex`} onClick={() => setPanel('search')}><Icon name="search" size={22} /></button>
            </div>
            <button onClick={selectHome} aria-label="La Voz de Galicia, portada" className="mx-auto flex min-h-11 min-w-0 flex-col items-center justify-center py-2 text-center text-voz">
              <Logo className="w-[min(61vw,24rem)]" />
              <span className="mt-2 hidden text-[12px] font-bold tracking-[.23em] uppercase sm:block">El pulso de Galicia desde 1882</span>
            </button>
            <div className="flex items-center justify-end">
              <button aria-label="Buscar" className={`${iconButton} sm:hidden`} onClick={() => setPanel('search')}><Icon name="search" size={21} /></button>
              <button aria-label={`Mis guardados, ${saved.length} noticias`} onClick={() => setPanel('saved')} className="hidden min-h-11 items-center justify-center gap-2 rounded-full border border-voz-line px-4 text-sm font-semibold text-voz transition-colors hover:bg-voz-wash sm:inline-flex"><Icon name="bookmark" size={17} /> Guardados{saved.length > 0 && ` (${saved.length})`}</button>
            </div>
          </div>
          <nav aria-label="Secciones" className="flex overflow-x-auto border-t border-rule sm:justify-between">
            {sections.map(name => <button key={name} onClick={() => goTo(name)} aria-current={section === name ? 'page' : undefined} className={`min-h-[48px] shrink-0 border-b-[3px] px-3 text-sm font-semibold transition-colors hover:text-voz focus-visible:-outline-offset-3 lg:px-4 ${section === name ? 'border-brand text-voz' : 'border-transparent text-muted'}`}>{name}</button>)}
          </nav>
        </div>
      </header>
      <div className="border-y border-voz-line bg-voz-wash">
        <div className="mx-auto flex max-w-[1328px] items-center gap-3 overflow-x-auto px-5 sm:gap-5 sm:px-8 lg:px-12">
          <span className="flex shrink-0 items-center gap-2 text-sm font-bold text-voz"><span className="size-2 rounded-full bg-brand" /> Temas de hoy</span>
          {topics.map(topic => <StoryLink id={topic.id} key={topic.id} className="inline-flex min-h-11 shrink-0 items-center px-1 text-sm font-medium text-muted hover:text-voz hover:underline focus-visible:-outline-offset-3">{topic.label}</StoryLink>)}
        </div>
      </div>

      <main id="contenido" className="mx-auto max-w-[1328px] px-5 pt-7 pb-14 sm:px-8 lg:px-12 lg:pt-8">
        {home ? <>
          <div className="grid gap-9 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-8">
            <article>
              <div className="mb-3 flex items-center gap-3"><div className={kicker}>En portada</div><span className="h-px flex-1 bg-rule" /></div>
              <StoryLink id={stories[0].id} label={`Leer: ${stories[0].title}`} className="group relative block w-full rounded-xl text-left">
                <Photo story={stories[0]} className="aspect-[1.65] rounded-xl sm:aspect-[1.94]" />
                <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-md bg-[#122535] px-2.5 py-1.5 text-xs font-semibold text-white"><Icon name="camera" size={15} /> Imagen ilustrativa</span>
              </StoryLink>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-muted"><span className={kicker}>Galicia</span><span className="h-3 w-px bg-[#c5d3df]" /><span>A Coruña</span></div>
                {saveButton(stories[0])}
              </div>
              <h1 className="font-news text-[clamp(2.45rem,4.1vw,4rem)] font-semibold leading-[.98] tracking-[-.043em]"><StoryLink id={stories[0].id} className={titleButton}>{stories[0].title}</StoryLink></h1>
              <p className="mt-3 max-w-[620px] text-base leading-relaxed text-muted">{stories[0].summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5 text-sm text-muted"><span className="font-bold text-ink">Redacción</span><span aria-hidden="true">·</span><time>{stories[0].time} h</time></div>
            </article>
            <aside className="lg:border-l lg:border-rule lg:pl-7" aria-label="Actualidad y noticias más leídas">
              <div className="flex items-center gap-2.5 border-b border-rule pb-3"><span className="size-2 rounded-full bg-brand" /><h2 className={kicker}>Últimas noticias</h2></div>
              <div className="divide-y divide-rule border-b border-rule">
                {stories.slice(1, 4).map(story => <article key={story.id} className="py-4">
                  <StoryLink id={story.id} className={`${titleButton} grid grid-cols-[minmax(85px,32%)_1fr] items-center gap-3.5 rounded-lg`}>
                    <Photo story={story} className="aspect-[1.28] rounded-lg" />
                    <span><span className="flex flex-wrap items-center gap-x-2 gap-y-1"><span className={kicker}>{story.section}</span><PremiumBadge id={story.id} /></span><span className="mt-1 block font-news text-[clamp(1.32rem,1.72vw,1.65rem)] font-semibold leading-[1.04] tracking-[-.025em]">{story.title}</span><time className="mt-2 block text-sm text-muted">{story.time} h</time></span>
                  </StoryLink>
                </article>)}
              </div>
              <section className="mt-5 rounded-xl bg-voz-wash px-4 pt-3 pb-1 sm:px-5">
                <h2 className="font-news text-[29px] font-semibold tracking-tight text-voz">Lo más leído</h2>
                <ol className="divide-y divide-voz-line">{popular.map((story, index) => <li key={story.id}>
                  <StoryLink id={story.id} className={`${titleButton} flex min-h-11 items-center gap-3 py-2`}><span className="font-news text-[24px] leading-none font-semibold text-voz">0{index + 1}</span><span className="text-sm leading-snug font-semibold">{story.title}{premiumIds.has(story.id) && <span className="mt-1 block"><PremiumBadge id={story.id} /></span>}</span></StoryLink>
                </li>)}</ol>
              </section>
            </aside>
          </div>
          <LiveCoverageTeaser />
          <section className="mt-10 border-t border-rule pt-5">
            <h2 className="mb-3 font-news text-3xl font-semibold tracking-tight text-voz">Más actualidad</h2>
            <div className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">{stories.slice(4).map(story => <article key={story.id} className="border-t border-rule py-4"><div className="flex flex-wrap items-center gap-2"><span className={kicker}>{story.section}</span><PremiumBadge id={story.id} /></div><h3 className="mt-1 font-news text-2xl font-semibold leading-tight"><StoryLink id={story.id} className={titleButton}>{story.title}</StoryLink></h3></article>)}</div>
          </section>
          <MoreSectionNews />
          <LocalEditionSection selectedEdition={selectedLocalEdition} onSelect={selectLocalEdition} />
          <VideoSection />
        </> : <section>
          <div className={kicker}>{edition === 'Toda Galicia' ? 'Secciones' : `Edición · ${edition}`}</div>
          <h1 className="mt-2 mb-5 font-news text-5xl font-semibold tracking-tight">{section === 'Portada' ? edition : section}</h1>
          {filtered.length ? <div className="grid gap-6 border-t border-rule pt-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(story => <article className="min-w-0" key={story.id}>
            {story.image && <StoryLink id={story.id} label={`Leer: ${story.title}`} className="block w-full rounded-xl"><Photo story={story} className="aspect-video rounded-xl" /></StoryLink>}
            <div className="flex items-center justify-between"><div className="flex flex-wrap items-center gap-2"><span className={kicker}>{story.section}</span><PremiumBadge id={story.id} /></div>{saveButton(story)}</div>
            <h2 className="font-news text-3xl font-semibold leading-tight"><StoryLink id={story.id} className={titleButton}>{story.title}</StoryLink></h2>
            <p className="mt-2 text-muted">{story.summary}</p>
          </article>)}</div> : <div className="border-t border-rule py-6"><p>No hay noticias de muestra para esta sección y edición.</p><button onClick={selectHome} className="min-h-11 font-semibold text-voz underline">Volver a portada</button></div>}
          {section === 'Deportes' && <SportsSection />}
        </section>}
      </main>

      <SiteFooter onHome={selectHome} />

      {panel === 'menu' && <Dialog title="Menú" onClose={() => setPanel(null)}><div className="grid grid-cols-2 gap-2">{sections.map(name => <button className="min-h-11 rounded-lg bg-voz-wash px-3 text-left font-semibold text-voz hover:bg-voz-tint" key={name} onClick={() => goTo(name)}>{name}</button>)}</div><button onClick={() => setPanel('saved')} className="mt-4 flex min-h-11 items-center gap-2 font-semibold text-voz"><Icon name="bookmark" /> Mis guardados ({saved.length})</button></Dialog>}
      {panel === 'edition' && <Dialog title="Elige tu edición" onClose={() => setPanel(null)}><div className="grid grid-cols-2 gap-2">{editions.map(name => <button key={name} aria-pressed={edition === name} onClick={() => { setEdition(name); setSection('Portada'); setPanel(null) }} className={`min-h-11 rounded-lg px-3 text-left font-semibold ${edition === name ? 'bg-voz text-white' : 'bg-voz-wash text-voz hover:bg-voz-tint'}`}>{name}</button>)}</div></Dialog>}
      {panel === 'search' && <Dialog title="Buscar noticias" onClose={() => setPanel(null)}><label htmlFor="buscar" className="mb-2 block text-sm font-semibold">Titular, sección o localidad</label><input id="buscar" type="search" autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Por ejemplo, Santiago" className="mb-4 min-h-11 w-full rounded-lg border border-[#829ab0] px-3" /><p role="status" className="mb-2 text-sm text-muted">{searchResults.length ? `${searchResults.length} ${searchResults.length === 1 ? 'noticia' : 'noticias'}` : 'No hay noticias que coincidan con tu búsqueda.'}</p>{resultList(searchResults)}</Dialog>}
      {panel === 'saved' && <Dialog title="Mis guardados" onClose={() => setPanel(null)}><p className="mb-2 text-sm text-muted">{saved.length ? 'Tus noticias guardadas durante esta sesión.' : 'Aún no hay noticias guardadas. Usa el marcador de una noticia para encontrarla aquí durante esta sesión.'}</p>{resultList(allStories.filter(story => saved.includes(story.id)))}</Dialog>}
    </div>
  )
}

export default function App() {
  const route = new URLSearchParams(window.location.search)
  const articleId = route.get('noticia')
  let page: ReactNode
  if (articleId !== null) page = <ArticlePage story={allStories.find(story => story.id === articleId)} />
  else if (route.has('directo')) page = <LiveCoveragePage />
  else if (route.has('suscripcion')) page = <SubscriptionPage />
  else if (route.has('cuenta')) page = <AccountPage register={route.has('registro')} />
  else page = <FrontPage />

  return <><GlobalLiveBar />{page}</>
}
