/* Additional original exercises. IDs are stable so saved progress survives updates. */
globalThis.CLARO_LEARNING_DATA = (() => {
  const D=CLARO_DATA;
  const sets=[];
  function set(id,title,description,rows){
    const questions=rows.map(([topic,prompt,answer,wrong,why],i)=>({id:`work-${id}-${i+1}`,topic,prompt,answer,choices:[answer,...wrong],why,hint:topic==='vocab'?'Use the vocabulary word that fits the situation.':topic==='past'?'Is this a completed event, a habit, or background?':topic==='ser'?'Are you describing identity, location, or a condition?':'Check the subject, tense, and agreement.',workbook:id}));
    sets.push({id,title,description,questions});D.questions.push(...questions);
  }
  set('camping','Story: a camping trip','Read the account of a trip. Complete each sentence with the form requested.',[
    ['past','Al empezar nuestra excursión, ___ mucho frío. (hacer; background weather)','hacía',['hizo'],'Hacía describes the weather already in progress when the trip began.'],
    ['past','Mientras caminábamos, Ana ___ el mapa. (mirar; ongoing action)','miraba',['miró'],'Both actions are in progress at the same time, so use the imperfect.'],
    ['past','De pronto, nosotros ___ un trueno y corrimos hacia el refugio. (oír)','oímos',['oíamos'],'Hearing the thunder is a completed event that starts the next action.'],
    ['past','Cuando llegamos al refugio, ya ___ de noche. (ser; background)','era',['fue'],'Era describes the time of day as background.'],
    ['preterite','En el refugio, yo ___ mi linterna y la encendí. (buscar; preterite)','busqué',['buscó','buscaba'],'Buscar changes c to qu in the preterite yo form: busqué.'],
    ['participle','Por suerte, las ventanas del refugio estaban ___. (cerrar)','cerradas',['cerrados','cerrada'],'Cerradas agrees with the feminine plural noun ventanas.'],
    ['preterite','Esa noche, Ana ___ ocho horas seguidas. (dormir; preterite)','durmió',['dormió','duerme'],'Dormir changes o to u in the third-person preterite: durmió.'],
    ['past','A la mañana siguiente, recogimos nuestras cosas y ___ a casa. (volver)','volvimos',['volvíamos'],'Returning home is the next completed event in the account.']
  ]);
  set('museum','Story: a museum visit','Practice past-tense choices, ser/estar, and participles in a museum setting.',[
    ['past','De niña, mi abuela ___ al museo todos los meses. (ir)','iba',['fue'],'The imperfect describes a recurring childhood activity.'],
    ['past','El viernes pasado, compré dos entradas y ___ a mi abuela al museo. (llevar)','llevé',['llevaba'],'The completed actions form a sequence: bought, then took.'],
    ['past','Al entrar, vimos que el guía ___ con un grupo. (hablar; already in progress)','hablaba',['habló'],'The guide was already speaking when we entered.'],
    ['ser','El guía nos dijo: «Esta escultura ___ de madera». (ser/estar, present)','es',['está'],'Material uses ser + de.'],
    ['ser','«Ahora la escultura ___ junto a la entrada». (ser/estar, present)','está',['es'],'The location of a physical object uses estar.'],
    ['participle','En la sala, las obras ya estaban ___. (colocar)','colocadas',['colocados','colocada'],'Obras is feminine plural, so the participle must be colocadas.'],
    ['meaning','Ya ___ el nombre de la pintora antes de la visita. (saber; already knew, yo)','sabía',['supe'],'Sabía describes knowledge that existed before the visit.'],
    ['meaning','Ese día, por primera vez, ___ que la pintora era de Chile. (saber; found out, yo)','supe',['sabía'],'Supe marks the moment of finding out new information.']
  ]);
  set('performance','Story: before a performance','Complete the present-tense sentences about preparing for a school performance.',[
    ['reflexive','Antes del espectáculo, yo ___ las manos. (lavarse, present)','me lavo',['se lavo','me lava'],'Yo takes me and the yo form lavo.'],
    ['stem','Mis amigos ___ practicar una vez más. (querer, present)','quieren',['queren','queremos'],'Querer has e → ie in the ellos form: quieren.'],
    ['irregular','Yo ___ los instrumentos al escenario. (traer, present)','traigo',['trao','trae'],'Traer has the irregular present yo form traigo.'],
    ['possessive','Nosotros buscamos ___ partituras. (our)','nuestras',['nuestros','nuestra'],'Partituras is feminine plural: nuestras.'],
    ['ser','La función de esta noche ___ en el auditorio. (ser/estar)','es',['está'],'The location of an event uses ser.'],
    ['ser','Antes de empezar, yo ___ nervioso. (ser/estar, present; feeling)','estoy',['soy'],'A current emotional state uses estar.'],
    ['participle','Las puertas ya están ___ para el público. (abrir)','abiertas',['abridas','abiertos'],'Abrir has the irregular participle abierto, agreeing here as abiertas.'],
    ['ser','Tenemos todo preparado; ___ listos para comenzar. (nosotros, ser/estar)','estamos',['somos'],'Estar listo means to be ready.']
  ]);
  set('corrections','Correct the error','Write only the corrected word or phrase named in each prompt.',[
    ['ser','“El concierto está en el parque mañana.” Replace está.','es',['era'],'The concert is an event; its location uses ser.'],
    ['ser','“Mi mochila es debajo de la mesa.” Replace es.','está',['son'],'The location of a physical object uses estar.'],
    ['past','“De niño, fui a ese parque cada sábado.” To describe a childhood habit, replace fui.','iba',['voy'],'For the habitual meaning requested, use the imperfect iba.'],
    ['preterite','“Ayer yo llegé temprano.” Correct llegé.','llegué',['llegó'],'G changes to gu before é to preserve the sound: llegué.'],
    ['preterite','“Ellos trajieron los pinceles.” Correct trajieron.','trajeron',['traían'],'The j-stem traj- uses -eron, not -ieron.'],
    ['preterite','“Ella dormió toda la noche.” Correct dormió.','durmió',['duerme'],'Dormir changes o to u in the third-person preterite.'],
    ['participle','“Las puertas están abiertos.” Correct abiertos.','abiertas',['abierta'],'Puertas requires a feminine plural adjective.'],
    ['participle','“El poema está escribido.” Correct escribido.','escrito',['escribiendo'],'Escribir has the irregular participle escrito.'],
    ['reflexive','“Nosotros se levantamos temprano.” Replace se.','nos',['me'],'The reflexive pronoun for nosotros is nos.'],
    ['stem','“Nosotros puedemos ir.” Correct puedemos.','podemos',['pueden'],'Nosotros keeps the unchanged stem in the present tense.'],
    ['possessive','“Nuestro amigas llegaron.” Correct Nuestro.','Nuestras',['Nuestros'],'Amigas is feminine plural, so use nuestras.'],
    ['irregular','“Yo sabo la respuesta.” Correct sabo.','sé',['sabe'],'The present yo form of saber is sé.']
  ]);
  set('past-choices','More preterite and imperfect','Use the meaning of the whole sentence. Time words are clues, not automatic rules.',[
    ['past','Todos los veranos de mi infancia, mi familia ___ en la sierra. (acampar; habit)','acampaba',['acampó'],'A recurring childhood habit uses the imperfect.'],
    ['past','Al final del concurso, la jueza ___ el nombre del ganador. (anunciar)','anunció',['anunciaba'],'The announcement is a specific completed event.'],
    ['past','Cuando sonó el teléfono, tú ___ una reseña. (escribir; already in progress)','escribías',['escribiste'],'The writing was ongoing when the phone rang.'],
    ['past','En aquella época, nosotros ___ cerca del teatro. (vivir; background)','vivíamos',['vivimos'],'The prompt asks for a background living situation.'],
    ['past','El lunes pasado ___ dos poemas completos y después cerré el libro. (leer, yo)','leí',['leía'],'Two completed readings followed by another action use the preterite.'],
    ['past','Mientras mi padre cocinaba, yo ___ el tambor. (tocar; ongoing)','tocaba',['toqué'],'Both actions are simultaneous and ongoing.'],
    ['past','La carrera ___ a las diez y todos empezaron a correr. (comenzar; event)','comenzó',['comenzaba'],'The beginning of the race is presented as an event.'],
    ['past','Al vernos, la artista dejó el pincel y nos ___. (saludar)','saludó',['saludaba'],'Greeting us is the next completed action in the sequence.'],
    ['past','En ese momento, la sala ___ llena de gente. (estar; background condition)','estaba',['estuvo'],'The imperfect describes the state of the room at that moment.'],
    ['past','Cuando éramos pequeños, mi hermano y yo ___ mucho juntos. (reír; habit)','reíamos',['reímos'],'The habit uses imperfect -íamos.'],
    ['past','Pintaron el mural durante tres semanas y lo ___ el viernes. (terminar)','terminaron',['terminaban'],'Finishing the mural is a completed endpoint.'],
    ['past','El cielo ___ oscuro cuando salimos. (ser; description)','era',['fue'],'Era describes the background appearance of the sky.']
  ]);
  set('ser-choices','More ser and estar','Decide what the sentence says about the subject, then choose the correct form.',[
    ['ser','La reunión de artistas ___ en la biblioteca esta tarde.','es',['está'],'A meeting is an event, so its location uses ser.'],
    ['ser','Los artistas ___ en la biblioteca ahora.','están',['son'],'The location of people uses estar.'],
    ['ser','Mi hermana ___ fotógrafa.','es',['está'],'A profession uses ser.'],
    ['ser','Hoy mi hermana ___ enferma.','está',['es'],'A health condition uses estar.'],
    ['ser','Estas pinturas ___ de Lucía; ella las compró.','son',['están'],'Ownership uses ser + de.'],
    ['ser','Nosotros ___ de Guatemala.','somos',['estamos'],'Origin uses ser.'],
    ['ser','Yo ___ preparando mi presentación ahora.','estoy',['soy'],'Estar + gerund describes an action in progress.'],
    ['ser','La cerámica ___ fría al tacto en este momento.','está',['es'],'Its current physical condition uses estar.'],
    ['ser','Mi amigo siempre ayuda a los demás: ___ generoso.','es',['está'],'A personal characteristic uses ser.'],
    ['ser','Después de ganar, los participantes ___ contentos. (present)','están',['son'],'Their emotional state uses estar.'],
    ['ser','___ la una y cuarto.','Es',['Está'],'Clock time uses ser; la una is singular.'],
    ['ser','Ya terminaste todo. ¿___ lista para salir? (tú)','Estás',['Eres'],'Estar lista means ready; the tú form is estás.']
  ]);
  set('vocab-pe','Vocabulary in sentences: PE','Complete each sentence with the requested present-tense verb form.',[
    ['vocab','Por la mañana, yo ___ a las siete; salgo de la cama. (levantarse)','me levanto',['me acuesto','me pierdo'],'Levantarse means to get up. Yo takes me levanto.'],
    ['vocab','Antes de dormir, tú ___ los dientes. (cepillarse)','te cepillas',['te afeitas','te vistes'],'Cepillarse los dientes means to brush your teeth.'],
    ['vocab','Para salir de casa, nosotros ___ una chaqueta. (ponerse)','nos ponemos',['nos lavamos','nos secamos'],'Ponerse clothing means to put it on.'],
    ['vocab','Después de usar tu lápiz, yo te lo ___. (devolver)','devuelvo',['pierdo','pido'],'Devolver means to give back; yo is devuelvo.'],
    ['vocab','En el restaurante, nosotros ___ comida. (pedir)','pedimos',['servimos','volamos'],'Pedir means to request or order; nosotros does not change its stem.'],
    ['vocab','Si no escucho bien, necesito ___ la grabación. (repeat; infinitive)','repetir',['mentir','volar'],'Repetir means to repeat. After necesito, use the infinitive here.'],
    ['vocab','Cuando digo algo falso a propósito, yo ___. (mentir)','miento',['cuento','siento'],'Mentir means to lie; its present yo form is miento.'],
    ['vocab','Después de ducharme, uso una toalla para ___. (secarse; yo)','secarme',['vestirme','acostarme'],'Secarse means to dry oneself; attach me to the infinitive.']
  ]);
  set('vocab-trip','Vocabulary in sentences: Chapter 1','Use the word that fits the situation. Articles are already supplied where needed.',[
    ['vocab','Para encontrar el norte, usamos una ___.','brújula',['linterna','medalla'],'A brújula is a compass.'],
    ['vocab','Para iluminar el camino de noche, encendemos la ___.','linterna',['brújula','tienda'],'A linterna gives light.'],
    ['vocab','Para dormir dentro de algo que armamos en el campamento, usamos una ___.','tienda de acampar',['entrega de premios','fuente de inspiración'],'A tienda de acampar is a tent.'],
    ['vocab','Después del relámpago, escuchamos un ___.','trueno',['paisaje','trofeo'],'Trueno is the sound of thunder; relámpago is the flash.'],
    ['vocab','Caen bolitas de hielo del cielo: cae ___.','granizo',['valle','bosque'],'Granizo means hail.'],
    ['vocab','Hay muchos árboles en este ___.','bosque',['desierto','certificado'],'Bosque means forest.'],
    ['vocab','Para prepararse para una carrera, un atleta necesita ___. (train; infinitive)','entrenarse',['perderse','asustar'],'Entrenarse means to train.'],
    ['vocab','Para participar, primero hay que ___. (register; infinitive)','inscribirse',['emocionarse','refugiarse'],'Inscribirse means to register.'],
    ['vocab','El corredor terminó cuando cruzó la ___.','meta',['medalla','roca'],'Meta can mean the finish line.'],
    ['vocab','Después de ganar, recibió una ___ que llevaba al cuello.','medalla',['brújula','sierra'],'A medalla is a medal.'],
    ['vocab','Para protegernos de la tormenta, buscamos un ___.','refugio',['trueno','entrenamiento'],'Refugio means shelter.'],
    ['vocab','No encontramos el camino: vamos a ___. (get lost; infinitive, nosotros)','perdernos',['entrenarnos','inscribirnos'],'Perderse means to get lost; use nos for nosotros.']
  ]);
  set('vocab-art','Vocabulary in sentences: Chapter 2','Use art, music, and performance vocabulary from Chapter 2.',[
    ['vocab','Una pintura que el artista hace de sí mismo es un ___.','autorretrato',['paisaje','aplauso'],'An autorretrato is a self-portrait.'],
    ['vocab','Una pintura de fruta y objetos sobre una mesa puede ser una ___.','naturaleza muerta',['fuente de inspiración','reseña'],'Naturaleza muerta is a still life.'],
    ['vocab','La pintora mezcla colores en su ___.','paleta',['entrada','trompeta'],'A paleta is a palette.'],
    ['vocab','Para aplicar pintura al cuadro, usa un ___.','pincel',['tambor','micrófono'],'A pincel is a paintbrush.'],
    ['vocab','Los objetos más cercanos al espectador están en el ___.','primer plano',['fondo','siglo'],'The primer plano is the foreground.'],
    ['vocab','Detrás de las figuras principales se ven montañas al ___.','fondo',['compás','aplauso'],'El fondo is the background.'],
    ['vocab','Los actores salen al ___ para actuar.','escenario',['autorretrato','pincel'],'The escenario is the stage.'],
    ['vocab','Para entrar al espectáculo, compro una ___.','entrada',['paleta','danza'],'An entrada is an admission ticket.'],
    ['vocab','El público junta las manos para dar un ___.','aplauso',['poema','retrato'],'Aplauso means applause.'],
    ['vocab','Las palabras de una canción forman la ___.','letra',['cerámica','figura'],'La letra refers to song lyrics.'],
    ['vocab','Un texto que evalúa un espectáculo es una ___.','reseña',['escultura','melodía'],'A reseña is a review.'],
    ['vocab','Un período de cien años es un ___.','siglo',['paso','gesto'],'Siglo means century.']
  ]);
  // These words already occur in the assigned grammar or are feminine forms of listed artist roles.
  [['venir','to come','PE'],['obedecer','to obey','PE'],['ofrecer','to offer','PE'],['parecer','to seem','PE'],['la escritora','the female writer','2'],['la escultora','the female sculptor','2'],['la poeta','the female poet','2']].forEach(([es,en,chapter],i)=>D.vocab.push({id:`v-added-${i+1}`,es,en,chapter}));
  const persons=['yo','tú','él / ella / usted','nosotros / nosotras','vosotros / vosotras','ellos / ellas / ustedes'];
  const sheets=[];
  function sheet(id,title,pages,columns,rows,notes){sheets.push({id,title,pages,columns,rows,notes});}
  function conjugationSheet(id,title,pages,verbs,notes){sheet(id,title,pages,['Subject',...Object.keys(verbs)],persons.map((p,i)=>[p,...Object.values(verbs).map(forms=>forms[i])]),notes);}
  conjugationSheet('present-endings','Present: regular endings','PE review',{'-ar':['-o','-as','-a','-amos','-áis','-an'],'-er':['-o','-es','-e','-emos','-éis','-en'],'-ir':['-o','-es','-e','-imos','-ís','-en']},['Remove -ar, -er, or -ir from the infinitive, then add the ending.','Example: hablar → habl- + -o → hablo. Stem changers and irregular verbs need additional changes.']);
  conjugationSheet('preterite-endings','Preterite: regular endings','Chapter 1 · pp. 17–19',{'-ar':['-é','-aste','-ó','-amos','-asteis','-aron'],'-er / -ir':['-í','-iste','-ió','-imos','-isteis','-ieron']},['The yo and third-person singular endings need accents.','Present and preterite nosotros forms of regular -ar and -ir verbs can look identical: hablamos, vivimos. Context distinguishes them.']);
  conjugationSheet('imperfect-endings','Imperfect: regular endings','Chapter 2 · p. 76',{'-ar':['-aba','-abas','-aba','-ábamos','-abais','-aban'],'-er / -ir':['-ía','-ías','-ía','-íamos','-íais','-ían']},['All -er/-ir imperfect endings have an accent on í.','The -ar nosotros ending has an accent: -ábamos. Yo and él/ella/usted share a form.']);
  conjugationSheet('imperfect-irregulars','Imperfect: ser, ir, and ver','Chapter 2 · p. 76',{ser:['era','eras','era','éramos','erais','eran'],ir:['iba','ibas','iba','íbamos','ibais','iban'],ver:['veía','veías','veía','veíamos','veíais','veían']},['These are the three irregular imperfect verbs.','Use era for background identity, iba for habitual or ongoing going, and veía for habitual or ongoing seeing.']);
  conjugationSheet('ser-estar','Ser and estar: present and past','Chapter 2 · pp. 76, 88',{'ser · present':D.paradigms.irregular.ser,'estar · present':D.paradigms.irregular.estar,'ser · preterite':D.paradigms.preterite.ser,'estar · preterite':D.paradigms.preterite.estar,'ser · imperfect':['era','eras','era','éramos','erais','eran'],'estar · imperfect':['estaba','estabas','estaba','estábamos','estabais','estaban']},['Choose ser or estar for meaning, then choose the tense for how you present the situation.','Ser and ir share the same preterite forms. The sentence tells you which verb is intended.']);
  sheet('preterite-stems','Preterite: irregular stems','Chapter 1 · p. 31',['Verb','Stem','Yo','Él / ella','Ellos / ellas'],[['tener','tuv-','tuve','tuvo','tuvieron'],['estar','estuv-','estuve','estuvo','estuvieron'],['andar','anduv-','anduve','anduvo','anduvieron'],['poder','pud-','pude','pudo','pudieron'],['poner','pus-','puse','puso','pusieron'],['saber','sup-','supe','supo','supieron'],['venir','vin-','vine','vino','vinieron'],['querer','quis-','quise','quiso','quisieron'],['hacer','hic- / hiz-','hice','hizo','hicieron'],['decir','dij-','dije','dijo','dijeron'],['traer','traj-','traje','trajo','trajeron']],['Endings: -e, -iste, -o, -imos, -isteis, -ieron. These forms have no written accents.','J-stems use -eron: dijeron, trajeron. Hacer changes to hizo in él/ella/usted.']);
  sheet('spelling','Preterite: spelling and stem changes','Chapter 1 · pp. 19, 33',['Infinitive','Yo','Él / ella','Ellos / ellas'],['buscar','llegar','empezar','dormir','pedir','leer','oír','creer','caer','construir'].map(v=>[v,D.paradigms.preterite[v][0],D.paradigms.preterite[v][2],D.paradigms.preterite[v][5]]),['-car, -gar, and -zar spelling changes occur in the yo form.','Stem-changing -ir verbs change e → i or o → u only in third persons in the preterite. Vowel-stem verbs such as leer use y in third persons.']);
  conjugationSheet('present-stems','Present: stem-changing verbs','PE · p. 5',{pensar:D.paradigms.stem.pensar,dormir:D.paradigms.stem.dormir,pedir:D.paradigms.stem.pedir,jugar:D.paradigms.stem.jugar},['Present-tense stem changes normally skip nosotros and vosotros.','Patterns: e → ie, o → ue, e → i, and u → ue (jugar). Keep the normal subject ending.']);
  sheet('present-yo','Present: irregular yo forms','PE · p. 3',['Infinitive','Yo'],Object.entries(D.paradigms.irregular).map(([v,forms])=>[v,forms[0]]),['Learn the yo form separately when it is irregular.','Other subjects may also be irregular: tener → tienes, decir → dices, oír → oyes.']);
  sheet('participles','Past participles','Chapter 2 · p. 79',['Infinitive','Participle'],[['pintar','pintado'],['vender','vendido'],['vivir','vivido'],['abrir','abierto'],['escribir','escrito'],['hacer','hecho'],['poner','puesto'],['romper','roto'],['ver','visto'],['volver','vuelto'],['decir','dicho'],['morir','muerto'],['resolver','resuelto'],['leer','leído'],['oír','oído']],['Regular forms: -ar → -ado; -er/-ir → -ido.','With estar, agree with the noun: cerrado, cerrada, cerrados, cerradas. Están cerradas describes a state; están cerrando describes an action in progress.']);
  sheet('reflexives','Reflexive pronouns and forms','PE · p. 7',['Subject','Pronoun','Levantarse','Acostarse'],persons.map((p,i)=>[p,['me','te','se','nos','os','se'][i],['me levanto','te levantas','se levanta','nos levantamos','os levantáis','se levantan'][i],['me acuesto','te acuestas','se acuesta','nos acostamos','os acostáis','se acuestan'][i]]),['Match both the pronoun and the verb to the subject.','With an infinitive: me voy a levantar = voy a levantarme.']);
  sheet('possessives','Possessive adjectives','PE · p. 12',['Owner','Masculine singular','Feminine singular','Masculine plural','Feminine plural'],[['yo','mi','mi','mis','mis'],['tú','tu','tu','tus','tus'],['él / ella / usted','su','su','sus','sus'],['nosotros','nuestro','nuestra','nuestros','nuestras'],['vosotros','vuestro','vuestra','vuestros','vuestras'],['ellos / ustedes','su','su','sus','sus']],['Choose the owner first, then agree with the noun being owned.','Nuestros libros, nuestra casa. Two owners can still have su casa: the noun casa is singular. Possessive tu has no accent.']);
  sheet('past-stems','Stem changers: present, preterite, imperfect','Chapter 1 · p. 33; Chapter 2 · p. 76',['Verb','Present · él','Preterite · él','Preterite · ellos','Imperfect · él'],[
    ['pensar','piensa','pensó','pensaron','pensaba'],['volver','vuelve','volvió','volvieron','volvía'],['dormir','duerme','durmió','durmieron','dormía'],['pedir','pide','pidió','pidieron','pedía'],['servir','sirve','sirvió','sirvieron','servía'],['preferir','prefiere','prefirió','prefirieron','prefería'],['sentirse','se siente','se sintió','se sintieron','se sentía'],['morir','muere','murió','murieron','moría']
  ],['The imperfect does not retain these present-tense stem changes: pienso → pensaba, duermo → dormía, pido → pedía. Use the original infinitive stem plus imperfect endings.','In the preterite, stem-changing -ir verbs change only in third persons: e → i and o → u. Stem-changing -ar/-er verbs such as pensar and volver do not make those vowel changes in the preterite.','Ser, ir, and ver are the irregular imperfect verbs; see their separate chart. Irregular preterite stems such as tuv- and pud- belong to a different pattern.']);
  conjugationSheet('preterite-ir-stems','Preterite: -ir stem changers','Chapter 1 · p. 33',{dormir:D.paradigms.preterite.dormir,pedir:D.paradigms.preterite.pedir,preferir:['preferí','preferiste','prefirió','preferimos','preferisteis','prefirieron'],servir:['serví','serviste','sirvió','servimos','servisteis','sirvieron']},['Change the stem in él/ella/usted and ellos/ellas/ustedes only.','Compare dormí, dormiste, durmió, dormimos, dormisteis, durmieron. The ending stays a regular -ir preterite ending.']);
  sheet('meaning-changes','Meaning changes: imperfect and preterite','Chapter 2 · p. 90',['Verb','Imperfect form','Imperfect meaning','Preterite form','Preterite meaning'],[
    ['saber','sabía','already knew','supe','found out'],['conocer','conocía','knew / was familiar with','conocí','met for the first time'],['querer','quería','wanted','quise','tried / wanted on an occasion'],['no querer','no quería','did not want','no quise','refused'],['poder','podía','could / had the ability','pude','managed to / succeeded'],['no poder','no podía','was unable / could not','no pude','failed / could not on that occasion']
  ],['These are common contextual translations, not automatic dictionary replacements. Quise does not always mean tried, and podía does not establish whether an action happened.','Sabía su nombre (I already knew the name) contrasts with supe su nombre al leer la carta (I found out the name when I read the letter).','No quise entrar expresses refusal. No pude entrar expresses inability or failure.','In blank mode, fill in the Spanish forms. The English meanings remain visible as clues.']);
  sheets.find(s=>s.id==='meaning-changes').practiceColumns=[1,3];
  return {sets,sheets,persons};
})();
