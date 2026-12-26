import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.5.2:0',
  releaseNotes: {
    en_US:
      'Blossom Server 6.5.2: retention keeps files that are still being read, an upload or mirror that stops sending data is cut off after a minute, and the admin dashboard keeps dismissed reports and by default takes offline the files that only the banned key owns.',
    es_ES:
      'Blossom Server 6.5.2: la retención conserva los archivos que se siguen leyendo, una subida o copia que deja de enviar datos se corta al cabo de un minuto, y el panel de administración conserva los informes descartados y, de forma predeterminada, retira los archivos que solo posee la clave vetada.',
    de_DE:
      'Blossom Server 6.5.2: Die Aufbewahrung behält Dateien, die noch gelesen werden, ein Upload oder Mirror, der keine Daten mehr sendet, wird nach einer Minute abgebrochen, und das Admin-Dashboard behält verworfene Meldungen und nimmt standardmäßig die Dateien offline, die nur dem gesperrten Schlüssel gehören.',
    pl_PL:
      'Blossom Server 6.5.2: retencja zachowuje pliki, które są nadal odczytywane, przesyłanie lub kopia lustrzana, która przestaje wysyłać dane, jest przerywana po minucie, a panel administratora zachowuje odrzucone zgłoszenia i domyślnie wyłącza pliki należące wyłącznie do zablokowanego klucza.',
    fr_FR:
      "Blossom Server 6.5.2 : la rétention conserve les fichiers encore lus, un téléversement ou un miroir qui cesse d'envoyer des données est interrompu au bout d'une minute, et le tableau de bord d'administration conserve les signalements écartés et, par défaut, met hors ligne les fichiers que seule la clé bannie possède.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
