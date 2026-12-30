// Bot Discord : découvrir la musique de l'autre, et remplir une playlist à deux.
// Tourne sur Cloudflare Workers. Secret à définir : DISCORD_TOKEN.

import platine from "./platine.png";

const JAUNE = 0xffd93d;
const ROSE = 0xff8fb3;
const LAVANDE = 0xc5b3f6;
const PERMISSIONS = "84992"; // voir le salon, écrire, liens, historique
const PRIVE = 64; // visible seulement par la personne qui a cliqué
const CARTE = 32768; // format « Components V2 »
const PAR_PAGE = 8;

// Une chanson que l'autre adore (3) entre dans la playlist
const NOTES = {
  3: { nom: "J'adore", emoji: "😍", points: 100 },
  2: { nom: "J'aime bien", emoji: "😊", points: 60 },
  1: { nom: "Pas trop", emoji: "🙃", points: 20 },
};

const THEMES = [
  "Une chanson qui te fait penser à moi",
  "La chanson de ton enfance",
  "Ta chanson préférée en ce moment",
  "Une chanson à chanter à fond dans la voiture",
  "Une chanson pour s'endormir",
  "Un opening d'anime que tu ne passes jamais",
  "Une chanson tunisienne que tu aimes",
  "Une chanson qui te remonte le moral",
  "Ton plaisir coupable (on ne juge pas)",
  "Une chanson pour notre premier voyage",
  "Une chanson qui te donne des frissons",
  "La chanson que tes parents mettaient à la maison",
  "Une chanson pour danser dans la cuisine",
  "Une chanson pour un jour de pluie",
  "La dernière chanson que tu as écoutée en boucle",
  "Une chanson pour regarder la mer",
  "Une chanson en arabe qui te touche",
  "Une chanson française que tout le monde devrait connaître",
  "Une chanson de film ou de série",
  "Une chanson pour te réveiller de bonne humeur",
  "Une chanson dont tu connais toutes les paroles",
  "Une chanson pour une balade la nuit",
  "Une chanson qui te rend nostalgique",
  "La chanson qui te ressemble le plus",
  "Une chanson pour cuisiner ensemble",
  "Un duo qu'on pourrait chanter tous les deux",
  "Une chanson de l'été",
  "Une chanson calme pour discuter jusqu'à 2 h du matin",
  "Une chanson qui passe dans les mariages",
  "Une chanson que tu voudrais écouter avec moi en vrai",
  "Une chanson qui te fait sourire tout seul",
  "La première chanson que tu as aimée très fort",
  "Une chanson que tu écoutes quand tu es amoureux",
  "Une chanson pour te calmer quand tu es énervé",
  "Une chanson que tu avais honte d'aimer au collège",
  "Une chanson pour faire le ménage",
  "Une chanson que tu connais grâce à un ami",
  "Une chanson que tu connais grâce à ta famille",
  "Une chanson qui te rappelle un voyage",
  "Une chanson qui te rappelle les vacances au bled",
  "Une chanson qui te rappelle l'école",
  "Une chanson pour un trajet en train",
  "Une chanson pour un long vol en avion",
  "La chanson que tu mettrais en venant me chercher à l'aéroport",
  "Une chanson pour notre première balade",
  "Une chanson pour un café au soleil",
  "Une chanson pour une soirée à Sidi Bou Saïd",
  "Une chanson pour une nuit à Paris",
  "Une chanson qui sent l'été",
  "Une chanson qui sent l'hiver",
  "Une chanson pour regarder les étoiles",
  "Une chanson pour un lever de soleil",
  "Une chanson pour un coucher de soleil",
  "Une chanson à écouter les yeux fermés",
  "Une chanson à écouter très fort",
  "Une chanson à écouter au casque",
  "Une chanson dont tu adores l'intro",
  "Une chanson dont tu adores le refrain",
  "Une chanson avec une voix qui te bouleverse",
  "Une chanson sans paroles",
  "Une chanson avec un piano magnifique",
  "Une chanson avec une guitare que tu adores",
  "Une chanson avec de l'oud ou du qanun",
  "Une vieille chanson que tu trouves encore parfaite",
  "Une chanson sortie avant ta naissance",
  "Une chanson sortie l'année de ta naissance",
  "Une chanson sortie cette année",
  "Un classique tunisien",
  "Un morceau de rap tunisien",
  "Un morceau de rap français",
  "Une chanson de Fairouz ou d'Oum Kalthoum",
  "Une chanson de raï",
  "Une chanson de mezoued pour faire la fête",
  "Une chanson en anglais que tu chantes n'importe comment",
  "Une chanson dans une langue que tu ne parles pas",
  "Une chanson japonaise",
  "Une chanson coréenne",
  "Une chanson en espagnol ou en italien",
  "Un ending d'anime qui te rend triste",
  "La meilleure musique de combat dans un anime",
  "L'opening de ton anime préféré",
  "Une musique de jeu vidéo",
  "Une musique de film qui te fait pleurer",
  "Le générique de dessin animé de ton enfance",
  "Une chanson de Disney que tu connais par cœur",
  "La chanson que tu voudrais dans le film de ta vie",
  "La chanson de ton entrée si tu étais catcheur",
  "La chanson que tu mettrais avant un gros match",
  "La chanson que tu chantes sous la douche",
  "Ta chanson de karaoké",
  "La chanson la plus drôle que tu connais",
  "La pire chanson que tu aimes quand même",
  "Une chanson que tout le monde adore sauf toi",
  "Une chanson que tu ne peux plus écouter sans penser à quelqu'un",
  "Une chanson que tu aurais aimé écrire",
  "Une chanson qui dit ce que tu n'arrives pas à dire",
  "Une chanson qui t'a aidé dans un moment difficile",
  "Une chanson qui te donne du courage",
  "Une chanson qui te donne envie de tout recommencer",
  "Une chanson qui parle de la distance",
  "Une chanson qui parle d'une rencontre",
  "Une chanson qui parle d'amitié",
  "Une chanson qui parle de la famille",
  "Une chanson qui parle de rêves",
  "Une chanson qui parle de la nuit",
  "Une chanson qui parle de la mer",
  "Une chanson avec une couleur dans le titre",
  "Une chanson avec une ville dans le titre",
  "Une chanson avec un prénom dans le titre",
  "Une chanson avec un chiffre dans le titre",
  "Une chanson avec un seul mot dans le titre",
  "Une chanson qui commence par la première lettre de mon prénom",
  "L'artiste que tu voudrais voir en concert avec moi",
  "Un artiste que personne ne connaît assez",
  "La chanson que tu as le plus écoutée de ta vie",
  "Une chanson que tu as découverte par hasard",
  "Une chanson que tu mettrais dans une capsule temporelle",
  "Une chanson qui décrit ta semaine",
  "Une chanson qui décrit ton humeur là, tout de suite",
  "Une chanson que tu crois que je vais adorer",
  "Une chanson que tu crois que je vais détester",
  "Une chanson à me faire écouter avant de dormir",
  "Une chanson à me faire écouter au réveil",
];

// Mélangés entre eux, ces deux morceaux donnent encore 1000 thèmes
const GENRES = [
  "douce", "qui bouge", "joyeuse", "romantique", "mélancolique", "tunisienne", "française",
  "en arabe", "en anglais", "d'anime", "de rap", "très connue", "que personne ne connaît",
  "des années 90", "des années 2000", "toute récente", "un peu kitsch", "qui fait rêver",
  "acoustique", "pleine d'énergie", "de film", "à chanter à deux", "un peu folle", "nostalgique",
  "avec une belle voix",
];
const MOMENTS = [
  "pour cuisiner à deux", "pour un dimanche matin", "pour rentrer tard le soir",
  "pour une journée de pluie", "pour un road trip", "pour la plage", "pour un petit déjeuner",
  "pour réviser ou travailler", "pour faire du sport", "pour se réconcilier",
  "pour un premier rendez-vous", "pour une soirée tranquille", "pour danser n'importe comment",
  "pour attendre le bus", "pour marcher en ville", "pour un lundi difficile",
  "pour fêter une bonne nouvelle", "pour un appel de trois heures", "pour une nuit d'été",
  "pour rester sous la couette", "pour un pique-nique", "pour les soirs de Ramadan en famille",
  "pour un anniversaire", "pour compter les jours avant de se voir", "pour nos retrouvailles",
  "pour se motiver", "pour penser à rien", "pour un goûter", "pour décorer la maison",
  "pour un trajet en taxi", "pour regarder par la fenêtre", "pour une soirée entre amis",
  "pour un jour de neige", "pour ranger sa chambre", "pour un thé à la menthe",
  "pour jouer à la chkobba", "pour se préparer avant de sortir", "pour finir la journée",
  "pour un moment de flemme", "pour s'envoyer un vocal chanté",
];
const MELANGES = 10000; // les numéros des thèmes mélangés commencent ici
const NB_MELANGES = GENRES.length * MOMENTS.length;
const PERSO = "perso:"; // thème écrit par l'un de vous : « perso:<membre>:<texte> »

// ------------------------------------------------------------ Base de données

let tablesPretes = false;

async function preparerTables(env) {
  if (tablesPretes) return;
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS reglages (cle TEXT PRIMARY KEY, valeur TEXT)"),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS platines (
      serveur TEXT PRIMARY KEY, salon TEXT, message TEXT, playlist TEXT DEFAULT '')`),
    // Une manche = un thème, ou une chanson ajoutée directement (theme NULL)
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS manches (
      id INTEGER PRIMARY KEY AUTOINCREMENT, serveur TEXT, theme INTEGER, revelee INTEGER DEFAULT 0)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS chansons (
      id INTEGER PRIMARY KEY AUTOINCREMENT, manche INTEGER, serveur TEXT, membre TEXT,
      deezer TEXT, titre TEXT, artiste TEXT, pochette TEXT, mot TEXT,
      note INTEGER, sur_deezer INTEGER DEFAULT 0, UNIQUE (manche, membre))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS brouillons (
      serveur TEXT, membre TEXT, mot TEXT, PRIMARY KEY (serveur, membre))`),
  ]);
  tablesPretes = true;
}

const premier = (env, sql, ...v) => env.DB.prepare(sql).bind(...v).first();
const executer = (env, sql, ...v) => env.DB.prepare(sql).bind(...v).run();
const tous = async (env, sql, ...v) => (await env.DB.prepare(sql).bind(...v).all()).results;

// ------------------------------------------------------------ Discord

class ErreurDiscord extends Error {
  constructor(statut, detail) {
    super(`discord ${statut} ${detail}`);
    this.statut = statut;
  }
}

async function discord(env, methode, chemin, corps) {
  for (let essai = 0; ; essai++) {
    const rep = await fetch(`https://discord.com/api/v10${chemin}`, {
      method: methode,
      headers: {
        Authorization: `Bot ${env.DISCORD_TOKEN.trim()}`,
        "User-Agent": "DiscordBot (https://workers.cloudflare.com, 1.0)",
        ...(corps ? { "Content-Type": "application/json" } : {}),
      },
      body: corps ? JSON.stringify(corps) : undefined,
    });
    if (rep.status === 429 && essai < 3) {
      const attente = Number(rep.headers.get("Retry-After")) || 1;
      if (attente <= 5) {
        await new Promise((fin) => setTimeout(fin, attente * 1000));
        continue;
      }
    }
    if (!rep.ok) throw new ErreurDiscord(rep.status, (await rep.text()).slice(0, 300));
    return rep.status === 204 ? null : rep.json();
  }
}

async function supprimerMessage(env, salon, message) {
  try {
    await discord(env, "DELETE", `/channels/${salon}/messages/${message}`);
  } catch (e) {
    if (e.statut !== 404) throw e;
  }
}

// ------------------------------------------------------------ Deezer

class ErreurDeezer extends Error {}

async function deezer(chemin) {
  for (let essai = 0; ; essai++) {
    const rep = await fetch(`https://api.deezer.com${chemin}`);
    const corps = rep.ok ? await rep.json() : { error: { code: rep.status } };
    if (!corps.error) return corps;
    // Code 4 : trop de demandes en même temps, on patiente un peu
    if (corps.error.code !== 4 || essai >= 2) throw new ErreurDeezer(JSON.stringify(corps.error));
    await new Promise((fin) => setTimeout(fin, 1500));
  }
}

const lien = (c) => `https://www.deezer.com/track/${c.deezer}`;

// ------------------------------------------------------------ Affichage

const texte = (content) => ({ type: 10, content });
const trait = () => ({ type: 14, divider: true, spacing: 1 });
const ligne = (...components) => ({ type: 1, components });
const cadre = (accent_color, ...components) => ({ type: 17, accent_color, components });
const carte = (...components) => ({ flags: CARTE, components, allowed_mentions: { parse: [] } });
const bouton = (custom_id, style, label, emoji, disabled = false) => ({
  type: 2, custom_id, style, disabled, ...(label && { label }), emoji: { name: emoji },
});
const boutonLien = (url, label, emoji) => ({ type: 2, style: 5, url, label, emoji: { name: emoji } });
const avecPochette = (contenu, url) => (url
  ? { type: 9, components: [texte(contenu)], accessory: { type: 11, media: { url } } }
  : texte(contenu));
const couper = (t, max) => (t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t);
const echapper = (t) => t.replace(/([\\*_~`|>\[\]])/g, "\\$1");
const uneLigne = (t) => echapper(t.replace(/\s+/g, " ").trim());

const json = (corps, status = 200) => Response.json(corps, { status });
const enPrive = (...components) =>
  json({ type: 4, data: { ...carte(...components), flags: CARTE | PRIVE } });
const dire = (contenu) => enPrive(texte(contenu));
const remplacer = (data) => json({ type: 7, data });
const champ = (custom_id, label, options = {}) =>
  ({ type: 18, label, component: { type: 4, custom_id, style: 1, ...options } });
const formulaire = (custom_id, title, ...components) =>
  json({ type: 9, data: { custom_id, title, components } });

export function nomTheme(theme) {
  if (typeof theme === "string" && theme.startsWith(PERSO)) {
    return uneLigne(theme.slice(theme.indexOf(":", PERSO.length) + 1));
  }
  if (theme < MELANGES) return THEMES[theme];
  const n = theme - MELANGES;
  return `Une chanson ${GENRES[n % GENRES.length]} ${MOMENTS[Math.floor(n / GENRES.length)]}`;
}

/** Précise qui a inventé le thème, si c'est l'un de vous. */
const inventePar = (theme) => (typeof theme === "string" && theme.startsWith(PERSO)
  ? `\n-# ✍️ inventé par <@${theme.split(":")[1]}>` : "");

/** Tire un thème jamais sorti : les écrits à la main d'abord deux fois sur trois. */
function tirerTheme(deja) {
  const neufs = (debut, nombre) => Array.from({ length: nombre }, (_, n) => debut + n)
    .filter((n) => !deja.has(n));
  const mains = neufs(0, THEMES.length);
  const melanges = neufs(MELANGES, NB_MELANGES);
  let choix = Math.random() < 2 / 3 ? mains : melanges;
  if (!choix.length) choix = mains.length ? mains : melanges;
  if (!choix.length) choix = THEMES.map((_, n) => n);
  return choix[Math.floor(Math.random() * choix.length)];
}

async function mancheEnCours(env, serveur) {
  const manche = await premier(env,
    "SELECT * FROM manches WHERE serveur=? AND theme IS NOT NULL AND revelee=0 ORDER BY id LIMIT 1",
    serveur);
  if (manche) return manche;
  const deja = new Set((await tous(env,
    "SELECT theme FROM manches WHERE serveur=? AND theme IS NOT NULL", serveur)).map((m) => m.theme));
  return premier(env, "INSERT INTO manches (serveur, theme) VALUES (?,?) RETURNING *",
    serveur, tirerTheme(deja));
}

async function cartePlatine(env, serveur, origine) {
  const manche = await mancheEnCours(env, serveur);
  const choix = await premier(env, "SELECT membre FROM chansons WHERE manche=?", manche.id);
  const notees = (await tous(env,
    "SELECT note FROM chansons WHERE serveur=? AND note IS NOT NULL", serveur)).map((c) => c.note);
  const { playlist } = await premier(env,
    "SELECT playlist FROM platines WHERE serveur=?", serveur) || { playlist: "" };
  const etat = [
    `-# 🎲 Le thème du moment\n## « ${nomTheme(manche.theme)} »${inventePar(manche.theme)}`,
    choix ? `🤫 <@${choix.membre}> a choisi sa chanson… on attend l'autre !`
      : "Choisissez chacun une chanson en secret. Je révèle quand vous avez choisi tous les deux.",
  ];
  const bilan = [];
  if (notees.length) {
    const accord = Math.round(
      notees.reduce((somme, n) => somme + NOTES[n].points, 0) / notees.length);
    bilan.push(`### 🎧 ${accord} % compatibles\n${"▰".repeat(Math.round(accord / 10))}` +
      "▱".repeat(10 - Math.round(accord / 10)));
    const n = notees.filter((note) => note === 3).length;
    bilan.push(`-# 📀 ${n} chanson${n > 1 ? "s" : ""} dans votre playlist`);
  }
  const bas = [bouton("playlist:0", 2, "Notre playlist", "📀"), bouton("lien", 2, "Lien Deezer", "🔗")];
  if (playlist) bas.push(boutonLien(playlist, "Écouter", "🎧"));
  return carte(cadre(JAUNE,
    texte("# 🎶 Nos chansons"),
    {
      type: 12,
      items: [{
        media: { url: `${origine}/platine.png` },
        description: "Un vinyle avec un cœur, entouré de notes de musique",
      }],
    },
    texte(etat.join("\n")),
    ...(bilan.length ? [trait(), texte(bilan.join("\n"))] : []),
    trait(),
    ligne(bouton("chercher:secret", 3, "Ma chanson secrète", "🤫"),
      bouton("theme", 2, "Autre thème", "🎲"),
      bouton("inventer", 2, "Inventer un thème", "✍️")),
    ligne(bouton("chercher:direct", 1, "Te faire écouter un truc", "💿"), ...bas)));
}

async function carteManche(env, manche) {
  const chansons = await tous(env, "SELECT * FROM chansons WHERE manche=? ORDER BY id", manche.id);
  const blocs = chansons.flatMap((c) => {
    const lignes = [
      `### ${uneLigne(c.titre)}`, `${uneLigne(c.artiste)}`, `-# choisie par <@${c.membre}>`,
    ];
    if (c.mot) lignes.push(`> 💌 *${uneLigne(c.mot)}*`);
    if (c.note) {
      lignes.push(`${NOTES[c.note].emoji} **${NOTES[c.note].nom}**` +
        (c.note === 3 ? " · ajoutée à votre playlist 📀" : ""));
    }
    return [
      trait(),
      avecPochette(lignes.join("\n"), c.pochette),
      ligne(
        ...[3, 2, 1].map((n) =>
          bouton(`note:${c.id}:${n}`, c.note === n ? 3 : 2, null, NOTES[n].emoji)),
        boutonLien(lien(c), "Écouter", "🎧")),
    ];
  });
  const titre = manche.theme === null
    ? "## 💿 Écoute ça !"
    : `-# 🎲 Chansons révélées\n## « ${nomTheme(manche.theme)} »${inventePar(manche.theme)}`;
  return carte(cadre(manche.theme === null ? LAVANDE : ROSE,
    texte(titre), ...blocs, trait(),
    texte("-# Écoute la chanson de l'autre, puis donne ton avis avec 😍 😊 ou 🙃")));
}

async function pagePlaylist(env, serveur, demande) {
  const chansons = await tous(env,
    "SELECT * FROM chansons WHERE serveur=? AND note=3 ORDER BY id DESC", serveur);
  if (!chansons.length) {
    return [texte("Votre playlist est vide. Une chanson y entre quand l'autre met 😍")];
  }
  const pages = Math.ceil(chansons.length / PAR_PAGE);
  const p = Math.max(0, Math.min(Number(demande) || 0, pages - 1));
  const reste = chansons.filter((c) => !c.sur_deezer);
  const contenu = [
    texte(`## 📀 Notre playlist\n-# ${chansons.length} chanson${chansons.length > 1 ? "s" : ""} · ` +
      (reste.length ? `${reste.length} à ajouter sur Deezer` : "tout est sur Deezer ✅")),
    trait(),
    texte(chansons.slice(p * PAR_PAGE, (p + 1) * PAR_PAGE).map((c) =>
      `${c.sur_deezer ? "✅" : "▫️"} [${couper(uneLigne(c.titre), 70)}](${lien(c)}) · ` +
      `${couper(uneLigne(c.artiste), 50)}`).join("\n")),
  ];
  if (reste.length) {
    const options = reste.slice(0, 25).map((c) => ({
      label: couper(c.titre, 100), description: couper(c.artiste, 100), value: String(c.id),
    }));
    contenu.push(ligne({
      type: 3, custom_id: `ajoutees:${p}`, placeholder: "✅ Je les ai mises sur Deezer…",
      min_values: 1, max_values: options.length, options,
    }));
  }
  if (pages > 1) {
    contenu.push(ligne(
      bouton(`playlist:${p - 1}:avant`, 2, null, "⬅️", p === 0),
      bouton(`playlist:${p + 1}:apres`, 2, `${p + 1}/${pages}`, "➡️", p === pages - 1)));
  }
  return [cadre(JAUNE, ...contenu)];
}

async function actualiserPlatine(env, serveur, origine) {
  const platineServeur = await premier(env, "SELECT * FROM platines WHERE serveur=?", serveur);
  if (!platineServeur) return;
  await discord(env, "PATCH",
    `/channels/${platineServeur.salon}/messages/${platineServeur.message}`,
    await cartePlatine(env, serveur, origine));
}

// ------------------------------------------------------------ Réponses aux clics

function expliquer(e) {
  console.error(e);
  if (e instanceof ErreurDeezer) return "Deezer ne répond pas pour le moment. Réessaie dans une minute.";
  if (e.statut === 403) {
    return "Je n'ai pas le droit d'écrire ici. Vérifie mes permissions sur ce salon, puis réessaie.";
  }
  return "Oups, ça n'a pas marché. Réessaie dans un instant.";
}

async function installer(env, i, origine) {
  const ancienne = await premier(env, "SELECT * FROM platines WHERE serveur=?", i.guild_id);
  const message = await discord(env, "POST", `/channels/${i.channel_id}/messages`,
    await cartePlatine(env, i.guild_id, origine));
  await executer(env,
    `INSERT INTO platines (serveur, salon, message) VALUES (?,?,?)
     ON CONFLICT(serveur) DO UPDATE SET salon=excluded.salon, message=excluded.message`,
    i.guild_id, i.channel_id, message.id);
  // Une seule platine par serveur : la précédente est retirée, les chansons sont gardées
  if (ancienne) await supprimerMessage(env, ancienne.salon, ancienne.message);
  return [texte("La platine est prête 🎶 Choisissez votre première chanson secrète !")];
}

async function chercher(env, i, mode, champs) {
  await executer(env, "INSERT OR REPLACE INTO brouillons VALUES (?,?,?)",
    i.guild_id, i.member.user.id, champs.mot || "");
  const { data } = await deezer(`/search?${new URLSearchParams({ q: champs.titre, limit: "10" })}`);
  if (!data.length) {
    return [texte(`Je n'ai rien trouvé pour « ${uneLigne(champs.titre)} ». Essaie avec le nom de l'artiste.`)];
  }
  return [cadre(mode === "secret" ? ROSE : LAVANDE,
    texte("### 🔎 C'est laquelle ?"),
    ...data.slice(0, 4).map((t) => avecPochette(
      `**${uneLigne(t.title)}**\n-# ${uneLigne(t.artist.name)}`, t.album?.cover_medium)),
    ligne({
      type: 3, custom_id: `choix:${mode}`, placeholder: "Choisis ta chanson",
      options: data.map((t) => ({
        label: couper(t.title, 100), description: couper(t.artist.name, 100), value: String(t.id),
      })),
    }))];
}

async function publier(env, manche, salon) {
  await discord(env, "POST", `/channels/${salon}/messages`, await carteManche(env, manche));
}

async function choisir(env, i, mode, id, origine) {
  const serveur = i.guild_id;
  const moi = i.member.user.id;
  const t = await deezer(`/track/${id}`);
  const brouillon = await premier(env,
    "SELECT mot FROM brouillons WHERE serveur=? AND membre=?", serveur, moi);
  const manche = mode === "secret"
    ? await mancheEnCours(env, serveur)
    : await premier(env,
      "INSERT INTO manches (serveur, theme, revelee) VALUES (?,NULL,1) RETURNING *", serveur);
  await executer(env,
    `INSERT INTO chansons (manche, serveur, membre, deezer, titre, artiste, pochette, mot)
     VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(manche, membre) DO UPDATE SET
       deezer=excluded.deezer, titre=excluded.titre, artiste=excluded.artiste,
       pochette=excluded.pochette, mot=excluded.mot`,
    manche.id, serveur, moi, String(t.id), t.title, t.artist.name,
    t.album?.cover_medium || "", brouillon?.mot || "");

  if (mode === "direct") {
    try {
      await publier(env, manche, i.channel_id);
    } catch (e) {
      await executer(env, "DELETE FROM chansons WHERE manche=?", manche.id);
      throw e;
    }
    return [texte("C'est envoyé 💿")];
  }

  // La révélation ne part qu'une fois, même si vous choisissez en même temps
  const revelee = await premier(env,
    `UPDATE manches SET revelee=1 WHERE id=? AND revelee=0
     AND (SELECT COUNT(*) FROM chansons WHERE manche=manches.id) >= 2 RETURNING *`, manche.id);
  if (revelee) {
    try {
      await publier(env, revelee, i.channel_id);
    } catch (e) {
      await executer(env, "UPDATE manches SET revelee=0 WHERE id=?", manche.id);
      throw e;
    }
  }
  await actualiserPlatine(env, serveur, origine);
  return [texte(revelee
    ? "Vous avez choisi tous les deux, regarde juste en dessous de la platine 🎉"
    : "C'est noté, je garde le secret 🤫 Tu peux encore changer tant que l'autre n'a pas choisi.")];
}

function lireChamps(data) {
  return Object.fromEntries((data.components || []).filter((c) => c.component)
    .map(({ component: c }) => [c.custom_id, (c.value || "").trim()]));
}

/** Garde seulement une vraie adresse Deezer, sinon null. */
export function lirePlaylist(saisie) {
  try {
    const url = new URL(saisie);
    const ok = url.protocol === "https:" && /(^|\.)deezer\.com$/.test(url.hostname);
    return ok && url.href.length <= 500 ? url.href : null;
  } catch {
    return null;
  }
}

async function repondre(i, env, ctx, origine) {
  if (i.type === 1) return json({ type: 1 });
  if (!i.guild_id) return dire("Je marche seulement sur un serveur.");
  const moi = i.member.user.id;
  const actualiser = () => ctx.waitUntil(
    actualiserPlatine(env, i.guild_id, origine).catch((e) => console.error(e)));
  /** Répond tout de suite à Discord, puis écrit le résultat quand le travail est fini. */
  const ensuite = (travail, reponse = json({ type: 5, data: { flags: PRIVE } })) => {
    ctx.waitUntil(travail().catch((e) => [texte(expliquer(e))]).then((contenu) =>
      discord(env, "PATCH", `/webhooks/${i.application_id}/${i.token}/messages/@original`,
        carte(...contenu))).catch((e) => console.error(e)));
    return reponse;
  };

  if (i.type === 2) return ensuite(() => installer(env, i, origine));

  const [action, cible, suite] = i.data.custom_id.split(":");
  const champs = i.type === 5 ? lireChamps(i.data) : {};

  switch (action) {
    case "chercher":
      if (i.type === 3) {
        return formulaire(`chercher:${cible}`,
          cible === "secret" ? "Ta chanson secrète" : "Te faire écouter un truc",
          champ("titre", "Titre ou artiste", { max_length: 100, placeholder: "Ex : Balti Ya Lili" }),
          champ("mot", "Un petit mot avec (facultatif)", {
            style: 2, required: false, max_length: 200, placeholder: "Pourquoi cette chanson ?",
          }));
      }
      if (!champs.titre) return dire("Il me faut un titre ou un artiste.");
      return ensuite(() => chercher(env, i, cible, champs));

    case "choix": {
      const id = i.data.values[0];
      if (!/^\d+$/.test(id)) return dire("Je ne connais pas cette chanson.");
      return ensuite(() => choisir(env, i, cible, id, origine),
        remplacer(carte(texte("Je prépare la chanson…"))));
    }

    case "theme": {
      const manche = await mancheEnCours(env, i.guild_id);
      // Ne change rien si quelqu'un a déjà choisi pour ce thème
      const { meta } = await executer(env,
        `UPDATE manches SET revelee=1 WHERE id=?
         AND NOT EXISTS (SELECT 1 FROM chansons WHERE manche=manches.id)`, manche.id);
      if (!meta.changes) return dire("L'un de vous a déjà choisi sa chanson, on garde ce thème 😉");
      return remplacer(await cartePlatine(env, i.guild_id, origine));
    }

    case "inventer": {
      if (i.type === 3) {
        return formulaire("inventer", "Inventer un thème",
          champ("theme", "Ton thème", {
            max_length: 120, placeholder: "Ex : une chanson pour notre premier couscous",
          }));
      }
      if (!champs.theme) return dire("Il me faut un thème.");
      const manche = await mancheEnCours(env, i.guild_id);
      const { meta } = await executer(env,
        `UPDATE manches SET theme=? WHERE id=? AND revelee=0
         AND NOT EXISTS (SELECT 1 FROM chansons WHERE manche=manches.id)`,
        `${PERSO}${moi}:${champs.theme}`, manche.id);
      if (!meta.changes) {
        return dire("L'un de vous a déjà choisi sa chanson. Garde ton idée pour le prochain thème 😉");
      }
      return remplacer(await cartePlatine(env, i.guild_id, origine));
    }

    case "note": {
      const c = await premier(env, "SELECT * FROM chansons WHERE id=? AND serveur=?",
        Number(cible), i.guild_id);
      if (!c) return dire("Je ne retrouve plus cette chanson.");
      if (c.membre === moi) return dire("C'est ta chanson, c'est à l'autre de donner son avis 😄");
      if (!NOTES[suite]) return dire("Je ne connais pas ce bouton.");
      await executer(env, "UPDATE chansons SET note=? WHERE id=?", Number(suite), c.id);
      actualiser();
      return remplacer(await carteManche(env,
        await premier(env, "SELECT * FROM manches WHERE id=?", c.manche)));
    }

    case "playlist": {
      const contenu = await pagePlaylist(env, i.guild_id, cible);
      return suite ? remplacer(carte(...contenu)) : enPrive(...contenu);
    }

    case "ajoutees":
      await env.DB.batch(i.data.values.map((id) => env.DB.prepare(
        "UPDATE chansons SET sur_deezer=1 WHERE id=? AND serveur=?").bind(Number(id), i.guild_id)));
      return remplacer(carte(...await pagePlaylist(env, i.guild_id, cible)));

    case "lien": {
      if (i.type === 3) {
        const p = await premier(env, "SELECT playlist FROM platines WHERE serveur=?", i.guild_id);
        return formulaire("lien", "Votre playlist Deezer",
          champ("lien", "Lien de partage de la playlist", {
            max_length: 500, placeholder: "https://link.deezer.com/…", value: p?.playlist || "",
          }));
      }
      const playlist = lirePlaylist(champs.lien || "");
      if (!playlist) return dire("Il me faut un lien Deezer, qui commence par https://");
      await executer(env, "UPDATE platines SET playlist=? WHERE serveur=?", playlist, i.guild_id);
      actualiser();
      return dire("C'est enregistré, un bouton **Écouter** est apparu sous la platine 🎧");
    }
  }
  return dire("Je ne connais pas ce bouton.");
}

// ------------------------------------------------------------ Sécurité

const octets = (hex) => new Uint8Array((hex.match(/../g) || []).map((o) => parseInt(o, 16)));
let clePublique;

/** Vérifie que la requête vient bien de Discord. */
async function vientDeDiscord(requete, corps, env) {
  const signature = requete.headers.get("X-Signature-Ed25519");
  const date = requete.headers.get("X-Signature-Timestamp");
  if (!signature || !date) return false;
  if (!clePublique) {
    const reglage = await premier(env, "SELECT valeur FROM reglages WHERE cle='cle_publique'");
    if (!reglage) return false;
    clePublique = await crypto.subtle.importKey(
      "raw", octets(reglage.valeur), { name: "Ed25519" }, false, ["verify"]);
  }
  try {
    return await crypto.subtle.verify({ name: "Ed25519" }, clePublique, octets(signature),
      new TextEncoder().encode(date + corps));
  } catch {
    return false;
  }
}

// ------------------------------------------------------------ Page d'installation

const html = (contenu, status = 200) => new Response(`<!doctype html><html lang="fr">
<meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Bot musique</title>
<style>body{font:18px/1.6 system-ui;max-width:34rem;margin:8vh auto;padding:0 1.2rem;background:#1f1846;color:#f6efff}
img{width:100%;border-radius:18px}button,.lien{display:inline-block;font:inherit;font-weight:600;background:#ffd93d;color:#1f1846;border:0;border-radius:12px;padding:.6rem 1.2rem;cursor:pointer;text-decoration:none}</style>
<img src="/platine.png" alt=""><h1>Nos chansons</h1>${contenu}</html>`,
{ status, headers: { "Content-Type": "text/html; charset=utf-8" } });

async function activer(env, origine) {
  let appli;
  try {
    appli = await discord(env, "GET", "/applications/@me");
  } catch (e) {
    console.error(e);
    return html(e.statut === 401
      ? "<p>Discord refuse le token. Refais <b>Reset Token</b> et remplace le secret <code>DISCORD_TOKEN</code>.</p>"
      : "<p>Discord ne répond pas pour le moment. Réessaie dans une minute.</p>", 502);
  }
  await executer(env, "INSERT OR REPLACE INTO reglages VALUES ('cle_publique', ?)", appli.verify_key);
  clePublique = undefined;
  try {
    await discord(env, "PUT", `/applications/${appli.id}/commands`, [{
      name: "musique", description: "Installe votre platine dans ce salon",
      default_member_permissions: "32", contexts: [0],
    }]);
    await discord(env, "PATCH", "/applications/@me", {
      interactions_endpoint_url: `${origine}/interactions`,
    });
  } catch (e) {
    console.error(e);
    return html("<p>Discord n'a pas accepté l'adresse du bot. Attends une minute puis réessaie.</p>", 502);
  }
  const lien = `https://discord.com/oauth2/authorize?client_id=${appli.id}` +
    `&permissions=${PERMISSIONS}&scope=bot+applications.commands`;
  return html(`<p>✅ Le bot musique est activé.</p><p><a class="lien" href="${lien}">Ajouter à mon serveur</a></p>
<p>Ensuite, tape <code>/musique</code> dans le salon de vos chansons.</p>`);
}

export default {
  async fetch(requete, env, ctx) {
    const { pathname, origin } = new URL(requete.url);

    if (pathname === "/platine.png") {
      return new Response(platine, {
        headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" },
      });
    }

    if (pathname === "/interactions" && requete.method === "POST") {
      await preparerTables(env);
      const corps = await requete.text();
      if (!(await vientDeDiscord(requete, corps, env))) {
        return new Response("Signature invalide", { status: 401 });
      }
      try {
        return await repondre(JSON.parse(corps), env, ctx, origin);
      } catch (e) {
        return dire(expliquer(e));
      }
    }

    if (pathname !== "/") return new Response("Introuvable", { status: 404 });
    if (!env.DB) return html("<p>La base de données manque. Relance le déploiement sur Cloudflare.</p>", 500);
    if (!env.DISCORD_TOKEN) {
      return html("<p>Il manque le secret <b>DISCORD_TOKEN</b> sur Cloudflare. Ajoute-le, puis recharge cette page.</p>");
    }
    if (requete.method === "POST") {
      await preparerTables(env);
      return activer(env, origin);
    }
    return html('<p>Tout est prêt.</p><form method="post"><button>Activer le bot</button></form>');
  },
};
