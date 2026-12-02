/* Original teaching text and practice. Page references follow the supplied exam guide. */
globalThis.CLARO_DATA = (() => {
  const topics = [
    {id:'past', name:'Preterite vs. imperfect', chapter:'Chapter 2', pages:'p. 76', icon:'◷', blurb:'Completed events, past habits, and background descriptions.', priority:true},
    {id:'ser', name:'Ser vs. estar', chapter:'Chapter 2', pages:'p. 88', icon:'⇄', blurb:'Identity, location, condition, and adjective meanings.', priority:true},
    {id:'preterite', name:'Preterite forms', chapter:'Chapter 1', pages:'pp. 17, 19, 31, 33', icon:'✓', blurb:'Regular endings, irregulars, spelling changes.'},
    {id:'participle', name:'Estar + participle', chapter:'Chapter 2', pages:'p. 79', icon:'◇', blurb:'Past participles and gender and number agreement.'},
    {id:'meaning', name:'Verbs that change meaning', chapter:'Chapter 2', pages:'p. 90', icon:'≋', blurb:'Sabía or supe? Conocía or conocí?'},
    {id:'irregular', name:'Present irregular verbs', chapter:'PE', pages:'p. 3', icon:'✳', blurb:'Irregular yo forms and other present-tense irregulars.'},
    {id:'stem', name:'Present stem changers', chapter:'PE', pages:'p. 5', icon:'↔', blurb:'Present-tense stem changes and verb endings.'},
    {id:'reflexive', name:'Reflexive verbs', chapter:'PE', pages:'p. 7', icon:'◎', blurb:'Reflexive pronouns and verb forms.'},
    {id:'possessive', name:'Possessive adjectives', chapter:'PE', pages:'p. 12', icon:'⌑', blurb:'Possessive forms and agreement with the noun.'},
    {id:'vocab', name:'Semester vocabulary', chapter:'PE · 1 · 2', pages:'Chapter vocabulary', icon:'Aa', blurb:'Daily life, adventures, competition, and art.'}
  ];
  const lessons = {
    past: {
      idea:'Choose the viewpoint, not just the time word.',
      intro:'Both tenses talk about the past. The preterite presents an event as a whole. The imperfect lets us look inside an ongoing situation, describe the background, or talk about a habit.',
      rules:[['Preterite: the story moves','A completed event, a sequence, a beginning, or an ending. A long event can still be preterite if you treat it as a completed whole.'],['Imperfect: the scene unfolds','What was happening, what someone used to do, and background details such as age, weather, feelings, and time.'],['Two actions together','Use imperfect for an action already in progress and preterite for the event that interrupts it. Two simultaneous ongoing actions can both be imperfect.']],
      examples:[['Pintaba cuando se apagó la luz.','I was painting when the light went out. Pintaba sets the ongoing scene; se apagó is the event.'],['De niño, visitaba ese museo cada verano.','A past habit: I used to visit that museum each summer.'],['Ayer trabajé en mi cuadro durante cinco horas.','A completed five-hour block: duration does not force the imperfect.'],['Eran las ocho y llovía cuando llegamos.','Time and weather set the scene. Arrival moves the story.']],
      trap:'Ayer, siempre, cuando, and mientras are clues, not automatic tense switches. Ask what the speaker means. In some contexts both tenses are possible with different viewpoints.',
      table:{heads:['Person','-ar imperfect','-er / -ir imperfect'],rows:[['yo','-aba','-ía'],['tú','-abas','-ías'],['él / ella / usted','-aba','-ía'],['nosotros','-ábamos','-íamos'],['vosotros','-abais','-íais'],['ellos / ustedes','-aban','-ían']]},
      extra:'Only three verbs have irregular imperfect paradigms: ser (era, eras, era, éramos, erais, eran), ir (iba, ibas, iba, íbamos, ibais, iban), and ver (veía, veías, veía, veíamos, veíais, veían).'
    },
    ser: {
      idea:'Ask what you are saying about the subject.',
      intro:'Use ser to identify or characterize; use estar to locate people and things or describe their condition. Permanent versus temporary is an unreliable shortcut.',
      rules:[['Ser: identity and characterization','Who someone is, origin, occupation, material, ownership, dates, and clock time. Also where or when an event takes place.'],['Estar: location and condition','Where a person or thing is, how someone feels, a resulting state, and progressive forms such as está pintando.'],['Meaning can change','Es listo means clever; está listo means ready. Es aburrido means boring; está aburrido means bored. Decide the intended meaning first.']],
      examples:[['El concierto es en el parque.','Event location uses ser.'],['El escenario está en el parque.','The location of a physical thing uses estar.'],['La escultora es chilena y está emocionada.','Origin uses ser; current emotion uses estar.'],['El mural es de nuestra clase.','Ownership uses ser.']],
      trap:'A location is not always estar: events use ser. A lasting condition can use estar. These choices are about meaning, not a stopwatch.',
      table:{heads:['Person','Ser · present','Estar · present'],rows:[['yo','soy','estoy'],['tú','eres','estás'],['él / ella / usted','es','está'],['nosotros','somos','estamos'],['vosotros','sois','estáis'],['ellos / ustedes','son','están']]},
      extra:'In the past, make two decisions: first ser or estar, then preterite or imperfect. Era artista describes background; estuvo enfermo tres días presents a bounded condition. Both verbs can appear in either past tense.'
    },
    preterite: {
      idea:'Know the pattern, then notice the exception.',
      intro:'Your guide covers the regular preterite, ir/ser, spelling changes, irregular stems, and special changes in -ir and vowel-stem verbs.',
      rules:[['Regular forms · pp. 17–19','-ar: é, aste, ó, amos, asteis, aron. -er/-ir: í, iste, ió, imos, isteis, ieron. Dar and ver have no written accents: di, diste, dio…; vi, viste, vio…'],['Spelling and shared forms · p. 19','Yo only: buscar → busqué, llegar → llegué, empezar → empecé. Ir and ser share fui, fuiste, fue, fuimos, fuisteis, fueron; context tells you which verb.'],['Irregular stems · p. 31','Use -e, -iste, -o, -imos, -isteis, -ieron, without written accents. Stems include tuv-, estuv-, anduv-, pud-, pus-, sup-, vin-, quis-, hic-. Hacer has hizo in third-person singular. J-stems use -eron: dijeron, trajeron.'],['Other changes · p. 33','In stem-changing -ir verbs, only third persons change: dormir → durmió/durmieron; pedir → pidió/pidieron. Leer, creer, oír, caer use y in third persons: leyó, leyeron; oyó, oyeron. -uir verbs also have y there: construyó, construyeron.']],
      examples:[['Yo busqué la entrada y ellos trajeron las pinturas.','Busqué preserves the hard c sound. Trajeron uses the j-stem ending -eron.'],['Ella durmió, pero nosotros dormimos.','The preterite o → u change applies only to the third-person forms.'],['Leí el poema; mis amigos lo leyeron después.','Leí has an accent. Leyeron uses y.'],['La visita fue interesante; después fuimos al taller.','First ser (was), then ir (went).']],
      trap:'Do not copy present-tense stem changes into the preterite: pienso becomes pensé, and duermo becomes dormí in the yo form.',
      table:{heads:['Infinitive','Yo','Él / ella','Ellos'],rows:[['tener','tuve','tuvo','tuvieron'],['estar','estuve','estuvo','estuvieron'],['hacer','hice','hizo','hicieron'],['decir','dije','dijo','dijeron'],['traer','traje','trajo','trajeron'],['venir','vine','vino','vinieron'],['poder','pude','pudo','pudieron'],['poner','puse','puso','pusieron'],['saber','supe','supo','supieron'],['andar','anduve','anduvo','anduvieron']]},
      extra:'Accents matter: hablo = I speak; habló = he/she spoke. Practicing written answers builds the skill you will need for the written exam.'
    },
    participle:{
      idea:'Describe the state left by an action.',
      intro:'Combine a form of estar with a past participle. The participle acts like an adjective, so it agrees with the noun in gender and number.',
      rules:[['Make the participle','Regular -ar verbs use -ado; -er/-ir verbs use -ido. Pintar → pintado; vender → vendido.'],['Match the noun','La puerta está cerrada. Los libros están cerrados. Match both estar and the participle to the subject.'],['Memorize irregulars','abrir → abierto; escribir → escrito; hacer → hecho; poner → puesto; romper → roto; ver → visto; volver → vuelto; decir → dicho; morir → muerto; resolver → resuelto.']],
      examples:[['Las invitaciones están escritas.','Invitaciones is feminine plural: están + escritas.'],['El taller está abierto.','A resulting state: the workshop is open.'],['Cuando llegué, las sillas estaban colocadas.','Past background: the chairs were already positioned.']],
      trap:'Do not confuse está pintando (is painting, action in progress) with está pintado (is painted, resulting state).',
      table:{heads:['Subject','Estar','Participle'],rows:[['el cuadro','está','terminado'],['la obra','está','terminada'],['los cuadros','están','terminados'],['las obras','están','terminadas']]}, extra:'For a vowel before -ido, some participles need an accent: leído, oído, caído, creído. Compare construido, which has no written accent.'
    },
    meaning:{
      idea:'A state becomes an event.',
      intro:'These common English translations help you interpret the contrast your book teaches. Context still matters: changing tense does not mechanically replace a dictionary definition.',
      rules:[['Saber and conocer','Sabía describes already knowing; supe often marks finding out. Conocía describes familiarity; conocí can mean meeting for the first time.'],['Querer and no querer','Quería describes wanting. Quise can emphasize an attempt or a particular intention. No quise often expresses a refusal; no quería describes not wanting.'],['Poder','Podía describes ability or possibility. Pude often means managed to in a completed situation. No pude describes failure or inability in that situation.']],
      examples:[['Ya sabía el nombre, pero ayer supe la fecha.','I already knew the name, but yesterday I found out the date.'],['Conocía su obra antes de que nos presentaran.','I was familiar with the work; conocía describes existing familiarity.'],['Me invitaron, pero no quise participar.','The invitation was followed by a refusal.'],['Después de intentarlo, pude abrir la puerta.','A successful completed attempt.']],
      trap:'Quise does not always mean tried, and podía does not say whether the action actually happened. Read the whole context.',
      table:{heads:['Verb','Imperfect often means…','Preterite often means…'],rows:[['saber','knew','found out'],['conocer','knew / was familiar with','met'],['querer','wanted','tried / wanted on an occasion'],['no querer','did not want','refused'],['poder','could / had the ability','managed to']]},extra:'These are meaning contrasts, not new conjugation rules. Sup- and pud- still take the irregular preterite endings.'
    },
    irregular:{
      idea:'Start with the subject. Recall the irregular form.',
      intro:'Several common present-tense verbs have a special yo form. Others have changes throughout the paradigm. Learn them in short sentences rather than as isolated labels.',
      rules:[['Yo forms','hago, pongo, salgo, traigo, caigo, conozco, doy, sé, veo. Similar -zco forms include ofrezco, obedezco, and parezco.'],['More than just yo','Tener: tengo, tienes, tiene, tenemos, tenéis, tienen. Venir: vengo, vienes, viene, venimos, venís, vienen.'],['Keep the accents','Sé (I know) differs from se. Oímos and oís keep their accent marks. Estás, está, estáis, and están also need accents.']],
      examples:[['Yo conozco el museo, pero no sé su horario.','Conocer: familiarity with a place. Saber: knowledge of a fact.'],['Yo traigo los pinceles y tú pones la mesa.','The -go in traigo is a yo-form irregularity.']],
      trap:'Do not carry the irregular yo stem into every person: hago, but hacemos; pongo, but ponemos.',
      table:{heads:['Person','Ir','Decir','Oír'],rows:[['yo','voy','digo','oigo'],['tú','vas','dices','oyes'],['él / ella','va','dice','oye'],['nosotros','vamos','decimos','oímos'],['vosotros','vais','decís','oís'],['ellos','van','dicen','oyen']]},extra:'The ser/estar lesson contains their full present-tense charts. The present-irregular drill also includes those verbs.'
    },
    stem:{
      idea:'Change the stressed stem; keep the person ending.',
      intro:'Present-tense stem changers generally change in every person except nosotros and vosotros. These patterns are separate from the preterite changes.',
      rules:[['e → ie','pensar → pienso; querer → quiero; preferir → prefiero; empezar → empiezo.'],['o → ue and u → ue','dormir → duermo; volver → vuelvo; poder → puedo. Jugar changes u → ue: juego.'],['e → i','pedir → pido; servir → sirvo; repetir → repito. Seguir also changes spelling in yo: sigo.']],
      examples:[['Tú prefieres pintar; nosotros preferimos bailar.','Preferir changes in tú, but not nosotros.'],['Ellos juegan y nosotros jugamos.','The change belongs to the stressed stem.']],
      trap:'A stem change does not replace the conjugation ending. Pedir is still an -ir verb: pides, pide, pedimos.',
      table:{heads:['Person','Pensar','Dormir','Pedir'],rows:[['yo','pienso','duermo','pido'],['tú','piensas','duermes','pides'],['él / ella','piensa','duerme','pide'],['nosotros','pensamos','dormimos','pedimos'],['vosotros','pensáis','dormís','pedís'],['ellos','piensan','duermen','piden']]},extra:'Use the infinitive plus the subject as your cue. Do not guess the tense from a stem-changing verb alone.'
    },
    reflexive:{
      idea:'The pronoun and the verb point to the same person.',
      intro:'With reflexive verbs, the subject does the action to or for themself. Daily routines give you lots of useful practice.',
      rules:[['Match the pronoun','yo → me; tú → te; él/ella/usted → se; nosotros → nos; vosotros → os; ellos/ustedes → se.'],['Conjugate the verb too','Me levanto, te levantas, se levanta. Stem changes still apply: me despierto, nos despertamos.'],['With an infinitive','Put the pronoun before the conjugated verb or attach it to the infinitive: me voy a duchar / voy a ducharme. Both are valid.']],
      examples:[['Nos vestimos antes de salir.','The subject is nosotros, so the pronoun is nos.'],['Ella se lava las manos.','Use the article las with body parts when the reflexive pronoun makes the owner clear.']],
      trap:'Se is not a universal reflexive pronoun. Yo se levanto mixes two different subjects.',
      table:{heads:['Person','Levantarse','Acostarse'],rows:[['yo','me levanto','me acuesto'],['tú','te levantas','te acuestas'],['él / ella','se levanta','se acuesta'],['nosotros','nos levantamos','nos acostamos'],['vosotros','os levantáis','os acostáis'],['ellos','se levantan','se acuestan']]},extra:'Compare lavo el coche (I wash the car) with me lavo (I wash myself). The pronoun changes who receives the action.'
    },
    possessive:{
      idea:'Agree with the thing owned, not the owner.',
      intro:'Choose the possessive from the owner. Then match its number—and where applicable, gender—to the noun that follows.',
      rules:[['Mi, tu, su','mi libro / mis libros; tu obra / tus obras; su pincel / sus pinceles. These forms change for number, not gender.'],['Nuestro and vuestro','nuestro cuadro, nuestra pintura, nuestros cuadros, nuestras pinturas. Vuestro works the same way.'],['Clarify su when needed','Su can mean his, her, its, your (formal), or their. El libro de Ana makes the owner explicit.']],
      examples:[['Nuestra profesora tiene nuestros exámenes.','Profesora is feminine singular; exámenes is masculine plural.'],['Los artistas traen su material.','Many owners can still have a singular noun: material.']],
      trap:'The number of owners does not determine su versus sus. Look at the noun after the possessive.',
      table:{heads:['Owner','One thing','More than one thing'],rows:[['yo','mi','mis'],['tú','tu','tus'],['él / ella / usted','su','sus'],['nosotros','nuestro / nuestra','nuestros / nuestras'],['vosotros','vuestro / vuestra','vuestros / vuestras'],['ellos / ustedes','su','sus']]},extra:'Possessive tu has no accent. Subject pronoun tú does: Tú tienes tu cuaderno.'
    }
  };
  const questions=[];
  const add=(topic,prompt,answer,wrong,why,hint,extra={})=>questions.push({id:`${topic}-${questions.filter(q=>q.topic===topic).length+1}`,topic,prompt,answer,choices:[answer,...wrong],why,hint,...extra});
  const past=[
    ['De pequeña, yo ___ al parque cada domingo. (ir)','iba','fui','A repeated childhood habit uses the imperfect.','Habit or single completed event?'],
    ['Ayer entré en el taller, ___ un pincel y empecé a pintar. (tomar)','tomé','tomaba','Tomé belongs to a sequence of completed events.','Does this move the story forward?'],
    ['Yo ___ un retrato cuando de repente sonó la alarma. (pintar)','pintaba','pinté','Painting was already in progress when the alarm sounded.','Find the ongoing action.'],
    ['Mientras mirábamos el cuadro, el guía ___ su historia. (explicar; ongoing action)','explicaba','explicó','Two simultaneous ongoing actions are described with the imperfect.','The prompt asks for an action in progress.'],
    ['___ las nueve cuando empezó el concierto. (ser; background time)','Eran','Fueron','Clock time in the background of the story uses eran.','Are you setting the scene?'],
    ['Mi hermana ___ ocho años cuando aprendió a dibujar. (tener)','tenía','tuvo','Age describes the background situation.','A background detail about age.'],
    ['Al final de la carrera, la ganadora ___ su medalla y saludó al público. (recibir)','recibió','recibía','Receiving the medal is a completed event in a sequence.','What happened next?'],
    ['Desde la ventana vimos que ___; las gotas caían sobre el patio. (llover; background)','llovía','llovió','The imperfect describes weather as the ongoing scene.','Describe the scene outside.'],
    ['El sábado pasado ___ durante seis horas y terminé el proyecto. (trabajar, yo)','trabajé','trabajaba','A completed six-hour period uses the preterite. Long duration does not force imperfect.','Is the whole period presented as complete?'],
    ['Antes, mis primos ___ en el conjunto de la escuela todos los viernes. (tocar)','tocaban','tocaron','This describes a recurring past activity.','A repeated routine.'],
    ['Yo leía cuando alguien ___ a la puerta de repente. (llamar)','llamó','llamaba','The knock interrupts an ongoing action.','Which event interrupts?'],
    ['En aquella época, el bosque ___ muy tranquilo. (ser; description)','era','fue','The imperfect describes what the place was like.','Background description.'],
    ['De pronto, el corredor ___ el equilibrio y cayó. (perder)','perdió','perdía','This is a sudden completed event followed by another.','A new event in the story.'],
    ['Cuando éramos niños, nosotros ___ esculturas de barro cada verano. (hacer)','hacíamos','hicimos','A recurring childhood activity takes the imperfect.','What did we use to do?'],
    ['El museo ___ a las diez; después entraron los visitantes. (abrir; event)','abrió','abría','The opening is a completed event in the sequence.','An event followed by another.'],
    ['Describe what was in progress: A esa hora, yo ___ para el examen. (estudiar)','estudiaba','estudié','The requested viewpoint is inside an ongoing action.','Was studying, not a completed study session.'],
    ['Durante nuestra infancia, mi amiga y yo ___ muchos libros de arte. (leer; habit)','leíamos','leímos','A general past habit uses the imperfect.','Focus on the habitual meaning requested.'],
    ['Finalmente, nosotros ___ la montaña y descansamos. (subir)','subimos','subíamos','A completed ascent advances the story.','Completion followed by the next action.']
  ]; past.forEach(([p,a,w,y,h])=>add('past',p,a,[w],y,h));
  [
    ['La pintora ___ de Perú.','es','está','Origin uses ser.','Where is she from?'],
    ['Ahora las esculturas ___ en el museo.','están','son','The location of physical objects uses estar.','A thing or an event?'],
    ['La entrega de premios ___ en el gimnasio mañana.','es','está','An event takes place somewhere: use ser.','An awards ceremony is an event.'],
    ['Después del entrenamiento, nosotros ___ agotados.','estamos','somos','A physical condition uses estar.','How do we feel?'],
    ['Mi primo trabaja como escultor: ___ escultor.','es','está','A profession identifies someone: use ser.','What does he do?'],
    ['Ese pincel ___ de nuestra profesora.','es','está','Ownership uses ser + de.','Who owns it?'],
    ['No quiero escuchar esta canción porque ___ aburrida. (boring)','es','está','Ser + aburrido characterizes something as boring.','Boring or bored?'],
    ['No tengo nada que hacer y ___ aburrida. (yo; bored)','estoy','soy','Estar + aburrido describes feeling bored.','A feeling.'],
    ['Ya tengo la mochila; ___ listo para salir. (yo)','estoy','soy','Estar listo means ready.','Prepared to leave.'],
    ['Mi hermano aprende todo rápidamente: ___ muy listo. (clever)','es','está','Ser listo means clever.','A characteristic.'],
    ['Hoy ___ el primero de diciembre.','es','está','Calendar dates use ser.','Identify the date.'],
    ['___ las tres y media.','Son','Están','Clock time uses ser, with son for plural hours.','Telling time.'],
    ['El público ___ escuchando la melodía.','está','es','Estar + gerund forms the progressive. Público is singular.','An action in progress.'],
    ['Las mesas ___ de madera.','son','están','Material uses ser + de.','What are they made of?'],
    ['El teatro ___ al lado de la biblioteca.','está','es','A theater building is a physical location, so use estar.','Building or performance?'],
    ['La función de teatro ___ a las ocho.','es','está','The scheduled time of an event uses ser.','When does the event take place?'],
    ['Ahora ___ nervioso por el examen. (yo)','estoy','soy','A current emotional state uses estar.','How am I feeling now?'],
    ['Nosotros ___ estudiantes de español.','somos','estamos','Identity uses ser.','Who are we?']
  ].forEach(([p,a,w,y,h])=>add('ser',p,a,[w],y,h));
  [
    ['Las ventanas están ___. (abrir)','abiertas',['abiertos','abridas'],'Abrir has the irregular participle abierto; ventanas requires feminine plural.'],
    ['La carta está ___. (escribir)','escrita',['escrito','escribida'],'Escribir → escrito; carta makes it escrita.'],
    ['Los vasos están ___. (romper)','rotos',['rompidos','rotas'],'Romper → roto; vasos is masculine plural.'],
    ['La mesa está ___. (poner)','puesta',['ponida','puesto'],'Poner → puesto, agreeing with feminine singular mesa.'],
    ['Las obras están ___. (terminar)','terminadas',['terminados','terminando'],'Regular -ar participle: terminado. Obras is feminine plural.'],
    ['Los dibujos ya ___ hechos.','están',['son','está'],'Use estar for the resulting state; dibujos requires están.'],
    ['Cuando llegué, la puerta ___ cerrada. (background state)','estaba',['era','estaban'],'A background state uses imperfect estar. Puerta is singular.'],
    ['Los problemas están ___. (resolver)','resueltos',['resolvidos','resueltas'],'Resolver → resuelto; problemas is masculine plural despite ending in -a.'],
    ['Ahora la artista está ___. (painting, in progress)','pintando',['pintada','pintado'],'Pintando is the gerund for an action in progress, not the participle.'],
    ['La pared ya está ___. (pintar; finished state)','pintada',['pintando','pintado'],'A resulting state takes the participle, with feminine singular agreement.']
  ].forEach(([p,a,w,y])=>add('participle',p,a,w,y,'Check state versus action, then gender and number.'));
  [
    ['Anoche supe la noticia. Here, supe means…','I found out',['I already knew','I used to know'],'The preterite marks acquiring the knowledge.'],
    ['Ya sabía la respuesta. Here, sabía means…','I already knew',['I found out','I refused to know'],'The imperfect describes existing knowledge.'],
    ['Ayer conocí al escultor por primera vez. Conocí means…','I met',['I used to know','I found out'],'Conocer in this preterite context marks a first meeting.'],
    ['Conocía bien ese museo. Conocía means…','I was familiar with',['I met for the first time','I succeeded'],'The imperfect describes existing familiarity.'],
    ['Me pidieron cantar, pero no quise. No quise means…','I refused',['I was unable','I did not know'],'The specific request is met with a refusal.'],
    ['De niña, quería ser artista. Quería means…','I wanted',['I succeeded','I found out'],'The imperfect describes an ongoing wish.'],
    ['Tras varios intentos, pude abrir la caja. Pude means…','I managed to',['I used to be able to','I wanted to'],'The completed attempt succeeded.'],
    ['Cuando era joven, podía correr diez kilómetros. Podía means…','I was able to',['I managed to on one occasion','I refused to'],'The imperfect describes general ability.'],
    ['Intenté entrar, pero no pude. No pude means…','I could not on that occasion',['I refused','I did not want to'],'No pude reports inability or failure, not unwillingness.'],
    ['Quise convencerlo, pero no me escuchó. In this context, quise means…','I tried to',['I already knew how to','I succeeded in'],'Quise highlights the particular attempt; it does not guarantee success.']
  ].forEach(([p,a,w,y])=>add('meaning',p,a,w,y,'Was this an existing state, a discovery, an attempt, or a refusal?',{choiceOnly:true}));
  [
    ['___ pinturas son hermosas. (our)','Nuestras',['Nuestros','Nuestra'],'Pinturas is feminine plural.'],
    ['Marta y Luis traen ___ mochila compartida. (their)','su',['sus','nuestras'],'The possessed noun mochila is singular even though there are two owners.'],
    ['Yo necesito ___ pinceles. (my)','mis',['mi','mío'],'Pinceles is plural, so use mis.'],
    ['¿Dónde está ___ cuaderno? (your; tú)','tu',['tus','tú'],'Cuaderno is singular. Possessive tu has no written accent.'],
    ['___ profesor es muy paciente. (our)','Nuestro',['Nuestra','Nuestros'],'Profesor is masculine singular.'],
    ['Ana busca ___ entradas. (her)','sus',['su','suya'],'Entradas is plural.'],
    ['___ amigas estudian conmigo. (my)','Mis',['Mi','Mías'],'Before a plural noun, use mis.'],
    ['___ casa está cerca. (our)','Nuestra',['Nuestro','Nuestras'],'Casa is feminine singular.']
  ].forEach(([p,a,w,y])=>add('possessive',p,a,w,y,'Look at the gender and number of the thing owned.'));
  [
    ['Yo ___ a las siete. (levantarse)','me levanto',['se levanto','me levanta'],'Yo needs me and the yo ending -o.'],
    ['Nosotros ___ antes de salir. (vestirse)','nos vestimos',['se vestimos','nos vistimos'],'Nosotros needs nos; present vestirse does not change its stem in nosotros.'],
    ['Tú ___ temprano. (acostarse)','te acuestas',['se acuestas','te acostas'],'Tú needs te; acostarse has o → ue in this present form.'],
    ['Ellas ___ las manos. (lavarse)','se lavan',['nos lavan','se lava'],'Ellas needs se and plural lavan.'],
    ['Yo voy a ___. (ducharse)','ducharme',['ducharse','me duchar'],'Attached to the infinitive, the pronoun still agrees with yo: ducharme.'],
    ['Marta ___ antes de las ocho. (despertarse)','se despierta',['te despierta','se desperta'],'Marta uses se, with e → ie in despierta.'],
    ['Nosotras ___ el pelo. (secarse)','nos secamos',['se secamos','nos secan'],'Nosotras needs nos and secamos.'],
    ['Tú ___ antes de la presentación. (arreglarse)','te arreglas',['me arreglas','te arregla'],'The pronoun and verb both match tú.']
  ].forEach(([p,a,w,y])=>add('reflexive',p,a,w,y,'Match both pronoun and verb to the subject.'));
  const persons=['yo','tú','ella','nosotros','vosotros','ellos'];
  const paradigms={
    irregular:{
      hacer:['hago','haces','hace','hacemos','hacéis','hacen'],poner:['pongo','pones','pone','ponemos','ponéis','ponen'],
      salir:['salgo','sales','sale','salimos','salís','salen'],traer:['traigo','traes','trae','traemos','traéis','traen'],
      saber:['sé','sabes','sabe','sabemos','sabéis','saben'],conocer:['conozco','conoces','conoce','conocemos','conocéis','conocen'],
      dar:['doy','das','da','damos','dais','dan'],ver:['veo','ves','ve','vemos','veis','ven'],
      caer:['caigo','caes','cae','caemos','caéis','caen'],oír:['oigo','oyes','oye','oímos','oís','oyen'],
      tener:['tengo','tienes','tiene','tenemos','tenéis','tienen'],venir:['vengo','vienes','viene','venimos','venís','vienen'],
      decir:['digo','dices','dice','decimos','decís','dicen'],ir:['voy','vas','va','vamos','vais','van'],
      ser:['soy','eres','es','somos','sois','son'],estar:['estoy','estás','está','estamos','estáis','están'],
      ofrecer:['ofrezco','ofreces','ofrece','ofrecemos','ofrecéis','ofrecen'],obedecer:['obedezco','obedeces','obedece','obedecemos','obedecéis','obedecen']
    },
    stem:{pensar:['pienso','piensas','piensa','pensamos','pensáis','piensan'],dormir:['duermo','duermes','duerme','dormimos','dormís','duermen'],pedir:['pido','pides','pide','pedimos','pedís','piden'],jugar:['juego','juegas','juega','jugamos','jugáis','juegan'],preferir:['prefiero','prefieres','prefiere','preferimos','preferís','prefieren'],volver:['vuelvo','vuelves','vuelve','volvemos','volvéis','vuelven'],servir:['sirvo','sirves','sirve','servimos','servís','sirven'],empezar:['empiezo','empiezas','empieza','empezamos','empezáis','empiezan'],seguir:['sigo','sigues','sigue','seguimos','seguís','siguen'],poder:['puedo','puedes','puede','podemos','podéis','pueden']},
    preterite:{hablar:['hablé','hablaste','habló','hablamos','hablasteis','hablaron'],comer:['comí','comiste','comió','comimos','comisteis','comieron'],vivir:['viví','viviste','vivió','vivimos','vivisteis','vivieron'],ir:['fui','fuiste','fue','fuimos','fuisteis','fueron'],ser:['fui','fuiste','fue','fuimos','fuisteis','fueron'],dar:['di','diste','dio','dimos','disteis','dieron'],ver:['vi','viste','vio','vimos','visteis','vieron'],buscar:['busqué','buscaste','buscó','buscamos','buscasteis','buscaron'],llegar:['llegué','llegaste','llegó','llegamos','llegasteis','llegaron'],empezar:['empecé','empezaste','empezó','empezamos','empezasteis','empezaron'],tener:['tuve','tuviste','tuvo','tuvimos','tuvisteis','tuvieron'],estar:['estuve','estuviste','estuvo','estuvimos','estuvisteis','estuvieron'],andar:['anduve','anduviste','anduvo','anduvimos','anduvisteis','anduvieron'],poder:['pude','pudiste','pudo','pudimos','pudisteis','pudieron'],poner:['puse','pusiste','puso','pusimos','pusisteis','pusieron'],saber:['supe','supiste','supo','supimos','supisteis','supieron'],venir:['vine','viniste','vino','vinimos','vinisteis','vinieron'],hacer:['hice','hiciste','hizo','hicimos','hicisteis','hicieron'],decir:['dije','dijiste','dijo','dijimos','dijisteis','dijeron'],traer:['traje','trajiste','trajo','trajimos','trajisteis','trajeron'],dormir:['dormí','dormiste','durmió','dormimos','dormisteis','durmieron'],pedir:['pedí','pediste','pidió','pedimos','pedisteis','pidieron'],leer:['leí','leíste','leyó','leímos','leísteis','leyeron'],oír:['oí','oíste','oyó','oímos','oísteis','oyeron'],creer:['creí','creíste','creyó','creímos','creísteis','creyeron'],caer:['caí','caíste','cayó','caímos','caísteis','cayeron'],construir:['construí','construiste','construyó','construimos','construisteis','construyeron'],querer:['quise','quisiste','quiso','quisimos','quisisteis','quisieron']}
  };
  Object.entries(paradigms).forEach(([topic,verbs])=>Object.entries(verbs).forEach(([verb,forms])=>forms.forEach((answer,i)=>{
    const tense=topic==='preterite'?'preterite':'present';
    const rule=topic==='stem'?'In the present, nosotros and vosotros keep the original stem; the other forms generally change.':topic==='preterite'?'Check the preterite chart for this verb. Keep the subject ending and any required accent.':'Recall the present form for this subject; a special yo form does not apply to every subject.';
    add(topic,`${verb} · ${persons[i]} · ${tense}`,answer,forms.filter(f=>f!==answer).slice(0,3),`${persons[i]} ${answer}. ${rule}`,`Tense: ${tense}. Subject: ${persons[i]}.`,{vosotros:i===4,conjugation:true,verb,forms});
  })));
  const vocab=[];
  function words(chapter,raw){raw.trim().split('\n').forEach(line=>{const [es,en]=line.split('|');vocab.push({id:`v-${chapter}-${vocab.length+1}`,chapter,es,en});});}
  words('PE',`acostarse|to go to bed
afeitarse|to shave oneself
arreglarse|to get oneself ready
bañarse|to bathe oneself
cepillarse|to brush oneself
despertarse|to wake up
divertirse|to have fun
ducharse|to take a shower
lavarse|to wash oneself
levantarse|to get up
pintarse|to put on makeup
ponerse|to put on clothing
secarse|to dry oneself
sentirse|to feel
vestirse|to get dressed
almorzar|to eat lunch
cerrar|to close
comenzar|to begin
contar|to count; to tell
costar|to cost
devolver|to give back
dormir|to sleep
empezar|to start
encontrar|to find
entender|to understand
jugar|to play a game or sport
mentir|to lie
pedir|to ask for; to order
pensar|to think
perder|to lose
preferir|to prefer
querer|to want
recordar|to remember
reír|to laugh
repetir|to repeat
seguir|to follow; to continue
servir|to serve
sonreír|to smile
volar|to fly
volver|to return
caer|to fall
conocer|to know a person or place
dar|to give
decir|to say; to tell
estar|to be in a state or location
hacer|to do; to make
ir|to go
oír|to hear
poder|to be able to
poner|to put; to place
salir|to leave; to go out
saber|to know a fact or how to do something
ser|to be; identity or characteristic
tener|to have
traer|to bring
ver|to see
encantar|to delight; to love something
gustar|to be pleasing; to like something
importar|to matter
interesar|to interest`);
  words('1',`el bosque|the forest
el desierto|the desert
la naturaleza|nature
el paisaje|the landscape
el refugio|the shelter
la roca|the rock
la sierra|the mountain range
el valle|the valley
los binoculares|the binoculars
la brújula|the compass
la linterna|the flashlight
el repelente de insectos|the insect repellent
el saco de dormir|the sleeping bag
la tienda de acampar|the tent
el granizo|hail
el relámpago|the lightning flash
el trueno|the thunder
acercarse a|to approach
andar|to walk; to move along
dar un paseo|to take a walk
dejar de|to stop doing something
escalar|to climb
perderse|to get lost
refugiarse|to take shelter
hermoso|beautiful
caer granizo|to hail
suceder|to happen
tener lugar|to take place
al amanecer|at dawn
al anochecer|at nightfall
al principio|at the beginning
un rato|a while
una vez allí|once there
el entrenamiento|the training
entrenarse|to train
hacer un esfuerzo|to make an effort
inscribirse|to register
la inscripción|the registration
alcanzar|to reach
la carrera|the race
la ceremonia|the ceremony
el certificado|the certificate
contra|against
eliminar|to eliminate
la entrega de premios|the awards ceremony
felicitaciones|congratulations
la medalla|the medal
la meta|the finish line; the goal
obtener|to obtain
el participante|the participant
el representante|the representative
salir campeón|to become champion
el trofeo|the trophy
vencer|to defeat
animado|excited; lively
asustar|to frighten
darse cuenta de|to realize
desafortunadamente|unfortunately
desanimado|discouraged
duro|hard; difficult
emocionarse|to become emotionally moved or excited
estar orgulloso de|to be proud of
impresionar|to impress
pasarlo bien|to have a good time
pasarlo mal|to have a bad time
aparecer|to appear
así|like this; in this way
hacia|toward
perder el equilibrio|to lose balance
sin embargo|however`);
  words('2',`la cerámica|pottery; ceramics
la escultura|the sculpture
el mural|the mural
la pintura|the painting; painting as an art
el autorretrato|the self-portrait
la naturaleza muerta|the still life
el retrato|the portrait
la paleta|the palette
el pincel|the paintbrush
el escritor|the writer
el escultor|the sculptor
el poeta|the poet
abstracto|abstract
expresarse|to express oneself
famoso|famous
la figura|the figure
el fondo|the background
la fuente de inspiración|the source of inspiration
la imagen|the image
influir|to influence
inspirar|to inspire
la obra de arte|the work of art
el primer plano|the foreground
representar|to represent
el sentimiento|the feeling
el siglo|the century
el tema|the theme; the subject
el aplauso|the applause
la entrada|the admission ticket
el escenario|the stage
el espectáculo|the show
el micrófono|the microphone
clásico|classical
el compás|the musical beat or meter
el conjunto|the musical group
la danza|the dance
la letra|the song lyrics
la melodía|the melody
el movimiento|the movement
el paso|the step
el ritmo|the rhythm
el tambor|the drum
la trompeta|the trumpet
actuar|to perform; to act
destacarse|to stand out
el entusiasmo|the enthusiasm
exagerar|to exaggerate
el gesto|the gesture
identificarse con|to identify with
la interpretación|the interpretation
interpretar|to interpret; to perform
a través de|through
mostrar|to show
parado|standing
pararse|to stand up
parecerse a|to resemble
el poema|the poem
realizar|to carry out; to accomplish
la reseña|the review
sentado|seated
sonar a|to sound like
el taller|the workshop; the studio
volverse|to become`);
  const sources=[
    {title:'PE and Chapter 1: publisher practice packet',url:'https://resources.finalsite.net/images/v1780506524/nazareth/m0jpdkmhgv3qhmhcwspl/HSpanish3Summer.pdf',note:'School-hosted Pearson worksheets explicitly reference PE pp. 3, 5, 7, 12 and Chapter 1 preterite review. Worksheet page numbers differ from textbook page numbers.'},
    {title:'Teacher archive with textbook page images',url:'https://spanishwilding.weebly.com/iii-a1.html',note:'Links and images for PE pp. 5, 7, 12, plus Chapter 1 assignments and Chapter 2 review. This is an archived class; compare its material with your own class assignments.'},
    {title:'Preterite vs. imperfect · textbook p. 76 companion',url:'https://srasebastian.weebly.com/uploads/1/0/4/3/10431421/2-1_guided_wb_60-s.pdf',note:'Publisher guided practice matching the tense-contrast topic.'},
    {title:'Chapter 2 review: estar + participle · p. 79',url:'https://senoritavillamil.weebly.com/uploads/2/3/3/1/23317078/unit_2_review_packet.pdf',note:'Publisher worksheets hosted by a teacher; includes participle formation and agreement.'},
    {title:'Chapter 2: ser/estar · p. 88',url:'https://spanishwilding.weebly.com/uploads/1/6/6/0/16601886/gua-de-estudio-unidad-2-revisada.pdf',note:'Chapter 2 review packet including publisher ser/estar practice.'},
    {title:'Meaning changes · p. 90 companion',url:'https://srtahawkins.weebly.com/uploads/1/8/2/2/18223263/whole_packet.pdf',note:'Publisher worksheet for saber, conocer, querer, no querer, and poder.'},
    {title:'Chapter 2 textbook vocabulary review · pp. 104–105',url:'https://espanolap.weebly.com/uploads/8/0/8/3/8083755/l3_capitulo_2.pdf',note:'Publicly accessible textbook chapter review. Use alongside your own edition and class vocabulary list.'},
    {title:'PE vocabulary cross-check',url:'https://quizlet.com/3688778/realidades-3-para-empezar-flash-cards/',note:'Community vocabulary list. The app uses independently phrased definitions; classroom coverage can differ.'},
    {title:'Chapter 1 vocabulary cross-check',url:'https://quizlet.com/13578574/realidades-3-capitulo-1-vocabulario-flash-cards/',note:'Community list for adventures and competitions. Obvious spelling errors in the public list are not used here.'},
    {title:'Realidades 3 edition and topic index',url:'https://www.spanishdict.com/textbooks/10',note:'Independent textbook companion; useful for additional vocabulary practice. Not all listed grammar belongs on this final.'}
  ];
  return {topics,lessons,questions,vocab,sources,paradigms};
})();
