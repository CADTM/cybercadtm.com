DOJO.R3.gl=renderer;
// ===================== PELEADORES 3D (cuerpo del Dojo) + PERSONALIZACIÓN =====================
const MSCALE=2.3/188;
const ATK_T=.38;
const LOCK_R=4.5;   // radio del perímetro de enfrentamiento
const RAR={comun:{n:'Común',c:'#b8c0cc'},raro:{n:'Raro',c:'#5aa8ff'},epico:{n:'Épico',c:'#c06bff'},legend:{n:'Legendario',c:'#ffb340'}};
// ---------- catálogo por partes del cuerpo: 6 clases base y equipo mezclable (híbridos) ----------
const CAT={
  cls:{
    asesino:{n:'Asesino',d:'Veloz y letal de cerca; ataques muy rápidos.',r:'comun',free:1,color:'#7a3aa8',speed:5.3,weight:.88,dmg:1,kb:.95,cd:.85,
      combo:[['jabW','jab'],['spinW','spin'],['crossW','cross']],kit:{head:'capucha',face:'mascara',torso:'asesino',back:'capa',neck:'ninguno',arm:'brazales',legs:'pantalonTela',feet:'botasLigeras',weapon:'dagas',sp:'pasoSombrio',pw:'dagasSombrias',dp:'furiaSombra',cu:'venda'}},
    caballero:{n:'Caballero',d:'Resistente y pesado; bloquea mejor que nadie.',r:'comun',free:1,color:'#3a5a9a',speed:4.2,weight:1.3,dmg:1.15,kb:1.15,cd:1.1,block:.3,
      combo:[['hookW','hook'],['bolW','bolado'],['hbW','smash']],kit:{head:'cascoCaballero',face:'ninguno',torso:'caballero',back:'capa',neck:'ninguno',arm:'escudoBrazo',legs:'grebas',feet:'botasPlacas',weapon:'espadaEscudo',sp:'embestida',pw:'onda',dp:'muroAcero',cu:'venda'}},
    mago:{n:'Mago',d:'Ataca a distancia con magia; habilidades más poderosas.',r:'comun',free:1,color:'#2f6fc0',speed:4.4,weight:.9,dmg:.92,kb:1,cd:1,pwr:1.25,
      combo:[['jabW','jab'],['crossW','cross'],['hadoW','hado']],kit:{head:'sombreroMago',face:'ninguno',torso:'mago',back:'baculoEspalda',neck:'ninguno',arm:'ninguno',legs:'tunicaLarga',feet:'zapatos',weapon:'baculo',sp:'rayoArcano',pw:'bolaFuego',dp:'mana',cu:'venda'}},
    monje:{n:'Monje',d:'Artes marciales: patadas, giros y se recupera solo.',r:'comun',free:1,color:'#d8892a',speed:5,weight:1,dmg:1.05,kb:1.1,cd:.9,
      combo:[['jabW','jab'],['teepW','teep'],['chamber','highkick']],kit:{head:'ninguno',face:'ninguno',torso:'monje',back:'ninguno',neck:'rosario',arm:'vendas',legs:'pantalonTela',feet:'sandalias',weapon:'baston',sp:'giroAcero',pw:'palmaChi',dp:'adrenalina',cu:'regeneracion'}},
    arquero:{n:'Arquero',d:'Dispara flechas desde lejos; ágil y preciso.',r:'comun',free:1,color:'#2f8a5a',speed:4.9,weight:.92,dmg:.95,kb:.95,cd:1,
      combo:[['jabW','jab'],['crossW','cross'],['upW','upper']],kit:{head:'capuchaArquero',face:'ninguno',torso:'arquero',back:'carcaj',neck:'ninguno',arm:'brazales',legs:'pantalonCuero',feet:'botasAltas',weapon:'arco',sp:'flechaCargada',pw:'lluviaFlechas',dp:'concentracion',cu:'venda'}},
    sabio:{n:'Sabio',d:'Curas y bendiciones más fuertes; recarga más rápido.',r:'comun',free:1,color:'#e0e0e8',speed:4.5,weight:1,dmg:.92,kb:1,cd:1,heal:1.4,cdr:.85,
      combo:[['jabW','jab'],['crossW','cross'],['hookW','hook']],kit:{head:'aroSabio',face:'ninguno',torso:'sabio',back:'ninguno',neck:'estola',arm:'ninguno',legs:'tunicaLarga',feet:'sandalias',weapon:'cetro',sp:'luzSagrada',pw:'onda',dp:'bendicion',cu:'plegaria'}},
  },
  weapon:{
    dagas:{n:'Dagas gemelas',cls:'asesino',d:'Las más rápidas.',r:'comun',free:1,range:1.5,dmg:1.05,kb:.9,cd:.82},
    espadaEscudo:{n:'Espada y escudo',cls:'caballero',d:'Equilibrada; el escudo bloquea más.',r:'comun',free:1,range:1.7,dmg:1.1,kb:1.05,cd:1,block:.3},
    baculo:{n:'Báculo',cls:'mago',d:'Dispara orbes mágicos a distancia.',r:'comun',free:1,ranged:'orb',range:1.6,dmg:.95,kb:1,cd:1.15},
    baston:{n:'Bastón',cls:'monje',d:'Buen alcance y mucho empuje.',r:'comun',free:1,range:1.85,dmg:.95,kb:1.15,cd:1},
    arco:{n:'Arco',cls:'arquero',d:'Dispara flechas veloces de lejos.',r:'comun',free:1,ranged:'arrow',range:1.4,dmg:.9,kb:.85,cd:1.05},
    cetro:{n:'Cetro sagrado',cls:'sabio',d:'Cada golpe te cura un poco.',r:'comun',free:1,range:1.6,dmg:.95,kb:1,cd:1,lifesteal:.3},
    punos:{n:'Puños',d:'Sin arma: rápido y seguro.',r:'comun',free:1,range:1.35,dmg:1,kb:1,cd:.95},
    espadaLarga:{n:'Espada larga',d:'Más alcance y daño.',r:'raro',price:90,range:1.9,dmg:1.25,kb:1.1,cd:1.05},
    lanza:{n:'Lanza',d:'El mayor alcance cuerpo a cuerpo.',r:'raro',price:90,range:2.3,dmg:1.05,kb:1,cd:1.1},
    martillo:{n:'Martillo de guerra',d:'Lento, pero lanza muy lejos.',r:'epico',price:180,range:1.75,dmg:1.45,kb:1.5,cd:1.35},
    arcoElfico:{n:'Arco élfico',d:'El tiro final del combo lanza 3 flechas.',r:'epico',price:180,ranged:'arrow',range:1.4,dmg:1.1,kb:.95,cd:.95,multi:3},
    baculoArcano:{n:'Báculo arcano',d:'Orbes que explotan al impactar.',r:'epico',price:180,ranged:'orb',range:1.6,dmg:1.15,kb:1.15,cd:1.1,boom:1},
    guadana:{n:'Guadaña del eclipse',d:'Alcance, daño y empuje de leyenda.',r:'legend',price:420,range:2.15,dmg:1.35,kb:1.35,cd:1.05},
  },
  head:{
    ninguno:{n:'Nada',d:'Cabeza descubierta.',r:'comun',free:1,mods:{}},
    capucha:{n:'Capucha de asesino',cls:'asesino',d:'+3% de velocidad.',r:'comun',free:1,mods:{speed:1.03}},
    capuchaArquero:{n:'Capucha de arquero',cls:'arquero',d:'+10% de alcance en disparos.',r:'comun',free:1,mods:{shot:1.1}},
    cascoCaballero:{n:'Yelmo de caballero',cls:'caballero',d:'Recibes 6% menos daño.',r:'comun',free:1,mods:{take:.94}},
    sombreroMago:{n:'Sombrero de mago',cls:'mago',d:'+10% de poder.',r:'comun',free:1,mods:{pwr:1.1}},
    aroSabio:{n:'Aro del sabio',cls:'sabio',d:'-5% de recarga.',r:'comun',free:1,mods:{cdr:.95}},
    diadema:{n:'Diadema de guerrero',d:'+3% de daño.',r:'comun',free:1,mods:{dmg:1.03}},
    cascoPaladin:{n:'Yelmo dorado de paladín',d:'Recibes 10% menos daño.',r:'epico',price:140,mods:{take:.9}},
    corona:{n:'Corona del sabio',d:'-25% de recarga y curas +25%.',r:'legend',price:380,mods:{cdr:.75,heal:1.25}},
  },
  face:{
    ninguno:{n:'Nada',d:'Cara descubierta.',r:'comun',free:1,mods:{}},
    mascara:{n:'Máscara de tela',cls:'asesino',d:'Estilo sigiloso.',r:'comun',free:1,mods:{}},
    lentes:{n:'Lentes',d:'Toque intelectual.',r:'comun',free:1,mods:{}},
    lentesOscuros:{n:'Lentes oscuros',d:'Nadie ve a dónde miras.',r:'comun',free:1,mods:{}},
    cigarro:{n:'Cigarro',d:'Con humo y brasa.',r:'comun',free:1,mods:{}},
    parche:{n:'Parche de pirata',d:'Cicatriz de mil batallas.',r:'raro',price:40,mods:{dmg:1.02}},
  },
  hair:{
    corto:{n:'Corto',d:'El peinado del modelo.',r:'comun',free:1},
    largo:{n:'Largo suelto',d:'Hasta los hombros.',r:'comun',free:1},
    cola:{n:'Cola de caballo',d:'Recogido atrás.',r:'comun',free:1},
    chongo:{n:'Chongo',d:'Recogido arriba.',r:'comun',free:1},
    trenza:{n:'Trenza larga',d:'Trenza hasta la espalda.',r:'comun',free:1},
    mohicano:{n:'Mohicano',d:'Cresta al centro (sólo estético).',r:'comun',free:1},
    afro:{n:'Afro',d:'Volumen redondo (sólo estético).',r:'comun',free:1},
    picos:{n:'Picos',d:'Pelo parado en puntas (sólo estético).',r:'comun',free:1},
    melena:{n:'Melena salvaje',d:'Larga y alborotada (sólo estético).',r:'comun',free:1},
  },
  torso:{
    asesino:{n:'Cuero de asesino',cls:'asesino',d:'+8% de velocidad.',r:'comun',free:1,mods:{speed:1.08}},
    caballero:{n:'Armadura de placas',cls:'caballero',d:'Recibes 15% menos daño; más pesado y lento.',r:'comun',free:1,mods:{take:.85,weight:.12,speed:.94}},
    mago:{n:'Túnica de mago',cls:'mago',d:'+15% de poder en habilidades.',r:'comun',free:1,mods:{pwr:1.15,take:1.04}},
    monje:{n:'Hábito de monje',cls:'monje',d:'+5% de velocidad y +8% de daño.',r:'comun',free:1,mods:{speed:1.05,dmg:1.08}},
    arquero:{n:'Jubón de arquero',cls:'arquero',d:'+15% de alcance en disparos.',r:'comun',free:1,mods:{shot:1.15}},
    sabio:{n:'Túnica del sabio',cls:'sabio',d:'Habilidades recargan 10% más rápido.',r:'comun',free:1,mods:{cdr:.9}},
    explorador:{n:'Chamarra de explorador',d:'Ligera y sin ventajas especiales.',r:'comun',free:1,mods:{}},
    vestido:{n:'Vestido de batalla',d:'+5% de velocidad.',r:'comun',free:1,fem:1,mods:{speed:1.05}},
    gladiador:{n:'Arnés de gladiador',d:'+10% de daño; un poco más pesado.',r:'raro',price:60,mods:{dmg:1.1,weight:.08}},
    vestidoHechicera:{n:'Vestido de hechicera',d:'+25% de poder y -10% de recarga.',r:'epico',price:160,fem:1,mods:{pwr:1.25,cdr:.9}},
    paladin:{n:'Armadura de paladín',d:'Recibes 25% menos daño y curas +20%.',r:'epico',price:160,mods:{take:.75,heal:1.2,weight:.12,speed:.95}},
    archimago:{n:'Túnica de archimago',d:'+30% de poder y -15% de recarga.',r:'epico',price:160,mods:{pwr:1.3,cdr:.85,take:1.06}},
  },
  back:{
    ninguno:{n:'Nada',d:'Espalda libre.',r:'comun',free:1,mods:{}},
    capa:{n:'Capa',d:'Capa del color de tu ropa.',r:'comun',free:1,mods:{}},
    capaLarga:{n:'Capa larga',d:'Hasta los tobillos.',r:'comun',free:1,mods:{}},
    carcaj:{n:'Carcaj',cls:'arquero',d:'+15% de daño en disparos.',r:'comun',free:1,mods:{shotDmg:1.15}},
    baculoEspalda:{n:'Báculo menor',cls:'mago',d:'+10% de poder.',r:'comun',free:1,mods:{pwr:1.1}},
    morral:{n:'Morral',d:'Para el camino.',r:'comun',free:1,mods:{}},
    capaSombras:{n:'Capa de sombras',d:'+10% de velocidad.',r:'raro',price:70,mods:{speed:1.1}},
    arcoEspalda:{n:'Arco corto a la espalda',d:'Tu poder también dispara una flecha.',r:'raro',price:70,mods:{bonusArrow:1}},
  },
  neck:{
    ninguno:{n:'Nada',d:'Cuello libre.',r:'comun',free:1,mods:{}},
    bufanda:{n:'Bufanda',d:'Del color de tu ropa.',r:'comun',free:1,mods:{}},
    rosario:{n:'Rosario',cls:'monje',d:'Regeneras 1% de daño por segundo.',r:'comun',free:1,mods:{regen:1}},
    estola:{n:'Estola sagrada',cls:'sabio',d:'Curas +15%.',r:'comun',free:1,mods:{heal:1.15}},
    amuleto:{n:'Amuleto de vida',d:'Recibes 10% menos daño.',r:'raro',price:70,mods:{take:.9}},
  },
  arm:{
    ninguno:{n:'Nada',d:'Brazos libres.',r:'comun',free:1,mods:{}},
    brazales:{n:'Brazales de cuero',cls:'asesino',d:'Atacas 8% más rápido.',r:'comun',free:1,mods:{atkcd:.92}},
    escudoBrazo:{n:'Escudo de brazo',cls:'caballero',d:'Bloqueo más fuerte.',r:'comun',free:1,mods:{block:.25}},
    vendas:{n:'Vendas de pelea',cls:'monje',d:'+4% de daño.',r:'comun',free:1,mods:{dmg:1.04}},
    anilloPlata:{n:'Anillo de plata',d:'+8% de poder.',r:'raro',price:60,mods:{pwr:1.08}},
    guanteletes:{n:'Guanteletes de bronce',d:'+10% de empuje.',r:'raro',price:70,mods:{kb:1.1}},
    anilloFuego:{n:'Anillo de fuego',d:'+15% de daño.',r:'epico',price:150,mods:{dmg:1.15}},
  },
  legs:{
    pantalonTela:{n:'Pantalón de tela',d:'Sencillo y cómodo.',r:'comun',free:1,mods:{}},
    pantalonCuero:{n:'Pantalón de cuero',d:'+2% de velocidad.',r:'comun',free:1,mods:{speed:1.02}},
    grebas:{n:'Grebas de acero',cls:'caballero',d:'Recibes 4% menos daño; algo más lento.',r:'comun',free:1,mods:{take:.96,speed:.98}},
    tunicaLarga:{n:'Túnica larga',d:'Falda de túnica hasta los tobillos.',r:'comun',free:1,mods:{}},
    falda:{n:'Falda de batalla',d:'Ligera: +3% de velocidad.',r:'comun',free:1,fem:1,mods:{speed:1.03}},
  },
  feet:{
    botas:{n:'Botas',d:'Las de siempre.',r:'comun',free:1,mods:{}},
    botasLigeras:{n:'Botas ligeras',cls:'asesino',d:'+3% de velocidad.',r:'comun',free:1,mods:{speed:1.03}},
    botasAltas:{n:'Botas altas',cls:'arquero',d:'Hasta la rodilla.',r:'comun',free:1,mods:{}},
    botasPlacas:{n:'Botas de placas',cls:'caballero',d:'Recibes 3% menos daño.',r:'comun',free:1,mods:{take:.97}},
    zapatos:{n:'Zapatos',d:'Elegantes.',r:'comun',free:1,mods:{}},
    sandalias:{n:'Sandalias',cls:'monje',d:'+3% de velocidad.',r:'comun',free:1,mods:{speed:1.03}},
  },
  sp:{
    embestida:{n:'Embestida',cls:'caballero',d:'Carga contra el rival con un golpe fuerte.',r:'comun',free:1,cd:3.5,ico:'✦'},
    pasoSombrio:{n:'Paso sombrío',cls:'asesino',d:'Se lanza envuelto en sombras, intocable un instante.',r:'comun',free:1,cd:3,ico:'✦'},
    rayoArcano:{n:'Rayo arcano',cls:'mago',d:'Rayo veloz de mucho daño.',r:'comun',free:1,cd:4,ico:'✦'},
    giroAcero:{n:'Giro de acero',cls:'monje',d:'Gira golpeando todo a su alrededor.',r:'comun',free:1,cd:4,ico:'✦'},
    flechaCargada:{n:'Flecha cargada',cls:'arquero',d:'Tensa el arco y suelta una flecha brutal.',r:'comun',free:1,cd:4,ico:'✦'},
    luzSagrada:{n:'Luz sagrada',cls:'sabio',d:'Estallido de luz que empuja y te cura.',r:'comun',free:1,cd:4.5,ico:'✦'},
    punoTrueno:{n:'Puño de trueno',d:'Golpe cargado con onda de choque.',r:'raro',price:80,cd:3.5,ico:'✦'},
  },
  pw:{
    onda:{n:'Onda de choque',d:'Golpe al piso que empuja alrededor.',r:'comun',free:1,cd:6,ico:'☄'},
    dagasSombrias:{n:'Dagas sombrías',cls:'asesino',d:'Lanza 3 dagas moradas en abanico.',r:'comun',free:1,cd:5,ico:'☄'},
    bolaFuego:{n:'Bola de fuego',cls:'mago',d:'Proyectil que explota al impactar.',r:'comun',free:1,cd:5,ico:'☄'},
    palmaChi:{n:'Palma de chi',cls:'monje',d:'Onda de energía al frente con mucho empuje.',r:'comun',free:1,cd:5,ico:'☄'},
    lluviaFlechas:{n:'Lluvia de flechas',cls:'arquero',d:'Flechas caen del cielo donde está el rival.',r:'comun',free:1,cd:6,ico:'☄'},
    rugidoBronce:{n:'Rugido de bronce',d:'Doble onda dorada de mucho empuje.',r:'raro',price:80,cd:6,ico:'☄'},
  },
  dp:{
    jaula:{n:'Jaula de runas',d:'Encierra al rival en un círculo de barrotes por 4.5 s: no puede escapar mientras tú peleas con él.',r:'epico',price:340,cd:18,ico:'⛓',em:'⛓',dur:4.5,col:0xb46bff,act:'cage'},
    adrenalina:{n:'Adrenalina',cls:'monje',d:'+20% de velocidad por 5 s.',r:'comun',free:1,cd:14,ico:'⚡',dur:5,col:0x7dffb0,speed:1.2},
    furiaSombra:{n:'Furia de sombra',cls:'asesino',d:'+30% de velocidad y ataques más rápidos, 6 s.',r:'comun',free:1,cd:14,ico:'⚡',dur:6,col:0xb46bff,speed:1.3,cdm:.65},
    muroAcero:{n:'Muro de acero',cls:'caballero',d:'Recibes la mitad de daño y empuje; +20% de daño, 6 s.',r:'comun',free:1,cd:14,ico:'⚡',dur:6,col:0xffc94a,take:.5,dmg:1.2},
    mana:{n:'Torrente de maná',cls:'mago',d:'Tus habilidades recargan al doble por 6 s.',r:'comun',free:1,cd:15,ico:'⚡',dur:6,col:0x6ab0ff,cdBoost:2},
    concentracion:{n:'Concentración',cls:'arquero',d:'+30% de daño y alcance en disparos, 6 s.',r:'comun',free:1,cd:14,ico:'⚡',dur:6,col:0x9fff80,shot:1.3},
    bendicion:{n:'Bendición',cls:'sabio',d:'+15% de daño, -15% de daño recibido y una pequeña cura.',r:'comun',free:1,cd:14,ico:'⚡',dur:6,col:0xfff2a0,dmg:1.15,take:.85,healNow:10},
    berserker:{n:'Berserker',d:'+35% de daño por 6 s, pero recibes +15%.',r:'epico',price:160,cd:15,ico:'⚡',dur:6,col:0xff4a3a,dmg:1.35,take:1.15},
  },
  cu:{
    venda:{n:'Vendaje',d:'Te baja 25% de daño.',r:'comun',free:1,cd:15,ico:'✚',amt:25},
    regeneracion:{n:'Regeneración',cls:'monje',d:'Baja 8% por segundo durante 6 s.',r:'comun',free:1,cd:18,ico:'✚',hot:8,dur:6},
    plegaria:{n:'Plegaria',cls:'sabio',d:'Te baja 40% de daño.',r:'comun',free:1,cd:17,ico:'✚',amt:40},
    pocion:{n:'Poción',d:'Te baja 35% de daño.',r:'raro',price:70,cd:15,ico:'✚',amt:35},
    elixir:{n:'Elixir del fénix',d:'Te baja 60% de daño.',r:'legend',price:380,cd:22,ico:'✚',amt:60},
  },
};
const SLOTS=['head','face','torso','back','neck','arm','legs','feet'];
const CAT_NAMES={kit:'Barra de habilidades',ench:'Encantamiento',cls:'Clase',weapon:'Arma',head:'Cabeza',face:'Cara',hair:'Peinado',torso:'Ropa y armadura',back:'Espalda',neck:'Cuello',arm:'Brazos',legs:'Pantalón',feet:'Calzado',sp:'Especiales',pw:'Poderes',dp:'Dopas activas',cu:'Dopas activas',pas:'Dopas pasivas',disc:'Disciplina'};
const COLORS=['#7a3aa8','#a8302a','#2f6fc0','#2f8a5a','#d8892a','#3a3a4a','#c9a23a','#e0e0e8','#c0507a','#1a1a22'];
const HAIRC=['#17120f','#4a2e1a','#8a5a2a','#d8b060','#a8401e','#c8c8cc','#2a3a8a','#8a2a6a','#2a7a5a','#f0f0f4'];
// ---------- estética: sólo cambia cómo se ve, nunca los stats ni los efectos ----------
const SKINS=['#f2d0b0','#e0b08a','#c8946a','#bb8a63','#9a6a48','#7a4e34','#5a3826','#3e261a'];
const BEARDS={ninguna:'Sin vello',bigote:'Bigote',candado:'Candado',barba:'Barba completa',chivo:'Chivo'};
const MARKS={ninguna:'Nada',cicatriz:'Cicatriz',guerra:'Pintura de guerra',ojeras:'Pintura de sombra',pecas:'Pecas'};
const LOOK_SLOTS=['head','face','torso','back','neck','arm','legs','feet'];
function visOf(ch){if(!ch||!ch.look)return ch;const v={...ch};for(const s of LOOK_SLOTS){const id=ch.look[s];if(id&&CAT[s]&&CAT[s][id])v[s]=id}return v}
const BODIES={fel:'Ágil',murillo:'Fuerte',garnacho:'Delgado',angel:'Chico y veloz',fem:'Femenino',ricardo:'Atlético',emmanuel:'Robusto',samuel:'Corpulento',inge:'Rellenito',benja:'Grandote',luis:'Flaco alto'};
// cuerpos reciclados del Dojo (sin nombre ni uniforme)
const BODY_BASE={ricardo:{look:'ricardo',body:{h:1.01,w:1.06},jump:-16,health:1600,walk:3.4,back:3},emmanuel:{look:'emmanuel',body:{h:1.13,w:1.15},jump:-15,health:1640,walk:3.1,back:2.8},samuel:{look:'samuel',body:{h:1.05,w:1.22},jump:-15,health:1660,walk:3,back:2.7},inge:{look:'inge',body:{h:1,w:1.25},jump:-15,health:1620,walk:3,back:2.7},benja:{look:'benja',body:{h:1.13,w:1.25},jump:-15,health:1660,walk:2.9,back:2.6},luis:{look:'luis',body:{h:1,w:.92},jump:-16,health:1560,walk:3.5,back:3.1}};
const preset=(name,body,cls,over)=>({name,body,cls,stats:{vit:0,fue:0,def:0,agi:0,esp:0},ench:'ninguno',pas:['regenHP','regenSP','defensa'],emote:'saludo',disc:({novato:'estilista',asesino:'sombra',caballero:'peekaboo',paladin:'peekaboo',mercante:'callejero',mago:'estilista',monje:'taekwondo',arquero:'callejero',sabio:'karate'})[cls],hgt:1,bld:1,gLean:0,gHand:0,gWide:0,color:CAT.cls[cls].color,hairColor:'#17120f',hair:body==='fem'?'largo':'corto',...CAT.cls[cls].kit,...over});
const PRESETS={
  murillo:preset('Gladiador','murillo','caballero',{color:'#a8302a',torso:'gladiador',head:'diadema',back:'ninguno',arm:'guanteletes',weapon:'espadaEscudo',sp:'punoTrueno',pw:'rugidoBronce',cu:'pocion'}),
  fel:preset('Sombra','fel','asesino',{}),
  mago:preset('Hechicera azul','fem','mago',{torso:'vestidoHechicera',legs:'falda',hair:'trenza',hairColor:'#d8b060'}),
  monje:preset('Monje errante','angel','monje',{}),
  arquero:preset('Arquera del bosque','fem','arquero',{hair:'cola',hairColor:'#a8401e'}),
  sabio:preset('Sabio de la torre','murillo','sabio',{hairColor:'#c8c8cc',face:'lentes'}),
};
// ---------- disciplinas de pelea: definen la guardia, el vaivén y los golpes del combo ----------
const DISC={
  libre:{n:'Estilo libre',d:'Relajado y de lado, mano baja y suelta. Golpe, giro y recto.',sty:'fel',combo:[['jabW','jab',.8],['jabW','jab',.8],['crossW','cross'],['spinW','spin'],['hookW','hook'],['chamber','highkick']],m:{speed:1.03}},
  karate:{n:'Karate',d:'De lado y rodillas dobladas. Puño, contra y patada al cuerpo.',sty:'ricardo',combo:[['jabW','jab',.85],['crossW','cross'],['chamber','bodykick'],['jabW','jab',.85],['crossW','cross'],['chamber','highkick']],m:{dmg:1.04}},
  estilista:{n:'Boxeo estilista',d:'Hombro arriba y mano baja: combinaciones rápidas.',sty:'samuel',combo:[['jabW','jab',.75],['jabW','jab',.75],['crossW','cross',.9],['hookW','hook'],['jabW','bodyjab',.85],['crossW','cross'],['upW','upper']],m:{atkcd:.92}},
  peekaboo:{n:'Boxeo peek-a-boo',d:'Muy agachado, guantes en la cara: ganchos y uppercuts pesados.',sty:'murillo',combo:[['hookW','hook'],['hookW','headhook'],['jabW','bodyjab',.85],['upW','upper'],['hookW','hook'],['bolW','bolado']],m:{kb:1.1,speed:.97}},
  taekwondo:{n:'Taekwondo',d:'Agachadito y brincando: patadas de largo alcance.',sty:'angel',combo:[['teepW','teep',.9],['chamber','bodykick'],['chamber','highkick'],['spinW','spin'],['chamber','highkick']],m:{range:1.12,dmg:.97}},
  lucha:{n:'Lucha',d:'Abierto y listo para agarrar: rodilla, cabezazo y azote.',sty:'garnacho',combo:[['jabW','jab',.85],['guard2','knee'],['jabW','bodyjab'],['hbW','hb'],['guard2','knee'],['hbW','smash']],m:{kb:1.08,weight:.1}},
  callejero:{n:'Callejero',d:'Guardia baja y confiada: golpes sucios y pesados.',sty:'emmanuel',combo:[['jabW','jab',.85],['jabW','bodyjab'],['hookW','headhook'],['crossW','cross'],['bolW','bolado'],['hbW','hb']],m:{dmg:1.06,take:1.03}},
  muaythai:{n:'Muay thai',d:'Guardia alta y cerrada: rodilla, codo y patada baja.',sty:'luis',combo:[['jabW','jab',.85],['crossW','cross'],['chamber','lowkick'],['guard2','knee'],['crossW','bodycross'],['hookW','hook'],['chamber','highkick']],m:{kb:1.05}}};
const CLS_DISC={asesino:'libre',caballero:'peekaboo',mago:'estilista',monje:'taekwondo',arquero:'callejero',sabio:'karate'};
// ---------- inicio sin profesión, ropa de plebeyo, dopas activas y pasivas con niveles ----------
CAT.cls=Object.assign({novato:{n:'Sin profesión',d:'Plebeyo que pelea a puño limpio con técnicas de combate real. Junta puntos y elige una profesión.',r:'comun',free:1,color:'#8a6a4a',speed:4.8,weight:1,dmg:1,kb:1,cd:.95,em:'👊',
  combo:[['jabW','jab'],['crossW','cross'],['hookW','hook']],kit:{head:'ninguno',face:'ninguno',torso:'plebeyo',back:'ninguno',neck:'ninguno',arm:'ninguno',legs:'pantalonTela',feet:'sandalias',weapon:'punos',sp:'embestida',pw:'onda',dp:'adrenalina',cu:'venda'}}},CAT.cls);
for(const id of ['asesino','caballero','mago','monje','arquero','sabio']){const c=CAT.cls[id];delete c.free;c.r='raro';c.price=80}
Object.assign(CAT.cls.asesino,{em:'🗡'});Object.assign(CAT.cls.caballero,{em:'🛡'});Object.assign(CAT.cls.mago,{em:'🔮'});Object.assign(CAT.cls.monje,{em:'🥋'});Object.assign(CAT.cls.arquero,{em:'🏹'});Object.assign(CAT.cls.sabio,{em:'📜'});
Object.assign(CAT.torso,{plebeyo:{n:'Camisa de plebeyo',d:'Lino crema y cuerda de cinturón. Sin ventajas.',r:'comun',free:1,mods:{}},
  campesino:{n:'Túnica de campesino',d:'Túnica café de trabajo. Sin ventajas.',r:'comun',free:1,mods:{}},
  chaleco:{n:'Chaleco de cuero',d:'Recibes 4% menos daño.',r:'comun',price:30,mods:{take:.96}}});
Object.assign(CAT.head,{paliacate:{n:'Paliacate',d:'Pañuelo amarrado en la frente.',r:'comun',free:1,mods:{}},sombreroPaja:{n:'Sombrero de paja',d:'De campo, para el sol.',r:'comun',free:1,mods:{}}});
delete CAT.sp.embestida.cls;CAT.sp.embestida.d='Carga con un golpe fuerte (todos la tienen).';delete CAT.dp.adrenalina.cls;
// iconos (se dibujan como imagen) para lo que no es ropa
const EM={embestida:'💥',pasoSombrio:'🌑',rayoArcano:'⚡',giroAcero:'🌀',flechaCargada:'🎯',luzSagrada:'✨',punoTrueno:'⛈',onda:'🌊',dagasSombrias:'🗡',bolaFuego:'🔥',palmaChi:'🖐',lluviaFlechas:'🏹',rugidoBronce:'📯',
  adrenalina:'💨',furiaSombra:'🟣',muroAcero:'🛡',mana:'💧',concentracion:'👁',bendicion:'😇',berserker:'😡',venda:'🩹',regeneracion:'🌿',plegaria:'🙏',pocion:'🧪',elixir:'🐦‍🔥'};
for(const c of ['sp','pw','dp','cu'])for(const id in CAT[c])CAT[c][id].em=EM[id]||'✦';
// dopas activas: una sola lista para las dos teclas (3 y 4)
Object.assign(CAT.dp,CAT.cu);CAT.dp.berserker.n='Ira';CAT.dp.berserker.em='😤';
Object.assign(CAT.dp,{
  aguante:{n:'Aguante',d:'4 s sin que te aturdan; recibes 20% menos daño y 70% menos empuje.',r:'raro',price:120,tier:2,cd:16,cost:30,em:'🪨',act:'armor',dur:4,col:0xffc94a},
  furiaBerserker:{n:'Berserker',d:'Mejora de Aguante: 6 s sin aturdirte, +35% de daño, +15% de velocidad y te curas al pegar.',r:'legend',price:260,tier:3,req:'aguante',cd:20,cost:45,em:'👹',act:'berserk',dur:6,col:0xff3a2a},
  enterrarse:{n:'Enterrarse',d:'Te hundes en la tierra: invisible e intocable 1.4 s, te mueves rápido y sales con una onda.',r:'raro',price:120,tier:2,cd:14,cost:25,em:'⛏',act:'burrow',dur:1.4,col:0xc9a46a},
  desaparecer:{n:'Desaparecer',d:'Mejora de Enterrarse (ideal para asesino): invisible 3 s, la CPU te pierde y tu siguiente golpe hace +60%.',r:'legend',price:260,tier:3,req:'enterrarse',cd:18,cost:40,em:'👻',act:'vanish',dur:3,col:0xb46bff}});
CAT.cu=CAT.dp;
// dopas pasivas: se activan solas
CAT.pas={
  regenHP:{n:'Regeneración básica',d:'Si no te pegan en 2.5 s, te baja 1.2% de daño por segundo.',r:'comun',free:1,tier:1,em:'💚',k:'regen',v:1.2,col:0x6dff8e},
  regenHP2:{n:'Regeneración superior',d:'Mejora: baja 3% por segundo y empieza a los 1.5 s.',r:'epico',price:200,tier:3,req:'regenHP',em:'💖',k:'regen',v:3,wait:1.5,col:0x6dff8e},
  regenSP:{n:'Regeneración de SP',d:'+4 SP por segundo para tus especiales y dopas.',r:'comun',free:1,tier:1,em:'🔷',k:'regenSP',v:4,col:0x5ab0ff},
  regenSP2:{n:'Torrente de SP',d:'Mejora: +9 SP por segundo.',r:'epico',price:200,tier:3,req:'regenSP',em:'💠',k:'regenSP',v:9,col:0x5ab0ff},
  defensa:{n:'Guardia de hierro',d:'Al recibir un golpe: -30% de daño recibido por 4 s (cada 14 s).',r:'comun',free:1,tier:1,em:'🛡',k:'onHit',take:.7,dur:4,cd:14,col:0xffd27a},
  defensa2:{n:'Piel de piedra',d:'Mejora: -50% de daño y sin aturdirte por 5 s.',r:'epico',price:220,tier:3,req:'defensa',em:'🗿',k:'onHit',take:.5,dur:5,cd:14,armor:1,col:0xffd27a},
  frenesi:{n:'Frenesí',d:'Al conectar 3 golpes seguidos: +20% de daño y golpes más rápidos por 5 s.',r:'comun',free:1,tier:1,em:'🔥',k:'onCombo',dmg:1.2,cdm:.8,dur:5,cd:14,col:0xff7a3a},
  frenesi2:{n:'Furia sangrienta',d:'Mejora: +35% de daño, golpes mucho más rápidos y robas vida, 6 s.',r:'epico',price:220,tier:3,req:'frenesi',em:'🩸',k:'onCombo',dmg:1.35,cdm:.65,dur:6,cd:14,steal:.2,col:0xff3a3a},
  velocidad:{n:'Pies ligeros',d:'Al entrar al perímetro del rival: +25% de velocidad por 4 s.',r:'comun',free:1,tier:1,em:'💨',k:'onEngage',spd:1.25,dur:4,cd:12,col:0x9fe8ff},
  velocidad2:{n:'Viento',d:'Mejora: +40% de velocidad por 5 s y saltas más alto.',r:'epico',price:200,tier:3,req:'velocidad',em:'🌪',k:'onEngage',spd:1.4,dur:5,cd:12,jump:1.15,col:0x9fe8ff},
  reflejo:{n:'Reflejo de daño',d:'Al cubrirte, le regresas 40% del golpe a quien te pegó.',r:'raro',price:120,tier:2,em:'🪞',k:'reflect',v:.4,col:0xd8e8ff},
  reflejo2:{n:'Espejo',d:'Mejora: regresas 80% del golpe y lo empujas.',r:'legend',price:260,tier:3,req:'reflejo',em:'💎',k:'reflect',v:.8,push:1,col:0xd8e8ff},
  parry:{n:'Parry',d:'Si activas la guardia justo antes del golpe (0.25 s), no te hace nada y aturdes al rival.',r:'raro',price:120,tier:2,em:'⚔',k:'parry',win:.25,stun:.6,col:0xffffff},
  parry2:{n:'Contraataque perfecto',d:'Mejora: ventana más amplia y contestas con un golpe automático.',r:'legend',price:260,tier:3,req:'parry',em:'⚡',k:'parry',win:.38,stun:.8,riposte:1,col:0xffffff},
  vampiro:{n:'Sed de sangre',d:'Recuperas 10% del daño que haces.',r:'raro',price:140,tier:2,em:'🦇',k:'steal',v:.1,col:0xc0304a},
  ultimo:{n:'Último aliento',d:'Con menos de 25% de vida: +25% de daño y -20% de daño recibido.',r:'raro',price:140,tier:2,em:'💀',k:'lowHP',col:0xff5a5a}};
const TIER=['','Básica','Intermedia','Superior'];
// disciplinas: las de combate real son gratis; las artes avanzadas se compran
Object.assign(DISC.estilista,{free:1,r:'comun',em:'🥊'});Object.assign(DISC.peekaboo,{n:'Boxeo fajador',d:'Agachado, guantes en la cara: ganchos y uppercuts pesados.',free:1,r:'comun',em:'🥊'});
Object.assign(DISC.callejero,{free:1,r:'comun',em:'👊'});
DISC.kickboxing={n:'Kickboxing',d:'Guardia alta y rebote: puños rápidos rematados con patada alta.',sty:'kick',combo:[['jabW','jab',.8],['crossW','cross'],['hookW','hook'],['chamber','lowkick'],['jabW','jab',.8],['crossW','cross'],['chamber','highkick']],m:{range:1.05},free:1,r:'comun',em:'🦵'};
Object.assign(DISC.karate,{r:'raro',price:80,em:'🥋'});Object.assign(DISC.taekwondo,{r:'raro',price:80,em:'🦶'});Object.assign(DISC.muaythai,{sty:'thai',r:'epico',price:110,em:'🇹🇭'});
Object.assign(DISC.lucha,{r:'epico',price:110,em:'🤼'});Object.assign(DISC.libre,{n:'Estilo libre (K\')',r:'epico',price:120,em:'🌀'});
CAT.disc=DISC;
DOJO.STYLE.kick={guard:{sp:-.1,hd:.14,sy:-.48,hy:-.24,aFu:1.08,aFf:2.4,aFx:.3,aNu:.98,aNf:2.48,aNx:.34,lFt:.32,lFs:-.44,lNt:-.3,lNs:-.34,wrF:.35,wrN:.35},
  block:{sp:-.2,hd:.3,sy:-.2,aFu:1.25,aFf:2.4,aFx:.3,aNu:1.2,aNf:2.45,aNx:.32},weave:{sy:.16,sp:.06,spd:.14},amp:1.2,twist:1.22};
DOJO.STYLE.thai={guard:{sp:.02,hd:.08,sy:-.38,hy:-.16,aFu:1.2,aFf:2.15,aFx:.2,aNu:1.12,aNf:2.2,aNx:.24,lFt:.24,lFs:-.3,lNt:-.22,lNs:-.2,ftF:.25,wrF:.6,wrN:.6},
  block:{sp:-.12,hd:.28,sy:-.2,aFu:1.3,aFf:2.4,aFx:.3,aNu:1.25,aNf:2.45,aNx:.32},weave:{sy:.07,sp:.03,spd:.07},amp:1.18,twist:1.2};
CLS_DISC.novato='estilista';
// burlas y poses de victoria (tecla T)
const EMOTES={saludo:{n:'Saludo',em:'🙌',p:{aNu:3.02,aNf:.25,aNx:-.2,aFu:.12,aFf:.35,sp:.08,hd:.22,sy:-.1,lFt:.18,lFs:-.12,lNt:-.16,lNs:-.08}},
  reverencia:{n:'Reverencia',em:'🙇',p:{sp:-.9,hd:.5,aFu:.3,aFf:1.9,aFx:.2,aNu:.3,aNf:1.9,aNx:.2,sy:0,lFt:.1,lFs:-.1,lNt:-.1,lNs:-.1}},
  flexion:{n:'Músculo',em:'💪',p:{aFu:1.5,aFf:2.6,aFx:1.2,aNu:1.5,aNf:2.6,aNx:1.2,sp:.15,hd:.1,sy:0,lFt:.25,lFs:-.2,lNt:-.25,lNs:-.2}},
  burla:{n:'Ven aquí',em:'🫴',p:{aFu:1.45,aFf:.6,aFx:.2,aNu:.2,aNf:.8,sp:.12,hd:.25,sy:-.5,lFt:.2,lFs:-.2,lNt:-.2,lNs:-.1}},
  meditar:{n:'Meditar',em:'🧘',p:{lFt:1.5,lFs:-2.5,lNt:1.5,lNs:-2.5,sp:.05,hd:-.1,aFu:.4,aFf:1.6,aFx:.5,aNu:.4,aNf:1.6,aNx:.5,by:-34}}};

// ---------- profesión Pistolero (gunslinger) y habilidades nuevas por estilo ----------
CAT.cls.pistolero={n:'Pistolero',d:'Gunslinger: revólveres rápidos a distancia, granadas y rodadas para esquivar.',r:'raro',price:80,color:'#9a6a32',speed:5.1,weight:.92,dmg:.95,kb:.85,cd:.9,em:'🤠',
  combo:[['jabW','jab'],['crossW','cross'],['upW','jab']],kit:{head:'sombreroVaquero',face:'ninguno',torso:'gabardina',back:'ninguno',neck:'bufanda',arm:'ninguno',legs:'pantalonCuero',feet:'botasAltas',weapon:'revolveres',sp:'tiroRapido',pw:'granada',dp:'rodar',cu:'venda'}};
Object.assign(CAT.weapon,{
  revolveres:{n:'Revólveres gemelos',cls:'pistolero',d:'Disparos muy rápidos con las dos manos; el remate suelta 3 tiros.',r:'comun',free:1,ranged:'bullet',range:9,dmg:.55,kb:.5,cd:.5},
  escopeta:{n:'Escopeta',cls:'pistolero',d:'5 perdigones de corto alcance; mucho daño de cerca.',r:'epico',price:140,ranged:'shell',range:4,dmg:1.15,kb:1,cd:1.05},
  rifle:{n:'Rifle largo',cls:'pistolero',d:'Bala lenta de cargar pero de mucho alcance y daño.',r:'epico',price:160,ranged:'rifle',range:12,dmg:1.5,kb:1,cd:1.35}});
Object.assign(CAT.torso,{gabardina:{n:'Gabardina de pistolero',cls:'pistolero',d:'Abrigo largo de cuero: recibes 5% menos daño.',r:'comun',free:1,mods:{take:.95}}});
Object.assign(CAT.head,{sombreroVaquero:{n:'Sombrero vaquero',cls:'pistolero',d:'Ala ancha y copa abollada.',r:'comun',free:1,mods:{}}});
CLS_DISC.pistolero='callejero';
DISC.sombra={n:'Asesino de sombras',d:'Bajo y sigiloso: tajo en X, estocada doble, revés, giro y puñalada baja.',sty:'assa',
   combo:[['jabW','jab',.75],['crossW','cross',.8],['spinW','spin'],['guard2','knee'],['chamber','lowkick'],['rhC','rh']],m:{speed:1.05,atkcd:.94},free:1,r:'comun',em:'🗡️'};
 CLS_DISC.asesino='sombra';
PRESETS.pistolero=preset('Pistolera','fem','pistolero',{hair:'cola',hairColor:'#a8401e',color:'#9a6a32'});
// especiales nuevos
Object.assign(CAT.sp,{
  golpeSombra:{n:'Golpe sombra',cls:'asesino',d:'Apareces detrás del rival y lo apuñalas por la espalda (doble daño).',r:'raro',price:90,cd:6,cost:30,em:'🔪'},
  rafaga:{n:'Ráfaga de cuchillas',cls:'asesino',d:'6 cortes rapidísimos mientras avanzas.',r:'epico',price:150,cd:6,cost:35,em:'⚔'},
  cargaEscudo:{n:'Carga de escudo',cls:'caballero',d:'Embistes con el escudo y aturdes 1 s (tanque).',r:'raro',price:90,cd:6,cost:30,em:'🛡'},
  tiroRapido:{n:'Tiro rápido',cls:'pistolero',d:'Vacías el tambor: 6 disparos en abanico.',r:'comun',free:1,cd:5,cost:25,em:'💥'},
  disparoPerforante:{n:'Disparo perforante',cls:'pistolero',d:'Bala o flecha pesada que atraviesa y empuja (también para arqueros).',r:'raro',price:100,cd:6,cost:35,em:'🎯'}});
Object.assign(CAT.pw,{
  danzaCuchillas:{n:'Danza de cuchillas',cls:'asesino',d:'Giras rodeado de cuchillas que cortan 4 veces alrededor.',r:'raro',price:110,cd:8,cost:40,em:'🌀'},
  terremoto:{n:'Terremoto',cls:'caballero',d:'Golpe al suelo: grieta que aturde 1.2 s a tu alrededor (tanque).',r:'raro',price:110,cd:9,cost:45,em:'🌋'},
  granada:{n:'Granada',cls:'pistolero',d:'La lanzas donde está el rival y explota en área.',r:'comun',free:1,cd:7,cost:40,em:'💣'},
  tormenta:{n:'Tormenta',cls:'mago',d:'3 rayos caen sobre el rival y a su alrededor.',r:'epico',price:140,cd:8,cost:45,em:'🌩'}});
// dopas activas nuevas
Object.assign(CAT.dp,{
  acecho:{n:'Acecho',cls:'asesino',d:'Te escondes 4 s: casi invisible, más rápido y tu siguiente golpe es crítico.',r:'raro',price:120,tier:2,cd:15,cost:30,em:'🐾',act:'stalk',dur:4,col:0x8a6aff},
  provocar:{n:'Provocar',cls:'caballero',d:'Tanque: 5 s recibes 40% menos daño y no te aturden en 2 s.',r:'raro',price:100,tier:2,cd:15,cost:25,em:'📣',act:'taunt',dur:5,col:0xffc94a},
  fortaleza:{n:'Fortaleza',cls:'caballero',d:'Mejora de Provocar: 6 s sin aturdirte, mitad de daño y regeneras.',r:'legend',price:240,tier:3,req:'provocar',cd:20,cost:45,em:'🏰',act:'fortress',dur:6,col:0xffe07a},
  rodar:{n:'Rodar',cls:'pistolero',d:'Rueda hacia donde te mueves, intocable un instante.',r:'comun',free:1,cd:4,cost:15,em:'🔄',act:'roll',dur:.35,col:0xd8c8a0},
  ojoHalcon:{n:'Ojo de halcón',cls:'arquero',d:'6 s: tus disparos hacen +35% de daño y llegan más lejos.',r:'raro',price:110,tier:2,cd:16,cost:30,em:'🦅',act:'hawk',dur:6,col:0x7dff9a},
  segundoAire:{n:'Segundo aire',d:'Recuperas 18% de daño y 60 de SP al instante.',r:'raro',price:100,tier:2,cd:22,cost:0,em:'🌬',act:'wind',col:0x9fe8ff}});
for(const k of ['aguante','furiaBerserker'])CAT.dp[k].d+=' (para todos).';
// buffs de soporte: los puede aprender cualquiera para armar híbridos
Object.assign(CAT.dp,{
  escudoLuz:{n:'Escudo de luz',d:'Soporte: una barrera absorbe los próximos 18 de daño (8 s).',r:'raro',price:110,tier:2,cd:16,cost:30,em:'🔆',act:'shield',v:18,dur:8,col:0x9fe8ff},
  celeridad:{n:'Celeridad',d:'Soporte: +30% de velocidad y golpes 25% más rápidos por 5 s.',r:'raro',price:100,tier:2,cd:15,cost:30,em:'⏩',act:'haste',dur:5,col:0x7dffe0},
  fuerzaGigante:{n:'Fuerza de gigante',d:'Soporte: +30% de daño y de empuje por 6 s.',r:'raro',price:110,tier:2,cd:16,cost:35,em:'💪',act:'might',dur:6,col:0xff8a3a},
  purificar:{n:'Purificar',d:'Soporte: te quita el aturdimiento, 3 s sin que te aturdan y curas 8%.',r:'raro',price:100,tier:2,cd:14,cost:25,em:'💧',act:'cleanse',col:0xbfefff},
  auraVampirica:{n:'Aura vampírica',d:'Soporte: recuperas 20% del daño que haces por 6 s.',r:'epico',price:150,tier:2,cd:18,cost:35,em:'🧛',act:'vamp',dur:6,col:0xc0304a},
  cantoGuerra:{n:'Canto de guerra',d:'Soporte: +15% de daño, -15% de daño recibido y +8 SP/s por 8 s.',r:'epico',price:170,tier:3,cd:22,cost:40,em:'🥁',act:'warsong',dur:8,col:0xffd84a},
  espinas:{n:'Espinas',d:'Soporte: devuelves 30% del daño de los golpes que recibes por 6 s.',r:'raro',price:120,tier:2,cd:16,cost:30,em:'🌵',act:'thorns',dur:6,col:0x8acb5a}});
Object.assign(CAT.pas,{
  manantial:{n:'Manantial',d:'Soporte: cada 10 s te curas 6% solo.',r:'raro',price:140,tier:2,em:'⛲',k:'pulseHeal',v:6,every:10,col:0x6dff8e},
  ultimaBarrera:{n:'Última barrera',d:'Soporte: al llegar a la mitad de tu vida, te sale un escudo de 20 (una vez por vida).',r:'raro',price:140,tier:2,em:'🛡',k:'lowShield',v:20,col:0x9fe8ff}});
// ===================== RPG: stats, vida por equipo, elementos y estados, invocaciones y conjuntos =====================
const ELEM={corte:{n:'Corte',em:'🗡',col:0xe8f2ff},quemar:{n:'Quemar',em:'🔥',col:0xff7a2a},aturdir:{n:'Aturdir',em:'💫',col:0xffe07a},embrujar:{n:'Embrujar',em:'🔮',col:0xb46bff},
  desangrar:{n:'Desangrar',em:'🩸',col:0xd0202a},congelar:{n:'Congelar',em:'❄',col:0x9fe0ff},mojar:{n:'Mojar',em:'💧',col:0x4a9fff},electro:{n:'Electrocutar',em:'⚡',col:0xffee5a}};
const WEAPON_ELEM={punos:'aturdir',dagas:'desangrar',espadaEscudo:'corte',espadaLarga:'corte',lanza:'desangrar',martillo:'aturdir',guadana:'embrujar',baston:'aturdir',
  baculo:'quemar',baculoArcano:'electro',cetro:'embrujar',arco:'corte',arcoElfico:'congelar',revolveres:'desangrar',escopeta:'aturdir',rifle:'desangrar'};
// encantamiento del arma: cambia el tipo de daño
CAT.ench={ninguno:{n:'Sin encantar',d:'Tu arma pega con su propio tipo de daño.',r:'comun',free:1,em:'⚪'},
  fuego:{n:'Encanto de fuego',d:'Tus golpes queman (daño por segundo). El agua lo apaga.',r:'raro',price:90,em:'🔥',el:'quemar',col:0xff7a2a},
  hielo:{n:'Encanto de hielo',d:'Tus golpes congelan: el rival se alenta y a la 3ª vez se congela.',r:'raro',price:90,em:'❄',el:'congelar',col:0x9fe0ff},
  rayo:{n:'Encanto de rayo',d:'Tus golpes electrocutan; contra un rival mojado hacen +50% y lo paralizan.',r:'raro',price:90,em:'⚡',el:'electro',col:0xffee5a},
  agua:{n:'Encanto de agua',d:'Tus golpes mojan: apagan el fuego y lo dejan débil al rayo y al hielo.',r:'raro',price:70,em:'💧',el:'mojar',col:0x4a9fff},
  sangre:{n:'Encanto de sangre',d:'Tus golpes desangran (se acumula hasta 5 veces).',r:'raro',price:90,em:'🩸',el:'desangrar',col:0xd0202a},
  sombra:{n:'Encanto de sombra',d:'Tus golpes embrujan: el rival pega menos y recupera menos SP.',r:'epico',price:120,em:'🔮',el:'embrujar',col:0xb46bff},
  trueno:{n:'Encanto de trueno',d:'Tus golpes aturden más seguido.',r:'epico',price:120,em:'💫',el:'aturdir',col:0xffe07a}};
// vida y resistencias del equipo
const ITEM_STATS={
  torso:{caballero:{hp:28,res:{corte:.25,desangrar:.2}},paladin:{hp:32,res:{embrujar:.3,corte:.2}},gladiador:{hp:18,res:{aturdir:.15}},asesino:{hp:8,res:{desangrar:.15}},mago:{hp:6,res:{embrujar:.25,quemar:.15}},
    archimago:{hp:12,res:{embrujar:.35,electro:.25}},monje:{hp:12,res:{aturdir:.25}},arquero:{hp:10,res:{congelar:.15}},sabio:{hp:10,res:{embrujar:.2}},explorador:{hp:12,res:{mojar:.2}},
    vestido:{hp:8,res:{embrujar:.1}},vestidoHechicera:{hp:10,res:{embrujar:.3,quemar:.15}},gabardina:{hp:14,res:{mojar:.3,corte:.1}},chaleco:{hp:8,res:{corte:.1}}},
  head:{cascoCaballero:{hp:12,res:{aturdir:.2}},cascoPaladin:{hp:14,res:{aturdir:.2,embrujar:.1}},capucha:{hp:4},capuchaArquero:{hp:4,res:{mojar:.15}},sombreroMago:{hp:4,res:{embrujar:.15}},
    corona:{hp:8,res:{embrujar:.2}},diadema:{hp:6},aroSabio:{hp:5,res:{electro:.15}},sombreroVaquero:{hp:5,res:{quemar:.1}},sombreroPaja:{hp:2,res:{quemar:.1}}},
  arm:{escudoBrazo:{hp:10,res:{corte:.15}},guanteletes:{hp:8,res:{electro:.2}},brazales:{hp:5},anilloFuego:{res:{quemar:.35,congelar:.15}},anilloPlata:{res:{embrujar:.25}},vendas:{hp:3}},
  legs:{grebas:{hp:12,res:{corte:.15}},pantalonCuero:{hp:6,res:{desangrar:.1}},tunicaLarga:{hp:4,res:{embrujar:.1}},falda:{hp:4}},
  feet:{botasPlacas:{hp:10,res:{congelar:.2}},botasAltas:{hp:6,res:{mojar:.2}},botasLigeras:{hp:3},botas:{hp:4}},
  neck:{amuleto:{hp:15},bufanda:{hp:4,res:{congelar:.25}},rosario:{res:{embrujar:.3}},estola:{hp:6,res:{embrujar:.2}}},
  back:{capa:{hp:4},capaLarga:{hp:6,res:{quemar:.1}},capaSombras:{hp:5,res:{embrujar:.2}},morral:{hp:4}}};
for(const c in ITEM_STATS)for(const id in ITEM_STATS[c]){const it=CAT[c]&&CAT[c][id];if(!it)continue;const S=ITEM_STATS[c][id];it.hp=S.hp||0;it.res=S.res||{};
  const tx=[S.hp?'+'+S.hp+' vida':'',...Object.keys(S.res||{}).map(e=>'resiste '+ELEM[e].n.toLowerCase()+' '+Math.round(S.res[e]*100)+'%')].filter(Boolean).join(', ');if(tx)it.d=(it.d||'')+' ('+tx+')'}
for(const id in WEAPON_ELEM){const w=CAT.weapon[id];if(w){w.el=WEAPON_ELEM[id];w.d=(w.d||'')+' Daño: '+ELEM[w.el].em+' '+ELEM[w.el].n+'.'}}
// conjuntos: juntar piezas del mismo juego da bonos (incluye el arma)
const SETS={
  caballero:{n:'Juego del Caballero',em:'🛡',pieces:{head:'cascoCaballero',torso:'caballero',legs:'grebas',feet:'botasPlacas',arm:'escudoBrazo',weapon:'espadaEscudo'},b:[[2,'+15 vida',{hp:15}],[4,'+15% defensa y resiste aturdir',{take:.85,res:{aturdir:.3}}],[6,'Inquebrantable: los golpes normales no te aturden',{armorNormal:1}]]},
  paladin:{n:'Juego del Paladín',em:'✨',pieces:{head:'cascoPaladin',torso:'paladin',legs:'grebas',feet:'botasPlacas',neck:'estola',weapon:'martillo'},b:[[2,'+15 vida',{hp:15}],[4,'Regeneras 1.5% por segundo',{regen:1.5}],[6,'Tus golpes embrujan y resistes todo 20%',{elem:'embrujar',resAll:.2}]]},
  asesino:{n:'Juego del Asesino',em:'🗡',pieces:{head:'capucha',face:'mascara',torso:'asesino',back:'capaSombras',feet:'botasLigeras',weapon:'dagas'},b:[[2,'+8% velocidad',{speed:1.08}],[4,'+12% de esquivar golpes',{dodge:.12}],[6,'Tus críticos y contras hacen +30%',{crit:1.3}]]},
  mago:{n:'Juego del Archimago',em:'🔮',pieces:{head:'sombreroMago',torso:'archimago',legs:'tunicaLarga',back:'baculoEspalda',arm:'anilloFuego',weapon:'baculoArcano'},b:[[2,'+15% poder',{pwr:1.15}],[4,'+5 SP por segundo',{spr:5}],[6,'Tus habilidades cuestan 30% menos SP',{costM:.7}]]},
  pistolero:{n:'Juego del Pistolero',em:'🤠',pieces:{head:'sombreroVaquero',torso:'gabardina',legs:'pantalonCuero',feet:'botasAltas',neck:'bufanda',weapon:'revolveres'},b:[[2,'+12 vida',{hp:12}],[4,'Disparos 15% más rápidos',{atkcd:.85}],[6,'Tus balas desangran y llegan más lejos',{elem:'desangrar',shot:1.25}]]},
  monje:{n:'Juego del Monje',em:'🥋',pieces:{torso:'monje',neck:'rosario',arm:'vendas',legs:'pantalonTela',feet:'sandalias',weapon:'baston'},b:[[2,'+10 vida',{hp:10}],[4,'+10% velocidad y resiste aturdir',{speed:1.1,res:{aturdir:.3}}],[6,'Cada 3 golpes recuperas 10 SP',{chainSP:1}]]},
  arquero:{n:'Juego del Arquero',em:'🏹',pieces:{head:'capuchaArquero',torso:'arquero',back:'carcaj',legs:'pantalonCuero',feet:'botasLigeras',weapon:'arcoElfico'},b:[[2,'+8% velocidad',{speed:1.08}],[4,'Flechas 20% más dañinas',{shotDmg:1.2}],[6,'Tus flechas congelan',{elem:'congelar'}]]}};
function setCount(ch,S){let n=0;for(const k in S.pieces)if(ch[k]===S.pieces[k])n++;return n}
function activeSets(ch){const out=[];for(const id in SETS){const S=SETS[id],n=setCount(ch,S);if(n>=2)out.push({id,S,n,b:S.b.filter(b=>n>=b[0])})}return out}
function itemSets(cat,id){const r=[];for(const k in SETS)if(SETS[k].pieces[cat]===id)r.push(k);return r}
// stats que se mejoran con puntos
const STATS={vit:{n:'Vitalidad',em:'❤',d:'+8 de vida, +7 de resistencia, más regeneración natural y recuperas resistencia más rápido'},fue:{n:'Fuerza',em:'💪',d:'+3% de daño por punto'},def:{n:'Defensa',em:'🛡',d:'-2.5% de daño recibido, +6 de guardia y +3 de resistencia por punto'},
  agi:{n:'Agilidad',em:'💨',d:'+2% de velocidad, +1% de esquivar y -1% de tiempo de casteo por punto'},esp:{n:'Espíritu',em:'✨',d:'+4% de poder de habilidades, +2.5% de ataque mágico con báculo o cetro, -2.5% de tiempo de casteo y +0.4 SP/s por punto'}};
const STAT_MAX=20;
const statSpent=c=>Object.values(c.stats||{}).reduce((a,b)=>a+b,0);
const statCost=c=>20+statSpent(c)*6;

// ---------- bonus base por profesión y disciplina (estilo Ragnarok) + stats del equipo de compra ----------
const CLS_BASE={novato:{vit:2,fue:2,def:1,agi:1,esp:1},asesino:{agi:6,fue:2,vit:1,flee:.05},caballero:{vit:6,def:4,fue:2},mago:{esp:7,def:1,matk:1},
  monje:{vit:3,agi:4,fue:3},arquero:{agi:5,fue:3,esp:1},sabio:{esp:6,def:2,vit:2},pistolero:{agi:4,fue:4,vit:1}};
const DISC_BASE={estilista:{agi:2,fue:1},peekaboo:{vit:2,fue:2},callejero:{fue:2,vit:1},karate:{fue:2,def:1},taekwondo:{agi:3},lucha:{vit:2,def:2},
  muaythai:{fue:2,vit:1},kickboxing:{agi:1,fue:2},libre:{agi:2,esp:1},sombra:{agi:3,fue:1}};
// lo que compras en la tienda compensa lo que le falta a tu profesión
const ITEM_ST={torso:{caballero:{vit:2,def:2,agi:-1},paladin:{vit:2,def:2,esp:1,agi:-1},gladiador:{fue:2,vit:1},asesino:{agi:2},mago:{esp:2},archimago:{esp:3},monje:{agi:1,vit:1},arquero:{agi:2},sabio:{esp:2},explorador:{agi:1,vit:1},vestidoHechicera:{esp:2},gabardina:{def:1,agi:1},chaleco:{agi:1}},
  head:{cascoCaballero:{vit:2,def:1},cascoPaladin:{vit:2,esp:1},capucha:{agi:1},capuchaArquero:{agi:1},sombreroMago:{esp:2},corona:{esp:1,vit:1},diadema:{esp:1},aroSabio:{esp:2},sombreroVaquero:{fue:1}},
  arm:{escudoBrazo:{def:3},guanteletes:{fue:2},brazales:{agi:1,fue:1},anilloFuego:{esp:2},anilloPlata:{esp:1,def:1},vendas:{fue:1}},
  legs:{grebas:{def:2,vit:1},pantalonCuero:{agi:1},tunicaLarga:{esp:1}},feet:{botasPlacas:{def:2,agi:-1},botasAltas:{vit:1},botasLigeras:{agi:2},sandalias:{agi:1}},
  neck:{amuleto:{vit:2},bufanda:{vit:1},rosario:{esp:2},estola:{esp:2}},back:{capa:{agi:1},capaLarga:{def:1},capaSombras:{agi:2},carcaj:{agi:1},baculoEspalda:{esp:1}}};
const ST_EM={vit:'❤',fue:'💪',def:'🛡',agi:'💨',esp:'✨'};
const stTxt=o=>Object.keys(ST_EM).filter(k=>o[k]).map(k=>ST_EM[k]+(o[k]>0?'+':'')+o[k]).join(' ')+(o.flee?' · esquiva +'+Math.round(o.flee*100)+'%':'')+(o.matk?' · ataque mágico +':'');
for(const k in CLS_BASE)if(CAT.cls[k])CAT.cls[k].d=(CAT.cls[k].d||'')+' Bonus base: '+stTxt(CLS_BASE[k]);
for(const k in DISC_BASE)if(DISC[k])DISC[k].d=(DISC[k].d||'')+' Bonus: '+stTxt(DISC_BASE[k]);
for(const c in ITEM_ST)for(const id in ITEM_ST[c]){const it=CAT[c]&&CAT[c][id];if(!it)continue;it.st=ITEM_ST[c][id];it.d=(it.d||'')+' ['+stTxt(it.st)+']'}
// stats que cuentan en la pelea: los que compraste + bonus de profesión y disciplina + equipo
function statParts(ch){const b=ch.stats||{},cl=CLS_BASE[ch.cls]||{},ds=DISC_BASE[ch.disc]||{},it={};
  for(const s of SLOTS){const x=CAT[s]&&CAT[s][ch[s]];if(x&&x.st)for(const k in x.st)it[k]=(it[k]||0)+(ch.cls==='mercante'&&x.st[k]>0?Math.round(x.st[k]*1.5):x.st[k])}
  const base={},tot={};for(const k of Object.keys(ST_EM)){base[k]=(cl[k]||0)+(ds[k]||0);tot[k]=Math.max(0,(b[k]||0)+base[k]+(it[k]||0))}
  return {buy:b,base,it,tot,flee:cl.flee||0,matk:!!cl.matk}}
// se suma a lo que ya calcula specFrom
function rpgSpec(ch,C){const SP=statParts(ch),st=SP.tot,sets=activeSets(ch);let hp=100+(st.vit||0)*8,res={},dodge=(st.agi||0)*.01+SP.flee,extra={};
  for(const s of SLOTS){const it=CAT[s][ch[s]];if(!it)continue;hp+=it.hp||0;for(const e in it.res||{})res[e]=(res[e]||0)+it.res[e]}
  for(const A of sets)for(const [,,b] of A.b){if(b.hp)hp+=b.hp;for(const e in b.res||{})res[e]=(res[e]||0)+b.res[e];if(b.resAll)for(const e in ELEM)res[e]=(res[e]||0)+b.resAll;
    if(b.dodge)dodge+=b.dodge;if(b.take)C.mods.take*=b.take;if(b.speed)C.speed*=b.speed;if(b.pwr)C.mods.pwr*=b.pwr;if(b.atkcd)C.atk.cd*=b.atkcd;if(b.shotDmg)C.mods.shotDmg*=b.shotDmg;if(b.shot)C.mods.shot*=b.shot;
    if(b.regen)C.mods.regen+=b.regen;for(const k of ['spr','costM','crit','armorNormal','chainSP','elem'])if(b[k]!=null)extra[k]=b[k]}
  C.atk.dmg*=1+(st.fue||0)*.03;C.mods.take*=Math.max(.4,1-(st.def||0)*.025);C.speed*=1+(st.agi||0)*.02;C.mods.pwr*=1+(st.esp||0)*.04;extra.spr=(extra.spr||0)+(st.esp||0)*.4;{const gr=WGRIP[ch.weapon];if(gr==='wand'||gr==='staff2'||C.atk.ranged==='orb')C.atk.dmg*=1+(st.esp||0)*(SP.matk?.035:.025)}
  for(const e in res)res[e]=Math.min(.8,res[e]);
  const en=CAT.ench[ch.ench||'ninguno'];C.elem=(en&&en.el)||extra.elem||WEAPON_ELEM[ch.weapon]||'aturdir';
  const shieldG=(ch.weapon==='espadaEscudo'?40:0)+(ch.arm==='escudoBrazo'?25:0)+(ch.weapon==='lanza'||ch.weapon==='baston'?10:0);
  Object.assign(C,{castR:Math.min(.6,(st.esp||0)*.025+(st.agi||0)*.01),critC:Math.min(.3,.05+(st.agi||0)*.004+(st.fue||0)*.002),vitT:st.vit||0,staMax:Math.round((140+(st.vit||0)*7+(st.def||0)*3+(st.esp||0)*2+({caballero:40,monje:30,novato:10,pistolero:10,arquero:10}[ch.cls]||0)+({lucha:20,peekaboo:15,muaythai:15,callejero:10}[ch.disc]||0))*({murillo:1.1,samuel:1.1,benja:1.1,emmanuel:1.08,inge:1.05}[ch.body]||1)),grdMax:Math.round(100+(st.def||0)*6+shieldG+sets.reduce((s,A)=>s+(A.id==='caballero'||A.id==='paladin'?A.n*6:0),0)),maxHP:Math.round(hp),res,dodge:Math.min(.35,dodge),sets:sets.map(a=>a.id+':'+a.n),rx:extra});return C}
const maxHP=p=>(p.C&&p.C.maxHP)||100;
// ---------- estados alterados ----------
function stApply(a,o,A){if(!a||!o||o.dead)return;const el=A.elem||(a.C&&a.C.elem);if(!el||A.thorn)return;const r=(o.C.res||{})[el]||0,k=1-r,S=o.st||(o.st={});
  const chance=A.normal?.55:1;if(R()>chance&&el!=='corte')return;
  if(el==='corte'){A.dmg*=1+.1*k;return}
  if(el==='quemar'){if(S.wet>0){S.wet=0;floatTxt(o,'¡vapor!',0xdfe8ff,.6);return}if(S.freeze>0){S.freeze=0;S.fz=0;A.dmg*=1.3;floatTxt(o,'¡derrite!',0xff9a3a,.6)}S.burn=3*k;S.burnD=1.3;return}
  if(el==='desangrar'){S.bleed=4*k;S.bleedN=Math.min(5,(S.bleedN||0)+1);return}
  if(el==='congelar'){if(S.burn>0){S.burn=0;return}S.fz=(S.fz||0)+(S.wet>0?2:1);S.slow=2.2*k;if(S.fz>=3){S.fz=0;S.freeze=.85*k;o.stun=Math.max(o.stun,.85*k);floatTxt(o,'¡congelado!',0x9fe0ff,.7)}return}
  if(el==='mojar'){S.wet=4*k;S.burn=0;return}
  if(el==='electro'){const w=S.wet>0;A.dmg*=w?1.5:1.08;o.stun=Math.max(o.stun,(w?.5:.12)*k);S.shock=.5;if(w){S.wet=0;floatTxt(o,'¡electrocutado!',0xffee5a,.7)}return}
  if(el==='embrujar'){S.curse=4*k;return}
  if(el==='aturdir'){if(R()<.3*k){o.stun=Math.max(o.stun,.45*k);floatTxt(o,'aturdido',0xffe07a,.6)}}}
// desangrar anula la regeneración; quemar y maldición la bajan a la mitad; electro y congelar un poco
function regenK(p){const S=p.st||{};if(S.bleed>0)return 0;if(S.poison>0)return .2*(S.burn>0?.5:1);let k=1;if(S.burn>0)k*=.5;if(S.curse>0)k*=.5;if(S.shock>0)k*=.75;if(S.slow>0)k*=.85;return k}
function stTick(p,dt){const S=p.st;if(!S)return;const tk=k=>{if(S[k]>0)S[k]-=dt};
  if(S.poison>0){S.poison-=dt;p.pct+=1.3*dt;p.sta=Math.max(1,(p.sta??100)-1.5*dt);if(R()<.25)spark(p.x+(R()-.5)*.5,p.y+.5+R()*1.5,p.z+(R()-.5)*.5,0x7dff5a,.3)}
  if(S.burn>0){p.pct+=S.burnD*dt;if(R()<.5)spark(p.x+(R()-.5)*.5,p.y+.4+R()*1.6,p.z+(R()-.5)*.5,R()<.5?0xff7a2a:0xffc84a,.4)}
  if(S.bleed>0){p.pct+=.5*S.bleedN*dt;if(R()<.25)spark(p.x+(R()-.5)*.4,p.y+.6+R()*1.2,p.z+(R()-.5)*.4,0xd0202a,.3)}else S.bleedN=0;
  if(S.slow>0&&R()<.2)spark(p.x+(R()-.5)*.6,p.y+R()*2,p.z+(R()-.5)*.6,0x9fe0ff,.3);
  if(S.wet>0&&R()<.2)spark(p.x+(R()-.5)*.5,p.y+R()*1.8,p.z+(R()-.5)*.5,0x4a9fff,.3);
  if(S.shock>0&&R()<.5)spark(p.x+(R()-.5)*.7,p.y+R()*2,p.z+(R()-.5)*.7,0xffee5a,.35);
  if(S.curse>0&&R()<.25)spark(p.x+(R()-.5)*.6,p.y+1.6+R()*.8,p.z+(R()-.5)*.6,0xb46bff,.35);
  for(const k of ['burn','bleed','slow','wet','shock','curse','freeze'])tk(k)}
const stSpd=p=>p.st?(p.st.freeze>0?0:(p.st.slow>0?.6:1)*(p.st.sand>0?.35:1)):1;
const stDmg=p=>p.st&&p.st.curse>0?.8:1;
function stIcons(p){const S=p.st||{},m={burn:'quemar',bleed:'desangrar',slow:'congelar',wet:'mojar',shock:'electro',curse:'embrujar'};return Object.keys(m).filter(k=>S[k]>0).map(k=>ELEM[m[k]].em+(k==='bleed'&&S.bleedN>1?S.bleedN:'')).join('')}
// ---------- invocaciones: clones, fantasmas y espíritus ----------
const MINIONS=[];
const T_ghost=(()=>{const c=makeCanvas(48,64),g=c.getContext('2d');const gr=g.createRadialGradient(24,22,2,24,30,30);gr.addColorStop(0,'rgba(235,230,255,.95)');gr.addColorStop(1,'rgba(150,120,255,0)');g.fillStyle=gr;
  g.beginPath();g.moveTo(6,30);g.quadraticCurveTo(6,4,24,4);g.quadraticCurveTo(42,4,42,30);for(let i=0;i<5;i++)g.lineTo(42-i*9-4.5,i%2?56:62);g.lineTo(6,60);g.fill();g.fillStyle='#2a1a4a';g.beginPath();g.arc(17,24,3.5,0,7);g.arc(31,24,3.5,0,7);g.fill();return new THREE.CanvasTexture(c)})();
function summon(p,kind,n,life){const o=oppOf(p);
  for(let i=0;i<n;i++){let mesh,ang=i/n*Math.PI*2;
    if(kind==='clon'){const def=defFrom(p.ch);const M=DOJO.r3Build(def);dressModel(M,def);for(const m of M.mats){m.transparent=true;m.opacity=.5;if(m.color)m.color.lerp(new THREE.Color(0x6a4aff),.45);m.toneMapped=false}
      mesh=new THREE.Group();mesh.add(M.root);M.root.visible=true;mesh.scale.setScalar(MSCALE*.95);const G={...DOJO.guardOf({def})};G.hw=0;G.by=0;DOJO.r3Apply(M,G);mesh.userData.M=M;mesh.userData.G=G}
    else{mesh=new THREE.Sprite(new THREE.SpriteMaterial({map:kind==='fantasma'?T_ghost:T_orb,transparent:true,depthWrite:false,blending:kind==='fantasma'?THREE.NormalBlending:THREE.AdditiveBlending,color:kind==='espiritu'?0x9fe8ff:0xffffff}));
      mesh.scale.set(kind==='fantasma'?.8:.5,kind==='fantasma'?1.05:.5,1)}
    const x=p.x+Math.cos(ang)*1.1,z=p.z+Math.sin(ang)*1.1;mesh.position.set(x,p.y,z);scene.add(mesh);
    for(let j=0;j<8;j++)spark(x+(R()-.5)*.5,p.y+R()*1.8,z+(R()-.5)*.5,kind==='clon'?0x8a6aff:kind==='fantasma'?0xd8d0ff:0x9fe8ff,.45);
    MINIONS.push({owner:p,kind,mesh,x,z,y:p.y,t:0,life,cd:.6+i*.25,ang,atkT:0})}}
function minionTick(dt){for(let i=MINIONS.length-1;i>=0;i--){const m=MINIONS[i],p=m.owner,o=oppOf(p);m.t+=dt;m.cd-=dt;
    const end=m.t>m.life||p.dead||game.state!=='play'||!players.includes(p);
    if(end){for(let j=0;j<6;j++)spark(m.x,m.y+1,m.z,0xb8a8ff,.4);scene.remove(m.mesh);MINIONS.splice(i,1);continue}
    if(m.kind==='espiritu'){m.ang+=dt*2.6;m.x=p.x+Math.cos(m.ang)*1.15;m.z=p.z+Math.sin(m.ang)*1.15;m.y=p.y;m.mesh.position.set(m.x,m.y+1.4+Math.sin(m.t*4)*.15,m.z);
      if(o&&!o.dead&&m.cd<=0&&Math.hypot(o.x-p.x,o.z-p.z)<3.2){m.cd=1.1;for(let j=0;j<6;j++){const k=j/6;spark(m.x+(o.x-m.x)*k,m.y+1.4,m.z+(o.z-m.z)*k,0x9fe8ff,.35)}if(!p.remote)hit(p,o,o.x-m.x||.01,o.z-m.z,{dmg:2.5*PW(p),kb:.1,normal:1,elem:'electro'})}
      for(let j=projs.length-1;j>=0;j--){const q=projs[j];if(q.owner!==p&&Math.hypot(q.x-m.x,q.z-m.z)<.45){spark(q.x,q.y,q.z,0x9fe8ff,.6);scene.remove(q.s);projs.splice(j,1)}}continue}
    if(!o||o.dead)continue;const dx=o.x-m.x,dz=o.z-m.z,d=Math.hypot(dx,dz)||1,spd=m.kind==='fantasma'?3.4:4.2;
    if(d>.95){const nx=m.x+dx/d*spd*dt,nz=m.z+dz/d*spd*dt;if(groundAt(nx,nz)!==null||m.kind==='fantasma'){m.x=nx;m.z=nz}}
    const gy=groundAt(m.x,m.z);m.y+=((m.kind==='fantasma'?o.y+.3:(gy??m.y))-m.y)*Math.min(1,dt*8);
    if(m.kind==='clon'){m.mesh.position.set(m.x,m.y,m.z);m.mesh.rotation.y=-Math.atan2(dz,dx);const M=m.mesh.userData.M;m.atkT-=dt;
      const P=m.atkT>0?{...m.mesh.userData.G,...DOJO.PZ[m.atkT>.12?'jabW':'jab'],hw:0,by:0}:m.mesh.userData.G;DOJO.r3Apply(M,P)}
    else{m.mesh.position.set(m.x,m.y+1.2+Math.sin(m.t*5)*.15,m.z);m.mesh.material.opacity=.75+Math.sin(m.t*8)*.15}
    if(d<1.15&&m.cd<=0&&Math.abs(o.y-m.y)<1.6){m.cd=m.kind==='clon'?.55:.9;m.atkT=.24;spark(o.x-dx/d*.3,o.y+1.3,o.z-dz/d*.3,m.kind==='clon'?0x8a6aff:0xd8d0ff,.6);
      if(!p.remote)hit(p,o,dx/d,dz/d,{dmg:(m.kind==='clon'?3:2.4)*PW(p),kb:.1,normal:1,elem:m.kind==='fantasma'?'embrujar':p.C.elem})}}}
function minionsClear(){for(const m of MINIONS)scene.remove(m.mesh);MINIONS.length=0}
// dopas nuevas: invocaciones y súper habilidades
Object.assign(CAT.dp,{
  clones:{n:'Clones de sombra',d:'Invocas 2 copias tuyas que pelean 7 s.',r:'epico',price:160,tier:2,cd:20,cost:40,em:'👥',act:'sum_clon',col:0x8a6aff},
  fantasmas:{n:'Fantasmas',d:'Invocas 3 fantasmas que persiguen y embrujan al rival 8 s.',r:'epico',price:150,tier:2,cd:20,cost:40,em:'👻',act:'sum_fantasma',col:0xd8d0ff},
  espiritus:{n:'Espíritus guardianes',d:'3 espíritus giran a tu alrededor 9 s: detienen disparos y electrocutan al que se acerca.',r:'epico',price:160,tier:2,cd:22,cost:40,em:'🌀',act:'sum_espiritu',col:0x9fe8ff},
  defensaAcero:{n:'Defensa de acero',d:'Tu piel se vuelve acero: 5 s recibes 60% menos daño y no te aturden, pero te mueves más lento.',r:'raro',price:130,tier:2,cd:18,cost:30,em:'⚙',act:'steel',dur:5,col:0xc8d0dc},
  superAgilidad:{n:'Súper agilidad',d:'5 s esquivas la mitad de los golpes.',r:'epico',price:150,tier:2,cd:18,cost:35,em:'🤸',act:'agility',dur:5,col:0x7dffe0},
  superVelocidad:{n:'Súper velocidad',d:'4 s corres 70% más rápido dejando estelas y golpeas más rápido.',r:'epico',price:150,tier:2,cd:18,cost:35,em:'⚡',act:'speed',dur:4,col:0xffee5a}});
// ---------- jaula de runas: el rival no puede salir del círculo ----------
const CAGES=[];
function makeCage(x,z,r,dur,target,col=0xb46bff){const g=new THREE.Group(),y=groundAt(x,z)??0,mat=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,b=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,2.4,6),mat);b.position.set(Math.cos(a)*r,1.2,Math.sin(a)*r);g.add(b)}
  for(const h of [.04,2.4]){const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.06,6,48),mat);ring.rotation.x=Math.PI/2;ring.position.y=h;g.add(ring)}
  const fl=new THREE.Mesh(new THREE.RingGeometry(r-.15,r,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));fl.rotation.x=-Math.PI/2;fl.position.y=.03;g.add(fl);
  g.position.set(x,y,z);g.scale.set(1,.01,1);scene.add(g);shockwave(x,y+.05,z,col,r*2);for(let i=0;i<20;i++){const a=R()*6.28;spark(x+Math.cos(a)*r,y+R()*2.2,z+Math.sin(a)*r,col,.5)}
  if(target)(target.fxOn||(target.fxOn={})).cage={em:'⛓',t:dur};CAGES.push({g,x,z,r,t:dur,max:dur,target});return CAGES[CAGES.length-1]}
function cageClamp(p){for(const c of CAGES){if(c.target!==p||c.t<=0)continue;const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz),lim=c.r-.35;
  if(d>lim){const nx=dx/(d||1),nz=dz/(d||1);p.x=c.x+nx*lim;p.z=c.z+nz*lim;const vn=(p.vx||0)*nx+(p.vz||0)*nz;if(vn>0){p.vx-=nx*vn;p.vz-=nz*vn}
    c.hitT=(c.hitT||0)-1/60;if(c.hitT<=0){c.hitT=.2;spark(p.x+nx*.3,p.y+1,p.z+nz*.3,0xd8a8ff,.5)}}}}
function cageTick(dt){for(let i=CAGES.length-1;i>=0;i--){const c=CAGES[i];c.t-=dt;const k=Math.min(1,(c.max-c.t)/.25);c.g.scale.y=Math.max(.01,c.t<.3?c.t/.3:k);c.g.rotation.y+=dt*.4;
    if(c.t<=0||game.state==='menu'||(c.target&&c.target.dead)){scene.remove(c.g);if(c.target&&c.target.fxOn)delete c.target.fxOn.cage;CAGES.splice(i,1)}}}
function castCage(p,S){const o=oppOf(p);if(!o||o.dead){floatTxt(p,'sin objetivo',0xffffff,.5);return}const d=Math.hypot(o.x-p.x,o.z-p.z);
  if(d>8){floatTxt(p,'muy lejos',0xffffff,.5);return}const mx=(p.x+o.x)/2,mz=(p.z+o.z)/2,r=Math.max(2.2,Math.min(3.6,d/2+1.3));
  makeCage(mx,mz,r,S.dur,o,S.col);floatTxt(o,'⛓ ¡Encerrado!',S.col,.8);floatTxt(p,S.n,S.col,.7);shake(.1);if(game.online&&!p.remote)netSend({t:'cage',x:mx,z:mz,r,d:S.dur})}
function rpgActive(p,S){const a=S.act||'';
  if(a==='cage'){castCage(p,S);return true}
  if(a.startsWith('sum_')){const k=a.slice(4);summon(p,k,k==='clon'?2:3,k==='clon'?7:k==='fantasma'?8:9);floatTxt(p,S.n,S.col);aura(p,S.col,1.2);return true}
  if(a==='steel'){setPB(p,'take',.4,S.dur);setPB(p,'spd',.75,S.dur);p.armorT=Math.max(p.armorT||0,S.dur);aura(p,S.col,1.3);floatTxt(p,S.n,S.col);return true}
  if(a==='agility'){setPB(p,'dodge',.5,S.dur);aura(p,S.col,1);floatTxt(p,S.n,S.col);return true}
  if(a==='speed'){setPB(p,'spd',1.7,S.dur);setPB(p,'cdm',.75,S.dur);p.trailT=S.dur;aura(p,S.col,1);floatTxt(p,S.n,S.col);return true}
  return false}



// ---------- guardado (en este navegador) ----------
const SAVE_KEY='criptaArena.save.v1';setTimeout(()=>{if(!save.homeSet){save.homeSet=1;save.map='auto';persist()}},0);
const save={pts:0,playSec:0,owned:{},chests:0,pending:0,rival:'murillo',map:'plaza',vsCpu:true,char:preset('Fel','fel','novato',{})};
let RAW_CHAR=null;try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(s){RAW_CHAR=JSON.parse(JSON.stringify(s.char||{}));Object.assign(save,s);save.char={...save.char,...(s.char||{})}}}catch(e){}
// migración: piezas que ya no existen vuelven al kit de su clase
(function(){const c=save.char;if(!CAT.cls[c.cls])c.cls='asesino';if(!BODIES[c.body])c.body='fel';const kit=CAT.cls[c.cls].kit;
  for(const k of ['weapon',...SLOTS,'sp','pw','dp','cu'])if(!CAT[k][c[k]])c[k]=kit[k];if(!CAT.hair[c.hair])c.hair=c.body==='fem'?'largo':'corto';if(!c.hairColor)c.hairColor='#17120f';if(!DISC[c.disc])c.disc=CLS_DISC[c.cls];if(c.cls==='asesino'&&c.disc==='libre'&&!save.migSombra&&DISC.sombra){c.disc='sombra';save.migSombra=1}if(c.weapon==='martillo')c.weapon='hachaDoble';if(c.cls!=='novato')save.owned['cls:'+c.cls]=1;if(!DISC[c.disc].free)save.owned['disc:'+c.disc]=1;if(!Array.isArray(c.pas))c.pas=['regenHP','regenSP','defensa'];c.pas=c.pas.filter(id=>CAT.pas[id]).slice(0,3);if(!EMOTES[c.emote])c.emote='saludo';if(!c.stats)c.stats={vit:0,fue:0,def:0,agi:0,esp:0};if(!c.ench)c.ench='ninguno';for(const k of ['hgt','bld'])if(!(c[k]>0))c[k]=1;for(const k of ['gLean','gHand','gWide'])if(typeof c[k]!=='number')c[k]=0;
  delete c.outfit;delete c.acc;if(save.map==='laberinto')save.map='coliseo';if(!PRESETS[save.rival]&&save.rival!=='random')save.rival='murillo';})();
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}}
const ownsCls=c=>c==='novato'||!!save.owned['cls:'+c];
let owns=(cat,id)=>{const it=CAT[cat]&&CAT[cat][id];if(!it)return false;if(save.owned[cat+':'+id])return true;if(it.cls&&cat!=='cls')return !!(it.free&&ownsCls(it.cls));return !!it.free};
const chestHour=k=>k*(k+1)/2;   // 1 h, 3 h, 6 h, 10 h, 15 h…

// ---------- datos del modelo y de combate a partir del personaje ----------
const dk=(c,k)=>new THREE.Color(c).multiplyScalar(k).getHex();
const hx=s=>parseInt((s||'#777777').slice(1),16);
function torsoColors(o,cl){
  if(o==='plebeyo'||o==='chaleco')return {shirt:0xd8cbb0,sleeve:0xd8cbb0,vest:0xd0c2a4,refl:0x8a6a3a,strap:0x8a6a3a,dark:0x4a3a2a,pocket:0xd0c2a4};
  if(o==='gabardina')return {shirt:0x3a3028,sleeve:0x5a3a22,vest:0x4a3020,refl:0xc9a23a,strap:0x2a1a10,dark:0x1e1610,pocket:0x4a3020};
  if(o==='campesino')return {shirt:0x7a5a3a,sleeve:0x7a5a3a,vest:0x6e5034,refl:0x9a7a4a,strap:0x9a7a4a,dark:0x3a2a1a,pocket:0x7a5a3a};
  if(o==='asesino')return {shirt:0x1d1a24,sleeve:0x24202c,vest:dk(cl,.4),refl:cl,strap:0x3a2a1e,dark:0x141218,pocket:0x262030};
  if(o==='gladiador')return {shirt:dk(cl,.85),sleeve:'skin',vest:0x8a6234,refl:0xc9a23a,strap:0x4a2e18,dark:0x2a1a14,pocket:0x5a3a22};
  if(o==='monje')return {shirt:cl,sleeve:cl,vest:dk(cl,.85),refl:dk(cl,.6),strap:0x5a3a22,dark:0x2a1a14,pocket:cl};
  if(o==='caballero')return {shirt:0x3a3d46,sleeve:0x5a5e68,vest:0x8a8f9a,refl:0xc9ced8,strap:0x3a2a1e,dark:0x22242a,pocket:0x5a5e68};
  if(o==='paladin')return {shirt:0xe8e2d0,sleeve:0xb8963a,vest:0xd9b450,refl:0xf0d070,strap:0x5a3a1e,dark:0x5a4a2a,pocket:0xd9b450};
  if(o==='mago'||o==='archimago')return {shirt:dk(cl,.7),sleeve:dk(cl,.8),vest:dk(cl,.55),refl:0xc9a23a,strap:0x3a2a1e,dark:0x15131a,pocket:dk(cl,.6)};
  if(o==='arquero')return {shirt:dk(cl,.75),sleeve:0x5a4226,vest:0x6a4a2a,refl:dk(cl,.9),strap:0x3a2614,dark:0x22201a,pocket:0x5a4a36};
  if(o==='sabio')return {shirt:0xe8e4d8,sleeve:0xe8e4d8,vest:dk(cl,.9),refl:0xc9a23a,strap:0x8a6a3a,dark:0x3a3226,pocket:0xe8e4d8};
  if(o==='vestido'||o==='vestidoHechicera')return {shirt:cl,sleeve:'skin',vest:dk(cl,.8),refl:o==='vestido'?0xe8e0d0:0xc9a23a,strap:dk(cl,.5),dark:dk(cl,.4),pocket:cl};
  return {shirt:0x6a5a44,sleeve:0x5a4632,vest:0x6a4426,refl:cl,strap:0x3a2618,dark:0x22201a,pocket:0x5a4a36};   // explorador
}
const LEGC={pantalonTela:cl=>dk(cl,.45),pantalonCuero:()=>0x4a3420,grebas:()=>0x3a3d46,tunicaLarga:cl=>dk(cl,.55),falda:cl=>dk(cl,.35)};
const FEETC={botas:0x2a2018,botasLigeras:0x1a1820,botasAltas:0x3a2416,botasPlacas:0x6a6e78,zapatos:0x141216,sandalias:'skin'};
function defFrom(ch){ch=visOf(ch);const fem=ch.body==='fem';
  const base=BODY_BASE[ch.body]?{...BODY_BASE[ch.body],body:{...BODY_BASE[ch.body].body}}:ch.body==='murillo'?{look:'murillo',body:{h:1.13,w:1.3},jump:-15,health:1680,walk:2.9,back:2.6}:ch.body==='garnacho'?{look:'garnacho',body:{h:1,w:.92},jump:-16,health:1560,walk:3.5,back:3.1}:ch.body==='angel'?{look:'angel',body:{h:.84,w:.86},jump:-17,health:1480,walk:3.8,back:3.3}:{look:'fel',body:{h:fem?.98:1.03,w:fem?.9:1},poses:DOJO.FEL_POSES,jump:-16,health:1600,walk:3.3,back:2.9};
  const cl=hx(ch.color),OC={...torsoColors(ch.torso,cl),pants:(LEGC[ch.legs]||LEGC.pantalonTela)(cl),boot:FEETC[ch.feet]??0x2a2018,hair:hx(ch.hairColor||'#17120f')};if(ch.skin)OC.skin=hx(ch.skin);
  base.body={h:base.body.h*(ch.hgt||1),w:base.body.w*(ch.bld||1)};const D=DISC[ch.disc]||DISC.libre;
  return {...base,sty:D.sty,gAdj:{lean:ch.gLean||0,hand:ch.gHand||0,wide:ch.gWide||0},plain:true,name:ch.name,color:'#888888',shade:'#333333',ch,cloth:cl,fem,OC,C:C=>{const o={...OC},sk=o.skin??C.skin;for(const k in o)if(o[k]==='skin')o[k]=sk;return o}};}
const MUL=['speed','take','dmg','pwr','cdr','heal','shot','shotDmg','atkcd','kb'],ADD=['weight','block','regen','bonusArrow'];
function specFrom(ch){const cl=CAT.cls[ch.cls]||CAT.cls.asesino,wp=CAT.weapon[ch.weapon]||CAT.weapon.dagas;
  const M={};MUL.forEach(k=>M[k]=1);ADD.forEach(k=>M[k]=0);
  for(const s of SLOTS){const it=CAT[s][ch[s]];if(!it||!it.mods)continue;for(const k in it.mods){if(MUL.includes(k))M[k]*=it.mods[k];else M[k]+=it.mods[k]}}
  const DS=DISC[ch.disc]||DISC.libre;for(const k in DS.m){if(k==='range')continue;if(MUL.includes(k))M[k]*=DS.m[k];else M[k]+=DS.m[k]}
  const hg=ch.hgt||1,bl=ch.bld||1;M.speed*=Math.pow(bl,-.35)*Math.pow(hg,-.2);M.weight+=(bl-1)*.6+(hg-1)*.3;M.dmg*=1+(bl-1)*.18;
    if(cl.pwr)M.pwr*=cl.pwr;if(cl.heal)M.heal*=cl.heal;if(cl.cdr)M.cdr*=cl.cdr;M.block+=(cl.block||0)+(wp.block||0);M.block=Math.min(.85,M.block);
  const ranged=!!wp.ranged,combo=ranged?(GRIP_COMBO[WGRIP[ch.weapon]]||[['jabW','jab'],['crossW','cross'],wp.ranged==='orb'?['hadoW','hado']:['upW','jab']]):(GRIP_COMBO[WGRIP[ch.weapon]]||DS.combo);
  return combatApply(ch,monkApply(ch,refineApply(ch,masteryApply(ch,rpgSpec(ch,{kit:kitOf(ch),name:ch.name||'Peleador',role:cl.n+' · '+DS.n+' · '+wp.n,speed:cl.speed*M.speed*({fem:1.03,garnacho:1.04,angel:1.08,luis:1.04,ricardo:1.02,inge:.97,benja:.96,samuel:.97}[ch.body]||1),weight:cl.weight*({murillo:1.12,fem:.92,garnacho:.95,angel:.84,emmanuel:1.06,samuel:1.1,inge:1.08,benja:1.12,luis:.95}[ch.body]||1)+M.weight,
    atk:{range:wp.range*(DS.m.range||1)*(.9+.1*hg),dmg:8.5*cl.dmg*wp.dmg*M.dmg,kb:cl.kb*wp.kb*M.kb,cd:.36*cl.cd*wp.cd*M.atkcd,ranged:wp.ranged,multi:wp.multi,boom:wp.boom,lifesteal:wp.lifesteal||0},
    combo,mods:M,cls:ch.cls,pas:ch.pas||[],sp:ch.sp,pw:ch.pw,dp:ch.dp,cu:ch.cu,weapon:ch.weapon})))));}

// ---------- piezas sobre el modelo del Dojo ----------
let OUTMATS=[],PART=null;   // PART: a qué parte del cuerpo pertenece la pieza (para resaltarla en el creador)
function piece(geo,col,par,pos,rot,sc,ink=1.2,opt={}){const P=DOJO.r3Part(geo,col,OUTMATS,ink);P.children[0].material.side=THREE.DoubleSide;
  if(opt.metal)P.children[0].material.userData.metal=1;if(opt.emis){P.children[0].material.emissive=new THREE.Color(opt.emis);P.children[0].material.userData.emisFix=1}
  if(opt.dark)P.children[0].material.userData.rim=.3;
  if(pos)P.position.set(...pos);if(rot)P.rotation.set(...rot);if(sc)P.scale.set(...sc);par.add(P);return P}
const BLADE=0xd6dde6,WOOD=0x6a4a2a,LEATHER=0x3a2a1e,GOLD=0xc9a23a,STEEL=0xa8aeb8;
function dressModel(M,def){
  OUTMATS=M.mats;const ch=def.ch,cl=def.cloth,skin=M.skinHex;const C={...def.OC};for(const k in C)if(C[k]==='skin')C[k]=skin;
  const remap={c6f22e:C.vest,'8f9a2a':C.vest,'9fbf22':C.vest,a1a3a5:C.strap,'3d4046':C.dark,'3b3e44':C.strap,'5c616a':C.strap,'5e636c':C.strap,eef0f4:C.sleeve,d4ef3a:C.vest,c8f031:C.vest,d6f03c:C.vest,d2ec3c:C.vest,b4bac2:C.refl,b8bcc2:C.refl};
  for(const m of M.mats){if(!m.color)continue;if(m.userData.refl){m.userData.refl=0;m.color.setHex(C.refl);if(['gladiador','caballero','paladin'].includes(ch.torso))m.userData.metal=1}
    const h=m.color.getHexString();if(remap[h]!=null)m.color.setHex(remap[h]);if(m.map){m.map=null;m.needsUpdate=true}}
  M._C=torsoColors(ch.torso,cl);if(M._C.sleeve==='skin')M._C.sleeve=skin;
  if(def.fem)feminize(M,ch);
  torsoPieces(M,ch,cl);headPieces(M,ch,cl);facePieces(M,ch);lookPieces(M,ch);hairPieces(M,ch);backPieces(M,ch,cl);neckPieces(M,ch,cl);armPieces(M,ch);legPieces(M,ch,cl);feetPieces(M,ch);weaponModel(M,ch.weapon);
}
// cuerpo femenino: mismo esqueleto del Dojo con hombros más angostos, cintura marcada y cadera más ancha
function feminize(M,ch){M.spine.scale.set(.92,1,.88);M.hips.scale.set(1.02,1,1.06);
  for(const s of [M.arm.f,M.arm.n]){s.up.scale.set(.88,1,.88);s.fo.scale.set(.88,1,.88)}
  for(const s of [M.leg.f,M.leg.n]){s.th.scale.set(.96,1,.96)}
  piece(new THREE.SphereGeometry(7.5,14,10),def0(M).shirt,M.spine,[11,30,-6.5],null,[.75,.85,.85],.6);piece(new THREE.SphereGeometry(7.5,14,10),def0(M).shirt,M.spine,[11,30,6.5],null,[.75,.85,.85],.6);
  // pestañas
  for(const z of [-5,5])piece(DOJO.rbGeo(1,1,4.5,.3),0x120e10,M.head,[14,13,z],null,null,0);}
const def0=M=>M._C||{shirt:0x333333};
const robeSkirt=(M,col,len=72,flare=24)=>piece(new THREE.CylinderGeometry(17,flare,len,22,4,true),col,M.hips,[1,-len/2+2,0],null,[1,1,1.1]);
const sashT=(M,col)=>piece(new THREE.TorusGeometry(17.5,2.6,8,26),col,M.hips,[1,6,0],[Math.PI/2,0,0],[.82,1.12,1]);
function torsoPieces(M,ch,cl){const S=M.spine,P=M.hips,o=ch.torso;
  if(o==='asesino'){piece(new THREE.TorusGeometry(18,1.6,6,26,Math.PI*1.3),cl,S,[-1,47,0],[Math.PI/2,0,Math.PI*.35]);sashT(M,0x8a1c2a);piece(DOJO.rbGeo(4,24,1.6,.7),0x8a1c2a,P,[-6,-8,18],[0,0,.18])}
  else if(o==='gladiador'){const b=0xb07a32;piece(new THREE.SphereGeometry(14,16,10,0,Math.PI*2,0,Math.PI*.42),b,S,[0,48,-19],null,[1,.7,1],1.2,{metal:1});
    piece(new THREE.TorusGeometry(18,3,8,26),b,P,[1,6,0],[Math.PI/2,0,0],[.85,1.12,1],1.2,{metal:1});for(const z of [-9,0,9])piece(DOJO.rbGeo(2,20,7,.6),cl,P,[13,-8,z],[0,0,.12])}
  else if(o==='monje'){sashT(M,dk(cl,.55));piece(new THREE.CylinderGeometry(15,19,14,22,1,true,Math.PI/2+1.3,Math.PI*2-2.6),dk(cl,.8),M.head,[-.5,-2,0])}
  else if(o==='caballero'||o==='paladin'){const st=o==='paladin'?0xe0c060:STEEL,dt=o==='paladin'?0xb8963a:0x5a5e68;
    piece(DOJO.rbGeo(26,34,30,8),st,S,[2,26,0],null,null,1.2,{metal:1});for(const z of [-21,21])piece(new THREE.SphereGeometry(11,16,10,0,Math.PI*2,0,Math.PI*.5),st,S,[0,45,z],null,[1,.75,1],1.2,{metal:1});
    piece(DOJO.rbGeo(3,34,20,1),o==='paladin'?0xf2ece0:cl,P,[13,-14,0],[0,0,.08]);sashT(M,dt)}
  else if(o==='mago'||o==='archimago'){sashT(M,o==='archimago'?0x9fe8ff:GOLD);if(o==='archimago')for(let i=0;i<4;i++)piece(new THREE.OctahedronGeometry(2),0xbfefff,S,[-4,58+Math.sin(i)*3,(i-1.5)*12],null,null,.4,{emis:0x4aa8ff})}
  else if(o==='arquero'){piece(new THREE.TorusGeometry(24,1.6,6,24),0x3a2614,S,[0,28,0],[0,0,-.9],[.7,1,1]);sashT(M,0x4a3420)}
  else if(o==='sabio'){sashT(M,GOLD);piece(DOJO.rbGeo(10,13,4,1.5),0x6a2a2a,P,[3,-2,19],[0,0,.1]);piece(DOJO.rbGeo(10.4,1.2,4.4,.4),GOLD,P,[3,4,19],null,null,0,{metal:1})}
  else if(o==='vestido'||o==='vestidoHechicera'){const hech=o==='vestidoHechicera';robeSkirt(M,cl,hech?76:48,hech?26:24);sashT(M,hech?GOLD:dk(cl,.5));
    piece(new THREE.TorusGeometry(hech?25.2:23.6,1.2,6,30),hech?GOLD:0xe8e0d0,P,[1,hech?-72:-44,0],[Math.PI/2,0,0],[1,1.1,1],.6,hech?{emis:0x6a4a10}:{});
    piece(new THREE.TorusGeometry(13,1.2,6,24,Math.PI),hech?GOLD:0xe8e0d0,S,[4,50,0],[Math.PI/2,0,-Math.PI/2],[1,1.3,1],.4)}
  else if(o==='plebeyo'||o==='chaleco'){piece(new THREE.TorusGeometry(17.5,1.3,6,24),0x9a7a4a,P,[1,6,0],[Math.PI/2,0,0],[.82,1.12,1]);piece(DOJO.rbGeo(1.5,14,1.5,.5),0x9a7a4a,P,[14,-2,6],[0,0,.15]);
    for(let i=0;i<3;i++)piece(new THREE.TorusGeometry(1.3,.4,4,8),0x6a4a2a,S,[15.5,48-i*4,0],[0,Math.PI/2,0],null,0);
    if(o==='chaleco'){for(const z of [-8,8])piece(DOJO.rbGeo(26,34,9,4),0x6a4426,S,[1,25,z]);piece(DOJO.rbGeo(26,34,4,3),0x6a4426,S,[-12,25,0])}}
  else if(o==='gabardina'){piece(new THREE.CylinderGeometry(18,27,70,22,4,true,Math.PI/2+.5,Math.PI*2-1.0),0x5a3a22,M.hips,[1,-30,0],null,[1,1,1.1]);sashT(M,0x2a1a10);for(const z of [-9,9])piece(DOJO.rbGeo(10,30,8,3),0x5a3a22,S,[6,32,z],[0,0,.08]);piece(new THREE.TorusGeometry(2.2,.6,6,12),0xc9a23a,P,[16,6,0],[0,Math.PI/2,0],null,.4,{metal:1})}
  else if(o==='campesino'){robeSkirt(M,0x6e5034,30,22);piece(new THREE.TorusGeometry(17.5,1.8,6,24),0x9a7a4a,P,[1,6,0],[Math.PI/2,0,0],[.82,1.12,1])}
  else{piece(new THREE.TorusGeometry(24,1.4,6,24),0x3a2618,S,[0,28,0],[0,0,.9],[.7,1,1])}
}
function hood(M,col,point){const H=M.head;piece(new THREE.SphereGeometry(17,26,16,Math.PI+.95,Math.PI*2-1.9,0,Math.PI*.64),col,H,[0,13,0],null,[1.06,1.12,1.04]);
  piece(new THREE.CylinderGeometry(15.5,20,16,22,1,true,Math.PI/2+.85,Math.PI*2-1.7),col,H,[-.5,-1,0]);if(point)piece(new THREE.ConeGeometry(5,10,8),col,H,[-15,26,0],[0,0,1.2])}
function headPieces(M,ch,cl){const H=M.head,h=ch.head;
  if(h==='capucha')hood(M,dk(cl,.28),true);
  else if(h==='capuchaArquero')hood(M,dk(cl,.55),false);
  else if(h==='cascoCaballero'||h==='cascoPaladin'){const gold=h==='cascoPaladin',st=gold?0xe0c060:STEEL;
    piece(new THREE.SphereGeometry(16.5,22,14,0,Math.PI*2,0,Math.PI*.62),st,H,[0,12,0],null,[1.08,1.12,1.05],1.2,{metal:1});piece(DOJO.rbGeo(4,4,26,1.5),gold?0xb8963a:0x5a5e68,H,[14,13,0],null,null,1,{metal:1});
    if(gold)piece(new THREE.TorusGeometry(10,1.2,6,24),0xfff2a0,H,[-2,34,0],[Math.PI/2+.2,0,0],null,.6,{emis:0xffc040});else piece(new THREE.ConeGeometry(2,14,8),cl,H,[0,32,0])}
  else if(h==='sombreroMago'){piece(new THREE.ConeGeometry(15,36,18),dk(cl,.6),H,[-2,40,0],[0,0,.18]);piece(new THREE.TorusGeometry(19,2.2,6,26),dk(cl,.6),H,[0,24,0],[Math.PI/2,0,0]);piece(new THREE.TorusGeometry(14.5,1.2,6,24),GOLD,H,[-.5,25.5,0],[Math.PI/2,0,0])}
  else if(h==='aroSabio'){piece(new THREE.TorusGeometry(14.2,1.1,6,24),GOLD,H,[.5,17,0],[Math.PI/2,0,-.1],null,.8,{metal:1});piece(new THREE.OctahedronGeometry(2.4),0x9fe8ff,H,[14.5,18,0],null,null,.4,{emis:0x3a8aff})}
  else if(h==='diadema'){piece(new THREE.TorusGeometry(14.4,1.3,6,24,Math.PI*1.2),GOLD,H,[.5,19,0],[Math.PI/2,0,-Math.PI*.6-.1],null,.6,{metal:1});piece(new THREE.OctahedronGeometry(2.2),cl,H,[14.6,20.5,0],null,[1,1.3,1],.4,{emis:dk(cl,.4)})}
  else if(h==='paliacate'){piece(new THREE.TorusGeometry(14.3,2.2,6,24),0xb02a2a,H,[.5,18,0],[Math.PI/2,0,-.08],[1,1.05,1]);for(const z of [-2,2])piece(DOJO.rbGeo(8,2.4,3,.8),0xb02a2a,H,[-17,16,z],[0,z*.3,-.5])}
  else if(h==='sombreroVaquero'){piece(new THREE.CylinderGeometry(25,25,1.4,26),0x6a4a2a,H,[0,22,0],null,[1,1,.82]);for(const z of [-21,21])piece(DOJO.rbGeo(14,1.4,5,.5),0x6a4a2a,H,[0,23.5,z*.95],[z>0?.35:-.35,0,0]);piece(new THREE.CylinderGeometry(11,13.5,13,18),0x6a4a2a,H,[-.5,29,0],null,[1.1,1,.9]);piece(new THREE.TorusGeometry(13.2,1.1,6,20),0x2a1a10,H,[-.5,24.5,0],[Math.PI/2,0,0],[1.1,.9,1],.4)}
  else if(h==='sombreroPaja'){piece(new THREE.CylinderGeometry(22,24,1.6,24),0xd8b866,H,[0,22,0]);piece(new THREE.CylinderGeometry(12,14.5,11,20),0xd8b866,H,[-.5,28,0]);piece(new THREE.TorusGeometry(14.3,1.2,6,24),0x8a5a2a,H,[-.5,24,0],[Math.PI/2,0,0],null,.4)}
  else if(h==='corona'){piece(new THREE.TorusGeometry(14.6,1.6,6,24),GOLD,H,[.5,22,0],[Math.PI/2,0,0],null,.8,{metal:1});for(let i=0;i<6;i++){const t=i/6*Math.PI*2;piece(new THREE.ConeGeometry(1.6,6,5),GOLD,H,[.5+Math.cos(t)*14.6,25,Math.sin(t)*14.6],null,null,.5,{metal:1})}}
}
const SMOKERS=[];
function facePieces(M,ch){const H=M.head,f=ch.face;
  if(f==='mascara')piece(new THREE.CylinderGeometry(13.6,14.8,10,18,1,true,Math.PI/2-1.15,2.3),0x141218,H,[.6,6.5,0]);
  else if(f==='lentes'||f==='lentesOscuros'){const dark=f==='lentesOscuros';for(const z of [-5,5]){piece(new THREE.TorusGeometry(3,.55,6,16),0x18161a,H,[15.2,13,z],[0,Math.PI/2,0],null,0);
      piece(new THREE.CircleGeometry(2.8,16),dark?0x101014:0xcfe8ff,H,[15.3,13,z],[0,Math.PI/2,0],null,0,dark?{}:{emis:0x203040})}
    piece(DOJO.rbGeo(.8,.8,4,.3),0x18161a,H,[15.3,13.4,0],null,null,0);for(const z of [-8.5,8.5])piece(DOJO.rbGeo(14,.8,.8,.3),0x18161a,H,[8,13.4,z],null,null,0)}
  else if(f==='cigarro'){const g=new THREE.Group();H.add(g);g.position.set(14.5,5,3);g.rotation.set(0,-.35,-.12);piece(new THREE.CylinderGeometry(.9,.9,9,8),0xe8e0d0,g,[4.5,0,0],[0,0,Math.PI/2],null,.4);
    piece(new THREE.CylinderGeometry(.95,.95,2.5,8),0xc8823a,g,[1.2,0,0],[0,0,Math.PI/2],null,0);const em=piece(new THREE.SphereGeometry(1,8,6),0xff5a1a,g,[9.2,0,0],null,null,0,{emis:0xff3a00});
    SMOKERS.push({tip:em,t:0,puffs:[]})}
  else if(f==='parche'){piece(DOJO.rbGeo(1.4,6,5.5,1.2),0x141216,H,[15,13,-5],null,null,.4);piece(new THREE.TorusGeometry(15,.5,4,24),0x141216,H,[0,14,0],[Math.PI/2,0,-.35],null,0)}
}
function lookPieces(M,ch){const H=M.head,hc=hx(ch.hairColor||'#17120f'),b=ch.beard,m=ch.mark;
  if(b==='bigote'||b==='candado')piece(DOJO.rbGeo(2.4,2.2,9,1),hc,H,[15.4,7.4,0],[0,0,-.1],null,.4);
  if(b==='candado'||b==='chivo')piece(DOJO.rbGeo(3,6,6,1.8),hc,H,[14.6,1.8,0],null,null,.4);
  if(b==='chivo')piece(new THREE.ConeGeometry(2.4,7,6),hc,H,[14.4,-3.5,0],[0,0,Math.PI],null,.4);
  if(b==='barba'){piece(new THREE.CylinderGeometry(14.4,12.8,11,18,1,true,Math.PI/2-1.3,2.6),hc,H,[.5,2.4,0],null,null,.6,{dark:1});piece(DOJO.rbGeo(2.4,2.2,9,1),hc,H,[15.4,7.4,0],null,null,.4)}
  if(m==='cicatriz')piece(DOJO.rbGeo(.7,8,1,.3),0x8a3a34,H,[15.3,11.5,-5.5],[.5,0,0],null,0);
  else if(m==='guerra'){for(const z of [-5,5])piece(DOJO.rbGeo(.6,2.2,6.5,.3),0x1a1a22,H,[15.2,9.5,z],null,null,0);piece(DOJO.rbGeo(.6,1.6,14,.3),0xa82a2a,H,[15.3,15.8,0],null,null,0)}
  else if(m==='ojeras'){for(const z of [-5,5])piece(DOJO.rbGeo(.6,4.6,5.8,.6),0x141218,H,[15.1,12.6,z],null,null,0)}
  else if(m==='pecas'){for(const [y,z] of [[10,-6],[9.5,-4],[10.6,-7.5],[10,6],[9.5,4],[10.6,7.5]])piece(new THREE.SphereGeometry(.45,5,4),0x7a4a30,H,[15.25,y,z],null,null,0)}}
function hairPieces(M,ch){const H=M.head,c=hx(ch.hairColor||'#17120f'),h=ch.hair;if(!h||h==='corto')return;
  if(h!=='mohicano')piece(new THREE.SphereGeometry(15.4,20,14,Math.PI*.55,Math.PI*1.9,0,Math.PI*.55),c,H,[-.5,14,0],null,[1.04,1.05,1.06],.8,{dark:1});
  if(h==='largo'){piece(new THREE.CylinderGeometry(14.5,16.5,30,20,1,true,Math.PI/2+.95,Math.PI*2-1.9),c,H,[-1.5,-1,0],null,null,.8,{dark:1});
    for(const z of [-13,13])piece(DOJO.rbGeo(4,26,5,2),c,H,[5,0,z],null,null,.6,{dark:1})}
  else if(h==='cola'){piece(new THREE.SphereGeometry(3.4,10,8),c,H,[-14.5,17,0],null,null,.6);piece(new THREE.ConeGeometry(4.8,30,10),c,H,[-18,0,0],[0,0,Math.PI+.25],null,.8,{dark:1})}
  else if(h==='chongo'){piece(new THREE.SphereGeometry(7,14,10),c,H,[-9,26,0],null,[1,.9,1],.8,{dark:1})}
  else if(h==='mohicano'){for(let i=0;i<7;i++){const a=-.9+i*.38;piece(new THREE.ConeGeometry(3.2,11,6),c,H,[Math.sin(a)*15.5,14+Math.cos(a)*15.5,0],[0,0,-a],[1,1,.5],.6,{dark:1})}}
  else if(h==='afro'){piece(new THREE.SphereGeometry(19,20,16),c,H,[-7.5,20,0],null,[1,.92,1.04],.9,{dark:1})}
  else if(h==='picos'){for(let i=0;i<9;i++){const a=i/9*Math.PI*2,r=9;piece(new THREE.ConeGeometry(3.4,11,6),c,H,[-3+Math.cos(a)*r*.7,27,Math.sin(a)*r],[Math.sin(a)*.5,0,-Math.cos(a)*.5-.2],null,.6,{dark:1})}piece(new THREE.ConeGeometry(3.6,12,6),c,H,[-2,31,0],null,null,.6,{dark:1})}
  else if(h==='melena'){piece(new THREE.CylinderGeometry(15.5,20,34,20,1,true,Math.PI/2+.8,Math.PI*2-1.6),c,H,[-2,-2,0],null,null,.8,{dark:1});for(let i=0;i<6;i++)piece(new THREE.ConeGeometry(4,12,6),c,H,[-8+i*.5,-20,-14+i*5.6],[Math.PI,0,0],null,.6,{dark:1})}
  else if(h==='trenza'){for(let i=0;i<9;i++)piece(new THREE.SphereGeometry(3.6-i*.18,10,8),c,H,[-15-i*.6,12-i*5.2,Math.sin(i*1.4)*1.2],null,[1,1.25,1],.6,{dark:1});
    piece(new THREE.SphereGeometry(1.6,8,6),hx(ch.color),H,[-20.5,-36,0],null,null,.4)}
}
function bowGeo(g,col,glow){const R_=24,a=2.2;piece(new THREE.TorusGeometry(R_,1.4,6,24,a),col,g,[0,-R_,0],[0,0,Math.PI/2-a/2],null,.8,glow?{emis:0x2a8a3a}:{});
  const len=2*R_*Math.sin(a/2),y=R_*Math.cos(a/2)-R_;piece(new THREE.CylinderGeometry(.35,.35,len,4),0xeeeadc,g,[0,y,0],[0,0,Math.PI/2],null,0);piece(new THREE.CylinderGeometry(1.8,1.8,7,8),LEATHER,g,[0,0,0])}
function backPieces(M,ch,cl){const S=M.spine,b=ch.back;
  const cape=(col,len=92)=>{const pv=new THREE.Group();pv.position.set(-3,2-(len-92)/2+len/2,0);S.add(pv);(M.capes||(M.capes=[])).push(pv);return piece(new THREE.CylinderGeometry(19,31,len,22,6,true,Math.PI/2+1.25,Math.PI*2-2.5),col,pv,[0,-len/2,0],null,null,1.4)};
  if(b==='capa')cape(dk(cl,.4));else if(b==='capaLarga')cape(dk(cl,.45),112);else if(b==='capaSombras')cape(0x141218);
  else if(b==='carcaj'){const g=new THREE.Group();S.add(g);g.position.set(-17,30,6);g.rotation.set(.35,0,.3);piece(new THREE.CylinderGeometry(5,4,34,12),0x6a4426,g,[0,0,0]);for(let i=0;i<5;i++)piece(new THREE.CylinderGeometry(.5,.5,14,4),0xd8d0b8,g,[Math.cos(i*1.3)*2.5,20,Math.sin(i*1.3)*2.5],null,null,0)}
  else if(b==='baculoEspalda'){const g=new THREE.Group();S.add(g);g.position.set(-16,26,0);g.rotation.set(0,0,.5);piece(new THREE.CylinderGeometry(1.2,1.2,70,8),WOOD,g,[0,0,0]);piece(new THREE.SphereGeometry(2.6,10,8),0x9fe8ff,g,[0,36,0],null,null,.6,{emis:0x3a8aff})}
  else if(b==='arcoEspalda'){const g=new THREE.Group();S.add(g);g.position.set(-18,28,0);g.rotation.set(0,Math.PI/2,.4);bowGeo(g,0x6a4426,false)}
  else if(b==='morral'){piece(DOJO.rbGeo(14,22,26,5),0x5a3a22,S,[-18,30,0]);piece(new THREE.TorusGeometry(24,1.4,6,24),0x3a2618,S,[0,28,0],[0,0,.9],[.7,1,1])}
}
function neckPieces(M,ch,cl){const S=M.spine,n=ch.neck;
  if(n==='bufanda'){piece(new THREE.TorusGeometry(9.5,2.8,8,22),cl,S,[3,51,0],[Math.PI/2,0,0],[1,1.1,1]);piece(DOJO.rbGeo(3,22,8,1),cl,S,[-10,42,10],[0,0,-.2]);piece(DOJO.rbGeo(3,18,7,1),dk(cl,.85),S,[-9,40,4],[0,0,-.35])}
  else if(n==='rosario')piece(new THREE.TorusGeometry(9,1.3,6,20),0x5a3a22,S,[4,40,0],[Math.PI/2+.5,0,0],[1,1.3,1]);
  else if(n==='estola')for(const z of [-7,7])piece(DOJO.rbGeo(2,46,5,.8),dk(cl,.85),S,[13,20,z]);
  else if(n==='amuleto'){piece(new THREE.TorusGeometry(8,.6,6,20),GOLD,S,[6,42,0],[Math.PI/2+.4,0,0],null,0,{metal:1});piece(new THREE.OctahedronGeometry(2.6),0xff4a6a,S,[13,36,0],null,null,.4,{emis:0xaa1030})}
}
function armPieces(M,ch){const a=ch.arm,F=M.arm.f,N=M.arm.n;
  if(a==='brazales')for(const s of [F,N])piece(new THREE.CylinderGeometry(6.4,5.8,13,12),0x2e2018,s.fo,[0,-28,0],null,null,.8);
  else if(a==='escudoBrazo'){const g=new THREE.Group();N.fo.add(g);g.position.set(0,-16,7);piece(DOJO.rbGeo(16,22,3,4),0x5a5e68,g,[0,0,0],null,null,1,{metal:1});piece(DOJO.rbGeo(4,18,4,1),GOLD,g,[0,0,.5],null,null,.5,{metal:1})}
  else if(a==='vendas')for(const s of [F,N])piece(DOJO.rbGeo(11,10,12,3),0xe8e0d0,s.hand,[-1,0,0],null,null,.8);
  else if(a==='guanteletes')for(const s of [F,N]){piece(DOJO.rbGeo(12,12,13,3),0xb07a32,s.hand,[-1,0,0],null,null,1,{metal:1});piece(new THREE.CylinderGeometry(6.8,6.2,12,12),0xb07a32,s.fo,[0,-32,0],null,null,.8,{metal:1})}
  else if(a==='anilloPlata'||a==='anilloFuego'){const fire=a==='anilloFuego';for(const s of [F,N])piece(new THREE.TorusGeometry(4.6,1,6,14),fire?0xff8a2a:0xd8dde6,s.hand,[-1,0,0],[0,Math.PI/2,0],null,.4,fire?{emis:0xff4a00}:{metal:1})}
}
function legPieces(M,ch,cl){const l=ch.legs,dress=ch.torso==='vestido'||ch.torso==='vestidoHechicera';
  if(l==='grebas')for(const s of [M.leg.f,M.leg.n]){piece(new THREE.CylinderGeometry(7.6,7,30,12,1,true,-Math.PI/2-.9,1.8+Math.PI),STEEL,s.sh,[0,-17,0],null,null,1,{metal:1});piece(new THREE.SphereGeometry(6,10,8),STEEL,s.sh,[2,0,0],null,[1,.8,1],.8,{metal:1})}
  else if(l==='tunicaLarga'&&!dress){const col=ch.torso==='sabio'?0xe8e4d8:ch.torso==='mago'||ch.torso==='archimago'?dk(cl,.75):dk(cl,.6);robeSkirt(M,col)}
  else if(l==='falda'&&!dress){robeSkirt(M,dk(cl,.5),36,26);piece(new THREE.TorusGeometry(24,1,6,28),GOLD,M.hips,[1,-32,0],[Math.PI/2,0,0],[1,1.1,1],.4,{metal:1})}
}
function feetPieces(M,ch){const f=ch.feet;
  for(const s of [M.leg.f,M.leg.n]){
    if(f==='botasAltas'){piece(new THREE.CylinderGeometry(7.8,7.2,24,12),0x3a2416,s.sh,[0,-26,0],null,null,.8);piece(new THREE.TorusGeometry(7.8,1.2,6,16),0x5a3a22,s.sh,[0,-14,0],[Math.PI/2,0,0],null,.4)}
    else if(f==='botasPlacas'){piece(DOJO.rbGeo(24,8,15,3),0x7a7e88,s.ft,[6,-2,0],null,null,1,{metal:1});piece(new THREE.CylinderGeometry(7.6,7.2,10,12),0x7a7e88,s.sh,[0,-33,0],null,null,.8,{metal:1})}
    else if(f==='sandalias'){for(const x of [2,10])piece(DOJO.rbGeo(1.4,1,15.5,.4),0x5a3a22,s.ft,[x,1,0],null,null,0)}
    else if(f==='botasLigeras')piece(new THREE.TorusGeometry(7.2,1,6,16),0x3a2a1e,s.sh,[0,-30,0],[Math.PI/2,0,0],null,.4);
  }
}
// ---------- cómo se agarra cada arma: guardia y golpes propios ----------
const WGRIP={dagas:'dagger',espadaEscudo:'sword1',espadaLarga:'sword2',martillo:'sword2',guadana:'sword2',lanza:'spear',baston:'staff2',baculo:'wand',baculoArcano:'wand',cetro:'wand',arco:'bow',arcoElfico:'bow'};
const GRIP_GUARD={
  dagger:{aFu:1.0,aFf:1.9,aFx:.25,aNu:.75,aNf:2.1,aNx:.3,wrF:0,wrN:0},
  sword1:{aFu:.62,aFf:.45,aFx:.18,wrF:0,aNu:.95,aNf:1.25,aNx:.55,wrN:0},
  sword2:{aFu:.62,aFf:.5,aFx:.55,wrF:0,aNu:.55,aNf:.62,aNx:.75,wrN:0},
  spear:{aFu:.95,aFf:.55,aFx:.12,wrF:0,aNu:.15,aNf:1.25,aNx:.35,wrN:0},
  staff2:{aFu:.9,aFf:.6,aFx:.2,wrF:0,aNu:.35,aNf:1.15,aNx:.45,wrN:0},
  wand:{aFu:.32,aFf:.95,aFx:.15,wrF:0,aNu:1.05,aNf:.75,aNx:.2,wrN:0},
  bow:null};
const GRIP_KEYS=['aFu','aFf','aFx','aNu','aNf','aNx','wrF','wrN'];
{const PZ=DOJO.PZ,b=o=>({...PZ.guard,...o}),S1={aNu:.95,aNf:1.25,aNx:.55,wrN:0},two=o=>({...o,aNu:o.aFu-.08,aNf:o.aFf+.12,aNx:.75,aFx:Math.max(.45,o.aFx||0)});
  const sw={swHighW:{aFu:2.7,aFf:1.3,aFx:.1,sy:-.45,hy:-.25,sp:.05,wrF:0},swHigh:{aFu:1.15,aFf:.05,aFx:.2,sy:.12,hy:.1,sp:-.25,lFt:.5,lFs:-.6,wrF:0},
    swSideW:{aFu:1.4,aFf:.4,aFx:-.7,sy:-.7,hy:-.35,wrF:0},swSide:{aFu:1.45,aFf:.1,aFx:.9,sy:.4,hy:.2,sp:-.15,wrF:0},
    swThrW:{aFu:.25,aFf:.25,aFx:-.35,sy:-.55,hy:-.2,sp:-.1,wrF:0},swThr:{aFu:2.2,aFf:.1,aFx:.3,sy:.3,hy:.12,sp:.05,lFt:.6,lFs:-.7,wrF:0}};
  for(const k in sw){PZ[k]=b({...sw[k],...S1});PZ[k+'2']=b(two(sw[k]))}
  PZ.shBashW=b({aFu:.4,aFf:1.0,aFx:.2,aNu:.6,aNf:1.65,aNx:.35,sy:-.45,sp:.05,wrF:0,wrN:0});PZ.shBash=b({aFu:.45,aFf:.95,aFx:.2,aNu:1.5,aNf:.35,aNx:.55,sy:.35,sp:-.22,lFt:.55,lFs:-.65,wrF:0,wrN:0});
  Object.assign(PZ,{spThrW:b({aFu:.55,aFf:1.25,aFx:.12,aNu:.05,aNf:1.5,aNx:.3,sy:-.55,sp:.05,wrF:0,wrN:0}),spThr:b({aFu:1.78,aFf:0,aFx:.12,aNu:1.05,aNf:.55,aNx:.35,sy:.08,hy:.05,sp:-.1,lFt:.65,lFs:-.75,wrF:0,wrN:0}),
    spSweepW:b({aFu:1.0,aFf:.5,aFx:-.6,aNu:.3,aNf:1.2,aNx:.35,sy:-.9,hy:-.5,wrF:0,wrN:0}),spSweep:b({aFu:1.1,aFf:.3,aFx:.9,aNu:.5,aNf:1.0,aNx:.4,sy:.4,hy:.2,sp:-.15,wrF:0,wrN:0}),
    stOverW:b({aFu:2.6,aFf:.9,aFx:.2,aNu:2.4,aNf:1.0,aNx:.4,sy:-.2,sp:.1,wrF:0,wrN:0}),stOver:b({aFu:1.2,aFf:.15,aFx:.2,aNu:1.0,aNf:.45,aNx:.45,sp:-.3,sy:.08,hy:.05,lFt:.55,lFs:-.65,wrF:0,wrN:0})});}
const GRIP_COMBO={sword1:[['swHighW','swHigh'],['swSideW','swSide'],['shBashW','shBash'],['swThrW','swThr'],['swSideW','swSide'],['shBashW','shBash'],['swHighW','swHigh',1.15]],
  sword2:[['swSideW2','swSide2'],['swThrW2','swThr2'],['swSideW2','swSide2'],['swHighW2','swHigh2',1.2]],
  spear:[['spThrW','spThr',.8],['spThrW','spThr',.8],['spSweepW','spSweep'],['spThrW','spThr',.8],['stOverW','stOver']],
  staff2:[['spThrW','spThr',.85],['spSweepW','spSweep'],['stOverW','stOver'],['spThrW','spThr',.85],['spSweepW','spSweep'],['stOverW','stOver']]};
const GRIP_BLOCK={dagger:{aFu:1.45,aFf:1.95,aFx:.9,aNu:1.4,aNf:2.0,aNx:.9,wrF:-1.5,wrN:-1.5},
  sword1:{aFu:.45,aFf:.95,aFx:.2,wrF:0,aNu:1.35,aNf:1.5,aNx:.75,wrN:0},
  sword2:{aFu:.95,aFf:.85,aFx:.75,wrF:0,aNu:.9,aNf:.95,aNx:.9,wrN:0},
  spear:{aFu:1.05,aFf:2.05,aFx:.55,wrF:0,aNu:.55,aNf:.9,aNx:.5,wrN:0},
  staff2:{aFu:1.05,aFf:2.05,aFx:.55,wrF:0,aNu:.55,aNf:.9,aNx:.5,wrN:0},
  wand:{aFu:.95,aFf:.85,aFx:.75,wrF:0,aNu:1.2,aNf:.6,aNx:.3,wrN:0}};
// ---------- biomecánica: poses de pelea basadas en las láminas (esqueleto y músculos) ----------
{const PZ=DOJO.PZ,b=o=>({...PZ.guard,...o}),two=o=>({...o,aNu:o.aFu-.08,aNf:o.aFf+.12,aNx:.75,aFx:Math.max(.45,o.aFx||0),wbN:o.wbF||0}),
  SH={aNu:.95,aNf:1.25,aNx:.55,wrN:0},ST={lFt:.45,lFs:-.55,lNt:-.4,lNs:-.35},LUNGE={lFt:1.0,lFs:-1.15,lNt:-.75,lNs:-.05,ftN:.6},
  KG={aFu:1.0,aFf:2.3,aFx:.3,aNu:.55,aNf:2.2,aNx:.35};   // en las patadas: guardia arriba, mano de atrás baja para equilibrio
 Object.assign(PZ,{
  // espada a una mano (con escudo): en guardia, descendente, diagonal, estocada a fondo, parada alta, corte bajo y contraestocada
  s1Guard:b({...SH,...ST,aFu:1.35,aFf:.5,aFx:.15,wrF:0,wbF:-.85,sy:-.4,sp:-.1}),
  s1DescW:b({...SH,aFu:2.75,aFf:1.45,aFx:.1,wrF:0,wbF:.85,sy:-.5,hy:-.25,sp:.12,lFt:.35,lFs:-.45,lNt:-.35,lNs:-.3}),
  s1Desc:b({...SH,aFu:1.0,aFf:.1,aFx:.2,wrF:0,wbF:-.6,sy:.22,hy:.12,sp:-.38,hd:.1,lFt:.65,lFs:-.8,lNt:-.5,lNs:-.1}),
  s1DiagW:b({...SH,aFu:2.2,aFf:1.6,aFx:-.8,wrF:0,wbF:.4,sy:-.85,hy:-.42,sp:.05,lFt:.4,lFs:-.5,lNt:-.35,lNs:-.3}),
  s1Diag:b({...SH,aFu:.85,aFf:.15,aFx:.9,wrF:0,wbF:-.9,sy:.5,hy:.25,sp:-.25,lFt:.6,lFs:-.75,lNt:-.45,lNs:-.12}),
  s1LungeW:b({...SH,aFu:.6,aFf:1.65,aFx:-.2,wrF:0,wbF:-1.5,sy:-.62,hy:-.3,sp:0,lFt:.3,lFs:-.6,lNt:-.3,lNs:-.5}),
  s1Lunge:b({...LUNGE,aFu:1.55,aFf:.05,aFx:.1,wrF:0,wbF:-1.4,aNu:.45,aNf:1.0,aNx:.4,sy:.3,hy:.15,sp:-.3,hd:.1}),
  s1Parry:b({...SH,...ST,aFu:2.4,aFf:1.2,aFx:-.3,wrF:0,wbF:.6,sp:-.05,hd:-.1}),
  s1Low:b({...SH,aFu:.25,aFf:.15,aFx:.4,wrF:0,wbF:-1.0,sp:-.58,hd:.25,sy:.3,lFt:.95,lFs:-1.25,lNt:-.45,lNs:-.4}),
  s1Rip:b({...LUNGE,lFt:.72,lFs:-.85,lNt:-.6,aFu:1.45,aFf:.1,aFx:.12,wrF:0,wbF:-1.45,aNu:.7,aNf:1.2,aNx:.5,sy:.4,hy:.2,sp:-.22}),
  // espada a dos manos: guardia al centro, golpe de arriba, tajo horizontal, estocada, parada, corte ascendente y guardia baja
  s2Guard:b({...ST,...two({aFu:.82,aFf:.95,aFx:.45,wbF:-1.3}),wrF:0,wrN:0,sy:-.3,sp:-.08}),
  s2OverW:b({...two({aFu:2.8,aFf:1.5,aFx:.45,wbF:.9}),wrF:0,wrN:0,sy:-.25,sp:.14,hd:-.05,lFt:.35,lFs:-.45,lNt:-.35,lNs:-.3}),
  s2Over:b({...two({aFu:1.05,aFf:.2,aFx:.5,wbF:-.5}),wrF:0,wrN:0,sp:-.45,hd:.12,lFt:.78,lFs:-.95,lNt:-.55,lNs:-.08}),
  s2HorzW:b({...two({aFu:1.6,aFf:1.3,aFx:-.4,wbF:-.2}),wrF:0,wrN:0,sy:-1.1,hy:-.6,sp:.02,lFt:.35,lFs:-.5,lNt:-.4,lNs:-.35}),
  s2Horz:b({...two({aFu:1.45,aFf:.25,aFx:.9,wbF:-1.2}),wrF:0,wrN:0,sy:.8,hy:.45,sp:-.15,lFt:.7,lFs:-.8,lNt:-.5,lNs:-.1,ftN:.5}),
  s2ThrW:b({...two({aFu:.55,aFf:1.7,aFx:.5,wbF:-1.5}),wrF:0,wrN:0,sy:-.4,sp:.02,lFt:.3,lFs:-.6,lNt:-.3,lNs:-.5}),
  s2Thr:b({...LUNGE,...two({aFu:1.5,aFf:.25,aFx:.5,wbF:-1.45}),wrF:0,wrN:0,sp:-.3,sy:.1}),
  s2Parry:b({...ST,...two({aFu:2.0,aFf:1.4,aFx:.6,wbF:-1.0}),wrF:0,wrN:0,sp:-.08}),
  s2Low:b({...two({aFu:.3,aFf:.4,aFx:.5,wbF:-.9}),wrF:0,wrN:0,sp:-.42,hd:.2,lFt:.9,lFs:-1.3,lNt:-.2,lNs:-1.0}),
  s2Rise:b({...two({aFu:2.3,aFf:.3,aFx:.5,wbF:-.3}),wrF:0,wrN:0,sp:.12,sy:.3,hy:.15,lFt:.5,lFs:-.55,lNt:-.45,lNs:-.12,ftN:.4}),
  // taekwondo: ap chagi, dollyo chagi, yeop chagi, dwit chagi, naeryeo chagi
  frontKC:b({...KG,lNt:1.6,lNs:-2.1,sp:.05,hy:.3,sy:.15,lFt:.08,lFs:-.15}),
  frontK:b({...KG,lNt:1.72,lNs:-.05,sp:.28,hy:.35,sy:.2,ftN:.9,lFt:.05,lFs:-.12}),
  rhC:b({...KG,hy:1.2,sy:.9,lNt:.9,lNs:-2.0,lNx:1.3,sp:.15,rz:.2,lFt:.05,lFs:-.12,ftF:.8}),
  rh:b({...KG,hy:1.45,sy:1.1,lNt:.25,lNs:-.08,lNx:1.75,sp:.25,rz:.4,lFt:.05,lFs:-.1,ftF:1.0}),
  sideKC:b({...KG,hy:-1.42,sy:-1.1,lNt:1.5,lNs:-2.3,lNx:.6,sp:.2,lFt:.05,lFs:-.15}),
  sideK:b({...KG,hy:-1.45,sy:-1.2,lNt:1.45,lNs:-.08,lNx:1.2,sp:.45,lFt:.05,lFs:-.1,ftF:.6}),
  backKW:b({...KG,hy:2.2,sy:2.4,hd:.5,lNt:.6,lNs:-1.6,sp:-.3,lFt:.2,lFs:-.35}),
  backK:b({...KG,hy:3.0,sy:2.9,lNt:-1.2,lNs:-.05,sp:-.85,hd:.6,lFt:.3,lFs:-.4}),
  axeKW:b({...KG,lNt:2.35,lNs:-.35,lNx:.5,sp:.3,hy:.25,sy:.2,lFt:.05,lFs:-.12}),
  axeK:b({...KG,lNt:.85,lNs:-.05,sp:-.28,hd:.12,hy:.2,sy:.15,lFt:.25,lFs:-.35}),
  // boxeo: esquiva (slip) agachándose a un lado con guantes en la cara
  slip:b({aFu:1.05,aFf:2.6,aFx:.45,aNu:.95,aNf:2.65,aNx:.45,sp:-.55,sy:-.7,hd:.35,lFt:.8,lFs:-1.2,lNt:-.25,lNs:-.85})});
 // la espada sigue la guardia y la parada de las láminas
 GRIP_KEYS.push('wbF','wbN');
 const gk=P=>{const o={};for(const k of GRIP_KEYS)if(P[k]!=null)o[k]=P[k];return o};
 GRIP_GUARD.sword1=gk(PZ.s1Guard);GRIP_GUARD.sword2=gk(PZ.s2Guard);GRIP_BLOCK.sword2=gk(PZ.s2Parry);
 GRIP_BLOCK.sword1={...GRIP_BLOCK.sword1,wbF:-1.0};
 GRIP_COMBO.sword1=[['s1DescW','s1Desc'],['s1DiagW','s1Diag'],['shBashW','shBash'],['s1LungeW','s1Lunge',1.1],['s1DiagW','s1Low'],['s1LungeW','s1Rip'],['s1DescW','s1Desc',1.15]];
 GRIP_COMBO.sword2=[['s2OverW','s2Over'],['s2HorzW','s2Horz'],['s2ThrW','s2Thr',1.05],['s2Low','s2Rise'],['s2OverW','s2Over',1.2]];
 // combos de cada disciplina con las técnicas de las láminas
 DISC.taekwondo.combo=[['frontKC','frontK',.9],['rhC','rh'],['sideKC','sideK'],['jabW','cross',.85],['backKW','backK'],['axeKW','axeK']];
 DISC.kickboxing.combo=[['jabW','jab',.8],['crossW','cross'],['hookW','hook'],['chamber','lowkick'],['jabW','jab',.8],['crossW','cross'],['rhC','rh']];
 DISC.karate.combo=[['jabW','jab',.85],['crossW','cross'],['frontKC','frontK'],['jabW','jab',.85],['crossW','cross'],['rhC','rh']];
 DISC.muaythai.combo=[['jabW','jab',.85],['crossW','cross'],['chamber','lowkick'],['guard2','knee'],['crossW','bodycross'],['hookW','hook'],['rhC','rh']];
 DISC.libre.combo=[['jabW','jab',.8],['jabW','jab',.8],['crossW','cross'],['spinW','spin'],['hookW','hook'],['rhC','rh']];
 DISC.estilista.combo=[['jabW','jab',.75],['jabW','jab',.75],['crossW','cross',.9],['hookW','hook'],['upW','upper'],['crossW','cross']];}
// golpes pesados vs ligeros: tiempo de preparación (carga de peso) y paso al frente (zancada)
const BIO_HEAVY=/Chop|hook|upper|bolado|smash|hb$|Over|Desc|Horz|Diag|rh$|backK|axeK|sideK|spin|Spin|highkick|bodykick|Rise|ham|stOver|dgLow/;
const BIO_STEP={s1Lunge:2.2,s1Rip:1.6,s2Thr:2.2,swThr:1.4,swThr2:1.6,spThr:1.4,frontK:1.3,sideK:1.6,teep:1.3,cross:1.1,s1Desc:1.1,s2Over:1.2,backK:1.2};
const LOWER=k=>k[0]==='l'||k==='hy'||k==='rz'||k==='by'||k==='ftF'||k==='ftN';
// ---------- asesino de dagas dobles (lámina «Assassin — Dual Dagger Combat») ----------
{const PZ=DOJO.PZ,b=o=>({...PZ.guard,wrF:0,wrN:0,...o}),both=(o)=>({aNu:o.aFu,aNf:o.aFf,aNx:o.aFx,wbN:o.wbF,...o}),
  LOW={lFt:.8,lFs:-1.2,lNt:.05,lNs:-1.0},LUN={lFt:1.05,lFs:-1.2,lNt:-.8,lNs:-.05,ftN:.6};
 Object.assign(PZ,{
  dgStealth:b({...both({aFu:.55,aFf:.55,aFx:.3,wbF:-1.2}),aNu:-.2,aNf:.7,aNx:.35,wbN:-.4,sp:-.72,hd:.38,sy:-.35,lFt:1.25,lFs:-1.95,lNt:-.55,lNs:-1.25}),   // 1 sigilo agachado
  dgGuard:b({...both({aFu:1.0,aFf:1.9,aFx:.25,wbF:-.9}),aNu:.8,aNf:2.05,aNx:.3,...LOW,sp:-.3,hd:.2,sy:-.3}),   // 2 guardia doble
  dgXW:b({...both({aFu:1.75,aFf:1.25,aFx:1.05,wbF:-.7}),...LOW,sp:-.15,sy:-.2}),   // 3 tajo en X: brazos cruzados arriba…
  dgX:b({...both({aFu:1.0,aFf:.12,aFx:-.85,wbF:-1.2}),...LOW,lFt:1.0,lFs:-1.35,sp:-.4,sy:.1,hd:.15}),   // …y se abren hacia afuera
  dgThrW:b({...both({aFu:.7,aFf:1.75,aFx:.1,wbF:-1.5}),...LOW,sp:-.25,sy:-.4}),   // 4 estocada doble a fondo
  dgThr:b({...both({aFu:1.52,aFf:.08,aFx:.18,wbF:-1.45}),...LUN,sp:-.42,sy:.1,hd:.12}),
  dgOverW:b({...both({aFu:2.95,aFf:.85,aFx:.2,wbF:.35}),lFt:.4,lFs:-.5,lNt:-.35,lNs:-.3,sp:.15,hd:-.1}),   // 5 golpe descendente con las dos
  dgOver:b({...both({aFu:.95,aFf:.25,aFx:.3,wbF:-.85}),...LOW,sp:-.5,hd:.15}),
  dgRevW:b({aFu:1.35,aFf:1.85,aFx:1.0,wbF:-.6,aNu:.8,aNf:2.05,aNx:.3,wbN:-.9,sy:-.95,hy:-.5,...LOW,sp:-.2}),   // 6 revés: el brazo cruza el cuerpo…
  dgRev:b({aFu:1.4,aFf:.12,aFx:-1.1,wbF:-1.1,aNu:.9,aNf:1.9,aNx:.3,wbN:-.9,sy:.75,hy:.45,...LUN,lFt:.85,lFs:-1.0,sp:-.3,ftF:.5}),   // …y sale de revés con giro de cadera
  dgSpinW:b({...both({aFu:1.25,aFf:1.5,aFx:.2,wbF:-.9}),sy:-1.6,hy:-1.45,sp:-.25,hd:.3,...LOW}),   // 7 giro sobre el pie
  dgSpin:b({...both({aFu:1.45,aFf:.1,aFx:-1.2,wbF:-1.2}),sy:-2.95,hy:-2.9,sp:-.3,hd:.25,lFt:.6,lFs:-.8,lNt:-.4,lNs:-.5,ftN:.8}),
  dgLowW:b({...both({aFu:1.6,aFf:1.6,aFx:.3,wbF:-.2}),...LOW,sp:-.35,hd:.2}),   // 8 puñalada baja de remate
  dgLow:b({...both({aFu:.25,aFf:.35,aFx:.35,wbF:-1.75}),sp:-.85,hd:.35,lFt:1.45,lFs:-1.95,lNt:-.3,lNs:-1.45}),
  dgBlock:b({...both({aFu:1.5,aFf:1.8,aFx:.55,wbF:-.6}),...LOW,sp:-.32,hd:-.15})});   // parada en X con las dos dagas
 const gk=P=>{const o={};for(const k of GRIP_KEYS)if(P[k]!=null)o[k]=P[k];return o};
 GRIP_GUARD.dagger=gk(PZ.dgGuard);GRIP_BLOCK.dagger=gk(PZ.dgBlock);
 GRIP_COMBO.dagger=[['dgXW','dgX',.8],['dgThrW','dgThr',.8],['dgRevW','dgRev',.85],['dgOverW','dgOver'],['dgSpinW','dgSpin'],['dgLowW','dgLow',1.1]];
 // estilo de pelea del asesino: bajo, sigiloso, rodillas muy dobladas y mirada al frente
 DOJO.STYLE.assa={guard:{sp:-.38,hd:.26,sy:-.32,hy:-.18,aFu:1.0,aFf:1.9,aFx:.25,aNu:.8,aNf:2.05,aNx:.3,lFt:.8,lFs:-1.2,lNt:.05,lNs:-1.0,wrF:0,wrN:0},
   block:{sp:-.4,hd:.1,sy:-.2,aFu:1.3,aFf:2.3,aFx:.3,aNu:1.25,aNf:2.35,aNx:.32},weave:{sy:.1,sp:.08,spd:.09},amp:1.15,twist:1.3};
}
const BIO_STEP2={dgThr:2.0,dgRev:1.3,dgLow:1.4,dgX:1.1};Object.assign(BIO_STEP,BIO_STEP2);
// complexión: el robusto planta una base ancha, rodillas dobladas, codos abiertos y patea más bajo; el delgado patea más alto
function bodyAdjust(p,P){const w=(p.ch&&p.ch.bld)||1;if(Math.abs(w-1)<.04)return P;const k=Math.max(-1,Math.min(1,(w-1)/.35));P={...P};
  if(k>0){P.lFt+=.1*k;P.lNt-=.08*k;P.lFs-=.12*k;P.lNs-=.08*k;P.aFx=(P.aFx||0)+.18*k;P.aNx=(P.aNx||0)+.18*k;P.sp-=.04*k;
    P.lNt=Math.min(P.lNt,2.5-.95*k);P.lFt=Math.min(P.lFt,2.5-.95*k);if(P.lNx)P.lNx=Math.min(P.lNx,1.75-.45*k)}
  else{P.lNt+=P.lNt>1.2?-.15*k:0;P.lFt+=P.lFt>1.2?-.15*k:0}
  return P}

const CLS_FX={novato:0xffd27a,asesino:0xb46bff,caballero:0xffc94a,mago:0x5aa8ff,monje:0xff9a3a,arquero:0x7dff9a,sabio:0xfff2a0};
// ===================== PROFESIONES NUEVAS, ARMAS NUEVAS Y HABILIDADES CON NIVEL =====================
// Espadachín (antes Caballero), Paladín (lanza y escudo) y Mercante (hacha, muy moldeable)
Object.assign(CAT.cls.caballero,{n:'Espadachín',d:'Espada y escudo, o espada a dos manos. Resistente y bloquea mejor que nadie.'});
CAT.cls.paladin={n:'Paladín',d:'Guerrero sagrado: más daño con lanzas y mejor defensa con escudos. Sus habilidades curan y castigan.',r:'epico',price:320,color:'#e8d27a',speed:4.3,weight:1.25,dmg:1.1,kb:1.1,cd:1.05,block:.25,heal:1.15,
  combo:[['hookW','hook'],['crossW','cross'],['hbW','smash']],kit:{head:'cascoPaladin',face:'ninguno',torso:'paladin',back:'capa',neck:'estola',arm:'escudoBrazo',legs:'grebas',feet:'botasPlacas',weapon:'lanzaEscudo',sp:'lanzaSagrada',pw:'juicio',dp:'muroEscudo',cu:'venda'}};
CAT.cls.mercante={n:'Mercante',d:'Profesión débil pero muy moldeable: usa bien cualquier arma, gana más puntos, compra más barato y su equipo rinde más.',r:'comun',free:1,color:'#b8863a',speed:4.6,weight:1.05,dmg:.95,kb:1.05,cd:1,
  combo:[['hookW','hook'],['bolW','bolado'],['hbW','smash']],kit:{head:'ninguno',face:'ninguno',torso:'explorador',back:'capa',neck:'bufanda',arm:'guanteletes',legs:'pantalonCuero',feet:'botasAltas',weapon:'hacha',sp:'mammonita',pw:'carroEmbestida',dp:'golpeSuerte',cu:'venda'}};
CLS_DISC.paladin='peekaboo';CLS_DISC.mercante='callejero';CLS_FX.paladin=0xfff0a0;CLS_FX.mercante=0xe8b84a;
CLS_BASE.paladin={vit:5,def:5,esp:2,fue:1};CLS_BASE.mercante={vit:2,fue:3,def:1,agi:1,esp:1};
// armas: hachas y lanza con escudo; el martillo se retira
Object.assign(CAT.weapon,{hacha:{n:'Hacha',cls:'mercante',d:'Hacha de una mano: golpes pesados que cortan.',r:'comun',free:1,range:1.5,dmg:1.18,kb:1.1,cd:1.08},
  hachaDoble:{n:'Hacha de dos manos',d:'Lenta y brutal: el golpe más fuerte cuerpo a cuerpo.',r:'raro',price:140,range:1.8,dmg:1.48,kb:1.35,cd:1.32},
  lanzaEscudo:{n:'Lanza y escudo',cls:'paladin',d:'Lanza de una mano con escudo: buen alcance y bloquea más.',r:'raro',price:120,range:2,dmg:1.05,kb:1.05,cd:1.05,block:.25}});
CAT.weapon.martillo.hidden=1;
Object.assign(CAT.weapon.espadaLarga,{d:'Espada a dos manos: más alcance y daño.'});Object.assign(CAT.weapon.lanza,{d:'Lanza a dos manos sin escudo: el mayor alcance.'});
Object.assign(WEAPON_ELEM,{hacha:'corte',hachaDoble:'corte',lanzaEscudo:'desangrar'});
Object.assign(WGRIP,{hacha:'axe1',hachaDoble:'sword2',lanzaEscudo:'spear1'});
GRIP_GUARD.spear1={...GRIP_GUARD.sword1};GRIP_BLOCK.spear1={...GRIP_BLOCK.sword1};GRIP_GUARD.axe1={...GRIP_GUARD.sword1};GRIP_BLOCK.axe1={...GRIP_BLOCK.sword1};
GRIP_COMBO.spear1=[['s1LungeW','s1Lunge',.9],['s1LungeW','s1Rip',.9],['shBashW','shBash'],['s1LungeW','s1Lunge',1.15]];
GRIP_COMBO.axe1=[['s1DescW','s1Desc'],['s1DiagW','s1Diag'],['s1DescW','s1Desc',1.25]];
// ---------- agarre real de lanza (dos manos: mano de adelante guía, la de atrás empuja), hacha y estocada de espada ----------
{const PZ=DOJO.PZ,b=o=>({...PZ.guard,wrF:0,wrN:0,...o}),ST={lFt:.45,lFs:-.55,lNt:-.4,lNs:-.35},LUN={lFt:1.0,lFs:-1.15,lNt:-.75,lNs:-.05,ftN:.6},SH={aNu:.95,aNf:1.25,aNx:.55,wrN:0},
  gk=P=>{const o={};for(const k of GRIP_KEYS)if(P[k]!=null)o[k]=P[k];return o};
 Object.assign(PZ,{
  // lanza a dos manos: guardia baja con la punta al rival, recoger, estocada a fondo, estocada alta por encima del hombro
  spGuard:b({...ST,aFu:.85,aFf:1.0,aFx:.35,wbF:.1,aNu:.3,aNf:1.3,aNx:.6,sy:-.15,sp:-.08}),
  spPullW:b({aFu:.35,aFf:1.6,aFx:.3,wbF:-.1,aNu:-.15,aNf:.9,aNx:.2,sy:-.35,hy:-.15,sp:.05,lFt:.35,lFs:-.6,lNt:-.35,lNs:-.5}),
  spPush:b({...LUN,aFu:1.4,aFf:.1,aFx:.8,wbF:.5,aNu:.8,aNf:1.0,aNx:.6,sy:.15,sp:-.12}),
  spHiW:b({aFu:2.4,aFf:1.4,aFx:.3,wbF:-1.6,aNu:.6,aNf:1.6,aNx:.4,sy:-.4,sp:.05,lFt:.35,lFs:-.5,lNt:-.35,lNs:-.3}),
  spHi:b({aFu:2.0,aFf:.3,aFx:.4,wbF:-1.4,aNu:.6,aNf:1.6,aNx:.4,sy:.2,sp:-.25,lFt:.9,lFs:-1.1,lNt:-.7,lNs:-.05}),
  // lanza de una mano con escudo (hoplita): la otra mano sostiene el escudo al frente
  sp1Guard:b({...ST,...SH,aFu:.85,aFf:1.0,aFx:.35,wbF:.1,sy:-.2,sp:-.08}),
  sp1PullW:b({...SH,aFu:.35,aFf:1.6,aFx:.3,wbF:-.1,sy:-.35,hy:-.15,sp:.05,lFt:.35,lFs:-.6,lNt:-.35,lNs:-.5}),
  sp1Push:b({...LUN,aFu:1.4,aFf:.1,aFx:.8,wbF:.5,aNu:1.2,aNf:1.1,aNx:.6,sy:.15,sp:-.12}),
  sp1HiW:b({...SH,aFu:2.4,aFf:1.4,aFx:.3,wbF:-1.6,sy:-.4,sp:.05,lFt:.35,lFs:-.5,lNt:-.35,lNs:-.3}),
  sp1Hi:b({aFu:2.0,aFf:.3,aFx:.4,wbF:-1.4,aNu:1.2,aNf:1.1,aNx:.6,sy:.2,sp:-.25,lFt:.9,lFs:-1.1,lNt:-.7,lNs:-.05}),
  // hacha del mercante: guardia con el hacha arriba, hachazo desde atrás de la cabeza que remata al frente
  axGuard:b({...ST,...SH,aFu:1.05,aFf:1.05,aFx:.25,wbF:-.2,sy:-.3,sp:-.08}),
  axChopW:b({...SH,aFu:2.4,aFf:1.4,aFx:.3,wbF:-1.6,sy:-.4,sp:.05,lFt:.35,lFs:-.5,lNt:-.35,lNs:-.3}),
  axChop:b({aFu:1.1,aFf:.2,aFx:.25,wbF:.2,aNu:.5,aNf:1.0,aNx:.4,sy:.25,hy:.12,sp:-.4,hd:.1,lFt:.7,lFs:-.85,lNt:-.5,lNs:-.1})});
 // la espada del espadachín: la estocada va recta al frente, con la hoja horizontal
 Object.assign(PZ.s1Lunge,{aFu:1.5,aFf:.05,aFx:.7,wbF:.3,sy:.2,hy:.1});Object.assign(PZ.s1Rip,{aFu:1.45,aFf:.1,aFx:.65,wbF:.2});
 GRIP_GUARD.spear=gk(PZ.spGuard);GRIP_GUARD.spear1=gk(PZ.sp1Guard);GRIP_GUARD.axe1=gk(PZ.axGuard);
 GRIP_COMBO.spear=[['spPullW','spPush',.8],['spPullW','spPush',.8],['spSweepW','spSweep'],['spHiW','spHi'],['spPullW','spPush',1.15]];
 GRIP_COMBO.spear1=[['sp1PullW','sp1Push',.85],['sp1HiW','sp1Hi',.9],['shBashW','shBash'],['sp1PullW','sp1Push',1.15]];
 GRIP_COMBO.axe1=[['axChopW','axChop'],['s1DiagW','s1Diag'],['axChopW','axChop',1.25]];
 Object.assign(BIO_STEP,{spPush:1.5,sp1Push:1.4,spHi:1.1,sp1Hi:1.1,axChop:1.1})}
const SPEAR_THR=/spPush|sp1Push|spHi|sp1Hi|spThr/;
if(CAT.sets&&CAT.sets.paladin)CAT.sets.paladin.pieces.weapon='lanzaEscudo';if(typeof SETS!=='undefined'&&SETS.paladin)SETS.paladin.pieces.weapon='lanzaEscudo';
// afinidad: cada profesión pega más con sus armas; el mercante con todas
const CLS_WPN={asesino:['dagas'],caballero:['espadaEscudo','espadaLarga'],paladin:['lanzaEscudo','lanza'],mago:['baculo','baculoArcano'],monje:['baston','punos'],arquero:['arco','arcoElfico'],sabio:['cetro'],pistolero:['revolveres','escopeta','rifle'],mercante:['hacha','hachaDoble']};
function masteryApply(ch,C){const w=ch.weapon,L=CLS_WPN[ch.cls]||[];let d=1;if(L.includes(w))d*=1.12;
  if(ch.cls==='mercante')d*=1.08;
  if(ch.cls==='paladin'){if(/lanza/.test(w))d*=1.15;if(w==='lanzaEscudo'||w==='espadaEscudo'||ch.arm==='escudoBrazo'){C.mods.block=Math.min(.85,(C.mods.block||0)+.15);C.mods.take*=.92}}
  C.atk={...C.atk,dmg:C.atk.dmg*d};C.mastery=d;return C}
// habilidades nuevas (datos), para todas las profesiones
const SK_NEW={sp:{
  tajoGiratorio:{n:'Tajo giratorio',cls:'caballero',d:'Giras con la espada y cortas todo a tu alrededor dos veces.',r:'raro',price:90,cd:6,cost:28,em:'🌀',g:{t:'ring',r:2.1,dmg:6,hits:2,gap:160,w:'spinW',s:'spin',col:0xffd27a}},
  estocadaVeloz:{n:'Estocada veloz',cls:'caballero',d:'Te lanzas hacia adelante con una estocada que atraviesa.',r:'comun',free:1,cd:4.5,cost:22,em:'➶',g:{t:'dash',w:'s1LungeW',s:'s1Lunge',mul:1.6,kbm:1.3,v:15,range:1.9,col:0xffe2a8}},
  lanzaSagrada:{n:'Lanza sagrada',cls:'paladin',d:'Embestida de lanza con luz: aturde medio segundo.',r:'comun',free:1,cd:5,cost:25,em:'✝',g:{t:'dash',w:'s1LungeW',s:'s1Lunge',mul:1.7,kbm:1.2,v:14,range:2.1,stun:.5,col:0xfff0a0}},
  cruzada:{n:'Cruzada',cls:'paladin',d:'Saltas y caes con la lanza: onda sagrada al aterrizar.',r:'raro',price:110,cd:8,cost:35,em:'⚜',g:{t:'leap',r:2.4,dmg:9,col:0xfff0a0,stun:.5}},
  mammonita:{n:'Mammonita',cls:'mercante',d:'Hachazo pagado con tus ahorros: daño enorme.',r:'comun',free:1,cd:5,cost:30,em:'💰',g:{t:'strike',w:'s1DescW',s:'s1Desc',mul:2.3,kbm:1.3,range:1.8,stun:.35,col:0xffd23a}},
  hachazo:{n:'Hachazo partidor',cls:'mercante',d:'Golpe de arriba que parte la guardia.',r:'raro',price:80,cd:6,cost:28,em:'🪓',g:{t:'strike',w:'s2OverW',s:'s2Over',mul:1.9,kbm:1.5,range:1.9,gbreak:1,col:0xe8b84a}},
  cortesCruzados:{n:'Cortes cruzados',cls:'asesino',d:'Dos tajos en X rapidísimos.',r:'raro',price:90,cd:4.5,cost:24,em:'✖',g:{t:'multi',n:2,dmg:6,gap:120,w:'dgXW',s:'dgX',col:0xd8c8ff}},
  rayoCadena:{n:'Rayo en cadena',cls:'mago',d:'Un rayo veloz que electrocuta.',r:'raro',price:100,cd:4,cost:26,em:'⚡',g:{t:'proj',n:1,dmg:11,spd:30,tex:'orb',sc:[1.4,1.4,1],elem:'electro',col:0x9fd8ff}},
  cienPunos:{n:'Cien puños',cls:'monje',d:'Ráfaga de 8 golpes de chi.',r:'epico',price:150,cd:7,cost:34,em:'👊',g:{t:'multi',n:8,dmg:2.6,gap:75,w:'jabW',s:'jab',col:0xffb06a}},
  flechaTriple:{n:'Flecha triple',cls:'arquero',d:'Tres flechas en abanico.',r:'raro',price:90,cd:4,cost:24,em:'🏹',g:{t:'proj',n:3,spread:.16,dmg:6,spd:26,tex:'arrow',sc:[1.6,.4,1],col:0x7dff9a}},
  castigo:{n:'Castigo divino',cls:'sabio',d:'Lanza luz sagrada que quema.',r:'raro',price:90,cd:4.5,cost:24,em:'☀',g:{t:'proj',n:1,dmg:10,spd:22,tex:'orb',sc:[1.6,1.6,1],elem:'quemar',col:0xfff2a0}},
  disparoDoble:{n:'Disparo doble',cls:'pistolero',d:'Dos balas seguidas casi juntas.',r:'comun',free:1,cd:3.5,cost:20,em:'🔫',g:{t:'proj',n:2,spread:.05,dmg:7,spd:36,tex:'bullet',sc:[1.2,.3,1],col:0xffd27a}},
  patadaGiratoria:{n:'Patada giratoria',d:'Giras con una patada que pega alrededor.',r:'comun',free:1,cd:4,cost:20,em:'🦶',g:{t:'ring',r:1.8,dmg:7,hits:1,gap:0,w:'spinW',s:'spin',col:0xffe2a8}}},
 pw:{
  juicio:{n:'Juicio',cls:'paladin',d:'Círculo sagrado: daña al rival y te cura.',r:'comun',free:1,cd:12,cost:40,em:'✨',g:{t:'ring',r:2.8,dmg:8,hits:2,gap:260,heal:10,w:'hamW',s:'ham',col:0xfff0a0}},
  carroEmbestida:{n:'Carro de carga',cls:'mercante',d:'Embistes con tu carro de mercancía y arrollas.',r:'comun',free:1,cd:11,cost:38,em:'🛒',g:{t:'dash',w:'crossW',s:'cross',mul:2,kbm:2,v:20,range:2.2,stun:.6,col:0xe8b84a}},
  meteoro:{n:'Meteoro',cls:'mago',d:'Un meteoro cae donde está el rival.',r:'epico',price:200,cd:14,cost:50,em:'☄',g:{t:'rain',r:2.4,dmg:18,delay:800,elem:'quemar',col:0xff7a3a}},
  palmaSismica:{n:'Palma sísmica',cls:'monje',d:'Golpeas el suelo y empujas a todos.',r:'raro',price:120,cd:11,cost:40,em:'🌊',g:{t:'ring',r:3,dmg:7,hits:1,kb:1.8,w:'hamW',s:'ham',col:0xffb06a}},
  lluviaDagas:{n:'Lluvia de dagas',cls:'asesino',d:'Lanzas cinco dagas en abanico.',r:'raro',price:120,cd:10,cost:38,em:'🗡',g:{t:'proj',n:5,spread:.18,dmg:5,spd:24,tex:'dag',sc:[1.2,.5,1],elem:'desangrar',col:0xd8c8ff}},
  santuario:{n:'Santuario',cls:'sabio',d:'Luz sagrada alrededor: cura y daña.',r:'raro',price:130,cd:13,cost:42,em:'⛪',g:{t:'ring',r:2.6,dmg:5,hits:3,gap:300,heal:8,w:'hadoW',s:'hado',col:0xfff2a0}},
  lluviaBalas:{n:'Lluvia de balas',cls:'pistolero',d:'Disparas en círculo a todos lados.',r:'epico',price:180,cd:12,cost:44,em:'💥',g:{t:'proj',n:10,spread:.628,dmg:4,spd:26,tex:'bullet',sc:[1.1,.3,1],col:0xffd27a}},
  arrastreLanza:{n:'Gancho de lanza',cls:'paladin',d:'Enganchas al rival con la lanza y lo jalas hacia ti.',r:'raro',price:110,cd:10,cost:34,em:'🪝',g:{t:'pull',dmg:6,range:6,col:0xfff0a0}}}};
const DP_NEW={gritoGuerra:{n:'Grito de guerra',cls:'caballero',d:'+25% de daño y +10% de velocidad por 8 s.',r:'raro',price:100,cd:20,ico:'📯',em:'📯',dur:8,col:0xffc94a,act:'buff',pb:{dmg:1.25,spd:1.1}},
  muroEscudo:{n:'Muro de escudo',cls:'paladin',d:'Recibes 50% menos daño por 4 s y recuperas guardia.',r:'comun',free:1,cd:16,ico:'🛡',em:'🛡',dur:4,col:0xfff0a0,act:'buff',pb:{take:.5},grd:1},
  golpeSuerte:{n:'Golpe de suerte',cls:'mercante',d:'Tus próximos golpes son críticos y +15% de daño por 6 s.',r:'comun',free:1,cd:16,ico:'🍀',em:'🍀',dur:6,col:0x7dff6a,act:'buff',pb:{dmg:1.15},crit:1},
  regateo:{n:'Regateo',cls:'mercante',d:'+40 SP y toda la resistencia al instante.',r:'raro',price:90,cd:18,ico:'🤝',em:'🤝',dur:0,col:0xe8b84a,act:'buff',sp:40,sta:1},
  barreraArcana:{n:'Barrera arcana',cls:'mago',d:'Escudo que absorbe 30 de daño por 6 s.',r:'raro',price:110,cd:18,ico:'🔮',em:'🔮',dur:6,col:0x9fd8ff,act:'shield',v:30},
  meditacion:{n:'Meditación',cls:'monje',d:'Te curas poco a poco y ganas 30 SP.',r:'comun',free:1,cd:18,ico:'🧘',em:'🧘',dur:6,col:0xffb06a,hot:3,sp2:30},
  ojoHalcon:{n:'Ojo de halcón',cls:'arquero',d:'+30% de daño a distancia por 8 s.',r:'raro',price:100,cd:20,ico:'🦅',em:'🦅',dur:8,col:0x7dff9a,act:'buff',pb:{dmg:1.3}},
  segundoAliento:{n:'Segundo aliento',d:'Recuperas toda la resistencia y 15 de vida.',r:'comun',free:1,cd:20,ico:'💨',em:'💨',dur:0,col:0x9fffd8,act:'buff',sta:1,heal:15}};
Object.assign(CAT.sp,SK_NEW.sp);Object.assign(CAT.pw,SK_NEW.pw);Object.assign(CAT.dp,DP_NEW);
const TEXS={orb:()=>T_orb,arrow:()=>T_arrow,bullet:()=>T_bullet,dag:()=>T_dag};
// ejecuta una habilidad descrita con datos
function genSpecial(p,S,k){skTrack(p,S);if(S.copy)return plagio(p,S,k);if(S.cast)return startCast(p,S,k);const G=perkG(S.g,p._lv||1);if(!G)return false;const o=oppOf(p),alive=()=>game.state==='play'||game.state==='menu';
  const atk=(mul)=>({w:G.w||'crossW',s:G.s||'cross',n:2,sp:1,mul:mul*k,kbm:G.kbm||1,range:G.range||1.8,stun:G.stun,sleep:G.sleep,gbreak:G.gbreak});
  if(G.t==='dash'){p.atk=atk(G.mul);p.vx=p.dir.x*G.v;p.vz=p.dir.z*G.v;p.spDash=.25;p.dashCol=G.col;return true}
  if(G.t==='strike'){p.atk=atk(G.mul);p.poseT=ATK_T+.12;p.hitT=.2;shockwave(p.x+p.dir.x,p.y+.05,p.z+p.dir.z,G.col,1.4);return true}
  if(G.t==='multi'){p.atk={w:G.w,s:G.s,n:1,sp:1};p.hitT=-1;for(let i=0;i<G.n;i++)setTimeout(()=>{if(!alive())return;p.atk={w:G.w,s:G.s,n:1,sp:1};p.poseT=.15;spark(p.x+p.dir.x*.8,p.y+1.3,p.z+p.dir.z*.8,G.col,.5);
      for(const e of enemiesOf(p))if(!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<1.9&&Math.abs(e.y-p.y)<1.3){e.inv=Math.min(e.inv,0);hit(p,e,e.x-p.x||.01,e.z-p.z,{dmg:G.dmg*k,kb:i===G.n-1?1:.15})}},i*(G.gap||90));return true}
  if(G.t==='ring'){p.atk={w:G.w||'spinW',s:G.s||'spin',n:1,sp:1};p.hitT=-1;for(let i=0;i<(G.hits||1);i++)setTimeout(()=>{if(!alive())return;p.atk={w:G.w||'spinW',s:G.s||'spin',n:1,sp:1};p.poseT=.25;
      if(game.state==='play')ringHit(p,G.r,{dmg:G.dmg*k,kb:G.kb||(i===(G.hits||1)-1?1:.2),stun:i===(G.hits||1)-1?G.stun:0,sleep:G.sleep,elem:G.elem},G.col);if(G.heal){p.pct=Math.max(0,p.pct-G.heal*p.C.mods.heal/(G.hits||1));aura(p,0x6dff8e,.5)}},i*(G.gap||150)+120);return true}
  if(G.t==='proj'){p.atk={w:'crossW',s:'cross',n:1,sp:1};p.hitT=-1;const a0=Math.atan2(p.dir.z,p.dir.x),n=G.n||1;
    for(let i=0;i<n;i++){const a=a0+(n>1?(i-(n-1)/2)*(G.spread||.15):0);shoot(p,a,TEXS[G.tex||'orb'](),G.sc||[1.2,1.2,1],G.spd||24,.9,{dmg:G.dmg*k,kb:.5,elem:G.elem,stun:G.stun,sleep:G.sleep})}return true}
  if(G.t==='rain'){p.atk={w:'hadoW',s:'hado',n:1,sp:1};p.hitT=-1;const tx=o&&!o.dead?o.x:p.x+p.dir.x*4,tz=o&&!o.dead?o.z:p.z+p.dir.z*4,ty=groundAt(tx,tz)??p.y;
    const mk=new THREE.Mesh(new THREE.RingGeometry(G.r-.15,G.r,40),new THREE.MeshBasicMaterial({color:G.col,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}));mk.rotation.x=-Math.PI/2;mk.position.set(tx,ty+.04,tz);scene.add(mk);
    setTimeout(()=>{scene.remove(mk);if(!alive())return;shockwave(tx,ty+.05,tz,G.col,G.r*2.2);shake(.25);for(let i=0;i<26;i++){const a=R()*6.28,r=R()*G.r;spark(tx+Math.cos(a)*r,ty+R()*2,tz+Math.sin(a)*r,i%2?G.col:0xffe07a,.8)}
      if(game.state==='play')for(const e of enemiesOf(p))if(!e.dead&&Math.hypot(e.x-tx,e.z-tz)<G.r&&Math.abs(e.y-ty)<1.5)hit(p,e,e.x-tx||.01,e.z-tz,{dmg:G.dmg*k,kb:G.sleep?.1:1.2,elem:G.elem,stun:G.sleep?0:(G.stun||.4),sleep:G.sleep})},G.delay||700);return true}
  if(G.t==='leap'){p.atk={w:'hamW',s:'ham',n:1,sp:1};p.hitT=-1;p.vy=7.5;p.ground=false;p.vx=p.dir.x*5;p.vz=p.dir.z*5;setTimeout(()=>{if(!alive())return;p.atk={w:'hbW',s:'smash',n:1,sp:1};p.poseT=.3;if(game.state==='play')ringHit(p,G.r,{dmg:G.dmg*k,kb:1.2,stun:G.stun},G.col);shake(.22)},520);return true}
  if(G.t==='pull'){p.atk={w:'s1LungeW',s:'s1Lunge',n:1,sp:1};p.hitT=-1;if(o&&!o.dead&&Math.hypot(o.x-p.x,o.z-p.z)<(G.range||6)&&!o.remote){const d=Math.hypot(o.x-p.x,o.z-p.z)||1,nx=(o.x-p.x)/d,nz=(o.z-p.z)/d;
      for(let i=0;i<10;i++)spark(p.x+nx*d*i/10,p.y+1.2,p.z+nz*d*i/10,G.col,.4);o.x=p.x+nx*1;o.z=p.z+nz*1;o.vx=o.vz=0;o.stun=Math.max(o.stun,.5);setTimeout(()=>{if(game.state==='play'&&!o.dead)hit(p,o,nx,nz,{dmg:G.dmg*k,kb:.2})},120)}return true}
  return false}
function buffActive(p,S){if(S.act!=='buff')return false;for(const k in S.pb||{})setPB(p,k,S.pb[k],S.dur);if(S.crit){p.critNext=true;p.critT=S.dur}if(S.sp)p.spv=Math.min(SP_MAX,(p.spv??0)+S.sp);if(S.sta)p.sta=staMax(p);if(S.grd)p.grd=grdMax(p);
  if(S.heal)p.pct=Math.max(0,p.pct-S.heal*p.C.mods.heal);aura(p,S.col,1.2);floatTxt(p,S.n,S.col);return true}
// niveles de habilidad: al mejorarlas pegan más, duran más y recargan antes
CAT.cls.paladin.d+=' Bonus base: '+stTxt(CLS_BASE.paladin);CAT.cls.mercante.d+=' Bonus base: '+stTxt(CLS_BASE.mercante)+' · −15% en la tienda · equipo +50% · +1 pt extra cada 4 min.';
PRESETS.paladin=preset('Paladín de la aurora','garnacho','paladin',{color:'#e8d27a',hairColor:'#a8401e'});PRESETS.mercante=preset('Mercante','samuel','mercante',{color:'#b8863a',hairColor:'#4a2e1a'});
const SK_MAX=5;const skLv=(c,id)=>Math.max(1,Math.min(SK_MAX,(save.skLv||{})[c+':'+id]||1));const skUpCost=(c,id)=>{const it=CAT[c][id];return Math.round(Math.max(50,(it.price||60))*.6*skLv(c,id))};
function skUp(c,id){if(skLv(c,id)>=SK_MAX){toast('Ya está al nivel máximo');return false}const cost=skUpCost(c,id);if(save.pts<cost){toast('Te faltan '+(cost-save.pts)+' pts');return false}
  save.pts-=cost;(save.skLv||(save.skLv={}))[c+':'+id]=skLv(c,id)+1;persist();toast(CAT[c][id].n+' → nivel '+skLv(c,id));return true}
// ===================== PRECISIÓN, ESQUIVA, CRÍTICOS Y DEFENSA MÁGICA (al estilo Ragnarok) =====================
// HIT (precisión) contra FLEE (esquiva): si tu esquiva supera la precisión del rival, sus golpes físicos fallan más.
// Los críticos nunca fallan por esquiva. La magia no se esquiva, pero la frena la defensa mágica (sube sola con Espíritu).
STATS.des={n:'Destreza',em:'🎯',d:'+3 de precisión (para no fallar contra rivales que esquivan), +2% de daño a distancia y −1% de tiempo de casteo por punto'};
ST_EM.des='🎯';
Object.assign(STATS.agi,{d:'+2% de velocidad, +3 de esquiva (los golpes físicos de rivales con poca precisión fallan más) y −1% de tiempo de casteo por punto'});
Object.assign(STATS.esp,{d:'+4% de poder de habilidades, +2.5% de ataque mágico, +1.5% de defensa mágica, −2.5% de tiempo de casteo y +0.4 SP/s por punto'});
for(const [k,v] of Object.entries({novato:1,asesino:2,caballero:2,mago:2,monje:2,arquero:5,sabio:1,pistolero:5,paladin:2,mercante:2}))if(CLS_BASE[k])CLS_BASE[k].des=(CLS_BASE[k].des||0)+v;
function combatApply(ch,C){const SP=statParts(ch),st=SP.tot;
  C.hit=Math.round((st.des||0)*3+(st.agi||0)*.5);
  C.flee=Math.round((st.agi||0)*3+(SP.flee||0)*100+Math.max(0,(C.dodge||0)-(st.agi||0)*.01-(SP.flee||0))*100);C.dodge=0;
  // defensa mágica: 5% base contra cualquier magia + Espíritu + algo de Vitalidad y de la defensa del equipo
  let idef=0;for(const s of SLOTS){const x=CAT[s]&&CAT[s][ch[s]];if(x&&x.st&&x.st.def>0)idef+=x.st.def}
  C.mdef=Math.min(.6,.05+(st.esp||0)*.015+(st.vit||0)*.003+idef*.01);
  if(C.atk&&C.atk.ranged)C.atk.dmg*=1+(st.des||0)*.02;C.castR=Math.min(.6,(C.castR||0)+(st.des||0)*.01);return C}
const hitChance=(a,o)=>{const HIT=(a.C.hit||0)+(a.spheres||0)*5,FLEE=(o.C.flee||0)+pbAdd(o,'dodge')*100+(o.steelT>0?-999:0);return Math.max(.25,Math.min(1,1-Math.max(0,FLEE-HIT)*.02))};
function hitRoll(a,o,A,fromNet,dx,dz){if(!a||!a.C||A.thorn||a===o)return true;
  if(!A.magic&&!fromNet&&(a.critNext||R()<(a.C.critC||0))){A._crit=1;return true}   // el crítico nunca falla
  if(A.magic)return true;                                                           // la magia no se esquiva
  if(R()<hitChance(a,o))return true;
  floatTxt(o,'¡falló!',0x7dffe0,.6);o.vx+=-dz*2.2;o.vz+=dx*2.2;for(let i=0;i<5;i++)spark(o.x,o.y+1+R(),o.z,0x7dffe0,.35);return false}
function magicCut(o,A){if(!A.magic)return;A.dmg*=1-(o.C.mdef||0)-(o.furyT>0?.25:0);if(A.elem){const r=(o.C.res||{})[A.elem]||0;A.dmg*=1-r*.5}A.dmg=Math.max(.5,A.dmg)}
// ===================== BONUS POR NIVEL DE CADA HABILIDAD =====================
// Todas: +15% de poder, +12% de duración y −6% de recarga por nivel (las de casteo, además −8% de casteo).
// Y cada habilidad gana un bonus propio en Nv 3 y en Nv 5, según cómo funciona.
function skKind(c,S){if(!S)return 'basic';if(S.cast)return S.cast.field?'field':'cast-'+S.cast.tg;if(S.g)return 'g-'+S.g.t;if(c==='dp')return 'buff';return 'basic'}
const PERK_TXT={'cast-zone':['radio +20%','+1 golpe'],'field':['zona +20% más grande','dura +3 s'],'cast-one':['daño +20%','se vuelve inquebrantable'],'cast-one-lock':['daño +20%','casteo 25% más rápido'],
  'cast-self':['curación +25%','además te quita veneno, quemadura, sangrado, lentitud y silencio'],
  'g-multi':['+1 golpe','+1 golpe más'],'g-ring':['+1 golpe','radio +25%'],'g-proj':['+1 proyectil','+1 proyectil más'],'g-rain':['radio +25%','daño +25%'],
  'g-dash':['llegas 25% más lejos','aturde 0.5 s'],'g-strike':['alcance +25%','aturde 0.5 s'],'g-leap':['radio +25%','daño +25%'],'g-pull':['alcance +30%','daño +50%'],
  'buff':['al usarla te quita estados negativos','además te devuelve 15 SP'],'basic':['después de usarla, +30% de daño por 3 s','te devuelve 25% del SP que gastó']};
function perkKey(c,S){let k=skKind(c,S);if(k==='cast-one'&&!S.cast.int)k='cast-one-lock';return PERK_TXT[k]?k:'basic'}
// lo que da un nivel en concreto (acumulado hasta ese nivel)
function perkLine(c,id,lv){const S=CAT[c][id],P=PERK_TXT[perkKey(c,S)],L=lv-1,bits=[];if(L>0){bits.push('+'+(15*L)+'% poder');if(S.dur||S.cast&&S.cast.dur)bits.push('+'+(12*L)+'% duración');bits.push('−'+(6*L)+'% recarga');if(S.cast)bits.push('−'+(8*L)+'% casteo')}
  if(lv>=3)bits.push('★ '+P[0]);if(lv>=5)bits.push('★★ '+P[1]);return bits.length?bits.join(' · '):'sin bonus todavía'}
function perkNext(c,id,lv){if(lv>=SK_MAX)return null;const S=CAT[c][id],P=PERK_TXT[perkKey(c,S)],n=lv+1,b=['+15% poder'];if(S.dur||S.cast&&S.cast.dur)b.push('+12% duración');b.push('−6% recarga');if(S.cast)b.push('−8% casteo');
  if(n===3)b.push('★ '+P[0]);if(n===5)b.push('★★ '+P[1]);return b.join(' · ')}
// aplicar a las especiales armadas (S.g)
function perkG(G,lv){if(!G||lv<3)return G;const g={...G},t=G.t,five=lv>=5;
  if(t==='multi')g.n=(G.n||3)+(five?2:1);else if(t==='ring'){g.hits=(G.hits||1)+1;if(five)g.r=G.r*1.25}else if(t==='proj')g.n=(G.n||1)+(five?2:1);
  else if(t==='rain'){g.r=G.r*1.25;if(five)g.dmg=G.dmg*1.25}else if(t==='dash'){g.v=G.v*1.25;if(five)g.stun=Math.max(G.stun||0,.5)}else if(t==='strike'){g.range=(G.range||1.8)*1.25;if(five)g.stun=Math.max(G.stun||0,.5)}
  else if(t==='leap'){g.r=G.r*1.25;if(five)g.dmg=G.dmg*1.25}else if(t==='pull'){g.range=(G.range||6)*1.3;if(five)g.dmg=G.dmg*1.5}return g}
// aplicar a los casteos
function perkC(C,lv){if(!C||lv<3)return C;const c={...C},five=lv>=5;
  if(C.field){c.r=C.r*1.2;if(C.len)c.len=C.len*1.2;if(five)c.dur=(C.dur||6)+3}
  else if(C.tg==='zone'){c.r=C.r*1.2;if(five)c.hits=(C.hits||1)+1}
  else if(C.tg==='one'){c.dmg=(C.dmg||0)*1.2;if(five&&C.int)c.int=0}
  else if(C.tg==='self'){c.heal=(C.heal||0)*1.25;if(five)c.cleanse=1}return c}
function cleanse(p){const S=p.st;if(S){for(const k of ['poison','burn','bleed','bleedN','slow','freeze','fz','curse','sand','shock'])S[k]=0}p.silT=0;floatTxt(p,'✨ limpio',0xbfffe0,.6)}
// ===================== CASTEO: habilidades que tardan en lanzarse =====================
// zona (círculo en el suelo donde estaba el rival al empezar) o individual (al personaje elegido); unas se interrumpen con golpes y otras no.
// El casteo baja 8% por nivel de la habilidad, 2.5% por punto de Espíritu y 1% por punto de Agilidad (máx. 60%).
{const PZ=DOJO.PZ,b=o=>({...PZ.guard,wrF:0,wrN:0,...o});
 Object.assign(PZ,{castHold:b({aFu:1.25,aFf:1.25,aFx:.55,aNu:1.2,aNf:1.3,aNx:.55,wrF:.5,wrN:.5,sp:-.05,hd:-.05,lFt:.45,lFs:-.55,lNt:-.4,lNs:-.35}),
  castUp:b({aFu:2.7,aFf:.45,aFx:.35,aNu:2.7,aNf:.45,aNx:.35,wrF:.4,wrN:.4,sp:.1,hd:-.25,lFt:.45,lFs:-.55,lNt:-.4,lNs:-.35}),
  castRel:b({aFu:1.55,aFf:.1,aFx:.6,aNu:1.5,aNf:.15,aNx:.6,wrF:.5,wrN:.5,sp:-.2,lFt:.7,lFs:-.85,lNt:-.5,lNs:-.1})})}
const SK_CAST={sp:{
  pirobola:{n:'Pirobola',cls:'mago',d:'Bola de fuego al rival elegido.',r:'comun',free:1,cd:4,cost:24,em:'🔥',cast:{t:.9,int:1,tg:'one',dmg:14,elem:'quemar',col:0xff7a3a,fx:'orb',spd:30}},
  lanzaHielo:{n:'Lanza de hielo',cls:'mago',d:'Carámbano que congela al rival elegido.',r:'raro',price:90,cd:5,cost:26,em:'🧊',cast:{t:1.1,int:1,tg:'one',dmg:12,elem:'congelar',col:0x9fe0ff,fx:'orb',spd:32}},
  tormentaFuego:{n:'Tormenta de fuego',cls:'mago',d:'Círculo de llamas donde está el rival: 3 golpes que queman.',r:'raro',price:130,cd:9,cost:38,em:'🌋',cast:{t:1.6,int:1,tg:'zone',r:2.6,dmg:7,hits:3,gap:350,elem:'quemar',col:0xff6a2a,pose:'castUp'}},
  silencio:{n:'Silencio',cls:'sabio',d:'Corta el casteo del rival (aunque sea inquebrantable) y no puede castear por 4 s.',r:'comun',free:1,cd:8,cost:22,em:'🤐',cast:{t:.25,int:0,tg:'one',dmg:3,sil:4,brk:1,col:0xc8b8ff,fx:'orb',spd:44}},
  plagio:{n:'Plagio',cls:'sabio',d:'Copias la última habilidad que usó el rival; vuelve a tocarla para lanzarla tú.',r:'raro',price:140,cd:12,cost:20,em:'🪞',copy:1},
  luzSanadora:{n:'Luz sanadora',cls:'sabio',d:'Te curas 24 de vida. Se interrumpe si te pegan.',r:'comun',free:1,cd:10,cost:26,em:'💖',cast:{t:1.2,int:1,tg:'self',heal:24,col:0x9fffb0,pose:'castUp'}},
  disparoCargado:{n:'Disparo cargado',cls:'arquero',d:'Tensas el arco y disparas una flecha enorme al elegido.',r:'raro',price:100,cd:6,cost:28,em:'🎯',cast:{t:1.2,int:1,tg:'one',dmg:20,col:0x7dff9a,fx:'arrow',spd:36,pose:'jabW'}},
  tiroPrecision:{n:'Tiro de precisión',cls:'pistolero',d:'Apuntas con calma: bala de daño enorme al elegido.',r:'raro',price:110,cd:7,cost:30,em:'🔭',cast:{t:1.3,int:1,tg:'one',dmg:24,col:0xffd27a,fx:'bullet',spd:52,pose:'jabW'}},
  golpeCargado:{n:'Golpe cargado',cls:'caballero',d:'Cargas la espada (no se interrumpe) y saltas al elegido con un tajo brutal.',r:'raro',price:110,cd:7,cost:30,em:'⚔',cast:{t:.8,int:0,tg:'one',dmg:17,col:0xffd27a,fx:'strike',range:7,pose:'s1DescW',w:'s1DescW',s:'s1Desc'}},
  nubeVenenosa:{n:'Nube venenosa',cls:'asesino',d:'Nube tóxica en la zona del rival: envenena.',r:'raro',price:100,cd:8,cost:28,em:'☁',cast:{t:.7,int:1,tg:'zone',r:2.2,dmg:2,hits:4,gap:420,poison:5,col:0x7dff5a}},
  lluviaMonedas:{n:'Lluvia de monedas',cls:'mercante',d:'Llueven monedas pesadas en la zona del rival. No se interrumpe.',r:'comun',free:1,cd:8,cost:30,em:'🪙',cast:{t:1.0,int:0,tg:'zone',r:2.3,dmg:11,hits:1,col:0xffd23a,stun:.3,pose:'castUp'}},
  granCruz:{n:'Gran cruz',cls:'paladin',d:'Cruz sagrada a tu alrededor, 2 golpes que aturden. No se interrumpe.',r:'raro',price:120,cd:9,cost:34,em:'✚',cast:{t:1.2,int:0,tg:'zone',self:1,r:2.5,dmg:9,hits:2,gap:260,stun:.35,col:0xfff0a0,pose:'castUp'}}},
 pw:{
  lluviaMeteoros:{n:'Lluvia de meteoros',cls:'mago',d:'Castea largo y caen 4 meteoros en la zona. Si te pegan, se corta.',r:'epico',price:240,cd:16,cost:55,em:'☄',cast:{t:2.4,int:1,tg:'zone',r:3.2,dmg:11,hits:4,gap:300,elem:'quemar',col:0xff5a2a,pose:'castUp'}},
  asura:{n:'Golpe Asura',cls:'monje',d:'Juntas todo tu chi y caes sobre el elegido con un golpe gigante. Se corta si te pegan.',r:'epico',price:220,cd:18,cost:60,em:'💥',cast:{t:1.5,int:1,tg:'one',dmg:38,col:0xffb06a,fx:'strike',range:7.5,pose:'crossW',w:'crossW',s:'cross'}},
  exorcismo:{n:'Exorcismo',cls:'sabio',d:'Gran círculo sagrado (no se interrumpe): daña, corta casteos y silencia 3 s.',r:'epico',price:200,cd:16,cost:50,em:'📿',cast:{t:1.8,int:0,tg:'zone',r:3,dmg:8,hits:2,gap:400,sil:3,brk:1,col:0xe8d8ff,pose:'castUp'}},
  sanacionDivina:{n:'Sanación divina',cls:'paladin',d:'Te curas 40 y recuperas la guardia. No se interrumpe.',r:'raro',price:150,cd:18,cost:45,em:'🌟',cast:{t:1.4,int:0,tg:'self',heal:40,grd:1,col:0xfff0a0,pose:'castUp'}}},
 dp:{
  anulacion:{n:'Campo de anulación',cls:'sabio',d:'Zona a tu alrededor por 5 s: corta todos los casteos, no dejan castear y les quita los buffs.',r:'raro',price:150,cd:22,ico:'🚫',em:'🚫',dur:5,col:0xc8b8ff,act:'nullz',rad:3.2},
  menteFria:{n:'Mente fría',d:'Por 8 s tus casteos tardan 30% menos y no se interrumpen.',r:'raro',price:110,cd:24,ico:'🧠',em:'🧠',dur:8,col:0x9fd8ff,act:'buff',pb:{castF:.7}}}};
for(const c of ['sp','pw','dp'])for(const id in SK_CAST[c]){const S=SK_CAST[c][id];if(S.cast)S.d+=' · Casteo '+S.cast.t.toFixed(1)+' s '+(S.cast.tg==='zone'?'(zona)':S.cast.tg==='one'?'(individual)':'(a ti)')+(S.cast.int?' · se interrumpe':' · inquebrantable');CAT[c][id]=S}
const T_pierce=(()=>{const c=makeCanvas(64,12),g=c.getContext('2d');const gr=g.createLinearGradient(0,0,64,0);gr.addColorStop(0,'rgba(200,230,255,0)');gr.addColorStop(.7,'rgba(220,240,255,.75)');gr.addColorStop(1,'rgba(255,255,255,1)');
  g.fillStyle=gr;g.beginPath();g.moveTo(0,5);g.lineTo(52,2);g.lineTo(64,6);g.lineTo(52,10);g.lineTo(0,7);g.fill();return new THREE.CanvasTexture(c)})();
const castTex={orb:()=>T_orb,arrow:()=>T_arrow,bullet:()=>T_bullet};
function castTimeOf(p,S,lv){return Math.max(.15,((lv||1)>=5&&S.cast.tg==='one'&&!S.cast.int?.75:1)*S.cast.t*(1-.08*((lv||1)-1))*(1-(p.C.castR||0))*pbv(p,'castF'))}
// objetivo: el que elegiste tocándolo (o con Tab); si no, el rival más cercano que tengas enfrente
function pickTarget(p){const E=enemiesOf(p).filter(e=>e&&!e.dead);if(p.tgt&&E.includes(p.tgt))return p.tgt;p.tgt=null;let best=null,bs=1e9;
  for(const e of E){const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)||.01,f=(dx*p.dir.x+dz*p.dir.z)/d,s=d*(f>.3?1:1.8);if(s<bs){bs=s;best=e}}return best}
function skTrack(p,S){if(S.copy||p.plagFiring)return;for(const c of ['sp','pw','dp'])if(CAT[c][p.C[c]]===S){p.lastSk={c,id:p.C[c]};return}}
function zoneMark(x,z,r,col){const y=(groundAt(x,z)??0)+.05,g=new THREE.Group();g.position.set(x,y,z);
  const ring=new THREE.Mesh(new THREE.RingGeometry(r-.2,r,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.95,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;g.add(ring);
  const fill=new THREE.Mesh(new THREE.CircleGeometry(r,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));fill.rotation.x=-Math.PI/2;fill.scale.setScalar(.01);g.add(fill);
  scene.add(g);return {g,fill,ring,y}}
function startCast(p,S,k){if(p.steelT>0){floatTxt(p,'🛡 Cuerpo de acero: sin habilidades',0xb8c4d0,.7);return true}if(p.silT>0){floatTxt(p,'🤐 silenciado',0xc8b8ff,.7);return true}
  const C=perkC(S.cast,p._lv||1),T=castTimeOf(p,S,p._lv),tgt=C.tg==='self'?null:pickTarget(p);let tx=p.x+p.dir.x*4,tz=p.z+p.dir.z*4;
  if(C.tg==='zone'){if(C.self){tx=p.x;tz=p.z}else if(tgt){tx=tgt.x;tz=tgt.z}}
  if(tgt&&C.tg==='one'){const d=Math.hypot(tgt.x-p.x,tgt.z-p.z)||1;p.dir={x:(tgt.x-p.x)/d,z:(tgt.z-p.z)/d}}
  p.cast={S,k,T,t:0,tgt,tx,tz,C,int:!!C.int&&!(pbv(p,'castF')<1),mk:C.tg==='zone'?zoneMark(tx,tz,C.r,C.col):null};
  p.atk={w:C.pose||'castHold',s:C.pose||'castHold',n:1,sp:1};p.poseT=T+.3;p.hitT=-1;p.vx*=.3;p.vz*=.3;
  floatTxt(p,(p.cast.int?'✦ ':'🔒 ')+S.n,C.col,.8);return true}
function castEnd(p){const c=p.cast;if(!c)return;if(c.mk)scene.remove(c.mk.g);p.cast=null;if(p.poseT>ATK_T)p.poseT=.05}
function castBreak(p,msg,self){const c=p.cast;if(!c)return;castEnd(p);floatTxt(p,msg,self?0xcfd6e0:0xff7a7a,.8);for(let i=0;i<10;i++)spark(p.x+(R()-.5)*.8,p.y+1+R(),p.z+(R()-.5)*.8,0xaab4c8,.4);
  if(c.slot!=null&&p.kcd)p.kcd[c.slot]=self?Math.min(p.kcd[c.slot],1.2):p.kcd[c.slot]*.5;if(self&&c.cost)p.spv=Math.min(SP_MAX,(p.spv??0)+c.cost*.5)}
function castFire(p){const c=p.cast,S=c.S,C=c.C||S.cast,k=c.k;castEnd(p);if(game.state!=='play'&&game.state!=='menu')return;
  p.atk={w:C.pose||'castHold',s:C.fx==='strike'?(C.s||'cross'):'castRel',n:2,sp:1};p.poseT=ATK_T;p.hitT=-1;
  const live=()=>game.state==='play',A0=()=>({magic:!['strike','arrow','bullet'].includes(C.fx),dmg:C.dmg*k,kb:C.kb||.9,elem:C.elem,stun:C.stun,sleep:C.sleep,sil:C.sil,brk:C.brk,poison:C.poison});
  if(C.tg==='self'){p.pct=Math.max(0,p.pct-C.heal*(p.C.mods.heal||1)*(.7+.3*k));if(C.grd)p.grd=grdMax(p);if(C.cleanse)cleanse(p);aura(p,C.col,1.3);floatTxt(p,'+'+Math.round(C.heal)+' ❤',0x9fffb0,.9);updateHud();return}
  if(C.tg==='zone'&&C.field){const tx=c.tx,tz=c.tz;addField(p,C.field,tx,tz,C);shockwave(tx,(groundAt(tx,tz)??p.y)+.05,tz,C.col,C.r*2);return}
  if(C.tg==='zone'){const tx=C.self?p.x:c.tx,tz=C.self?p.z:c.tz,ty=groundAt(tx,tz)??p.y,mk=zoneMark(tx,tz,C.r,C.col);mk.fill.scale.setScalar(1);
    for(let i=0;i<(C.hits||1);i++)setTimeout(()=>{if(!live())return;shockwave(tx,ty+.05,tz,C.col,C.r*2.1);shake(.18);for(let j=0;j<22;j++){const a=R()*6.28,r=R()*C.r;spark(tx+Math.cos(a)*r,ty+.2+R()*2.2,tz+Math.sin(a)*r,j%3?C.col:0xffffff,.7)}
      damageProps(tx,tz,C.r,C.dmg*k*1.5,0,0,false);for(const e of enemiesOf(p))if(e&&!e.dead&&Math.hypot(e.x-tx,e.z-tz)<C.r&&Math.abs(e.y-ty)<1.6)hit(p,e,e.x-tx||.01,e.z-tz,{...A0(),kb:i===(C.hits||1)-1?1.1:.2})},i*(C.gap||300)+60);
    setTimeout(()=>scene.remove(mk.g),(C.hits||1)*(C.gap||300)+260);return}
  let t=c.tgt&&!c.tgt.dead&&enemiesOf(p).includes(c.tgt)?c.tgt:pickTarget(p);
  if(C.fx==='strike'){if(t&&Math.hypot(t.x-p.x,t.z-p.z)<(C.range||7)){const d=Math.hypot(t.x-p.x,t.z-p.z)||1,nx=(t.x-p.x)/d,nz=(t.z-p.z)/d;
      for(let i=0;i<12;i++)spark(p.x+nx*d*i/12,p.y+1.1,p.z+nz*d*i/12,C.col,.45);p.x=t.x-nx*1.1;p.z=t.z-nz*1.1;p.dir={x:nx,z:nz};p.vx=p.vz=0;
      setTimeout(()=>{if(!live()||t.dead)return;shockwave(t.x,t.y+.05,t.z,C.col,2.6);shake(.3);hit(p,t,nx,nz,{...A0(),kb:1.7,stun:.35})},90)}
    else floatTxt(p,'fuera de alcance',0xcfd6e0,.6);return}
  const a0=t?Math.atan2(t.z-p.z,t.x-p.x):Math.atan2(p.dir.z,p.dir.x);p.dir={x:Math.cos(a0),z:Math.sin(a0)};
  const sc=C.fx==='arrow'?[2,.5,1]:C.fx==='bullet'?[1.6,.36,1]:[1.6,1.6,1];shoot(p,a0,(castTex[C.fx]||castTex.orb)(),sc,C.spd||30,1.2,A0());if(C.fx!=='orb')shake(.06)}
// el Sabio copia: la primera vez guarda la última habilidad del rival; la segunda la lanza
function plagio(p,S,k){if(p.plag){const {c,id}=p.plag;p.plag=null;if(p.fxOn)delete p.fxOn.plag;const prev=p.C[c];p.C[c]=id;p.plagFiring=1;floatTxt(p,'🪞 '+CAT[c][id].n,0xc8b8ff,.9);
    try{if(c==='sp')useSpecial(p);else if(c==='pw')usePower(p);else useActive(p,'dp')}finally{p.C[c]=prev;p.plagFiring=0}p.spCd=S.cd*CDR(p);return true}
  const o=pickTarget(p)||oppOf(p),L=o&&o.lastSk;p.atk={w:'castHold',s:'castRel',n:1,sp:1};p.hitT=-1;
  if(!L||!CAT[L.c][L.id]){floatTxt(p,'🪞 nada que copiar',0xcfd6e0,.7);p.spCd=1;return true}
  p.plag={...L};const It=CAT[L.c][L.id];(p.fxOn||(p.fxOn={})).plag={em:It.em||It.ico||'🪞',t:99};floatTxt(p,'🪞 Copiaste: '+It.n,0xc8b8ff,1);
  if(o){const d=Math.hypot(o.x-p.x,o.z-p.z)||1;for(let i=0;i<14;i++)spark(o.x+(p.x-o.x)*i/14,o.y+1.3,o.z+(p.z-o.z)*i/14,0xc8b8ff,.45)}p.spCd=1.2;return true}
// activas: casteos de curación (si fueran dopa) y el campo de anulación
function castActive(p,S){skTrack(p,S);if(S.cast){startCast(p,S,PW(p));return true}
  if(S.act!=='nullz')return false;const x=p.x,z=p.z,mk=zoneMark(x,z,S.rad,S.col);mk.fill.scale.setScalar(1);floatTxt(p,S.n,S.col);aura(p,S.col,1.2);
  const end=performance.now()/1000+S.dur;p.nullZ={x,z,r:S.rad,mk,end,tk:0};return true}
function nullHit(p,e){hit(p,e,e.x-p.x||.01,e.z-p.z,{dmg:.5,kb:0,sil:1.2,brk:1,disp:1})}
function dispel(o){let n=0;if(o.pb)for(const k in o.pb){const B=o.pb[k];if(B.t>0&&(k==='take'?B.v<1:B.v>1)){B.t=0;n++}}if(o.buff){o.buff=null;o.buffT=0;n++}if(o.armorT>0){o.armorT=0;n++}if(o.shieldHP>0){o.shieldHP=0;n++}if(o.hotT>0){o.hotT=0;n++}o.critNext=false;
  if(o.fxOn)for(const k in o.fxOn)if(k.startsWith('dp_')){delete o.fxOn[k];n++}if(n)floatTxt(o,'✖ buffs quitados',0xc8b8ff,.7)}
// efectos del golpe recibido: interrumpir, silenciar, quitar buffs y veneno
function castOnHit(o,A){if(o.cast&&(o.cast.int||A.brk))castBreak(o,A.brk&&!o.cast.int?'¡casteo anulado!':'¡interrumpido!');
  if(A.sil){o.silT=Math.max(o.silT||0,A.sil);if(!(o.silShow>0)){floatTxt(o,'🤐 silencio',0xc8b8ff,.7);o.silShow=.8}}if(A.disp&&!o.dispCd){dispel(o);o.dispCd=1.5}
  if(A.poison){const S=o.st||(o.st={});S.poison=Math.max(S.poison||0,A.poison)}}
// barra de casteo sobre la cabeza y marca del objetivo
const castBox=(()=>{const d=document.createElement('div');d.id='castUI';document.body.appendChild(d);return d})();
let tgtRing=null,castN=0;
function castUI(p){p._cid=p._cid||++castN;let el=castBox.querySelector('[data-c="'+p._cid+'"]');const c=p.cast;
  if(!c||game.state!=='play'){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.className='cbar';el.dataset.c=p._cid;el.innerHTML='<b></b><i><u></u></i>';castBox.appendChild(el)}
  el.classList.toggle('lock',!c.int);el.querySelector('b').textContent=(c.int?'✦ ':'🔒 ')+c.S.n+' '+Math.max(0,c.T-c.t).toFixed(1)+'s';el.querySelector('u').style.width=(Math.min(1,c.t/c.T)*100).toFixed(1)+'%';
  const v=new THREE.Vector3(p.x,p.y+2.75,p.z).project(cam);el.style.transform='translate('+((v.x+1)/2*innerWidth).toFixed(0)+'px,'+((1-v.y)/2*innerHeight).toFixed(0)+'px) translate(-50%,-100%)'}
function castTick(dt){if(!players)return;
  for(const p of players){if(!p)continue;if(p.silT>0)p.silT-=dt;if(p.silShow>0)p.silShow-=dt;if(p.dispCd>0){p.dispCd-=dt;if(p.dispCd<=0)p.dispCd=0}
    if(p.nullZ){const Z=p.nullZ,now=performance.now()/1000;Z.mk.ring.rotation.z+=dt*.8;
      if(now>Z.end||game.state!=='play'){scene.remove(Z.mk.g);p.nullZ=null}else{Z.tk-=dt;if(Z.tk<=0){Z.tk=.5;for(const e of enemiesOf(p))if(e&&!e.dead&&Math.hypot(e.x-Z.x,e.z-Z.z)<Z.r)nullHit(p,e)}}}
    if(p.dead&&p.plag){p.plag=null;if(p.fxOn)delete p.fxOn.plag}
    const c=p.cast;if(!c){castUI(p);continue}
    if(p.dead||game.state!=='play'){castEnd(p);castUI(p);continue}
    if(p.grabbed){castBreak(p,'¡interrumpido!');castUI(p);continue}
    if(!p.cpu&&!p.remote&&p.lastIn&&p.lastIn.def&&c.t>.2){castBreak(p,'casteo cancelado',1);castUI(p);continue}
    c.t+=dt;p.poseT=Math.max(p.poseT,.25);p.hitT=-1;p.vx*=.85;p.vz*=.85;
    if(c.tgt&&!c.tgt.dead&&c.S.cast.tg==='one'){const d=Math.hypot(c.tgt.x-p.x,c.tgt.z-p.z)||1;p.dir={x:(c.tgt.x-p.x)/d,z:(c.tgt.z-p.z)/d}}
    if(c.mk){const f=Math.min(1,c.t/c.T);c.mk.fill.scale.setScalar(Math.max(.01,f));c.mk.ring.material.opacity=.6+.4*Math.abs(Math.sin(c.t*8))}
    if(R()<.5){const a=R()*6.28;spark(p.x+Math.cos(a)*.7,p.y+.3+R()*1.8,p.z+Math.sin(a)*.7,c.S.cast.col,.35)}
    if(c.t>=c.T)castFire(p);castUI(p)}
  // anillo bajo el objetivo elegido por el jugador 1 (o el de su casteo individual)
  const me=players.find(q=>q&&!q.cpu&&!q.remote);const tg=me&&(me.cast&&me.cast.tgt||me.tgt);
  if(tg&&!tg.dead&&game.state==='play'){if(!tgtRing){tgtRing=new THREE.Mesh(new THREE.RingGeometry(.62,.78,32,1,0,Math.PI*1.6),new THREE.MeshBasicMaterial({color:0xff4a4a,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));tgtRing.rotation.x=-Math.PI/2;scene.add(tgtRing)}
    tgtRing.visible=true;tgtRing.position.set(tg.x,(tg.y||0)+.06,tg.z);tgtRing.rotation.z+=dt*2.5}else if(tgtRing)tgtRing.visible=false}
// elegir objetivo: tocando/clic sobre un enemigo, o Tab para pasar al siguiente
function enemyAtScreen(cx,cy,p){let best=null,bd=70;const v=new THREE.Vector3();for(const e of enemiesOf(p)){if(!e||e.dead)continue;v.set(e.x,e.y+1.1,e.z).project(cam);const sx=(v.x+1)/2*innerWidth,sy=(1-v.y)/2*innerHeight,d=Math.hypot(sx-cx,sy-cy);if(d<bd){bd=d;best=e}}return best}
renderer.domElement.addEventListener('pointerdown',e=>{if(game.state!=='play')return;const me=players.find(q=>q&&!q.cpu&&!q.remote);if(!me)return;const t=enemyAtScreen(e.clientX,e.clientY,me);if(t){me.tgt=t;floatTxt(t,'🎯',0xff6a6a,.5)}});
addEventListener('keydown',e=>{if(e.key!=='Tab'||game.state!=='play')return;const me=players.find(q=>q&&!q.cpu&&!q.remote);if(!me)return;e.preventDefault();const E=enemiesOf(me).filter(x=>x&&!x.dead);if(!E.length)return;
  const i=E.indexOf(me.tgt);me.tgt=E[(i+1)%E.length];floatTxt(me.tgt,'🎯',0xff6a6a,.5)});
const closeModal=()=>document.getElementById('modal').classList.remove('show');
// ===================== COMBOS ELEMENTALES, CAMPOS EN EL SUELO, ARMAS NUEVAS, HERRERO, MERCADO, MISIONES, RANGO Y SONIDO =====================
// ---------- números de daño: normales chicos y rápidos, críticos grandes ----------
function dmgPop(o,v,kind,col){if(!o||!(v>0.05))return;const big=kind==='c',dot=kind==='dot',txt=(v>=10?Math.round(v):v.toFixed(1))+(big?'!':'');
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex(txt,'#'+new THREE.Color(col||(big?0xffd23a:dot?0xff9a5a:0xffffff)).getHexString()),transparent:true,depthTest:false}));
  const sc=big?1.9:dot?.8:1;s.scale.set(1.5*sc*.62,.27*sc*1.25,1);s.renderOrder=13;scene.add(s);FLOATS.push({s,t0:performance.now(),life:big?.95:dot?.6:.45,p:o,ox:(R()-.5)*.7,rise:big?1:.55,y0:big?2.6:2.1})}
// ---------- combos elementales ----------
const elemTxt=(o,t,c)=>{if(o._eT>0)return;o._eT=.5;floatTxt(o,t,c,.8)};
function comboCount(a){if(a&&!a.cpu&&!a.remote&&!game.practice)missionAdd('combo');sfx('combo')}
stApply=function(a,o,A){if(!a||!o||o.dead)return;const el=A.elem||(a.C&&a.C.elem);if(!el||A.thorn)return;const r=(o.C.res||{})[el]||0,k=1-r,S=o.st||(o.st={});
  // el agua y el hielo apagan el fuego (pega menos); en arena movediza el fuego pega más
  if(el==='quemar'){if(S.wet>0||S.freeze>0){A.dmg*=.6;S.wet=0;S.freeze=0;S.fz=0;elemTxt(o,'💨 vapor · fuego −40%',0xdfe8ff);return}
    if(S.sand>0){A.dmg*=1.4;elemTxt(o,'🔥 arena ardiente ×1.4',0xff9a3a);comboCount(a)}}
  // la electricidad castiga al mojado o congelado
  if(el==='electro'&&(S.wet>0||S.freeze>0)){const fz=S.freeze>0;A.dmg*=fz?1.6:1.5;o.stun=Math.max(o.stun,.5*k);S.shock=.6;if(fz){S.freeze=0;S.fz=0}S.wet=0;
    elemTxt(o,fz?'⚡❄ ¡choque helado! ×1.6':'⚡💧 ¡electrocutado! ×1.5',0xffee5a);comboCount(a);return}
  const chance=A.normal?.55:1;if(R()>chance&&el!=='corte')return;
  if(el==='corte'){A.dmg*=1+.1*k;return}
  if(el==='quemar'){S.burn=Math.max(S.burn||0,4*k);S.burnD=1.3*(S.sand>0?1.4:1);return}
  if(el==='desangrar'){S.bleed=Math.max(S.bleed||0,4.5*k);S.bleedN=Math.min(5,(S.bleedN||0)+1);return}
  if(el==='congelar'){if(S.burn>0){S.burn=0;elemTxt(o,'❄ apaga el fuego',0x9fe0ff);return}S.fz=(S.fz||0)+(S.wet>0?2:1);S.slow=2.2*k;
    if(S.fz>=3){S.fz=0;S.freeze=.85*k;o.stun=Math.max(o.stun,.85*k);floatTxt(o,S.wet>0?'💧❄ ¡congelado al instante!':'¡congelado!',0x9fe0ff,.7);if(S.wet>0)comboCount(a)}return}
  if(el==='mojar'){S.wet=Math.max(S.wet||0,4*k);if(S.burn>0){S.burn=0;elemTxt(o,'💧 apaga el fuego',0x4a9fff)}return}
  if(el==='electro'){A.dmg*=1.08;o.stun=Math.max(o.stun,.12*k);S.shock=.5;return}
  if(el==='embrujar'){S.curse=4*k;return}
  if(el==='aturdir'){if(R()<.3*k){o.stun=Math.max(o.stun,.45*k);floatTxt(o,'aturdido',0xffe07a,.6)}}};
// quemado, veneno y hemorragia siguen dañando mientras duran: se ve el daño cada segundo
{const st0=stTick;stTick=function(p,dt){const h=p.pct;st0(p,dt);const S=p.st;if(S&&S.sand>0){S.sand-=dt;if(R()<.3)spark(p.x+(R()-.5)*.7,p.y+.1+R()*.4,p.z+(R()-.5)*.7,0xb08a4a,.35)}if(p._eT>0)p._eT-=dt;
  const d=p.pct-h;if(d>0&&!p.dummy){p.dotA=(p.dotA||0)+d;p.dotT=(p.dotT||0)+dt;if(p.dotT>=1){const c=S&&S.burn>0?0xff7a2a:S&&S.poison>0?0x7dff5a:0xd0202a;dmgPop(p,p.dotA,'dot',c);p.dotA=0;p.dotT=0}}}}
// ---------- campos en el suelo: charco de agua, suelo helado, arenas movedizas y muro de fuego ----------
const FIELDS=[];
const T_flameW=(()=>{const c=makeCanvas(32,64),g=c.getContext('2d');const gr=g.createRadialGradient(16,46,2,16,40,26);gr.addColorStop(0,'rgba(255,250,200,1)');gr.addColorStop(.35,'rgba(255,170,40,.95)');gr.addColorStop(.7,'rgba(230,60,10,.6)');gr.addColorStop(1,'rgba(120,10,0,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(16,2);g.bezierCurveTo(30,24,30,50,16,62);g.bezierCurveTo(2,50,2,24,16,2);g.fill();return new THREE.CanvasTexture(c)})();
const FT={agua:{n:'charco',col:0x3a8cff,op:.42},hielo:{n:'suelo helado',col:0xcfefff,op:.55},arena:{n:'arenas movedizas',col:0x8a6630,op:.7}};
function addField(owner,type,x,z,C){const y=(groundAt(x,z)??owner.y??0)+.04,g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
  const F={owner,type,x,z,y,g,t:C.dur||6,T:C.dur||6,r:C.r||2.6,tk:0,side:new Map()};
  if(type==='fuego'){let nx=x-owner.x,nz=z-owner.z;const nl=Math.hypot(nx,nz)||1;nx/=nl;nz/=nl;if(nl<.2){nx=owner.dir.x;nz=owner.dir.z}F.nx=nx;F.nz=nz;F.tx=-nz;F.tz=nx;F.len=C.len||5.5;F.fl=[];
    const n=Math.round(F.len/.45);for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:T_flameW,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));const u=(i/(n-1)-.5)*F.len;s.position.set(F.tx*u,.8,F.tz*u);s.scale.set(.8,1.7,1);g.add(s);F.fl.push({s,ph:R()*6})}
    const base=new THREE.Mesh(new THREE.PlaneGeometry(F.len,.7),new THREE.MeshBasicMaterial({color:0xff5a1a,transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false}));base.rotation.x=-Math.PI/2;base.rotation.z=-Math.atan2(F.tz,F.tx);g.add(base)}
  else{const D=FT[type];const disc=new THREE.Mesh(new THREE.CircleGeometry(F.r,40),new THREE.MeshBasicMaterial({color:D.col,transparent:true,opacity:D.op,side:THREE.DoubleSide,depthWrite:false}));disc.rotation.x=-Math.PI/2;g.add(disc);F.disc=disc;
    const ring=new THREE.Mesh(new THREE.RingGeometry(F.r-.12,F.r,40),new THREE.MeshBasicMaterial({color:type==='arena'?0xd8b070:0xffffff,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.01;g.add(ring);F.ring=ring;
    if(type==='arena'){F.sw=[];for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.RingGeometry(F.r*(.25+i*.25)-.08,F.r*(.25+i*.25),32,1,0,Math.PI*1.3),new THREE.MeshBasicMaterial({color:0x5a3f1a,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.y=.02;g.add(s);F.sw.push(s)}}}
  FIELDS.push(F);floatTxt(owner,(type==='fuego'?'🔥 muro de fuego':type==='agua'?'💧 charco':type==='hielo'?'❄ suelo helado':'🏜 arenas movedizas'),type==='fuego'?0xff7a3a:FT[type].col,.8);return F}
function fieldDmg(F,q,dmg){if(q.remote||q.dead||q.inv>0)return;q.pct+=dmg*(q.C.mods.take||1);q.noHit=0;q.hpFlash=.2;dmgPop(q,dmg,'dot',0xff7a2a);const S=q.st||(q.st={});S.burn=Math.max(S.burn||0,3);S.burnD=1.3*(S.sand>0?1.4:1);updateHud()}
function fieldTick(dt){for(let i=FIELDS.length-1;i>=0;i--){const F=FIELDS[i];F.t-=dt;const fade=Math.min(1,F.t/.6);
    if(F.t<=0||game.state!=='play'&&game.state!=='over'){scene.remove(F.g);FIELDS.splice(i,1);continue}
    const E=enemiesOf(F.owner).filter(q=>q&&!q.dead&&!q.remote);
    if(F.type==='fuego'){for(const f of F.fl){const k=1+Math.sin(performance.now()/90+f.ph)*.18;f.s.scale.set(.8*k*fade,1.7*k*fade,1);f.s.material.opacity=fade}
      if(R()<.6){const u=(R()-.5)*F.len;spark(F.x+F.tx*u,F.y+.3+R()*1.4,F.z+F.tz*u,R()<.5?0xff7a2a:0xffd24a,.4)}
      for(const q of E){const dx=q.x-F.x,dz=q.z-F.z,u=dx*F.tx+dz*F.tz,v=dx*F.nx+dz*F.nz,key=q;
        if(Math.abs(u)>F.len/2+.35||Math.abs(q.y-F.y)>2){F.side.set(key,Math.sign(v)||1);continue}
        if(Math.abs(v)>.75){F.side.set(key,Math.sign(v)||1);continue}
        // no deja pasar: te regresa a tu lado, te empuja y te quema
        const sd=F.side.get(key)||(Math.sign(v)||1);q.x=F.x+F.tx*u+F.nx*sd*.78;q.z=F.z+F.tz*u+F.nz*sd*.78;q.vx=F.nx*sd*5;q.vz=F.nz*sd*5;
        if(!(q._fwT>0)){q._fwT=.5;fieldDmg(F,q,3.5);floatTxt(q,'🔥 ¡no puedes pasar!',0xff7a3a,.6)}}
      for(const q of players)if(q._fwT>0)q._fwT-=dt/Math.max(1,FIELDS.length);continue}
    F.disc.material.opacity=FT[F.type].op*fade;F.ring.material.opacity=.6*fade;F.ring.scale.setScalar(1+Math.sin(performance.now()/300)*.03);
    if(F.sw)F.sw.forEach((s,j)=>{s.rotation.z+=dt*(1.2+j*.6);s.material.opacity=.75*fade});
    if(F.type==='agua'&&R()<.3){const a=R()*6.28,r=R()*F.r;spark(F.x+Math.cos(a)*r,F.y+.1,F.z+Math.sin(a)*r,0x9fd0ff,.3)}
    if(F.type==='hielo'&&R()<.3){const a=R()*6.28,r=R()*F.r;spark(F.x+Math.cos(a)*r,F.y+.2+R()*.5,F.z+Math.sin(a)*r,0xffffff,.3)}
    F.tk-=dt;const tick=F.tk<=0;if(tick)F.tk=.7;
    for(const q of E){if(Math.hypot(q.x-F.x,q.z-F.z)>F.r||Math.abs(q.y-F.y)>1.2)continue;const S=q.st||(q.st={});if(!F.side.has(q)){F.side.set(q,1);if(!F.owner.cpu&&!F.owner.remote&&!game.practice)missionAdd('field')}
      if(F.type==='agua'){S.wet=Math.max(S.wet||0,1.5);if(S.burn>0)S.burn=0}
      else if(F.type==='arena')S.sand=Math.max(S.sand||0,.5);
      else if(F.type==='hielo'){S.slow=Math.max(S.slow||0,.8);if(tick)stApply(F.owner,q,{elem:'congelar',dmg:0})}}}}
// ---------- habilidades de casteo que dejan campos ----------
{const add=(c,id,S)=>{S.d+=' · Casteo '+S.cast.t.toFixed(1)+' s (zona)'+(S.cast.int?' · se interrumpe':' · inquebrantable');CAT[c][id]=S};
 add('sp','diluvio',{n:'Diluvio',cls:'mago',d:'Deja un charco por 8 s: los que pisen quedan mojados (el rayo les pega ×1.5 y el fuego −40%).',r:'comun',free:1,cd:9,cost:26,em:'🌊',cast:{t:1.0,int:1,tg:'zone',field:'agua',r:2.8,dur:8,col:0x3a8cff}});
 add('sp','sueloHelado',{n:'Suelo helado',cls:'mago',d:'El piso se congela por 6 s: alenta y congela a quien se quede.',r:'raro',price:110,cd:10,cost:30,em:'🧊',cast:{t:1.1,int:1,tg:'zone',field:'hielo',r:2.6,dur:6,col:0xcfefff}});
 add('sp','muroFuego',{n:'Muro de fuego',cls:'mago',d:'Levanta un muro de llamas por 6 s entre tú y el rival: no lo deja pasar, lo empuja y lo quema.',r:'raro',price:130,cd:11,cost:32,em:'🧱',cast:{t:.9,int:1,tg:'zone',field:'fuego',r:2.75,len:5.5,dur:6,col:0xff6a2a}});
 add('sp','arenasMovedizas',{n:'Arenas movedizas',cls:'sabio',d:'Arena por 7 s: el que entra queda muy lento y el fuego le hace ×1.4.',r:'raro',price:120,cd:11,cost:30,em:'🏜',cast:{t:1.2,int:1,tg:'zone',field:'arena',r:2.8,dur:7,col:0xb08a4a}});
 add('pw','tormentaRayos',{n:'Tormenta de rayos',cls:'mago',d:'3 rayos en la zona; contra mojados o congelados pegan ×1.5.',r:'epico',price:210,cd:15,cost:48,em:'🌩',cast:{t:1.6,int:1,tg:'zone',r:2.9,dmg:8,hits:3,gap:300,elem:'electro',col:0xffee5a,pose:'castUp'}})}
// ---------- armas nuevas: pistolero (pistolas automáticas, francotirador, gatling, minigun) y asesino (katares, ninjato) ----------
Object.assign(CAT.weapon,{
  pistolasDobles:{n:'Pistolas automáticas',cls:'pistolero',d:'Una en cada mano, ráfagas rapidísimas; el remate suelta 4 tiros.',r:'raro',price:130,ranged:'bullet',range:8,dmg:.45,kb:.4,cd:.38},
  francotirador:{n:'Rifle francotirador',cls:'pistolero',d:'Muy lento pero de alcance enorme; la bala cruza la arena y pega fuerte.',r:'epico',price:220,ranged:'sniper',range:16,dmg:2.3,kb:1.3,cd:1.9},
  gatling:{n:'Ametralladora Gatling',cls:'pistolero',d:'Ráfaga de 6 balas por disparo; mientras dispara camina lento.',r:'epico',price:240,ranged:'gatling',range:9,dmg:.32,kb:.25,cd:.6,burst:6,gap:70,spread:.12,slowF:.6},
  minigun:{n:'Minigun',cls:'pistolero',d:'Ráfaga de 10 balas con mucha dispersión; casi no te deja moverte mientras dispara.',r:'legend',price:340,ranged:'gatling',range:9,dmg:.28,kb:.2,cd:.7,burst:10,gap:50,spread:.2,slowF:.4},
  katares:{n:'Katares',cls:'asesino',d:'Hojas de puño: golpes rapidísimos y +15% de crítico.',r:'raro',price:150,range:1.2,dmg:.7,kb:.6,cd:.66},
  ninjato:{n:'Ninjato',cls:'asesino',d:'Espada corta del asesino: más alcance que las dagas.',r:'raro',price:140,range:1.8,dmg:.95,kb:.85,cd:.82}});
Object.assign(WGRIP,{pistolasDobles:'gun2',francotirador:'gunL',gatling:'gunL',minigun:'gunL',katares:'dagger',ninjato:'sword1'});
Object.assign(WEAPON_ELEM,{pistolasDobles:'desangrar',francotirador:'desangrar',gatling:'corte',minigun:'corte',katares:'desangrar',ninjato:'desangrar'});
for(const id of ['pistolasDobles','francotirador','gatling','minigun','katares','ninjato']){const w=CAT.weapon[id];w.el=WEAPON_ELEM[id];w.d+=' Daño: '+ELEM[w.el].em+' '+ELEM[w.el].n+'.'}
CLS_WPN.pistolero.push('pistolasDobles','francotirador','gatling','minigun');CLS_WPN.asesino.push('katares','ninjato');
const GUNS=new Set(['revolveres','escopeta','rifle','pistolasDobles','francotirador','gatling','minigun']);
const isGun=p=>!!(p&&p.ch&&GUNS.has(p.ch.weapon));
// tipos de bala: se cambian en plena pelea (B / I / botón 🔫)
const BULLETS=[{n:'Normal',em:'•',col:'#ffd27a'},{n:'Ígnea',em:'🔥',elem:'quemar',col:'#ff7a3a'},{n:'Gélida',em:'❄',elem:'congelar',col:'#9fe0ff'},{n:'Eléctrica',em:'⚡',elem:'electro',col:'#ffee5a'},
  {n:'De agua',em:'💧',elem:'mojar',col:'#4a9fff'},{n:'Venenosa',em:'☠',poison:3,col:'#7dff5a'},{n:'Perforante',em:'➶',mul:1.25,col:'#e8f2ff'},{n:'Explosiva',em:'💥',boom:1,mul:.85,col:'#ff9a3a'}];
const bltTex={};function bulletTexOf(i){if(bltTex[i])return bltTex[i];const b=BULLETS[i],c=makeCanvas(32,8),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,32,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.6,b.col);gr.addColorStop(1,'#ffffff');g.fillStyle=gr;g.fillRect(0,2,32,4);return bltTex[i]=new THREE.CanvasTexture(c)}
function bulletD(p,D){const i=p.bullet||0;if(!i)return D;const b=BULLETS[i];return {...D,elem:b.elem||D.elem,poison:b.poison,dmg:D.dmg*(b.mul||1),normal:b.elem?0:D.normal,_tex:bulletTexOf(i),_boom:b.boom}}
function cycleBullet(p){p.bullet=((p.bullet||0)+1)%BULLETS.length;const b=BULLETS[p.bullet];floatTxt(p,b.em+' Balas: '+b.n,parseInt(b.col.slice(1),16),.8);sfx('click')}
// ---------- mejoras del herrero (+0 a +10) y piezas únicas ----------
const REF_CATS=['weapon','head','torso','arm','legs','feet','back','neck'];
const refKey=(c,id)=>c+':'+id;
const refLv=(c,id)=>((save.ref||{})[refKey(c,id)]||0);
const REF_CH=[1,1,1,1,.9,.8,.65,.5,.4,.3];
const refCost=(lv)=>Math.round(30*Math.pow(lv+1,1.7)*(save.char.cls==='mercante'?.85:1));
function refineApply(ch,C){if(ch===save.char){const r={};for(const c of REF_CATS){const id=ch[c];if(id&&refLv(c,id))r[c]=refLv(c,id)}ch.refs=r;ch.rk=(save.rank||{}).pts||0}
  const R_=ch.refs||{};C.wref=R_.weapon||0;C.atk.dmg*=1+.05*C.wref;let arm=0;for(const c of REF_CATS)if(c!=='weapon')arm+=R_[c]||0;C.mods.take*=Math.max(.6,1-.012*arm);
  if(ch.weapon==='katares')C.critC=(C.critC||0)+.15;return C}
function uidNew(){return 'W'+Date.now().toString(36).toUpperCase()+Math.floor(R()*1e6).toString(36).toUpperCase()}
function uidOf(c,id){save.uids=save.uids||{};const k=refKey(c,id);if(!save.uids[k])save.uids[k]=uidNew();return save.uids[k]}
// ---------- códigos para pasar un arma o pieza a otra persona (venta externa) ----------
const fnv=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)};
const SALT='solo-pvp·cybercadtm·herrero';
function makeCode(c,id){const j=JSON.stringify({v:1,c,id,lv:refLv(c,id),u:uidOf(c,id),n:save.char.name,t:Date.now()});const b=btoa(unescape(encodeURIComponent(j))).replace(/=+$/,'');return 'SPVP-'+b+'.'+fnv(j+SALT)}
function readCode(code){try{const m=/^SPVP-([A-Za-z0-9+/]+)\.([a-z0-9]+)$/.exec(code.trim());if(!m)return null;let b=m[1];while(b.length%4)b+='=';const j=decodeURIComponent(escape(atob(b)));if(fnv(j+SALT)!==m[2])return null;const d=JSON.parse(j);return CAT[d.c]&&CAT[d.c][d.id]?d:null}catch(e){return null}}
function dropItem(c,id){delete save.owned[refKey(c,id)];if(save.ref)delete save.ref[refKey(c,id)];if(save.uids)delete save.uids[refKey(c,id)];
  if(save.char[c]===id){const k=(CAT.cls[save.char.cls]||{}).kit||{};save.char[c]=c==='weapon'?(k.weapon&&owns('weapon',k.weapon)?k.weapon:'punos'):(k[c]&&owns(c,k[c])?k[c]:'ninguno');if(!CAT[c][save.char[c]])save.char[c]=Object.keys(CAT[c]).find(x=>owns(c,x))}}
// ---------- el herrero: yunque, fragua y el trabajo del martillo ----------
const HER={tab:'forja',sel:null,anim:null,raf:0,msg:''};
function herItems(){const L=[];for(const c of REF_CATS)for(const id in CAT[c]){const it=CAT[c][id];if(!it||it.hidden||!it.n)continue;if(c==='weapon'?owns(c,id):(save.char[c]===id||save.owned[refKey(c,id)]))if(id!=='ninguno')L.push([c,id])}return L}
function renderHerrero(){const el_=document.getElementById('herBody');if(!el_)return;cancelAnimationFrame(HER.raf);
  const tabs='<div class="lkrow"><button class="pt her-t'+(HER.tab==='forja'?' on':'')+'" data-k="forja">⚒ Fragua</button><button class="pt her-t'+(HER.tab==='mercado'?' on':'')+'" data-k="mercado">🏪 Mercado</button></div>';
  if(HER.tab==='forja'){const L=herItems();if(!HER.sel||!L.some(([c,id])=>c===HER.sel[0]&&id===HER.sel[1]))HER.sel=L.find(([c,id])=>c==='weapon'&&id===save.char.weapon)||L[0];
    const [sc,sid]=HER.sel||[],lv=sc?refLv(sc,sid):0,max=lv>=10,cost=refCost(lv),ch=REF_CH[lv]||0;
    el_.innerHTML=tabs+'<canvas id="forgeCv" width="560" height="260"></canvas><div class="herInfo">'+(sc?'<b>'+(lv?'+'+lv+' ':'')+CAT[sc][sid].n+'</b> <span class="mut">· '+(sc==='weapon'?'+'+(lv*5)+'% de daño':'−'+(lv*1.2).toFixed(1)+'% de daño recibido')+'</span><br>'+
      (max?'<span class="mut">¡Al máximo! +10</span>':'Subir a <b>+'+(lv+1)+'</b>: '+cost+' pts · éxito '+Math.round(ch*100)+'%'+(lv>=7?' · si falla, baja a +'+(lv-1):'')):'No tienes equipo')+'</div>'+
      '<div class="row"><button class="big" id="herGo"'+(max||!sc||HER.anim?' disabled':'')+'>🔨 Mejorar</button><button data-go="main">Volver</button></div>'+
      '<h4>Tu equipo</h4><div class="herList">'+L.map(([c,id])=>{const l=refLv(c,id);return '<button class="pt her-i'+(HER.sel&&HER.sel[0]===c&&HER.sel[1]===id?' on':'')+'" data-c="'+c+'" data-id="'+id+'">'+(l?'<b class="rf rf'+Math.min(3,Math.ceil(l/3))+'">+'+l+'</b> ':'')+CAT[c][id].n+'<small>'+(PARTS_N[c]||c)+'</small></button>'}).join('')+'</div>'+
      '<p class="mut tip">Cada nivel del arma da +5% de daño; cada nivel de armadura baja 1.2% el daño que recibes. Desde +4 puede fallar; desde +7, si falla, baja un nivel. Desde +4 el arma brilla en la pelea.</p>';
    el_.querySelectorAll('.her-i').forEach(b=>b.onclick=()=>{HER.sel=[b.dataset.c,b.dataset.id];renderHerrero()});
    const go=el_.querySelector('#herGo');if(go)go.onclick=()=>herWork();forgeLoop()}
  else{const mine=Object.keys(save.owned).filter(k=>{const [c,id]=k.split(':');return REF_CATS.includes(c)&&CAT[c][id]&&save.owned[k]});
    el_.innerHTML=tabs+'<p class="mut tip">Lo que consigues con puntos o donación es tuyo y único: lleva su número de serie y su nivel del herrero. Puedes venderlo a la tienda o pasárselo a otra persona con un código (por ejemplo, si se lo vendes por fuera). Al pasarlo, se borra de tu cuenta.</p>'+
      '<h4>Tus piezas únicas</h4><div class="herList">'+(mine.length?mine.map(k=>{const [c,id]=k.split(':'),it=CAT[c][id],l=refLv(c,id),pr=Math.round((it.price||40)*.5*(1+.15*l));
        return '<div class="mkIt"><span>'+(l?'<b class="rf rf'+Math.min(3,Math.ceil(l/3))+'">+'+l+'</b> ':'')+it.n+' <small class="mut">#'+uidOf(c,id).slice(-6)+'</small></span><button class="pt mk-s" data-k="'+k+'">Vender · +'+pr+' pts</button><button class="pt mk-c" data-k="'+k+'">Pasar con código</button></div>'}).join(''):'<p class="mut">Todavía no tienes piezas compradas.</p>')+'</div>'+
      '<h4>Canjear un código</h4><div class="row"><input id="mkCode" placeholder="SPVP-…" style="flex:1;min-width:0"><button id="mkGo">Canjear</button></div><p class="mut tip" id="mkMsg">'+(HER.msg||'')+'</p><div class="row"><button data-go="main">Volver</button></div>';
    el_.querySelectorAll('.mk-s').forEach(b=>b.onclick=()=>{const [c,id]=b.dataset.k.split(':'),it=CAT[c][id],l=refLv(c,id),pr=Math.round((it.price||40)*.5*(1+.15*l));
      showModal('¿Vender '+it.n+'?','<p>Recibes <b>'+pr+' pts</b> y la pieza se va de tu cuenta.</p><div class="row"><button class="big" id="mkY">Vender</button><button id="mkN">Cancelar</button></div>');
      document.getElementById('mkY').onclick=()=>{dropItem(c,id);save.pts+=pr;persist();closeModal();HER.msg='Vendiste '+it.n+' por '+pr+' pts.';renderHerrero()};document.getElementById('mkN').onclick=closeModal});
    el_.querySelectorAll('.mk-c').forEach(b=>b.onclick=()=>{const [c,id]=b.dataset.k.split(':'),it=CAT[c][id];
      showModal('Pasar '+it.n,'<p>Se crea un código y la pieza <b>se borra de tu cuenta</b>. Quien lo canjee la recibe con su nivel. Guarda el código: si lo pierdes, la pieza se pierde.</p><div class="row"><button class="big" id="mkY">Crear código</button><button id="mkN">Cancelar</button></div>');
      document.getElementById('mkN').onclick=closeModal;document.getElementById('mkY').onclick=()=>{const code=makeCode(c,id);dropItem(c,id);persist();
        showModal('Código de '+it.n,'<p>Cópialo y mándaselo a quien recibe la pieza:</p><textarea readonly style="width:100%;height:90px;font:12px monospace">'+code+'</textarea><div class="row"><button class="big" id="mkCp">Copiar</button><button id="mkOk">Listo</button></div>');
        document.getElementById('mkCp').onclick=()=>{try{navigator.clipboard.writeText(code)}catch(e){}document.getElementById('mkCp').textContent='¡Copiado!'};document.getElementById('mkOk').onclick=()=>{closeModal();renderHerrero()}}});
    el_.querySelector('#mkGo').onclick=()=>{const d=readCode(el_.querySelector('#mkCode').value);save.redeemed=save.redeemed||[];
      if(!d){HER.msg='Ese código no es válido.';renderHerrero();return}if(save.redeemed.includes(d.u)){HER.msg='Ese código ya se canjeó en esta cuenta.';renderHerrero();return}
      const k=refKey(d.c,d.id);if(save.owned[k]&&refLv(d.c,d.id)>=d.lv){HER.msg='Ya tienes '+CAT[d.c][d.id].n+' con igual o más nivel.';renderHerrero();return}
      save.owned[k]=1;save.ref=save.ref||{};save.ref[k]=d.lv;save.uids=save.uids||{};save.uids[k]=d.u;save.redeemed.push(d.u);persist();HER.msg='¡Recibiste '+(d.lv?'+'+d.lv+' ':'')+CAT[d.c][d.id].n+' de '+d.n+'!';sfx('win');renderHerrero()}}
  el_.querySelectorAll('.her-t').forEach(b=>b.onclick=()=>{HER.tab=b.dataset.k;HER.msg='';renderHerrero()});
  el_.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{cancelAnimationFrame(HER.raf);showScreen(b.dataset.go)})}
const PARTS_N={weapon:'Arma',head:'Cabeza',torso:'Torso',arm:'Brazos',legs:'Piernas',feet:'Calzado',back:'Espalda',neck:'Cuello'};
function herWork(){const [c,id]=HER.sel||[];if(!c||HER.anim)return;const lv=refLv(c,id),cost=refCost(lv);if(lv>=10)return;
  if(save.pts<cost){showModal('Te faltan puntos','<p>Necesitas '+cost+' pts y tienes '+save.pts+'.</p><div class="row"><button class="big" id="mkN">Ok</button></div>');document.getElementById('mkN').onclick=closeModal;return}
  save.pts-=cost;const ok=R()<(REF_CH[lv]||0);HER.anim={t:0,t0:performance.now(),ok,lv,c,id,hits:0};const go=document.getElementById('herGo');if(go)go.disabled=true}
function herFinish(){const A=HER.anim;save.ref=save.ref||{};const k=refKey(A.c,A.id);uidOf(A.c,A.id);
  if(A.ok){save.ref[k]=A.lv+1;sfx('win')}else{if(A.lv>=7)save.ref[k]=A.lv-1;sfx('ko')}persist();A.done=performance.now()}
// dibujo de la fragua: muro de piedra, fragua con fuego vivo, yunque, el herrero martillando y chispas
const forgeSparks=[];
function forgeLoop(){const cv=document.getElementById('forgeCv');if(!cv)return;const g=cv.getContext('2d'),W=cv.width,H=cv.height,t=performance.now()/1000;const A=HER.anim;
  g.fillStyle='#1b1512';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=22)for(let x=(y/22)%2?-20:0;x<W;x+=44){g.fillStyle='rgba(60,46,38,'+(.5+.2*Math.sin(x*7+y))+')';g.fillRect(x+2,y+2,40,18)}
  // fragua con fuego
  const fx=110,fy=150;g.fillStyle='#2a201b';g.beginPath();g.moveTo(fx-80,H);g.lineTo(fx-80,fy-40);g.quadraticCurveTo(fx,fy-120,fx+80,fy-40);g.lineTo(fx+80,H);g.fill();
  g.fillStyle='#0d0907';g.beginPath();g.moveTo(fx-55,fy+40);g.lineTo(fx-55,fy-20);g.quadraticCurveTo(fx,fy-85,fx+55,fy-20);g.lineTo(fx+55,fy+40);g.fill();
  const heat=A?1.25:1;const gl=g.createRadialGradient(fx,fy+20,5,fx,fy+10,90*heat);gl.addColorStop(0,'rgba(255,230,140,.95)');gl.addColorStop(.4,'rgba(255,120,30,.7)');gl.addColorStop(1,'rgba(120,20,0,0)');g.fillStyle=gl;g.fillRect(fx-100,fy-80,200,140);
  for(let i=0;i<9;i++){const x=fx-40+i*10,h=(30+18*Math.sin(t*9+i*1.7)+10*Math.sin(t*13+i))*heat;g.fillStyle=i%2?'rgba(255,170,40,.85)':'rgba(255,230,120,.9)';g.beginPath();g.moveTo(x-7,fy+38);g.quadraticCurveTo(x,fy+38-h*1.4,x+7,fy+38);g.fill()}
  g.fillStyle='rgba(255,140,40,'+(.08+.04*Math.sin(t*7))+')';g.fillRect(0,0,W,H);
  // yunque
  const ax=330,ay=190;g.fillStyle='#3a3a42';g.fillRect(ax-26,ay+10,52,40);g.fillStyle='#4a4a54';g.beginPath();g.moveTo(ax-70,ay-14);g.lineTo(ax+55,ay-14);g.quadraticCurveTo(ax+90,ay-12,ax+95,ay-4);g.lineTo(ax+40,ay+2);g.lineTo(ax+30,ay+12);g.lineTo(ax-30,ay+12);g.lineTo(ax-40,ay+2);g.lineTo(ax-70,ay+2);g.fill();
  g.fillStyle='#6a6a76';g.fillRect(ax-70,ay-16,125,4);
  // pieza al rojo vivo sobre el yunque
  const working=A&&!A.done;g.save();g.translate(ax-6,ay-22);g.fillStyle=working?'rgb(255,'+(120+60*Math.sin(t*8))+',40)':'#b8bcc6';g.shadowColor=working?'#ff8a2a':'transparent';g.shadowBlur=working?20:0;g.fillRect(-38,0,76,7);g.fillRect(-46,-2,10,11);g.restore();
  // herrero
  const bx=440,by=200;g.fillStyle='#3a2416';g.fillRect(bx-22,by-10,44,70);g.fillStyle='#6a4426';g.fillRect(bx-18,by-6,36,58);g.fillStyle='#c98b5e';g.beginPath();g.arc(bx,by-30,17,0,7);g.fill();g.fillStyle='#4a2e1a';g.beginPath();g.arc(bx,by-18,15,0,Math.PI);g.fill();
  g.fillStyle='#2a1a10';g.fillRect(bx-17,by-46,34,8);
  let ang=-.4+Math.sin(t*1.4)*.08;if(working){const ph=(A.t*2.6)%1;ang=ph<.6?-1.9+ph/.6*1.7:-.2-(ph-.6)/.4*1.7;
    if(ph>=.6&&!A.hitFlag){A.hitFlag=1;A.hits++;sfx('anvil');for(let i=0;i<22;i++)forgeSparks.push({x:ax-10,y:ay-22,vx:(R()-.5)*260,vy:-R()*240-40,l:.5+R()*.4})}if(ph<.6)A.hitFlag=0}
  g.save();g.translate(bx-14,by-2);g.rotate(ang);g.fillStyle='#c98b5e';g.fillRect(-4,-4,8,-44);g.fillStyle='#6a4426';g.fillRect(-3,-44,6,-48);g.fillStyle='#55555e';g.fillRect(-14,-96,28,16);g.restore();
  for(let i=forgeSparks.length-1;i>=0;i--){const s=forgeSparks[i];s.l-=1/60;s.vy+=420/60;s.x+=s.vx/60;s.y+=s.vy/60;if(s.l<=0){forgeSparks.splice(i,1);continue}g.fillStyle='rgba(255,'+(180+Math.random()*70|0)+',60,'+Math.min(1,s.l*2)+')';g.fillRect(s.x,s.y,3,3)}
  if(A){A.t=(performance.now()-A.t0)/1000;if(!A.done&&A.hits>=4)herFinish();if(A.done){const k=Math.min(1,(performance.now()-A.done)/400);g.globalAlpha=k;g.fillStyle=A.ok?'#ffd23a':'#ff6a5a';g.font='900 34px Cinzel,serif';g.textAlign='center';
      g.fillText(A.ok?'¡ÉXITO! +'+(A.lv+1):(A.lv>=7?'Falló… baja a +'+(A.lv-1):'Falló'),W/2,60);g.globalAlpha=1;if(performance.now()-A.done>1500){HER.anim=null;renderHerrero();return}}}
  HER.raf=requestAnimationFrame(forgeLoop)}
// ---------- rango en línea ----------
const RANKS=[[0,'Bronce','🥉','#c98b5e'],[100,'Plata','🥈','#cfd6e0'],[250,'Oro','🥇','#ffd23a'],[500,'Platino','💠','#7fe0ff'],[900,'Diamante','💎','#9ab8ff'],[1500,'Leyenda','👑','#ff7ad0']];
const rankOf=pts=>{let r=RANKS[0];for(const x of RANKS)if(pts>=x[0])r=x;return {n:r[1],em:r[2],col:r[3]}};
// ---------- misiones diarias ----------
const MIS_POOL={win:['Gana 2 duelos',2,60],online:['Gana 1 duelo en línea',1,90],interrupt:['Interrumpe 5 casteos',5,70],combo:['Haz 6 combos elementales',6,70],crit:['Pega 15 críticos',15,50],
  skills:['Usa 30 habilidades',30,50],waves:['Llega a la oleada 10',10,80],cast:['Termina 8 casteos',8,60],spear:['Gana 1 duelo con lanza',1,70],gun:['Gana 1 duelo con arma de fuego',1,70],field:['Mete 4 rivales en tus campos',4,60]};
function todayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function missions(){const k=todayKey();if(!save.mis||save.mis.day!==k){let h=parseInt(fnv(k),36);const keys=Object.keys(MIS_POOL),L=[];while(L.length<3){h=(Math.imul(h,1103515245)+12345)>>>0;const m=keys[h%keys.length];if(!L.some(x=>x.k===m))L.push({k:m,p:0})}save.mis={day:k,list:L};persist()}return save.mis}
function missionAdd(k,n=1,max){const M=missions();let ch=false;for(const m of M.list)if(m.k===k&&!m.ok){const goal=MIS_POOL[k][1];m.p=max?Math.max(m.p,n):m.p+n;if(m.p>=goal){m.p=goal;m.ok=1;floatTxt(players.find(q=>q&&!q.cpu&&!q.remote)||{x:0,y:0,z:0},'📅 ¡Misión cumplida!',0x7dffb0,1.2);sfx('win')}ch=true}if(ch)persist()}
function missionHTML(){const M=missions();return '<div class="misBox"><h4>📅 Misiones de hoy</h4>'+M.list.map((m,i)=>{const P=MIS_POOL[m.k];return '<div class="mis'+(m.ok?' ok':'')+'"><span>'+P[0]+'</span><i><u style="width:'+(m.p/P[1]*100)+'%"></u></i><small>'+m.p+'/'+P[1]+'</small>'+(m.ok&&!m.cl?'<button class="pt mis-c" data-i="'+i+'">Cobrar +'+P[2]+'</button>':m.cl?'<small>✔</small>':'<small>+'+P[2]+'</small>')+'</div>'}).join('')+'</div>'}
{const rm0=renderMain;renderMain=function(){rm0();const sub=document.getElementById('mainSub');if(!sub)return;const r=save.rank||{pts:0,w:0,l:0},R_=rankOf(r.pts);
  sub.innerHTML+='<br><span style="color:'+R_.col+'">'+R_.em+' Rango '+R_.n+' · '+r.pts+' pts de rango</span> <span class="mut">· en línea '+(r.w||0)+' ganadas / '+(r.l||0)+' perdidas</span>'+missionHTML();
  sub.querySelectorAll('.mis-c').forEach(b=>b.onclick=()=>{const m=missions().list[+b.dataset.i];if(!m||!m.ok||m.cl)return;m.cl=1;save.pts+=MIS_POOL[m.k][2];persist();sfx('win');renderMain()})}}
// ---------- sonido: efectos sintetizados y música de pelea ----------
const SND={ctx:null,m:null,nb:null,last:{},on:save.snd!==0,mus:save.mus!==0,step:0};
function actx(){if(!SND.ctx){try{const C=window.AudioContext||window.webkitAudioContext;SND.ctx=new C();SND.m=SND.ctx.createGain();SND.m.gain.value=.55;SND.m.connect(SND.ctx.destination);
  const b=SND.ctx.createBuffer(1,SND.ctx.sampleRate*.5,SND.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;SND.nb=b}catch(e){}}return SND.ctx}
for(const ev of ['pointerdown','keydown'])addEventListener(ev,()=>{const c=actx();if(c&&c.state==='suspended')c.resume()},{passive:true});
function tone(f,dur,type,vol,f2,dl=0,out){const c=SND.ctx;if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+dl;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(out||SND.m);o.start(t);o.stop(t+dur+.02)}
function nz(dur,vol,fc,type,dl=0,q=1,out){const c=SND.ctx;if(!c||!SND.nb)return;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+dl;s.buffer=SND.nb;f.type=type||'lowpass';f.frequency.value=fc;f.Q.value=q;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(out||SND.m);s.start(t);s.stop(t+dur+.02)}
function sfx(n){if(!SND.on||!actx()||SND.ctx.state!=='running')return;const now=performance.now();if(now-(SND.last[n]||0)<(n==='gun'?35:55))return;SND.last[n]=now;
  switch(n){case 'hit':nz(.09,.32,1400);tone(140,.12,'sine',.35,55);break;case 'crit':nz(.12,.4,2200);tone(160,.16,'sine',.4,50);tone(1100,.14,'square',.08,1800);break;
    case 'swing':nz(.13,.1,2600,'bandpass',0,1.5);break;case 'gun':nz(.06,.22,3200,'highpass');tone(220,.06,'square',.08,80);break;case 'sniper':nz(.22,.38,2400,'highpass');tone(160,.25,'sawtooth',.15,40);break;
    case 'bow':tone(320,.09,'triangle',.12,180);nz(.06,.06,5000,'highpass');break;case 'magic':tone(520,.25,'sine',.12,980);tone(780,.22,'triangle',.06,1400,.03);break;
    case 'cast':tone(300,.45,'triangle',.06,620);tone(450,.45,'sine',.04,900,.05);break;case 'boom':nz(.45,.4,500);tone(95,.45,'sine',.45,38);break;
    case 'heal':[660,880,1100].forEach((f,i)=>tone(f,.25,'sine',.1,0,i*.07));break;case 'ko':tone(220,.9,'sawtooth',.18,45);nz(.6,.25,700);break;
    case 'anvil':tone(1850,.35,'triangle',.18);tone(2650,.25,'sine',.1);nz(.05,.3,4200,'highpass');break;case 'click':tone(820,.03,'square',.03);break;
    case 'combo':tone(1200,.16,'sine',.14,1900);tone(1500,.16,'triangle',.08,2300,.05);break;case 'win':[523,659,784,1046].forEach((f,i)=>tone(f,.3,'triangle',.1,0,i*.09));break}}
// música: progresión menor con bajo, golpes suaves y arpegio, sólo durante la pelea
setInterval(()=>{if(!SND.mus||!SND.ctx||SND.ctx.state!=='running'||game.state!=='play')return;const s=SND.step++,bar=(s>>4)%4,CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]][bar],mf=m=>440*Math.pow(2,(m-69)/12),b=s%16;
  if(b%4===0){tone(mf(CH[0]-12),.32,'triangle',.09);nz(.1,.07,180)}if(b%4===2)nz(.04,.025,7000,'highpass');if(b%2===0)tone(mf(CH[(b/2)%3]+12),.16,'sine',.025)},125);
// ganchos: golpes, disparos, ataques, casteos y final del duelo
{const ad0=applyDmg;applyDmg=function(a,o,A){ad0(a,o,A);sfx(A.crit?'crit':'hit');if(!o.dummy)dmgPop(o,A.dmg,A.crit?'c':'n')}}
{const sh0=shoot;shoot=function(p,a0,tex){const r=sh0.apply(this,arguments);sfx(tex===T_arrow?'bow':tex===T_orb?'magic':tex===T_pierce?'swing':'gun');return r}}
{const sa0=startAttack;startAttack=function(p){sa0(p);if(!p.C.atk.ranged)sfx('swing')}}
{const sc0=startCast;startCast=function(p,S,k){const r=sc0(p,S,k);if(p.cast)sfx('cast');return r}}
{const cf0=castFire;castFire=function(p){const C=p.cast&&p.cast.S.cast;cf0(p);if(C){sfx(C.tg==='self'?'heal':C.tg==='zone'?'boom':'magic');if(!p.cpu&&!p.remote&&!game.practice)missionAdd('cast')}}}
{const cr0=critFx;critFx=function(a,o,dx,dz,A){cr0(a,o,dx,dz,A);if(a&&!a.cpu&&!a.remote&&!game.practice)missionAdd('crit')}}
{const co0=castOnHit;castOnHit=function(o,A,a){const had=o.cast&&(o.cast.int||A.brk);co0(o,A);if(had&&!o.cast&&a&&!a.cpu&&!a.remote&&!game.practice)missionAdd('interrupt')}}
{const eg0=endGame;endGame=function(w){const me=players.find(q=>q&&!q.cpu&&!q.remote);eg0(w);game.slowT=1.4;sfx('ko');flash('K.O.');
  const ov=document.getElementById('over');ov.classList.remove('show');setTimeout(()=>{if(game.state==='over')ov.classList.add('show')},1400);
  if(me&&!game.practice&&!game.waves){const won=w===me;if(won){missionAdd('win');const gr=WGRIP[me.ch.weapon]||'';if(/^spear/.test(gr))missionAdd('spear');if(isGun(me))missionAdd('gun')}
    if(game.online){save.rank=save.rank||{pts:0,w:0,l:0};if(won){save.rank.pts+=25;save.rank.w++;missionAdd('online')}else{save.rank.pts=Math.max(0,save.rank.pts-15);save.rank.l++}persist();
      const R_=rankOf(save.rank.pts);setTimeout(()=>{const p=ov.querySelector('p');if(p)p.innerHTML+='<br><span style="color:'+R_.col+'">'+R_.em+' Rango '+R_.n+' · '+save.rank.pts+' pts ('+(won?'+25':'−15')+')</span>'},50)}}}}
{const uk0=useKit;useKit=function(p,i,nb){const c0=p.kcd&&p.kcd[i];uk0(p,i,nb);if(!p.cpu&&!p.remote&&!game.practice&&p.kcd&&p.kcd[i]>(c0||0))missionAdd('skills')}}
addEventListener('click',e=>{if(e.target&&e.target.closest&&e.target.closest('button'))sfx('click')},true);
// ---------- rival CPU más listo: castea a distancia, corre a cortarte el casteo y se sale de las zonas ----------
const CAST_ALL=[];for(const c of ['sp','pw'])for(const id in CAT[c]){const S=CAT[c][id];if(S&&S.cast&&S.cast.tg!=='self')CAST_ALL.push(S)}
function cpuSmart(p,o,d,inp){if(!o||o.dead||p.dummy)return;const {fx,fz,rx,rz}=camAxes();let mx=null,mz=null;
  for(const q of enemiesOf(p))if(q&&q.cast&&q.cast.mk){const C=q.cast.S.cast;if(Math.hypot(p.x-q.cast.tx,p.z-q.cast.tz)<C.r+.4){mx=p.x-q.cast.tx;mz=p.z-q.cast.tz;const n=Math.hypot(mx,mz)||1;mx/=n;mz/=n}}
  for(const F of FIELDS)if(F.owner!==p&&F.type!=='fuego'&&Math.hypot(p.x-F.x,p.z-F.z)<F.r+.2){mx=p.x-F.x;mz=p.z-F.z;const n=Math.hypot(mx,mz)||1;mx/=n;mz/=n}
  if(mx==null&&o.cast&&o.cast.int){mx=(o.x-p.x)/d;mz=(o.z-p.z)/d;if(d<(p.C.atk.ranged?7:p.C.atk.range*1.1)&&p.cd<=0&&R()<.45){inp.atk=true;p.dir={x:mx,z:mz}}}
  if(mx!=null){inp.sx=Math.round((mx*rx+mz*rz)*1.4);inp.sy=Math.round((mx*fx+mz*fz)*1.4);inp.def=false}
  if(p.cast||p.silT>0||game.practice)return;p.ccd=(p.ccd==null?3+R()*4:p.ccd)-1/60;if(p.ccd>0||d<2.8)return;
  const L=CAST_ALL.filter(S=>S.cls===p.ch.cls);if(!L.length){p.ccd=99;return}const S=L[(R()*L.length)|0];if((p.spv??100)<(S.cost||20)){p.ccd=1.5;return}
  p.spv=(p.spv??100)-(S.cost||20);startCast(p,S,PW(p));p.ccd=5+R()*6}
// ---------- pantalla: panel de botones escondido en la pelea, título que se achica, botones de sonido ----------
const gearBtn=(()=>{const b=document.createElement('button');b.id='gearBtn';b.title='Opciones';b.textContent='⚙';b.onclick=()=>document.body.classList.toggle('toolsOpen');document.body.appendChild(b);return b})();
function sndButtons(){const T=document.getElementById('tools');if(!T||document.getElementById('sndB'))return;const mk=(id,f)=>{const b=document.createElement('button');b.id=id;b.onclick=()=>{f();sndLbl()};T.appendChild(b);return b};
  mk('sndB',()=>{SND.on=!SND.on;save.snd=SND.on?1:0;persist()});mk('musB',()=>{SND.mus=!SND.mus;save.mus=SND.mus?1:0;persist()});sndLbl()}
function sndLbl(){const a=document.getElementById('sndB'),b=document.getElementById('musB');if(a)a.textContent=SND.on?'🔊 Sonido':'🔇 Sonido';if(b)b.textContent=SND.mus?'🎵 Música':'🎵 Sin música'}
let ingameT=0;
function uiTick(dt){sndButtons();if(game.state==='play'){ingameT+=dt;if(ingameT>2.2&&!document.body.classList.contains('ingame'))document.body.classList.add('ingame')}else{ingameT=0;document.body.classList.remove('ingame','toolsOpen')}
  if(game.waves&&typeof WAVE!=='undefined'&&WAVE.n)missionAdd('waves',WAVE.n,1);
  for(const p of players){if(!p)continue;
    // gatling/minigun: los cañones giran mientras dispara
    if(p.fireT>0){p.fireT-=dt;const w=p.M&&p.M.wpn&&p.M.wpn[0];if(w&&w.g.userData.spin)w.g.userData.spin.rotation.y+=dt*40}
    // arma mejorada: brillo según su nivel
    const rl=p.C.wref||0;if(rl>=4&&game.state==='play'&&R()<.12+rl*.03){const col=rl>=10?0xffd23a:rl>=7?0xc06bff:0x5aa8ff;spark(p.x+p.dir.x*.55+(R()-.5)*.3,p.y+1+R()*.6,p.z+p.dir.z*.55+(R()-.5)*.3,col,.35)}
    // indicador de bala en la tarjeta
    if(isGun(p)&&!p.cpu){const card=document.getElementById('hp'+p.i);if(card){let s=card.querySelector('.blt');if(!s){s=document.createElement('span');s.className='blt';const tn=card.querySelector('.tn')||card.querySelector('.who');tn&&tn.appendChild(s)}const b=BULLETS[p.bullet||0],t=' '+b.em+' '+b.n;if(s.textContent!==t)s.textContent=t}}}
  if(IS_TOUCH){const me=players.find(q=>q&&!q.cpu&&!q.remote&&(game.online||q.i===0)),bb=document.querySelector('#tbtns [data-k="blt"]');if(bb){const g=isGun(me);bb.style.display=g?'':'none';if(g)bb.querySelector('b').textContent=BULLETS[me.bullet||0].em}}}
const HIT_LV=s=>['lowkick','sweep','cpoke','s1Low','s2Rise','dgLow'].includes(s)?'low':['bodyjab','bodykick','teep','knee','bodycross','shovel','hb','spThr','swThr','swThr2','frontK','sideK','backK','s1Lunge','s1Rip','s2Thr','s1Diag','s2Horz','dgThr','dgX','dgRev','dgSpin'].includes(s)?'mid':'high';
Object.assign(WGRIP,{revolveres:'gun2',escopeta:'gunL',rifle:'gunL'});
Object.assign(GRIP_GUARD,{gun2:{aFu:1.05,aFf:.55,aFx:.22,aNu:1.0,aNf:.6,aNx:.25,wrF:0,wrN:0},gunL:{aFu:1.3,aFf:.35,aFx:.4,aNu:.55,aNf:1.55,aNx:.65,wrF:0,wrN:0}});
Object.assign(GRIP_BLOCK,{gun2:{aFu:1.45,aFf:1.9,aFx:.85,aNu:1.4,aNf:1.95,aNx:.85,wrF:0,wrN:0},gunL:{aFu:1.05,aFf:2.05,aFx:.55,wrF:0,aNu:.55,aNf:.9,aNx:.5,wrN:0}});
{const PZ=DOJO.PZ,b=o=>({...PZ.guard,...o});Object.assign(PZ,{
  gunW:b({aFu:1.2,aFf:.4,aFx:.2,aNu:1.2,aNf:.4,aNx:.2,sy:-.2,wrF:0,wrN:0}),gunF:b({aFu:1.62,aFf:0,aFx:.14,aNu:1.05,aNf:.55,aNx:.22,sy:-.4,sp:-.04,wrF:0,wrN:0}),
  gunN:b({aFu:1.05,aFf:.55,aFx:.22,aNu:1.62,aNf:0,aNx:.14,sy:.3,wrF:0,wrN:0}),gunB:b({aFu:1.6,aFf:0,aFx:.32,aNu:1.6,aNf:0,aNx:.32,sy:-.05,sp:-.06,wrF:0,wrN:0}),
  lgW:b({aFu:1.3,aFf:.35,aFx:.4,aNu:.55,aNf:1.55,aNx:.65,sy:-.3,wrF:0,wrN:0}),lgF:b({aFu:1.42,aFf:.2,aFx:.4,aNu:.62,aNf:1.45,aNx:.65,sy:-.34,sp:.1,hd:-.08,wrF:0,wrN:0})});}
Object.assign(GRIP_COMBO,{gun2:[['gunW','gunF'],['gunW','gunN'],['gunW','gunB']],gunL:[['lgW','lgF'],['lgW','lgF'],['lgW','lgF']]});
CLS_FX.pistolero=0xffa040;
const T_bullet=(()=>{const c=makeCanvas(48,8),g=c.getContext('2d');const gr=g.createLinearGradient(0,0,48,0);gr.addColorStop(0,'rgba(255,200,90,0)');gr.addColorStop(.7,'rgba(255,230,160,.9)');gr.addColorStop(1,'#fff');g.fillStyle=gr;g.fillRect(0,2,48,4);return new THREE.CanvasTexture(c)})();
function muzzle(p,side){const s=side?-1:1,px=-p.dir.z*.22*s,pz=p.dir.x*.22*s;spark(p.x+p.dir.x*.75+px,p.y+1.42,p.z+p.dir.z*.75+pz,0xffd27a,.7);spark(p.x+p.dir.x*.8+px,p.y+1.42,p.z+p.dir.z*.8+pz,0xffffff,.4)}
function gunShot(p,a0,D,side){muzzle(p,side);shoot(p,a0,D._tex||T_bullet,[1.2,.16,1],30,.4*shotMul(p).life*pbv(p,'hawkL'),{...D,dmg:D.dmg*pbv(p,'hawk')},D._boom?1:0)}
// especiales y poderes nuevos: devuelve true si los atendió
// ---------- combate más adictivo: pausa de impacto, rachas, contragolpes, vida y objetos que se rompen ----------
let hitStop=0;
function gameDt(dt){if(game.slowT>0){game.slowT-=dt;return dt*.25}if(hitStop>0){hitStop-=dt;return dt*.07}return dt}
const KO_AT=100;
// racha (combo) en pantalla
function comboShow(p){let el_=document.getElementById('combo'+p.i);if(!el_){el_=document.createElement('div');el_.id='combo'+p.i;el_.className='combo c'+p.i;document.body.appendChild(el_)}
  el_.innerHTML='<b>'+p.chain+'</b> golpes'+(p.chain>=4?'<small>+'+Math.round((chainMul(p)-1)*100)+'% daño</small>':'');el_.classList.remove('pop');void el_.offsetWidth;el_.classList.add('pop');el_.style.opacity=1;
  clearTimeout(el_._t);el_._t=setTimeout(()=>{el_.style.opacity=0},1300)}
const chainMul=a=>1+Math.min(.25,Math.max(0,(a.chain||0)-3)*.04);
// se llama al conectar cualquier golpe (antes de aplicar el daño)
function combatHit(a,o,A){if(!a||!A)return;const now=game.matchSec;
  a.chain=(now-(a.chainAt||-9)<1.2)?(a.chain||0)+1:1;a.chainAt=now;
  if(A.normal||A.melee){A.dmg*=chainMul(a)}
  // contragolpe: le pegas mientras prepara su golpe
  const counter=o.poseT>0&&o.atk&&!o.atk.sp&&o.hitT>0;if(counter){A.dmg*=1.4;o.stun=Math.max(o.stun||0,.35);floatTxt(o,'¡CONTRA!',0xffd84a,.7);spark(o.x,o.y+1.4,o.z,0xffd84a,1.2)}
  a.spv=Math.min(SP_MAX,(a.spv??SP_MAX)+(counter?6:3)+(a.C&&a.C.rx&&a.C.rx.chainSP&&a.chain%3===0?10:0));
  hitStop=Math.max(hitStop,Math.min(.11,.045+A.dmg*.004+(counter?.03:0)));
  if(a.chain>=2&&!a.cpu&&!a.remote)comboShow(a)}
// no te sacan de la plataforma: sólo un salto tuyo puede llevarte al vacío
function edgeBlocked(p,nx,nz){if(p.jumpFree)return false;if(groundAt(nx,nz)!==null)return false;
  for(const f of floats)if(nx>f.x0&&nx<f.x1&&nz>f.z0&&nz<f.z1)return false;return true}
// objetos destruibles
const DEBRIS=[],ORBS=[];
function addHealOrb(x,z,v=12){dropLoot(x,z,'hp')}
function propsTick(dt){const L=MAP&&MAP.props;if(L)for(const q of L){if(!q.alive){q.t-=dt;if(q.t<=0){q.alive=true;q.hp=q.max;q.mesh.visible=true;q.mesh.scale.setScalar(.01);q.grow=0}}else if(q.grow!=null){q.grow+=dt*2;const k=Math.min(1,q.grow);q.mesh.scale.setScalar(k);if(k>=1)q.grow=null}
    if(q.shakeT>0){q.shakeT-=dt;q.mesh.rotation.z=Math.sin(q.shakeT*60)*.08*q.shakeT*5}else q.mesh.rotation.z=0}
  for(let i=DEBRIS.length-1;i>=0;i--){const d=DEBRIS[i];d.t+=dt;d.v.y-=14*dt;d.m.position.addScaledVector(d.v,dt);d.m.rotation.x+=d.w*dt;d.m.rotation.y+=d.w*.7*dt;
    const g=groundAt(d.m.position.x,d.m.position.z);if(g!==null&&d.m.position.y<g+.05){d.m.position.y=g+.05;d.v.y*=-.3;d.v.x*=.6;d.v.z*=.6}
    if(d.t>1.6){d.m.material.opacity=Math.max(0,1-(d.t-1.6)/.5);d.m.material.transparent=true}if(d.t>2.1){scene.remove(d.m);DEBRIS.splice(i,1)}}
  for(let i=ORBS.length-1;i>=0;i--){const o=ORBS[i];o.t+=dt;o.s.position.y=o.y+.45+Math.sin(o.t*3)*.12;
    for(const p of players){if(p.dead||p.remote||p.mob||game.state!=='play')continue;if(Math.hypot(p.x-o.x,p.z-o.z)<.7&&Math.abs(p.y-o.y)<1.3){pickLoot(p,o);o.t=99;break}}
    if(o.t>14){scene.remove(o.s);ORBS.splice(i,1)}}}
const T_orbHeal=(()=>{const c=makeCanvas(32,32),g=c.getContext('2d');const gr=g.createRadialGradient(16,16,1,16,16,16);gr.addColorStop(0,'#ffffff');gr.addColorStop(.35,'#8dffa8');gr.addColorStop(1,'rgba(60,255,120,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);g.fillStyle='#1a8a3a';g.fillRect(14,8,4,16);g.fillRect(8,14,16,4);return new THREE.CanvasTexture(c)})();
function breakProp(q,dx,dz){q.alive=false;q.mesh.visible=false;q.t=22;const K=PROP_KIND[q.kind];shake(.08);
  for(let i=0;i<10;i++){const s=.08+R()*.14,m=new THREE.Mesh(new THREE.BoxGeometry(s,s*.6,s*1.2),new THREE.MeshStandardMaterial({color:K.col,roughness:.9}));m.position.set(q.x+(R()-.5)*.4,q.y+R()*q.h,q.z+(R()-.5)*.4);m.castShadow=true;scene.add(m);
    DEBRIS.push({m,v:new THREE.Vector3((R()-.5)*4+dx*3,2.5+R()*3.5,(R()-.5)*4+dz*3),w:(R()-.5)*14,t:0})}
  for(let i=0;i<8;i++)spark(q.x+(R()-.5)*.5,q.y+R()*q.h,q.z+(R()-.5)*.5,0xffe2b0,.5);
  if(q.kind==='cofre'){for(let i=0;i<8;i++)spark(q.x+(R()-.5)*.6,q.y+.4+R()*.8,q.z+(R()-.5)*.6,0xffd27a,.6);for(let i=0;i<2;i++)dropLoot(q.x+(i?.45:-.45),q.z+(R()-.5)*.4,lootRoll(true))}
  else if(q.kind==='olla')dropLoot(q.x,q.z,lootRoll(false));
  else if(R()<(q.kind==='estatua'?.8:.35))dropLoot(q.x,q.z,q.kind==='estatua'?'hp':lootRoll(false))}
// golpe crítico: que se note
function critFx(a,o,dx,dz,A){const x=o.x-dx*.2,z=o.z-dz*.2,y=o.y+1.4;floatTxt(o,'¡CRÍTICO! ✦',0xffd23a,1.15);hitStop=Math.max(hitStop||0,.15);shake(.22);
  shockwave(o.x,o.y+.05,o.z,0xffd23a,2.6);for(let i=0;i<22;i++){const an=R()*6.28,r=R()*.5;spark(x+Math.cos(an)*r,y+(R()-.5)*1.2,z+Math.sin(an)*r,i%3?0xffe07a:0xffffff,.75)}
  aura(o,0xffd23a,.9);o.tint=.25;const f=document.getElementById('critFlash');if(f){f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}}
// ---------- premios: vida, SP, comida (bonus de stats al azar) y veneno (sólo le sirve al asesino) ----------
const LOOT={hp:{em:'❤️',n:'Vida'},sp:{em:'🔷',n:'SP'},food:{em:'🍗',n:'Comida'},poison:{em:'🧪',n:'Veneno'}};
const FOODS=[{em:'🍗',n:'Carne asada',d:'+15% de daño',f:p=>setPB(p,'dmg',1.15,20),k:'dmg'},{em:'🍞',n:'Pan de la abuela',d:'-12% de daño recibido',f:p=>setPB(p,'take',.88,20),k:'take'},
  {em:'🍎',n:'Manzana',d:'+12% de velocidad',f:p=>setPB(p,'spd',1.12,20),k:'spd'},{em:'🧀',n:'Queso',d:'Resistencia y guardia llenas',f:p=>{p.sta=staMax(p);p.grd=grdMax(p)},k:'sta'},
  {em:'🍯',n:'Miel',d:'Te cura poco a poco',f:p=>{p.hotT=8;p.hotV=2.5*(p.C.mods.heal||1)},k:'hot'},{em:'🌶',n:'Chile',d:'+20% de poder de habilidades',f:p=>setPB(p,'pwr',1.2,20),k:'pwr'}];
const lootRoll=big=>{const r=R();return big?(r<.3?'hp':r<.52?'sp':r<.8?'food':'poison'):(r<.38?'hp':r<.62?'sp':r<.84?'food':'poison')};
const lootTex={};function lootT(k){if(lootTex[k])return lootTex[k];const c=makeCanvas(64,64),g=c.getContext('2d');const col={hp:'rgba(255,90,110,',sp:'rgba(90,170,255,',food:'rgba(255,200,90,',poison:'rgba(110,255,90,'}[k];
  const gr=g.createRadialGradient(32,32,4,32,32,31);gr.addColorStop(0,col+'.75)');gr.addColorStop(1,col+'0)');g.fillStyle=gr;g.fillRect(0,0,64,64);g.font='34px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(LOOT[k].em,32,35);
  return lootTex[k]=new THREE.CanvasTexture(c)}
function dropLoot(x,z,type){const y=groundAt(x,z)??0,s=new THREE.Sprite(new THREE.SpriteMaterial({map:lootT(type),transparent:true,depthWrite:false}));s.scale.set(.6,.6,1);s.position.set(x,y+.45,z);scene.add(s);ORBS.push({s,x,y,z,t:0,v:12,type})}
function pickLoot(p,o){const t=o.type||'hp';
  if(t==='hp'){p.pct=Math.max(0,p.pct-o.v*p.C.mods.heal);p.spv=Math.min(SP_MAX,(p.spv??0)+10);floatTxt(p,'❤️ +vida',0x6dff8e,.8);aura(p,0x6dff8e,.6)}
  else if(t==='sp'){p.spv=Math.min(SP_MAX,(p.spv??0)+40);floatTxt(p,'🔷 +40 SP',0x5ab0ff,.8);aura(p,0x5ab0ff,.6)}
  else if(t==='food'){const F=FOODS[(R()*FOODS.length)|0];F.f(p);(p.fxOn||(p.fxOn={}))['food_'+F.k]={em:F.em,t:20};floatTxt(p,F.em+' '+F.n+': '+F.d,0xffd27a,.8);aura(p,0xffd27a,.7)}
  else if(t==='poison'){if(p.ch.cls==='asesino'){p.poisonT=15;(p.fxOn||(p.fxOn={})).poison={em:'🧪',t:15};floatTxt(p,'🧪 Dagas envenenadas',0x7dff5a,.9);aura(p,0x7dff5a,.9)}
    else{const S=p.st||(p.st={});S.poison=6;floatTxt(p,'☠ ¡Envenenado!',0x7dff5a,.9);for(let i=0;i<10;i++)spark(p.x+(R()-.5)*.6,p.y+R()*2,p.z+(R()-.5)*.6,0x7dff5a,.4)}}}
function damageProps(x,z,r,dmg,dx,dz,front){const L=MAP&&MAP.props;if(!L)return false;let any=false;
  for(const q of L){if(!q.alive)continue;const ex=q.x-x,ez=q.z-z,d=Math.hypot(ex,ez);if(d>r+q.r)continue;if(front&&d>.2&&(ex*dx+ez*dz)/d<.2)continue;
    any=true;q.hp-=dmg;q.shakeT=.2;spark(q.x-ex/(d||1)*q.r,q.y+Math.min(1.1,q.h*.6),q.z-ez/(d||1)*q.r,0xffe2b0,.5);if(q.hp<=0)breakProp(q,dx,dz)}return any}
function propCollide(p){const L=MAP&&MAP.props;if(!L)return;for(const q of L){if(!q.alive||p.y>q.y+q.h-.1)continue;const ex=p.x-q.x,ez=p.z-q.z,d=Math.hypot(ex,ez),m=q.r+.3;if(d<m&&d>1e-4){p.x=q.x+ex/d*m;p.z=q.z+ez/d*m;
    if((p.vx*ex+p.vz*ez)<-3*d){damageProps(q.x,q.z,.01,Math.hypot(p.vx,p.vz)*1.5,-ex/d,-ez/d);}p.vx*=.5;p.vz*=.5}}}
function propsReset(){const L=MAP&&MAP.props;if(L)for(const q of L){q.alive=true;q.hp=q.max;q.mesh.visible=true;q.mesh.scale.setScalar(1);q.grow=null}
  for(const d of DEBRIS)scene.remove(d.m);DEBRIS.length=0;for(const o of ORBS)scene.remove(o.s);ORBS.length=0}
// buffs de soporte (para cualquier personaje): escudo, celeridad, fuerza, purificar, vampirismo, canto de guerra y espinas
function supportActive(p,S){
  if(S.act==='shield'){p.shieldHP=S.v;p.shieldT=S.dur;aura(p,S.col,1.2);floatTxt(p,S.n,S.col);return true}
  if(S.act==='haste'){setPB(p,'spd',1.3,S.dur);setPB(p,'cdm',.75,S.dur);aura(p,S.col,1);floatTxt(p,S.n,S.col);return true}
  if(S.act==='might'){setPB(p,'dmg',1.3,S.dur);setPB(p,'kbm',1.3,S.dur);aura(p,S.col,1.2);floatTxt(p,S.n,S.col);return true}
  if(S.act==='cleanse'){p.stun=0;p.armorT=Math.max(p.armorT||0,3);p.pct=Math.max(0,p.pct-8*p.C.mods.heal);aura(p,S.col,1.2);floatTxt(p,S.n,S.col);return true}
  if(S.act==='vamp'){setPB(p,'steal',.2,S.dur);aura(p,S.col,1);floatTxt(p,S.n,S.col);return true}
  if(S.act==='warsong'){setPB(p,'dmg',1.15,S.dur);setPB(p,'take',.85,S.dur);setPB(p,'spr',8,S.dur);aura(p,S.col,1.4);shockwave(p.x,p.y,p.z,S.col,3.4);floatTxt(p,S.n,S.col);return true}
  if(S.act==='thorns'){setPB(p,'thorns',.3,S.dur);aura(p,S.col,1);floatTxt(p,S.n,S.col);return true}
  return false}
function supportPassiveTick(p,dt){for(const P of pasList(p)){
  if(P.k==='pulseHeal'){p.pulseT=(p.pulseT||0)+dt;if(p.pulseT>=P.every){p.pulseT=0;if(p.pct>0){p.pct=Math.max(0,p.pct-P.v*p.C.mods.heal);pasFire(p,P)}}}
  else if(P.k==='lowShield'&&!p.lowShieldUsed&&p.pct>=maxHP(p)*.5){p.lowShieldUsed=true;p.shieldHP=P.v;p.shieldT=8;pasFire(p,P)}}
  if(p.shieldT>0){p.shieldT-=dt;if(p.shieldT<=0)p.shieldHP=0;else if(R()<.25)spark(p.x+(R()-.5)*.9,p.y+R()*2.1,p.z+(R()-.5)*.9,0x9fe8ff,.3)}}

// ---------- duelo: resistencia, guardia con barra, agarre y lanzamiento, rendirse ----------
const BLUNT_W={punos:1,martillo:1,baston:1,escopeta:1};
const staMax=p=>(p.C&&p.C.staMax)||100,grdMax=p=>(p.C&&p.C.grdMax)||100;
// daño: los golpes contundentes gastan resistencia; los cortes, la sangre y la magia gastan vida
function applyDmg(a,o,A){pracDmg(a,o,A.dmg);const el=A.elem||(a&&a.C&&a.C.elem);const blunt=A.blunt||(!A.elem&&a&&a.ch&&BLUNT_W[a.ch.weapon])||el==='aturdir';
  if(blunt){o.sta=(o.sta??staMax(o))-A.dmg*.75;o.pct+=A.dmg*.4}else{o.pct+=A.dmg;o.sta=(o.sta??staMax(o))-A.dmg*.2}
  o.hpFlash=.25}
// la guardia absorbe daño hasta su barra; si el golpe la sobrepasa, se rompe y entra el resto
function guardBreak(o,A){const blk=o.C.mods.block||0,gd=A.dmg*(1.1-blk*.6);o.grdCd=1.1;
  if((o.grd??grdMax(o))>=gd){o.grd=(o.grd??grdMax(o))-gd;return false}
  const rest=(gd-(o.grd||0))/(gd||1);o.grd=0;o.grdBroken=2.6;o.def=false;A.dmg*=Math.max(.25,rest);o.stun=Math.max(o.stun,.65);
  floatTxt(o,'¡GUARDIA ROTA!',0x9fd8ff,.8);shockwave(o.x,o.y+.05,o.z,0x9fd8ff,2.2);for(let i=0;i<10;i++)spark(o.x+(R()-.5)*.7,o.y+1+R()*.8,o.z+(R()-.5)*.7,0xcfe8ff,.6);shake(.15);hitStop=.12;return true}
function duelTick(p,dt){const sm=staMax(p),gm=grdMax(p),hf=Math.max(0,1-p.pct/maxHP(p)),cap=sm*(.5+.5*hf);
  if(p.sta==null)p.sta=sm;if(p.grd==null)p.grd=gm;
  if(p.sta>cap)p.sta=Math.max(cap,p.sta-6*dt);else if((p.noHit||0)>1.2&&!(p.gST>0))p.sta=Math.min(cap,p.sta+(8+(p.C.vitT||0)*.4+(p.C.rx&&p.C.rx.spr||0)*.3)*(p.poseT>0?.5:1)*dt);
  if(p.gST>0){p.gST-=dt;p.grd=Math.max(0,p.grd-(p.gDrain||30)*dt);p.grdCd=1.0;if(p.grd<=0||p.gST<=0){p.gST=0;p.grdCd=1.1}}
  else{p.grdCd=(p.grdCd||0)-dt;if(p.grdCd<=0&&!(p.grdBroken>0))p.grd=Math.min(gm,p.grd+32*dt)}
  if(p.grdBroken>0)p.grdBroken-=dt;if(p.hpFlash>0)p.hpFlash-=dt;if(p.throwCd>0)p.throwCd-=dt}
const canGuard=p=>(p.grd??1)>=12&&!(p.grdBroken>0);
// guardia activa: se activa con un toque y dura según la barra; se puede atacar mientras dura (otro toque la quita)
function guardOn(p){const gm=grdMax(p),f=Math.max(0,Math.min(1,(p.grd??gm)/gm));p.gSTmax=p.gST=.8+2.4*f;p.gDrain=(p.grd??gm)/p.gST;p.defT=0;
  if(!p.remote)floatTxt(p,'🛡 guardia',0x9fd8ff,.5);shockwave(p.x,(p.y||0)+.05,p.z,0x9fd8ff,1.2)}
const KICK_DISC={taekwondo:1,kickboxing:1,muaythai:1,karate:1};
// reducción de la guardia: arranca en 90% y baja mientras dura; con escudo/bloqueo se suma
const guardRed=(o,facing)=>{const tf=Math.max(0,(o.gST||0)/(o.gSTmax||1));let r=.9*(.25+.75*tf)+(o.C.mods.block||0)*.4;r=Math.min(.95,r);return facing?r:r*.5};
// las defensas del que recibe se multiplican entre sí (habilidades, dopas, equipo, guardia) y así se acerca a la defensa perfecta
const defOf=o=>{let f=o.C.mods.take*pbv(o,'take')*(lowOn(o)?.8:1)*(o.armorT>0?.8:1);const Bo=buffOf(o);if(Bo&&Bo.take)f*=Bo.take;return f};
// separación: los cuerpos no se encimam
// los cuerpos chocan: no se pueden encimar y, de cerca, se quedan uno frente al otro
function bodySep(p){const o=oppOf(p);if(!o||o.dead||p.dead||o.grabbed||p.grabbed||p.burT>0||o.burT>0)return;const dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz),mn=.8;
  if(Math.abs(o.y-p.y)>1.4)return;const nx=d>1e-4?dx/d:p.dir.x,nz=d>1e-4?dz/d:p.dir.z;
  // sin empujones: el que se mete al espacio del otro se detiene ahí; el otro se queda en su lugar
  if(d<mn){const push=mn-d;if(!edgeBlocked(p,p.x-nx*push,p.z-nz*push)){p.x-=nx*push;p.z-=nz*push}const vn=(p.vx||0)*nx+(p.vz||0)*nz;if(vn>0){p.vx-=nx*vn;p.vz-=nz*vn}}
  if(d<1.6&&!(p.spinT>0)&&!(p.atk&&p.atk.s==='backK'||p.atk&&p.atk.s==='dgSpin')){p.dir={x:nx,z:nz};if(!o.remote&&!(o.atk&&(o.atk.s==='backK'||o.atk.s==='dgSpin')))o.dir={x:-nx,z:-nz}}}
// agarre: si están muy pegados, el que pega agarra al rival, lo pasa por detrás y lo avienta
function tryThrow(p){const o=oppOf(p);if(!o||o.dead||o.inv>0||o.grabbed||(p.throwCd||0)>0||!p.ground||!o.ground||p.C.atk.ranged)return false;
  const dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz);if(d>.82||Math.abs(o.y-p.y)>.6)return false;
  if(o.def&&canGuard(o)&&R()<.35){floatTxt(o,'se suelta',0xffffff,.6);p.throwCd=1.2;return false}
  p.throwT=0;p.throwO=o;p.throwCd=2.6;p.dir={x:dx/(d||1),z:dz/(d||1)};o.grabbed=p;o.def=false;o.poseT=0;o.stun=Math.max(o.stun,.6);
  p.atk={w:'grab',s:'grab',n:0};p.poseT=.5;p.cd=.6;floatTxt(p,'¡agarre!',0xffd27a,.6);return true}
function throwTick(p,dt){const o=p.throwO;if(!o||p.throwT==null)return;p.throwT+=dt;const T=.42,k=Math.min(1,p.throwT/T),ang=Math.PI*k;
  const fx=p.dir.x,fz=p.dir.z,sx=-fz,sz=fx;const r=.75;
  o.x=p.x+fx*Math.cos(ang)*r+sx*Math.sin(ang)*.45;o.z=p.z+fz*Math.cos(ang)*r+sz*Math.sin(ang)*.45;o.y=p.y+Math.sin(ang)*1.05;o.vx=o.vz=o.vy=0;o.dir={x:-Math.cos(ang)*fx,z:-Math.cos(ang)*fz};
  if(k>=1){o.grabbed=null;p.throwT=null;p.throwO=null;p.dir={x:-fx,z:-fz};p.atk={w:'grab',s:'throw',n:2,fin:1};p.poseT=.3;
    hit(p,o,-fx,-fz,{dmg:7*p.C.atk.dmg/8.5,kb:0,normal:1,blunt:1,stun:.75});
    o.vx=-fx*8.5/Math.max(.7,o.C.weight);o.vz=-fz*8.5/Math.max(.7,o.C.weight);o.vy=3.4;o.ground=false;o.jumpFree=false;
    shockwave(o.x,(groundAt(o.x,o.z)??o.y)+.05,o.z,0xffd27a,2.4);shake(.18);hitStop=.1}}
// rendirse: una vez empezada la pelea sólo se acaba ganando, rindiéndose o si alguien se desconecta
function askSurrender(){showModal('¿Rendirte?','<p>La pelea ya empezó: sólo termina si alguien gana, se rinde o se desconecta.</p><div class="row"><button id="mSur" class="on">Me rindo</button><button id="mStay">Seguir peleando</button></div>');
  const m=document.getElementById('modal');m.querySelector('#mStay').onclick=()=>m.classList.remove('show');
  m.querySelector('#mSur').onclick=()=>{m.classList.remove('show');const me=game.online?localP():players[0],o=players.find(q=>q!==me);if(game.practice){openMenu('main');return}if(game.waves){waveOver();return}if(game.online)netSend({t:'surrender'});if(game.state==='play'&&o)endGame(o)}}

function newSpecial(p,id,k){const o=oppOf(p);
  if(id==='golpeSombra'){if(o&&!o.dead&&Math.hypot(o.x-p.x,o.z-p.z)<7){for(let i=0;i<12;i++)spark(p.x+(R()-.5),p.y+R()*2,p.z+(R()-.5),0x8a6aff,.5);
      const od=o.dir||{x:1,z:0};p.x=o.x-od.x*.95;p.z=o.z-od.z*.95;p.y=Math.max(p.y,o.y);p.dir={x:od.x,z:od.z};for(let i=0;i<12;i++)spark(p.x+(R()-.5),p.y+R()*2,p.z+(R()-.5),0xb46bff,.5)}
    p.atk={w:'hookW',s:'hook',n:2,sp:1,mul:2*k,kbm:.6,range:1.7};p.hitT=.12;return true}
  if(id==='rafaga'){p.atk={w:'jabW',s:'jab',n:1,sp:1};p.hitT=-1;p.vx=p.dir.x*7;p.vz=p.dir.z*7;
    for(let i=0;i<6;i++)setTimeout(()=>{if(game.state!=='play'&&game.state!=='menu')return;p.atk={w:i%2?'hookW':'jabW',s:i%2?'hook':'jab',n:1,sp:1};p.poseT=.16;spark(p.x+p.dir.x*.8,p.y+1.3,p.z+p.dir.z*.8,0xe8d8ff,.5);
      if(o&&!o.dead&&Math.hypot(o.x-p.x,o.z-p.z)<1.9&&Math.abs(o.y-p.y)<1.3){o.inv=Math.min(o.inv,0);hit(p,o,o.x-p.x||.01,o.z-p.z,{dmg:3.2*k,kb:i===5?1.1:.15})}},i*95);return true}
  if(id==='cargaEscudo'){p.atk={w:'shBashW',s:'shBash',n:2,sp:1,mul:1.2*k,kbm:1.4,range:1.7,stun:1};p.vx=p.dir.x*14;p.vz=p.dir.z*14;p.spDash=.25;p.dashCol=0xffc94a;p.armorT=Math.max(p.armorT||0,.4);return true}
  if(id==='tiroRapido'){p.atk={w:'gunW',s:'gunB',n:2,sp:1};p.hitT=-1;const a0=Math.atan2(p.dir.z,p.dir.x);
    for(let i=0;i<6;i++)setTimeout(()=>{if(game.state!=='play'&&game.state!=='menu')return;p.poseT=.12;gunShot(p,a0+(i-2.5)*.09,{dmg:4.5*k,kb:.25},i%2)},i*80);return true}
  if(id==='disparoPerforante'){p.atk={w:'lgW',s:'lgF',n:2,sp:1};p.hitT=-1;p.poseT=ATK_T+.15;setTimeout(()=>{if(game.state!=='play'&&game.state!=='menu')return;const a0=Math.atan2(p.dir.z,p.dir.x);muzzle(p,0);
      shoot(p,a0,T_bullet,[2.4,.32,1],34,.5*pbv(p,'hawkL'),{dmg:15*k*pbv(p,'hawk'),kb:1.6});shake(.08)},200);return true}
  return false}
function newPower(p,id,k){const o=oppOf(p);
  if(id==='danzaCuchillas'){p.atk={w:'spinW',s:'spin',n:1,sp:1};for(let i=0;i<4;i++)setTimeout(()=>{if(game.state!=='play'&&game.state!=='menu')return;p.atk={w:'spinW',s:'spin',n:1,sp:1};p.poseT=.25;
      for(let j=0;j<8;j++){const a=j/8*Math.PI*2+i;spark(p.x+Math.cos(a)*1.4,p.y+1.1,p.z+Math.sin(a)*1.4,0xd8c8ff,.5)}if(game.state==='play')ringHit(p,2,{dmg:4*k,kb:i===3?1.2:.2},0xb46bff)},i*160);return true}
  if(id==='terremoto'){p.atk={w:'hamW',s:'ham',n:1,sp:1};setTimeout(()=>{shockwave(p.x,p.y,p.z,0xc9a46a,6);for(let i=0;i<16;i++){const a=R()*Math.PI*2,r=R()*2.6;spark(p.x+Math.cos(a)*r,p.y+.2,p.z+Math.sin(a)*r,0xd8b47a,.7)}shake(.3);
      if(game.state==='play'&&o&&!o.dead&&Math.hypot(o.x-p.x,o.z-p.z)<3&&Math.abs(o.y-p.y)<1){hit(p,o,o.x-p.x||.01,o.z-p.z,{dmg:8*k,kb:1});o.stun=Math.max(o.stun,1.2)}},220);return true}
  if(id==='granada'){p.atk={w:'crossW',s:'cross',n:1,sp:1};const tx=o&&!o.dead?o.x:p.x+p.dir.x*4,tz=o&&!o.dead?o.z:p.z+p.dir.z*4,ty=o?o.y:p.y;
    const g=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),new THREE.MeshBasicMaterial({color:0x3a4a2a}));scene.add(g);const x0=p.x,z0=p.z,y0=p.y+1.5,t0=performance.now();
    const fly=()=>{const k2=Math.min(1,(performance.now()-t0)/650);g.position.set(x0+(tx-x0)*k2,y0+(ty+.2-y0)*k2+Math.sin(k2*Math.PI)*2,z0+(tz-z0)*k2);if(R()<.5)spark(g.position.x,g.position.y,g.position.z,0xffaa40,.25);
      if(k2<1)requestAnimationFrame(fly);else{scene.remove(g);shockwave(tx,ty,tz,0xff8a2a,4.5);for(let i=0;i<22;i++)spark(tx+(R()-.5)*1.6,ty+R()*1.8,tz+(R()-.5)*1.6,i%2?0xffd27a:0xff5a1a,.8);shake(.25);
        if(game.state==='play'&&o&&!o.dead&&Math.hypot(o.x-tx,o.z-tz)<2.1)hit(p,o,o.x-tx||.01,o.z-tz,{dmg:13*k,kb:1.35})}};fly();return true}
  if(id==='tormenta'){p.atk={w:'hadoW',s:'hado',n:1,sp:1};for(let i=0;i<3;i++)setTimeout(()=>{if(game.state!=='play'&&game.state!=='menu')return;const tx=(o&&!o.dead?o.x:p.x+p.dir.x*3)+(i?(R()-.5)*2:0),tz=(o&&!o.dead?o.z:p.z+p.dir.z*3)+(i?(R()-.5)*2:0),ty=o?o.y:p.y;
      for(let j=0;j<10;j++)spark(tx+(R()-.5)*.3,ty+j*.5,tz+(R()-.5)*.3,j%2?0x9fd8ff:0xffffff,.6);shockwave(tx,ty,tz,0x5aa8ff,2.4);shake(.12);
      if(game.state==='play'&&o&&!o.dead&&Math.hypot(o.x-tx,o.z-tz)<1.4)hit(p,o,o.x-p.x||.01,o.z-p.z,{dmg:8*k,kb:.8})},i*260);return true}
  return false}
function newActive(p,S){
  if(S.act==='stalk'){p.vanT=S.dur;p.critNext=true;setPB(p,'spd',1.3,S.dur);for(let i=0;i<14;i++)spark(p.x+(R()-.5)*.8,p.y+R()*2,p.z+(R()-.5)*.8,S.col,.45);floatTxt(p,S.n,S.col);return true}
  if(S.act==='taunt'){setPB(p,'take',.6,S.dur);p.armorT=Math.max(p.armorT||0,2);aura(p,S.col,1.2);floatTxt(p,S.n,S.col);const o=oppOf(p);if(o&&!o.dead&&o.cpu)o.tauntBy=p;return true}
  if(S.act==='fortress'){p.armorT=S.dur;setPB(p,'take',.5,S.dur);p.hotT=S.dur;p.hotV=3*p.C.mods.heal;aura(p,S.col,1.6);shockwave(p.x,p.y,p.z,S.col,3);floatTxt(p,S.n,S.col);return true}
  if(S.act==='roll'){const lm=p.lastIn,{fx,fz,rx,rz}=camAxes();let mx=lm?rx*lm.sx+fx*lm.sy:0,mz=lm?rz*lm.sx+fz*lm.sy:0;const L=Math.hypot(mx,mz);if(L<.2){mx=-p.dir.x;mz=-p.dir.z}else{mx/=L;mz/=L}
    p.vx=mx*12;p.vz=mz*12;p.inv=Math.max(p.inv,S.dur);p.atk={w:'crouch',s:'crouch',n:0,sp:1};p.poseT=S.dur;for(let i=0;i<8;i++)spark(p.x+(R()-.5)*.6,p.y+.2,p.z+(R()-.5)*.6,0xd8c8a0,.4);return true}
  if(S.act==='hawk'){setPB(p,'hawk',1.35,S.dur);setPB(p,'hawkL',1.3,S.dur);aura(p,S.col,1);floatTxt(p,S.n,S.col);return true}
  if(S.act==='wind'){p.pct=Math.max(0,p.pct-18*p.C.mods.heal);p.spv=Math.min(SP_MAX,(p.spv||0)+60);aura(p,S.col,1.2);floatTxt(p,S.n,S.col);return true}
  return false}

const gK=(u,f)=>Math.max(0,Math.min(1,(f-1.3)/.6))*Math.max(0,Math.min(1,(u+.2)/.5))*Math.max(0,Math.min(1,(2.6-u)/.5));
// las dagas van en espejo: el filo y la punta hacia afuera de cada mano, los mangos hacia adentro
function bladeApply(M,P){if(M.wpn)for(const w of M.wpn){w.g.rotation.z=w.rz+((w.n?P.wbN:P.wbF)||0);if(w.mir)w.g.rotation.y=-2*(((w.n?P.wrN:P.wrF)||0)+1.57*(w.n?gK(P.aNu,P.aNf):gK(P.aFu,P.aFf)))}}
function weaponModel(M,w){const hf=M.arm.f.hand,hn=M.arm.n.hand;
  const gr=WGRIP[w],rz=gr==='spear'||gr==='staff2'||gr==='gun2'||gr==='gunL'?Math.PI:-Math.PI/2;
  M.wpn=[];const mk=(hand,build)=>{const g=new THREE.Group();hand.add(g);g.position.set(-1,0,0);build(g);g.rotation.set(0,0,rz);M.wpn.push({g,rz,n:hand===hn});return g};
  const dagger=g=>{piece(new THREE.CylinderGeometry(1.4,1.4,9,8),LEATHER,g,[0,0,0]);piece(DOJO.rbGeo(2,2,9,.5),0x9ea4ac,g,[0,5,0],null,null,.6,{metal:1});
    piece(DOJO.rbGeo(1,20,3.4,.4),BLADE,g,[0,15.5,0],null,null,.6,{metal:1});piece(new THREE.ConeGeometry(1.9,6,4),BLADE,g,[0,28,0],[0,Math.PI/4,0],[.45,1,1],.6,{metal:1})};
  const sword=(g,len)=>{piece(new THREE.CylinderGeometry(1.5,1.5,11,8),LEATHER,g,[0,0,0]);piece(DOJO.rbGeo(2.4,2.4,13,.6),GOLD,g,[0,6.5,0],null,null,.6,{metal:1});
    piece(DOJO.rbGeo(1.2,len,4.2,.5),BLADE,g,[0,7+len/2,0],null,null,.6,{metal:1});piece(new THREE.ConeGeometry(2.4,7,4),BLADE,g,[0,10.5+len,0],[0,Math.PI/4,0],[.4,1,1],.6,{metal:1})};
  const shield=()=>{const fo=M.arm.n.fo,g=new THREE.Group();fo.add(g);(M.wx||(M.wx=[])).push(g);g.position.set(0,-18,6);piece(new THREE.CylinderGeometry(15,15,2.5,22),0x3a5a9a,g,[0,0,0],[Math.PI/2,0,0],null,1.2,{metal:1});
    piece(new THREE.TorusGeometry(15,1.4,6,24),GOLD,g,[0,0,1.3],null,null,.6,{metal:1});piece(new THREE.SphereGeometry(3.5,10,8),GOLD,g,[0,0,1.6],null,[1,1,.6],.6,{metal:1})};
  const pistol=g=>{piece(new THREE.CylinderGeometry(1.3,1.3,15,8),0x2a2a30,g,[0,9,0],null,null,.6,{metal:1});piece(new THREE.CylinderGeometry(2.6,2.6,4.5,8),0x4a4a54,g,[0,3,0],null,null,.6,{metal:1});
    piece(DOJO.rbGeo(4,9,3,1),0x6a4426,g,[3.5,-1,0],[0,0,-.4]);piece(DOJO.rbGeo(1.2,2.6,1.2,.3),0xc9a23a,g,[0,16,0],null,null,0,{metal:1})};
  const longGun=(g,sh)=>{piece(new THREE.CylinderGeometry(sh?1.9:1.4,sh?1.9:1.4,sh?34:48,8),0x2a2a30,g,[0,sh?20:26,0],null,null,.6,{metal:1});if(sh)piece(new THREE.CylinderGeometry(1.6,1.6,26,8),0x3a3a40,g,[2.6,16,0],null,null,.5,{metal:1});
    piece(DOJO.rbGeo(5,26,4,1.5),0x6a4426,g,[0,-8,0]);piece(DOJO.rbGeo(5,10,4,1.5),0x5a3a1e,g,[4,-20,0],[0,0,-.5]);if(!sh)piece(new THREE.CylinderGeometry(1.8,1.8,12,8),0x1a1a1e,g,[3.6,30,0],null,null,.5,{metal:1})};
  if(w==='revolveres'){mk(hf,pistol);mk(hn,pistol)}
  else if(w==='escopeta')mk(hf,g=>longGun(g,1));
  else if(w==='rifle')mk(hf,g=>longGun(g,0));
  else if(w==='dagas'){mk(hf,dagger);mk(hn,dagger);M.wpn[1].mir=1}
  else if(w==='espadaEscudo'){mk(hf,g=>sword(g,36));shield()}
  else if(w==='espadaLarga')mk(hf,g=>sword(g,46));
  else if(w==='baston')mk(hf,g=>{piece(new THREE.CylinderGeometry(1.5,1.5,86,8),WOOD,g,[0,8,0]);piece(new THREE.TorusGeometry(2.2,.8,6,12),GOLD,g,[0,48,0],[Math.PI/2,0,0],null,.4,{metal:1})});
  else if(w==='baculo'||w==='baculoArcano'){const arc=w==='baculoArcano';mk(hf,g=>{piece(new THREE.CylinderGeometry(1.5,1.5,84,8),arc?0x2a1e3a:WOOD,g,[0,8,0]);
    piece(new THREE.SphereGeometry(arc?4.5:3.4,12,10),arc?0xd8a8ff:0x9fe8ff,g,[0,53,0],null,null,.8,{emis:arc?0x8a3aff:0x3a8aff});piece(new THREE.TorusGeometry(arc?6:4.6,.8,6,16),GOLD,g,[0,53,0],[0,Math.PI/2,0],null,.4,{metal:1})})}
  else if(w==='arco'||w==='arcoElfico'){const elf=w==='arcoElfico';mk(hf,g=>bowGeo(g,elf?0xe0d0a0:0x6a4426,elf))}
  else if(w==='cetro')mk(hf,g=>{piece(new THREE.CylinderGeometry(1.4,1.4,40,8),GOLD,g,[0,8,0],null,null,.8,{metal:1});piece(new THREE.OctahedronGeometry(4.2),0xfff2b0,g,[0,32,0],null,null,.6,{emis:0xffb840});piece(new THREE.TorusGeometry(5.5,.8,6,16),GOLD,g,[0,32,0],[0,Math.PI/2,0],null,.4,{metal:1})});
  else if(w==='lanza')mk(hf,g=>{piece(new THREE.CylinderGeometry(1.3,1.3,104,8),WOOD,g,[0,22,0]);piece(new THREE.ConeGeometry(3.2,14,4),BLADE,g,[0,80,0],[0,Math.PI/4,0],[.5,1,1],.6,{metal:1});piece(new THREE.TorusGeometry(2,.6,6,12),GOLD,g,[0,72,0],[Math.PI/2,0,0],null,.4,{metal:1})});
  else if(w==='hacha')mk(hf,g=>{piece(new THREE.CylinderGeometry(1.5,1.5,40,8),WOOD,g,[0,10,0]);piece(DOJO.rbGeo(2,14,16,1),0x9ea4ac,g,[0,26,-7],null,null,.6,{metal:1});piece(new THREE.CylinderGeometry(8,8,2,16,1,false,Math.PI,Math.PI),BLADE,g,[0,26,-14],[Math.PI/2,0,Math.PI/2],[1,1,.9],.6,{metal:1})});
  else if(w==='hachaDoble')mk(hf,g=>{piece(new THREE.CylinderGeometry(1.7,1.7,70,8),WOOD,g,[0,18,0]);for(const sg of [1,-1]){piece(DOJO.rbGeo(2.4,16,12,1),0x8a9098,g,[0,46,-6*sg],null,null,.6,{metal:1});piece(new THREE.CylinderGeometry(11,11,2.2,18,1,false,Math.PI,Math.PI),BLADE,g,[0,46,-12*sg],[Math.PI/2,0,sg>0?Math.PI/2:-Math.PI/2],null,.6,{metal:1})}piece(new THREE.ConeGeometry(2,8,4),BLADE,g,[0,57,0],null,null,.5,{metal:1})});
  else if(w==='lanzaEscudo'){mk(hf,g=>{piece(new THREE.CylinderGeometry(1.2,1.2,86,8),WOOD,g,[0,14,0]);piece(new THREE.ConeGeometry(3,13,4),BLADE,g,[0,63,0],[0,Math.PI/4,0],[.5,1,1],.6,{metal:1});piece(new THREE.TorusGeometry(1.9,.6,6,12),GOLD,g,[0,55,0],[Math.PI/2,0,0],null,.4,{metal:1})});shield()}
  else if(w==='pistolasDobles'){const ap=g=>{piece(DOJO.rbGeo(2.6,13,3.4,.6),0x1e1e24,g,[0,9,0],null,null,.6,{metal:1});piece(DOJO.rbGeo(2.8,8,2.6,.8),0x2a2a30,g,[2.6,0,0],[0,0,-.3]);piece(DOJO.rbGeo(2.8,1,3.6,.3),0xc8ccd6,g,[0,15.5,0],null,null,.6,{metal:1})};mk(hf,ap);mk(hn,ap)}
  else if(w==='francotirador')mk(hf,g=>{longGun(g,0);piece(new THREE.CylinderGeometry(1.1,1.1,22,8),0x1a1a1e,g,[0,58,0],null,null,.6,{metal:1});piece(new THREE.CylinderGeometry(2.2,2.2,14,10),0x2a2a30,g,[-4.2,22,0],null,null,.6,{metal:1});piece(new THREE.CylinderGeometry(2.6,2.6,1,10),0x7fd0ff,g,[-4.2,29.6,0],null,null,.2,{emis:0x2a6aaa})});
  else if(w==='gatling'||w==='minigun'){const big=w==='minigun';mk(hf,g=>{const sp=new THREE.Group();sp.position.set(0,30,0);g.add(sp);g.userData.spin=sp;const n=6,rr=big?3.4:2.8,L=big?44:38;
    for(let i=0;i<n;i++){const a=i/n*6.283;piece(new THREE.CylinderGeometry(.9,.9,L,6),0x2a2a30,sp,[Math.cos(a)*rr,0,Math.sin(a)*rr],null,null,.6,{metal:1})}piece(new THREE.CylinderGeometry(rr+1.6,rr+1.6,3,12),0x55555e,sp,[0,L/2-6,0],null,null,.6,{metal:1});piece(new THREE.CylinderGeometry(rr+1.6,rr+1.6,3,12),0x55555e,sp,[0,-L/2+8,0],null,null,.6,{metal:1});
    piece(DOJO.rbGeo(big?11:9,16,big?11:9,2),big?0x3a3e2a:0x4a4a54,g,[0,4,0],null,null,.6,{metal:1});piece(DOJO.rbGeo(3,10,3,1),0x2a1e14,g,[0,-8,4],[.5,0,0]);if(big)piece(DOJO.rbGeo(8,9,6,1),0x4a5030,g,[7,2,0],null,null,.4,{metal:1})})}
  else if(w==='katares'){const kt=g=>{piece(DOJO.rbGeo(5,2,2,.5),LEATHER,g,[0,0,0]);for(const sx of [-2.6,2.6])piece(DOJO.rbGeo(1,8,1.6,.3),0x9ea4ac,g,[sx,3,0],null,null,.6,{metal:1});piece(new THREE.ConeGeometry(3,20,4),BLADE,g,[0,16,0],[0,Math.PI/4,0],[1,1,.25],.6,{metal:1})};mk(hf,kt);mk(hn,kt);M.wpn[1].mir=1}
  else if(w==='ninjato')mk(hf,g=>{piece(new THREE.CylinderGeometry(1.4,1.4,12,8),0x1a1a1e,g,[0,0,0]);piece(new THREE.BoxGeometry(6,1.2,6),0x2a2a30,g,[0,6.5,0],null,null,.6,{metal:1});piece(DOJO.rbGeo(1.1,32,3.6,.4),BLADE,g,[0,23,0],null,null,.6,{metal:1});piece(new THREE.ConeGeometry(1.9,5,4),BLADE,g,[0,41.5,0],[0,Math.PI/4,0],[.5,1,1],.6,{metal:1})});
  else if(w==='martillo')mk(hf,g=>{piece(new THREE.CylinderGeometry(1.6,1.6,48,8),WOOD,g,[0,14,0]);piece(DOJO.rbGeo(12,14,22,2.5),0x7a7e88,g,[0,40,0],null,null,1,{metal:1});piece(DOJO.rbGeo(13,3,23,1),GOLD,g,[0,40,0],null,null,.5,{metal:1})});
  else if(w==='guadana')mk(hf,g=>{piece(new THREE.CylinderGeometry(1.4,1.4,92,8),0x2a1e2e,g,[0,18,0]);piece(new THREE.TorusGeometry(18,1.6,4,20,Math.PI*.75),0xc8b8ff,g,[-16,62,0],[0,0,Math.PI*.15],[1,1,.35],.6,{metal:1,emis:0x4a2a8a})});
}
// humo del cigarro
const T_smoke=(()=>{const c=makeCanvas(32,32),g=c.getContext('2d');const gr=g.createRadialGradient(16,16,2,16,16,16);gr.addColorStop(0,'rgba(230,230,230,.8)');gr.addColorStop(1,'rgba(200,200,200,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})();
function smokeTick(dt){const v=new THREE.Vector3();for(let i=SMOKERS.length-1;i>=0;i--){const s=SMOKERS[i];if(!s.tip.parent||!isAttached(s.tip)){s.puffs.forEach(p=>scene.remove(p.sp));SMOKERS.splice(i,1);continue}
  s.t-=dt;if(s.t<=0&&s.tip.visible!==false){s.t=.25;s.tip.getWorldPosition(v);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:T_smoke,transparent:true,depthWrite:false}));sp.position.copy(v);sp.scale.set(.15,.15,1);scene.add(sp);s.puffs.push({sp,t:0})}
  for(let j=s.puffs.length-1;j>=0;j--){const p=s.puffs[j];p.t+=dt;p.sp.position.y+=dt*.5;p.sp.position.x+=Math.sin(p.t*3+j)*dt*.1;const k=p.t/1.6,sc=.15+k*.5;p.sp.scale.set(sc,sc,1);p.sp.material.opacity=.6*(1-k);if(k>=1){scene.remove(p.sp);s.puffs.splice(j,1)}}}}
function isAttached(o){while(o.parent)o=o.parent;return o===scene}

// ---------- efectos ----------
const fx=[];
function sparkTex(){const c=makeCanvas(32,32),g=c.getContext('2d');g.translate(16,16);for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillStyle=i%2?'#fff3c0':'#ffffff';g.beginPath();g.moveTo(0,-15+(i%2)*6);g.lineTo(2,0);g.lineTo(-2,0);g.fill()}
  const gr=g.createRadialGradient(0,0,0,0,0,8);gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(-8,-8,16,16);return new THREE.CanvasTexture(c)}
const T_spark=sparkTex();
function spark(x,y,z,col,size){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:T_spark,color:col,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true}));
  s.position.set(x,y,z);s.renderOrder=20;s.material.rotation=R()*6;scene.add(s);fx.push({s,t:0,life:.28,size})}
const T_ring=(()=>{const c=makeCanvas(64,64),g=c.getContext('2d');g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(32,32,26,0,7);g.stroke();return new THREE.CanvasTexture(c)})();
function shockwave(x,y,z,col,size=4){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:T_ring,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.set(x,y+.05,z);scene.add(m);fx.push({s:m,t:0,life:.45,size});for(let i=0;i<6;i++)spark(x+(R()-.5),y+.4+R(),z+(R()-.5),col,.7)}
let shakeA=0;function shake(a){shakeA=Math.max(shakeA,a)}
function stepFx(dt){for(let i=fx.length-1;i>=0;i--){const e=fx[i];e.t+=dt;const k=e.t/e.life;if(e.fall){e.s.position.y=e.fall.y0+(e.fall.y1-e.fall.y0)*Math.min(1,k);if(k>=1){scene.remove(e.s);fx.splice(i,1)}continue}const s=e.size*(.5+k*1.2);e.s.scale.set(s,s,1);e.s.material.opacity=1-k;if(k>=1){scene.remove(e.s);fx.splice(i,1)}}}
function labelTex(txt,col){const c=makeCanvas(160,28),g=c.getContext('2d');g.font='bold 17px Inter, sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=4;g.strokeStyle='#0a0d12';g.strokeText(txt,80,14);g.fillStyle=col;g.fillText(txt,80,14);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const PCOL=['#ff7a6b','#6bb6ff'];
const fKey=new THREE.DirectionalLight(0xfff0dc,.55);fKey.position.set(CENTER.x+10,18,CENTER.z+14);fKey.target.position.copy(CENTER);scene.add(fKey,fKey.target);
// remaster: luz de contorno desde atrás para separar a los peleadores del fondo
const rimL=new THREE.DirectionalLight(0x9fc4ff,.4);rimL.position.set(CENTER.x-12,10,CENTER.z-16);rimL.target.position.copy(CENTER);scene.add(rimL,rimL.target);

// remaster: textura de sombra de contacto (centro denso, orilla difusa)
const T_csh=(()=>{const c=makeCanvas(64,64),g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.35,'rgba(0,0,0,.78)');gr.addColorStop(.7,'rgba(0,0,0,.28)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const G_csh=new THREE.PlaneGeometry(1,1);G_csh.userData.shared=true;
const _fa=new THREE.Vector3(),_fb=new THREE.Vector3();
// ---------- jugadores ----------
let players=[],hudAcc=0;
const game={state:'menu',winner:null,matchSec:0,online:false};
function makePlayer(i,ch,cpu){
  const def=defFrom(ch),C=specFrom(ch);
  const M=DOJO.r3Build(def);dressModel(M,def);const wrap=new THREE.Group();wrap.add(M.root);M.root.visible=true;wrap.scale.setScalar(MSCALE);scene.add(wrap);
  M.root.traverse(o=>{if(o.isMesh&&o.material!==DOJO.R3.inkMat)o.castShadow=true});for(const m of M.mats)m.toneMapped=false;
  const sh=new THREE.Mesh(G_csh,new THREE.MeshBasicMaterial({color:0,map:T_csh,transparent:true,opacity:.5,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.renderOrder=1;scene.add(sh);
  // remaster: sombras de contacto suaves bajo cada pie
  const fsh=[0,1].map(()=>{const m=new THREE.Mesh(G_csh,new THREE.MeshBasicMaterial({color:0,map:T_csh,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=2;m.visible=false;scene.add(m);return m});
  const ring=new THREE.Mesh(new THREE.RingGeometry(LOCK_R-.06,LOCK_R,72),new THREE.MeshBasicMaterial({color:PCOL[i],transparent:true,opacity:.14,depthWrite:false}));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const lb=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex((cpu?'CPU · ':'P'+(i+1)+' · ')+C.name,PCOL[i]),transparent:true,depthTest:false}));lb.scale.set(1.9,.34,1);lb.renderOrder=10;scene.add(lb);
  const p={i,ch,cpu,C,def,M,wrap,sh,fsh,lb,ring,x:0,y:0,z:0,vx:0,vy:0,vz:0,ground:false,dir:{x:i?-1:1,z:0},yaw:i?Math.PI:0,
    poseT:0,cd:0,hitT:-1,spv:SP_MAX,pb:{},spCd:1,pwCd:2,dpCd:4,cuCd:6,buffT:0,buff:null,hotT:0,spDash:0,engaged:false,clk:0,held:{},mvx:0,mvz:0,
    stun:0,pct:0,stocks:3,def:false,inv:0,dead:false,jh:false,ah:false,tint:0,walk:0,cpuDef:0,combo:0,comboT:0,atk:null,taunt:0,navT:0,navP:null,
    f:{def,ground:true,x:0,y:0,facing:1,vx:0,vy:0,hp:def.health,st:100,stepT:0,downT:0}};
  respawn(p);return p}
function removePlayer(p){scene.remove(p.wrap,p.sh,p.lb,p.ring);if(p.fsh)scene.remove(...p.fsh);if(p.bar)scene.remove(p.bar.bg,p.bar.fg);if(p.icoS)scene.remove(p.icoS);if(p.eliteRing)scene.remove(p.eliteRing);p.M.root.traverse(o=>{if(o.isMesh&&o.geometry&&!o.geometry.userData.shared){}})}
function respawn(p){const s=SPAWN[p.i];p.x=s.x;p.z=s.z;p.y=(groundAt(s.x,s.z)??0)+3;p.vx=p.vz=p.vy=0;p.pct=0;p.inv=1.6;p.stun=0;p.poseT=0;p.hitT=-1;p.lowShieldUsed=false;p.shieldHP=0;p.jumpFree=false;p.sta=staMax(p);p.grd=grdMax(p);p.grdBroken=0;p.grabbed=null;p.throwT=null;p.gST=0}
function camAxes(){const fx_=-Math.cos(yaw),fz_=-Math.sin(yaw);return {fx:fx_,fz:fz_,rx:-fz_,rz:fx_}}

const CTRL=[{u:'KeyW',d:'KeyS',l:'KeyA',r:'KeyD',j:['Space'],a:['KeyF'],df:['KeyG'],sp:['KeyH','Digit1'],pw:['Digit2'],dp:['Digit3'],cu:['Digit4'],em:['KeyT'],k1:['Digit1','KeyH'],k2:['Digit2'],k3:['Digit3'],k4:['Digit4'],k5:['Digit5'],rot:['KeyX'],blt:['KeyB']},
            {u:'ArrowUp',d:'ArrowDown',l:'ArrowLeft',r:'ArrowRight',j:['Enter','NumpadEnter'],a:['KeyK','Period','Numpad1'],df:['KeyL','Slash','Numpad2'],sp:['KeyO','Digit7','Numpad7'],pw:['Digit8','Numpad8'],dp:['Digit9','Numpad9'],cu:['Digit0','Numpad0'],em:['KeyY'],k1:['Digit6','Numpad6','KeyO'],k2:['Digit7','Numpad7'],k3:['Digit8','Numpad8'],k4:['Digit9','Numpad9'],k5:['Digit0','Numpad0'],rot:['KeyU','NumpadAdd'],blt:['KeyI']}];
const any=a=>a.some(c=>keys[c]);
const NOIN={sx:0,sy:0,jump:false,atk:false,def:false,sp:false,pw:false,dp:false,cu:false,em:false,k1:false,k2:false,k3:false,k4:false,k5:false,rot:false,blt:false};
function readInput(p){
  if(game.state!=='play'||p.dead)return NOIN;
  if(p.remote)return remoteInput(p);
  if(p.dummy)return dummyInput(p,p.cpu?cpuInput(p):NOIN);
  if(p.cpu)return p.mob?mobInput(p,cpuInput(p)):cpuInput(p);
  const k=CTRL[game.online?0:p.i],T=(game.online||p.i===0)&&typeof TOUCH!=='undefined'?TOUCH:null;
  let sx=(keys[k.r]?1:0)-(keys[k.l]?1:0),sy=(keys[k.u]?1:0)-(keys[k.d]?1:0);if(T&&(T.sx||T.sy)){sx=T.sx;sy=T.sy}
  return {sx,sy,jump:any(k.j)||!!(T&&T.jump),atk:any(k.a)||!!(T&&T.atk),def:any(k.df)||!!(T&&T.def),
    sp:any(k.sp)||p.clk===1||!!(T&&T.sp),pw:any(k.pw)||p.clk===2||!!(T&&T.pw),dp:any(k.dp)||p.clk===3||!!(T&&T.dp),cu:any(k.cu)||p.clk===4||!!(T&&T.cu),em:any(k.em)||!!(T&&T.em),k1:any(k.k1)||p.kclk==='k1'||!!(T&&T.k1),k2:any(k.k2)||p.kclk==='k2'||!!(T&&T.k2),k3:any(k.k3)||p.kclk==='k3'||!!(T&&T.k3),k4:any(k.k4)||p.kclk==='k4'||!!(T&&T.k4),k5:any(k.k5)||p.kclk==='k5'||!!(T&&T.k5),rot:any(k.rot)||p.kclk==='rot'||!!(T&&T.rot),blt:any(k.blt||[])||p.kclk==='blt'||!!(T&&T.blt)};
}
function cpuInput(p){
  const o=oppOf(p);if(o&&(o.vanT>0||o.burT>0)){const w=game.matchSec*1.3+p.i;return {...NOIN,sx:Math.round(Math.sin(w)),sy:Math.round(Math.cos(w*.7))}}const {fx,fz,rx,rz}=camAxes();
  let dx=o.x-p.x,dz=o.z-p.z;const d=Math.hypot(dx,dz)||1;const rng=!!p.C.atk.ranged,want=rng?4.2:p.C.atk.range*.75;
  let mx=dx/d,mz=dz/d;
  if(MAP.nav&&d>1.6&&!o.dead){p.navT-=1/60;if(p.navT<=0){p.navT=.25;p.navP=navStep(p,o)}if(p.navP){const ex=p.navP.x-p.x,ez=p.navP.z-p.z,en=Math.hypot(ex,ez)||1;mx=ex/en;mz=ez/en}}
  if(o.dead||o.y<-2){mx=(CENTER.x-p.x);mz=(CENTER.z-p.z);const n=Math.hypot(mx,mz)||1;mx/=n;mz/=n}
  else if(rng&&d<2.4){mx=-mx;mz=-mz}else if(d<want){mx=mz=0}
  let hop=false;
  if((mx||mz)&&groundAt(p.x+mx*.9,p.z+mz*.9)===null){const far=groundAt(p.x+mx*2.2,p.z+mz*2.2);
    if(far!==null&&far<=p.y+1.2&&p.ground&&!o.dead)hop=true;   // salta el hueco (entre vagones, fosas)
    else{mx=(CENTER.x-p.x);mz=(CENTER.z-p.z);const n=Math.hypot(mx,mz)||1;mx/=n;mz/=n}}
  const inp={...NOIN,sx:Math.round((mx*rx+mz*rz)*1.4),sy:Math.round((mx*fx+mz*fz)*1.4)};if(hop)inp.jump=true;
  if((o.y>p.y+.7&&R()<.04)||(p.blocked&&R()<.2)||(p.y<-.6&&R()<.3))inp.jump=true;
  if(p.cpuDef>0){p.cpuDef-=1/60;inp.def=true;inp.sx=inp.sy=0}
  else if(o.poseT>0&&d<2.2&&R()<.05)p.cpuDef=.45;
  if(!o.dead&&o.inv<=0&&d<(rng?7:p.C.atk.range*1.05)&&Math.abs(o.y-p.y)<1.2&&p.cd<=0&&R()<(rng?.07:.12)){inp.atk=true;p.dir={x:dx/d,z:dz/d}}
  if(!o.dead&&o.inv<=0&&p.spCd<=0&&d<3.2&&Math.abs(o.y-p.y)<1&&R()<.02){inp.sp=true;p.dir={x:dx/d,z:dz/d}}
  if(!o.dead&&p.pwCd<=0&&d<4&&R()<.015)inp.pw=true;
  if(p.dpCd<=0&&d<LOCK_R&&R()<.006)inp.dp=true;
  if(p.cuCd<=0&&p.pct>85&&R()<.02)inp.cu=true;
  cpuSmart(p,o,d,inp);
  return inp;
}
function attackPose(p,G){const P=attackPose0(p,G);return p.def?guardOverlay(p,P):P}
// mientras ataca en guardia: la otra mano, el escudo, la segunda daga o la rodilla cubren
function guardOverlay(p,P){const a=p.atk;if(!a||a.air)return P;const gr=WGRIP[p.ch.weapon],S=DOJO.PZ[a.s]||{},B=DOJO.PZ.guard;P={...P};
  const uF=Math.abs((S.aFu??B.aFu)-B.aFu)+Math.abs((S.aFf??B.aFf)-B.aFf),uN=Math.abs((S.aNu??B.aNu)-B.aNu)+Math.abs((S.aNf??B.aNf)-B.aNf),leg=(S.lNt??0)>.6||(S.lFt??0)>1.1;
  if(gr==='sword1'||gr==='spear1'){const GB=GRIP_BLOCK.sword1;P.aNu=GB.aNu;P.aNf=GB.aNf;P.aNx=GB.aNx}
  else if(gr==='dagger'){if(uF>=uN){P.aNu=1.5;P.aNf=1.8;P.aNx=.55;P.wbN=-.6}else{P.aFu=1.5;P.aFf=1.8;P.aFx=.55;P.wbF=-.6}}
  else if(!gr){if(!leg){if(uF>=uN){P.aNu=1.05;P.aNf=2.6;P.aNx=.45}else{P.aFu=1.05;P.aFf=2.6;P.aFx=.45}if(KICK_DISC[p.ch.disc]){P.lFt=1.42;P.lFs=-2.25}}}
  return P}
function attackPose0(p,G){const a=p.atk,t=ATK_T-p.poseT,PZ=DOJO.PZ,mixP=DOJO.mixP,ease=DOJO.ease;
  {const GG=GRIP_GUARD[WGRIP[p.ch.weapon]];G={wbF:0,wbN:0,...G,...(GG||{})}}
  if(a.air)return mixP(G,PZ[a.air]||G,ease(Math.min(1,t/.08)));
  let W=DOJO.relP(p.f,PZ[a.w])||G,S=DOJO.relP(p.f,PZ[a.s])||G;const gr=WGRIP[p.ch.weapon];
  if(GRIP_COMBO[gr]&&!a.sp){W={...W};S={...S};for(const k of GRIP_KEYS){if(PZ[a.w]&&PZ[a.w][k]!=null)W[k]=PZ[a.w][k];if(PZ[a.s]&&PZ[a.s][k]!=null)S[k]=PZ[a.s][k]}}
  // cadena cinética: carga el peso, la cadera y las piernas arrancan primero, el brazo llega después, sigue de largo y regresa a la guardia
  const hv=BIO_HEAVY.test(a.s),tw=hv?.085:.06,ts=.06;
  if(t<tw){const u=ease(Math.max(0,t)/tw);return mixP(G,W,u)}
  if(t<tw+ts+.02){const u=Math.min(1,(t-tw)/ts),uL=1-Math.pow(1-Math.min(1,u*1.35),2),uA=Math.pow(u,1.5),os=Math.sin(Math.min(1,u)*Math.PI)*.0+(u>=1?Math.max(0,1-(t-tw-ts)/.02)*.1:0);const P={};
    for(const k in S){const s0=W[k]??S[k],s1=S[k];if(typeof s1!=='number'){P[k]=s1;continue}const q=LOWER(k)?uL:uA;P[k]=s0+(s1-s0)*(q+os)}return P}
  const r=(t-tw-ts-.02)/(ATK_T-tw-ts-.02),hold=hv?.18:.08;return mixP(S,G,ease(Math.max(0,Math.min(1,(r-hold)/(1-hold)))));}
const buffOf=p=>p.buffT>0&&p.buff?CAT.dp[p.buff]:null;

function stepPlayer(p,dt,t){
  if(game.state==='menu'){p.poseT-=dt;stateTick(p,dt);p.inv-=dt;p.x=MAP.preview.x;p.z=MAP.preview.z;p.y=groundAt(p.x,p.z)??0;p.ground=true;p.walk=0;const a=inCreate()?Math.atan2(cam.position.z-p.z,cam.position.x-p.x)+CREATE.yaw:t*.6;creatorTick();p.dir={x:Math.cos(a),z:Math.sin(a)};p.inv=0;drawPlayer(p,dt,t);p.ring.visible=false;p.lb.visible=false;return}
  p.lb.visible=true;
  const inp=readInput(p);p.lastIn=inp;const {fx,fz,rx,rz}=camAxes();
  if(p.grabbed){stateTick(p,dt);duelTick(p,dt);p.stun=Math.max(p.stun,.1);drawPlayer(p,dt,t);return}
  stateTick(p,dt);duelTick(p,dt);throwTick(p,dt);p.cd-=dt;p.poseT-=dt;p.inv-=dt;p.stun-=dt;p.tint-=dt;p.comboT-=dt;p.taunt-=dt;
  let mx=0,mz=0;const ctrl=p.stun<=0&&!p.dead&&!p.cast;
  if(ctrl){mx=rx*inp.sx+fx*inp.sy;mz=rz*inp.sx+fz*inp.sy;const l=Math.hypot(mx,mz);if(l>0){mx/=l;mz/=l}}
  p.mvx=mx;p.mvz=mz;
  // perímetro de enfrentamiento: dentro del círculo siempre se encaran; fuera, miran hacia donde caminan
  {const o=oppOf(p);const dx=o?o.x-p.x:0,dz=o?o.z-p.z:0,dd=Math.hypot(dx,dz);
   p.engaged=!!o&&!o.dead&&!p.dead&&dd<LOCK_R&&Math.abs(o.y-p.y)<2.5;
   if(p.engaged&&dd>.05&&p.poseT<=0&&p.stun<=0)p.dir={x:dx/dd,z:dz/dd};
   else if((mx||mz)&&p.poseT<=0)p.dir={x:mx,z:mz};}
  {const dn=!!inp.def&&ctrl&&!p.grabbed;if(dn&&!p.defH){if(p.gST>0){if(!p.cpu)p.gST=0}else if(canGuard(p))guardOn(p)}p.defH=dn}
  if(p.grabbed||p.dead||p.grdBroken>0)p.gST=0;p.def=p.gST>0;
  if(ctrl&&inp.atk&&(!p.ah||p.comboT>0)&&p.cd<=0&&!(p.burT>0)){p.emoteT=0;if(p.vanT>0)p.vanT=.01;startAttack(p)}
  p.ah=inp.atk;
  // barra de acciones rápidas
  {const B0=buffOf(p),cdt=dt*(B0&&B0.cdBoost||1);p.spCd-=cdt;p.pwCd-=cdt;p.dpCd-=dt;p.cuCd-=cdt;}p.buffT-=dt;
  const edge=k=>{const v=inp[k];const r=v&&!p.held[k];p.held[k]=v;return r};
  const nb=!(p.burT>0);
  if(p.C.kit&&!p.cpu)kitStep(p,inp,dt,ctrl,nb,edge);else{
  if(ctrl&&nb&&edge('sp')&&p.spCd<=0&&p.poseT<=0&&pay(p,'sp'))useSpecial(p);
  if(ctrl&&nb&&edge('pw')&&p.pwCd<=0&&pay(p,'pw'))usePower(p);
  if(ctrl&&edge('dp')&&p.dpCd<=0&&pay(p,'dp'))useDopa(p);
  if(ctrl&&edge('cu')&&p.cuCd<=0&&pay(p,'cu'))useCura(p);}
  if(ctrl&&edge('em')&&p.poseT<=0){p.emoteT=1.8}
  p.clk=0;p.kclk=null;
  {const rk=regenK(p);p.regK=rk;if(p.C.mods.regen&&p.pct>0)p.pct=Math.max(0,p.pct-p.C.mods.regen*rk*dt);
   // regeneración natural: más con la vitalidad, el doble si no te pegan en 3 s; los debuffs la bajan o la anulan
   if(!p.mob&&!p.dead&&p.pct>0&&game.state==='play'){const r=maxHP(p)*(.0025+(p.C.vitT||0)*.0004)*((p.noHit||0)>3?2:1)*rk*(p.C.mods.heal||1);p.pct=Math.max(0,p.pct-r*dt)}}
  if(p.hotT>0){p.hotT-=dt;p.pct=Math.max(0,p.pct-(p.hotV||8)*dt);if(R()<.2)spark(p.x+(R()-.5)*.7,p.y+R()*2,p.z+(R()-.5)*.7,0x6dff8e,.3)}
  if(p.spDash>0){p.spDash-=dt;if(R()<.7)spark(p.x-p.dir.x*.3,p.y+1+R()*.6,p.z-p.dir.z*.3,p.dashCol||0xffffff,.5)}
  const B=buffOf(p);if(B&&R()<.25)spark(p.x+(R()-.5)*.8,p.y+.2+R()*2,p.z+(R()-.5)*.8,B.col,.35);
  if(p.hitT>=0){p.hitT-=dt;if(p.hitT<0)resolveAttack(p)}
  const cur=groundAt(p.x,p.z);const inWater=MAP.id==='cripta'&&cur!==null&&cur<-.2&&p.y<-.2;
  if(MAP.lava&&!p.dead&&p.y<-.15&&MAP.lava(p.x,p.z)){p.pct+=6*dt;p.tint=.1;p.lavaT=(p.lavaT||0)-dt;if(p.lavaT<=0&&p.ground){p.lavaT=.7;p.vy=7;p.ground=false;spark(p.x,p.y+.3,p.z,0xff7a1a,.8);updateHud()}}
  let sp=p.C.speed*(inWater?.55:1)*(p.def?.75:1)*(p.poseT>0?.35:1)*(B&&B.speed||1)*pbv(p,'spd')*stSpd(p)*(p.burT>0?1.6:1)*(p.engaged&&(mx*p.dir.x+mz*p.dir.z)<-.3?.58:1)*(p.stun>0?.2:1);
  {const ac=(p.ground?11:4)/Math.max(.7,p.C.weight);p.mvx2=(p.mvx2||0)+(mx*sp-(p.mvx2||0))*Math.min(1,dt*ac);p.mvz2=(p.mvz2||0)+(mz*sp-(p.mvz2||0))*Math.min(1,dt*ac)}
  p.walk=(mx||mz)?1:0;
  const fr=p.ground?Math.exp(-9.5*dt):Math.exp(-1.1*dt);p.vx*=fr;p.vz*=fr;
  const wx=MAP.wind&&p.y>.8?MAP.wind.x:0,wz=MAP.wind&&p.y>.8?MAP.wind.z:0;
  p.blocked=false;
  const tryAxis=(dx,dz,axis)=>{if(!dx&&!dz)return;const nx=p.x+dx,nz=p.z+dz;if(edgeBlocked(p,nx+Math.sign(dx)*.2,nz+Math.sign(dz)*.2)){if(axis==='x'){p.vx*=-.35;p.mvx2=0}else{p.vz*=-.35;p.mvz2=0}return}const g=groundAt(nx+Math.sign(dx)*.26,nz+Math.sign(dz)*.26);
    if(g!==null&&g>p.y+STEP){p.blocked=true;if(axis==='x')p.vx*=-.3;else p.vz*=-.3;return}p.x=nx;p.z=nz;
    const g2=groundAt(p.x,p.z);if(p.ground&&g2!==null&&g2>p.y&&g2-p.y<=STEP)p.y=g2};
  tryAxis((p.mvx2+p.vx+wx)*dt,0,'x');tryAxis(0,(p.mvz2+p.vz+wz)*dt,'z');if(MAP.ropeHit)MAP.ropeHit(p,dt);propCollide(p);bodySep(p);cageClamp(p);if(p.ground)p.jumpFree=false;
  if(ctrl&&inp.jump&&p.ground&&!p.jh&&!p.def){p.vy=JUMP*(inWater?.8:1)*pbv(p,'jmp');p.ground=false;p.jumpFree=true}p.jh=inp.jump;
  const prevY=p.y;p.vy-=GRAV*dt;p.y+=p.vy*dt;
  let sup=groundAt(p.x,p.z);sup=sup===null?-Infinity:sup;
  for(const f of floats){if(p.x>f.x0&&p.x<f.x1&&p.z>f.z0&&p.z<f.z1&&p.vy<=0&&prevY>=f.top-.02&&p.y<=f.top+.001)sup=Math.max(sup,f.top)}
  if(p.y<=sup){p.y=sup;p.vy=0;p.ground=true}else p.ground=p.y-sup<.02;
  if(p.remote)netCorrect(p,dt);
  if((p.y<-9||p.pct>=maxHP(p)||(p.sta!=null&&p.sta<=0))&&!p.dead&&!p.remote){const byKO=p.pct>=maxHP(p)||p.sta<=0,bySta=p.sta<=0&&p.pct<maxHP(p);if(p.mob){mobDie(p,byKO);return}if(game.practice){p.pct=0;p.sta=staMax(p);if(p.y<-9)respawn(p);return}p.stocks--;updateHud();if(byKO){hitStop=.35;shake(.3);for(let i=0;i<20;i++)spark(p.x+(R()-.5),p.y+R()*2,p.z+(R()-.5),0xffd27a,.7)}
    if(p.stocks<=0){p.dead=true;const s=SPAWN[p.i];if(!(p.y>-1.5&&groundAt(p.x,p.z)!=null)){p.x=s.x;p.z=s.z;p.y=groundAt(s.x,s.z)??0}p.vx=p.vy=p.vz=0;p.f.downT=0;if(game.waves){waveOver();return}if(game.online)netSend({t:'end'});endGame(oppOf(p))}
    else{flash((p.cpu?'CPU':'P'+(p.i+1))+(bySta?' ¡NOQUEADO!':byKO?' ¡K.O.!':' ¡FUERA!'));respawn(p);const o=oppOf(p);if(o&&o.ground)o.taunt=1.2}}
  // cofre del mapa
  if(chest&&!p.cpu&&!p.dead&&Math.hypot(p.x-chest.x,p.z-chest.z)<.9&&Math.abs(p.y-chest.y)<1.2)openChest();
  drawPlayer(p,dt,t);
}
function drawPlayer(p,dt,t){
  const f=p.f,M=p.M;
  f.ground=p.ground;f.walking=(p.walk&&p.ground&&p.poseT<=0&&p.stun<=0)?((p.mvx*p.dir.x+p.mvz*p.dir.z)<-.35?-1:1):0;
  {const ddx=p.x-(p._px??p.x),ddz=p.z-(p._pz??p.z);p._px=p.x;p._pz=p.z;const v=dt>0?Math.hypot(ddx,ddz)/dt:0;p.spdNow=(p.spdNow||0)+(Math.min(v,20)-(p.spdNow||0))*Math.min(1,dt*10)}
  if(f.walking)f.stepT=(f.stepT||0)+dt*2.4*Math.max(.75,Math.min(2.3,(p.spdNow||4)/Math.max(3,(p.C.speed||5)*.85)));
  p.ring.position.set(p.x,(groundAt(p.x,p.z)??p.y)+.03,p.z);p.ring.material.opacity+=((p.engaged?.55:.14)-p.ring.material.opacity)*Math.min(1,dt*6);p.ring.visible=game.state!=='menu'&&!p.dead&&p.y>-3;
  f.vx=f.walking?3:0;f.facing=1;f.vy=-p.vy*(16/JUMP);
  f.blocking=p.def&&!(p.poseT>0)&&!f.walking;f.blockstun=0;f.hitstun=p.stun>0?Math.ceil(p.stun*60):0;f.hitLv=p.hitLv||'mid';
  f.victory=0;f.lose=0;
  if(p.dead){f.down=40;f.downT=(f.downT||0)+1}else f.down=0;
  const G=DOJO.guardOf(f);
  let tgt=(p.poseT>0&&p.atk&&!p.dead&&p.stun<=0)?attackPose(p,G):DOJO.pose3(f);
  {const GB=GRIP_BLOCK[WGRIP[p.ch.weapon]];if(GB&&p.def&&!p.dead&&!(p.poseT>0&&p.atk)){tgt={...tgt};for(const k of GRIP_KEYS)tgt[k]=GB[k];tgt.sp=(tgt.sp||0)+.08}}
  if(p.def&&!(p.poseT>0&&p.atk)&&!WGRIP[p.ch.weapon]&&KICK_DISC[p.ch.disc]&&!f.walking&&!p.dead&&!(p.stun>0)){tgt={...tgt};tgt.lFt=1.42;tgt.lFs=-2.25;tgt.sp=(tgt.sp||0)-.05}
  {const GG=GRIP_GUARD[WGRIP[p.ch.weapon]];if(GG&&!(p.poseT>0&&p.atk)&&!p.dead&&!(p.stun>0)&&!p.def){tgt={...tgt};for(const k of GRIP_KEYS)tgt[k]=GG[k];if(f.walking){const sw=Math.sin((f.stepT||0)*Math.PI*2)*.08;tgt.aFu+=sw;tgt.aNu-=sw}}}
  tgt=runPose(p,f,tgt,dt);
  if(p.recoil){const rc=p.recoil;rc.t+=dt;const k=Math.max(0,1-rc.t/.42),e=Math.sin(Math.min(1,rc.t/.1)*Math.PI/2)*k*rc.k;
    if(k<=0)p.recoil=null;else{tgt={...tgt};const fr=(p.dir.x*rc.dx+p.dir.z*rc.dz);tgt.sp=(tgt.sp||0)+e*(fr>-.2?.55:-.4)*(rc.lv==='mid'?-1.1:1);tgt.hd=(tgt.hd||0)+e*(rc.lv==='high'?.6:.2);tgt.sy=(tgt.sy||0)+e*.35*rc.tw;tgt.by=(tgt.by||0)-e*(rc.lv==='low'?6:2)}}
  if(!(p.poseT>0)&&!p.dead&&(p.emoteT>0||p.taunt>0||(game.state==='over'&&game.winner===p&&!p.f.walking&&!((p.spdNow||0)>.6)))){const E=EMOTES[p.ch.emote]||EMOTES.saludo;tgt={...G,...E.p}}
  // remaster: respiración, peso al correr, inclinación y aterrizaje con rebote
  {tgt={...tgt};const atk=p.poseT>0&&p.atk,br=Math.sin(t*2.1+p.i*1.7);if(!atk&&!p.dead){tgt.sp=(tgt.sp||0)+br*.022;tgt.hd=(tgt.hd||0)-br*.012;tgt.aFu=(tgt.aFu||0)+br*.025;tgt.aNu=(tgt.aNu||0)+br*.025}
   const run=Math.min(1,(p.spdNow||0)/9);if(f.walking&&!atk)tgt.sp=(tgt.sp||0)-run*.14;
   if(p.ground&&!p._wasG&&(p._airV||0)<-6)p.landT=.28;p._wasG=p.ground;if(!p.ground)p._airV=p.vy;
   if(p.landT>0){p.landT-=dt;const e=Math.max(0,p.landT/.28);tgt.by=(tgt.by||0)-e*9;tgt.sp=(tgt.sp||0)-e*.12;tgt.lFs=(tgt.lFs||0)-e*.5;tgt.lNs=(tgt.lNs||0)-e*.5;tgt.lFt=(tgt.lFt||0)+e*.25;tgt.lNt=(tgt.lNt||0)+e*.25}}
  // capa: ondea con la velocidad, el salto y un poco de viento
  if(M.capes){const sw=Math.min(.75,(p.spdNow||0)*.07)+(p.ground?0:.3)+Math.sin(t*3.1+p.i)*.04+(p.poseT>0?.12:0);for(const pv of M.capes){pv.rotation.z+=(-sw-pv.rotation.z)*Math.min(1,dt*6);pv.rotation.x+=(Math.sin(t*2.3+p.i)*.05-pv.rotation.x)*Math.min(1,dt*4)}}
  tgt=bodyAdjust(p,{...tgt});tgt.hw=tgt.hw||0;tgt.by=tgt.by||0;tgt.wbF=tgt.wbF||0;tgt.wbN=tgt.wbN||0;tgt.rz=tgt.rz||0;tgt.lNx=tgt.lNx||0;tgt.lFx=tgt.lFx||0;
  if(!M.cur)M.cur={...tgt};
  const a=p.poseT>0?.6:f.walking?.9:p.stun>0?.5:.3,k=1-Math.pow(1-a,dt*60);
  for(const key in tgt){const v=tgt[key];if(typeof v!=='number'||!isFinite(v))continue;if(M.cur[key]==null||!isFinite(M.cur[key]))M.cur[key]=v;else M.cur[key]+=(v-M.cur[key])*k}
  DOJO.r3Apply(M,M.cur);bladeApply(M,M.cur);
  try{if(M.lids)DOJO.r3Eyes(f,M);if(M.brows)DOJO.r3Face(f,M)}catch(e){}
  const ty=-Math.atan2(p.dir.z,p.dir.x);let d=ty-p.yaw;d=((d+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;p.yaw+=d*Math.min(1,dt*14);
  p.wrap.rotation.y=p.yaw;p.wrap.position.set(p.x,p.y,p.z);
  const hid=p.burT>0||p.vanT>0;p.wrap.visible=!hid&&!(p.inv>0&&!p.dead&&!(p.vanT>0)&&Math.sin(t*30)<0);p.lb.visible=p.lb.visible&&!hid;
  const red=p.tint>0;for(const m of M.mats){if(m.emissive&&!m.userData.emisFix){if(red)m.emissive.setRGB(.55,.04,.05);else m.emissive.setScalar(0)}}
  p.lb.position.set(p.x,p.y+(p.dead?1.1:2.75*(p.wrap.scale.y/MSCALE)),p.z);
  let shy=-Infinity;const gg=groundAt(p.x,p.z);if(gg!==null)shy=gg;for(const fl of floats)if(p.x>fl.x0&&p.x<fl.x1&&p.z>fl.z0&&p.z<fl.z1&&fl.top<=p.y+.01)shy=Math.max(shy,fl.top);
  if(shy>-Infinity&&!(p.vanT>0)){p.sh.visible=true;if(shy<-.2)shy=-.13;p.sh.position.set(p.x,shy+.02,p.z);
    // remaster: la sombra se abre y se aclara al subir (penumbra), y se alarga según la postura
    const h=Math.max(0,p.y-shy),sk=p.wrap.scale.x/MSCALE,s=(p.dead?1.9:.95+Math.min(.5,h*.12))*sk;p.sh.scale.set(s*(p.dead?1.5:1.18),s*.92,1);p.sh.rotation.z=p.yaw;p.sh.material.opacity=.5*Math.max(.12,1-h*.3)*(p.wrap.visible?1:.6)}else p.sh.visible=false;
  if(p.fsh){const L=M.leg,on=p.sh.visible&&p.wrap.visible&&L&&L.f&&L.n&&!p.dead;
    for(let j=0;j<2;j++){const m=p.fsh[j];if(!on){m.visible=false;continue}const lg=j?L.n:L.f;if(!lg.sole||!lg.heel){m.visible=false;continue}
      lg.sole.updateWorldMatrix(true,false);lg.heel.updateWorldMatrix(true,false);_fa.setFromMatrixPosition(lg.sole.matrixWorld);_fb.setFromMatrixPosition(lg.heel.matrixWorld);
      const fh=Math.max(0,Math.min(_fa.y,_fb.y)-shy),op=.62*Math.max(0,1-fh/.22);if(op<.02){m.visible=false;continue}
      const dx=_fa.x-_fb.x,dz=_fa.z-_fb.z,len=Math.hypot(dx,dz);m.visible=true;m.position.set((_fa.x+_fb.x)/2,shy+.025,(_fa.z+_fb.z)/2);
      m.rotation.z=-Math.atan2(dz,dx);const sp=1+fh*2.5;m.scale.set((len+.12)*sp,.13*sp*(p.wrap.scale.x/MSCALE),1);m.material.opacity=op}}
}
function aimAt(p,maxD){const o=oppOf(p);if(o&&!o.dead){const dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz);if(d>0&&d<maxD)p.dir={x:dx/d,z:dz/d}}}
function startAttack(p){const A=p.C.atk,B=buffOf(p);p.cd=A.cd*(B&&B.cdm||1)*pbv(p,'cdm');p.poseT=ATK_T;p.hitT=A.ranged?.13:.1;
  const CL=p.C.combo.length;if(p.comboT>0)p.combo=(p.combo+1)%CL;else p.combo=0;p.comboT=.55;
  const c=p.C.combo[p.combo],fin=p.combo===CL-1;if(c[2])p.cd*=c[2];p.atk=(p.ground||A.ranged)?{w:c[0],s:c[1],n:fin?2:(p.combo%2),fin}:{air:'airK',n:1};
  const o=oppOf(p);if(o&&!o.dead){const dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz);if(d>0&&d<(A.ranged?10:A.range*1.6)&&(dx*p.dir.x+dz*p.dir.z)/d>(A.ranged?.2:.35))p.dir={x:dx/d,z:dz/d}}
  if(!A.ranged){const st=.8*(p.atk.s&&BIO_STEP[p.atk.s]||1);p.vx+=p.dir.x*st;p.vz+=p.dir.z*st}}
const T_arrow=(()=>{const c=makeCanvas(48,12),g=c.getContext('2d');const gr=g.createLinearGradient(0,0,48,0);gr.addColorStop(0,'rgba(160,255,120,0)');gr.addColorStop(1,'rgba(200,255,170,.8)');
  g.fillStyle=gr;g.fillRect(0,3,40,6);g.fillStyle='#6b4a22';g.fillRect(8,5,30,2);g.fillStyle='#eef8e8';g.beginPath();g.moveTo(47,6);g.lineTo(38,1);g.lineTo(38,11);g.fill();g.fillStyle='#e8e0c8';g.fillRect(6,2,4,8);return new THREE.CanvasTexture(c)})();
const T_orb=(()=>{const c=makeCanvas(48,48),g=c.getContext('2d');const gr=g.createRadialGradient(24,24,0,24,24,24);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,'#bfe8ff');gr.addColorStop(.6,'rgba(90,150,255,.8)');gr.addColorStop(1,'rgba(40,60,220,0)');g.fillStyle=gr;g.fillRect(0,0,48,48);return new THREE.CanvasTexture(c)})();
const shotMul=p=>{const B=buffOf(p);return {life:p.C.mods.shot*(B&&B.shot||1),dmg:p.C.mods.shotDmg*(B&&B.shot||1)}};
function weaponShot(p,fin){const A=p.C.atk,sm=shotMul(p),a0=Math.atan2(p.dir.z,p.dir.x);let D={dmg:A.dmg*(fin?1.4:1)*sm.dmg*pbv(p,'hawk'),kb:A.kb*(fin?1.3:.8),normal:1};if(isGun(p))D=bulletD(p,D);if(A.ranged==='orb')D.magic=1;
  if(A.ranged==='sniper'){muzzle(p,0);shoot(p,a0,D._tex||T_bullet,[2.6,.2,1],62,.3*sm.life*pbv(p,'hawkL'),D,D._boom?1:0);shake(.12);sfx('sniper');return}
  if(A.ranged==='gatling'){const n=(A.burst||6)+(fin?3:0),gap=A.gap||70;p.fireT=n*gap/1000+.25;setPB(p,'spd',A.slowF||.55,p.fireT);
    for(let i=0;i<n;i++)setTimeout(()=>{if(game.state!=='play'||p.dead)return;const aa=Math.atan2(p.dir.z,p.dir.x)+(R()-.5)*(A.spread||.12);muzzle(p,i%2);shoot(p,aa,D._tex||T_bullet,[1,.14,1],34,.34*sm.life*pbv(p,'hawkL'),{...D,kb:D.kb*.5},D._boom&&i%3===0?1:0)},i*gap);return}
  if(A.ranged==='bullet'){const sd=p.combo%2,nf=p.ch.weapon==='pistolasDobles'?4:3;if(fin){for(let i=0;i<nf;i++)setTimeout(()=>{if(game.state==='play'||game.state==='menu')gunShot(p,a0+(i-(nf-1)/2)*.04,D,i%2)},i*(nf>3?60:80))}else gunShot(p,a0,D,sd);return}
  if(A.ranged==='shell'){muzzle(p,0);for(let i=0;i<5;i++)shoot(p,a0+(i-2)*.11,D._tex||T_bullet,[.8,.14,1],24,.2*sm.life*pbv(p,'hawkL'),{...D,dmg:D.dmg*.32});shake(.05);return}
  if(A.ranged==='rifle'){muzzle(p,0);shoot(p,a0,D._tex||T_bullet,[1.8,.22,1],38,.55*sm.life*pbv(p,'hawkL'),D,D._boom?1:0);shake(.06);return}
  if(A.ranged==='arrow'){const n=fin&&A.multi?A.multi:1;for(let i=0;i<n;i++)shoot(p,a0+(i-(n-1)/2)*.16,T_arrow,[1.1,.28,1],17,.62*sm.life,D)}
  else shoot(p,a0,T_orb,[.7,.7,1],11,.75*sm.life,D,A.boom||fin?1:0)}
function resolveAttack(p){const A=p.C.atk,o=oppOf(p),a=p.atk||{};
  if(A.ranged&&!a.sp){weaponShot(p,a.n===2);return}
  const fin=a.fin||a.n===2,R_=a.range||A.range*(fin?1.15:1),D_={normal:!a.sp,stun:a.stun,sleep:a.sleep,dmg:A.dmg*(a.mul||(fin?1.5:1)),kb:A.kb*(a.kbm||(fin?1.45:.8))};
  if(a.wave){shockwave(p.x+p.dir.x*.8,p.y,p.z+p.dir.z*.8,a.wave);shake(.25)}
  if(a.radial){shockwave(p.x,p.y,p.z,0xdfe8ff,R_*2)}
  if(!o||o.dead)return;
  if(!a.sp)D_.steal=1;damageProps(p.x+p.dir.x*R_*.5,p.z+p.dir.z*R_*.5,R_*.65,D_.dmg,p.dir.x,p.dir.z,true);let any=false;
  for(const e of enemiesOf(p)){if(e.dead)continue;const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz);if(d<R_&&Math.abs(e.y-p.y)<1.3&&(a.radial||d<.5||(dx*p.dir.x+dz*p.dir.z)/d>.2)){hit(p,e,dx||p.dir.x,dz||p.dir.z,D_);any=true}}
  // la lanza alcanza lejos: si la estocada no toca cuerpo a cuerpo, el filo lanza una ráfaga que perfora a distancia
  if(!any&&!a.sp&&!a.radial&&/^spear/.test(WGRIP[p.ch&&p.ch.weapon]||'')&&SPEAR_THR.test(a.s||'')){const a0=Math.atan2(p.dir.z,p.dir.x);shoot(p,a0,T_pierce,[1.7,.36,1],22,.2,{dmg:A.dmg*.6*(fin?1.3:1),kb:A.kb*.5,normal:1});return}
  if(!any&&!a.radial){const sx=p.x+p.dir.x*A.range*.7,sz=p.z+p.dir.z*A.range*.7;spark(sx,p.y+1.3,sz,0x9fd8ff,.35)}}
function hit(a,o,dx,dz,A,fromNet){if(game.online&&!fromNet){if(a&&a.remote)return;if(o.remote&&!(o.inv>0||o.dead))netSend({t:'hit',dx,dz,A})}if(o.inv>0||o.dead)return;const n=Math.hypot(dx,dz)||1;dx/=n;dz/=n;
  A={...A};if(!hitRoll(a,o,A,fromNet,dx,dz))return;
  castOnHit(o,A,a);combatHit(a,o,A);if(a&&a.C)A.dmg*=stDmg(a);const Ba=buffOf(a),Bo=buffOf(o);if(Ba&&Ba.dmg)A.dmg*=Ba.dmg;if(Bo&&Bo.take){A.dmg*=Bo.take;if(Bo.take<1)A.kb*=Bo.take}
  A.dmg*=o.C.mods.take;magicCut(o,A);A.dmg*=pbv(a,'dmg')*pbv(o,'take')*(lowOn(a)?1.25:1)*(lowOn(o)?.8:1);if(a.fxOn&&a.fxOn.poison){A.dmg*=1.15;const S=o.st||(o.st={});S.poison=Math.max(S.poison||0,4)}if(A._crit){A.dmg*=1.6*((a.C.rx&&a.C.rx.crit)||1);a.critNext=false;A.crit=1;critFx(a,o,dx,dz,A)}const arm=o.armorT>0||!!(A.normal&&o.C.rx&&o.C.rx.armorNormal);if(o.armorT>0){A.dmg*=.8;A.kb*=.3}o.noHit=0;if(o.C.mods.take<1)A.kb*=.5+o.C.mods.take*.5;const blk=o.C.mods.block||0;
  if(o.shieldHP>0){const ab=Math.min(o.shieldHP,A.dmg);o.shieldHP-=ab;A.dmg-=ab;spark(o.x-dx*.4,o.y+1.4,o.z-dz*.4,0x9fe8ff,.9);if(o.shieldHP<=0){o.shieldT=0;floatTxt(o,'escudo roto',0x9fe8ff,.7)}}
  A.kb*=pbv(a,'kbm');
  const hx=o.x-dx*.2,hz=o.z-dz*.2,hy=o.y+1.4;
  const facing=(o.dir.x*-dx+o.dir.z*-dz)>-.3;
  if(o.def&&o.gST>0){let rG=guardRed(o,facing);if(facing&&blockPassives(a,o,dx,dz,A))return;
    // la barra de guardia aguanta lo que se bloquea; si se pasa, se rompe y entra el resto
    {const bl=A.dmg*rG*.7;if((o.grd||0)>=bl)o.grd-=bl;else{rG*=Math.max(0,(o.grd||0)/(bl||1));o.grd=0;o.gST=0;o.grdBroken=2.6;o.def=false;o.stun=Math.max(o.stun,.6);
      floatTxt(o,'¡GUARDIA ROTA!',0x9fd8ff,.8);shockwave(o.x,o.y+.05,o.z,0x9fd8ff,2.2);shake(.15);hitStop=.12}}
    const tot=1-defOf(o)*(1-rG);
    {const gr=o.ch&&WGRIP[o.ch.weapon],sh=gr==='sword1'||gr==='spear1',cx=o.x-dx*.45,cz=o.z-dz*.45,cy=o.y+(sh?1.35:1.5);
      for(let i=0;i<(sh?8:6);i++)spark(cx+(R()-.5)*.4,cy+(R()-.5)*.5,cz+(R()-.5)*.4,i%2?0xfff2c0:0x9fd8ff,.5);if(rG>.5)shockwave(cx,cy-1.2,cz,sh?0x9fc8ff:0xfff2c0,1.0)}
    if(tot>=.97&&o.def){floatTxt(o,'¡DEFENSA PERFECTA!',0xffe08a,.8);spark(o.x-dx*.3,o.y+1.4,o.z-dz*.3,0xffffff,1.6);shake(.1);hitStop=.08;
      if(a&&!a.dead&&!a.remote){a.stun=Math.max(a.stun,.32);a.poseT=Math.min(a.poseT,.06);a.recoil={dx:-dx,dz:-dz,k:.6,t:0,lv:'high',tw:0}}updateHud();return}
    A.dmg*=1-rG;A.kb*=1-rG;if(rG>.3)floatTxt(o,'🛡 '+Math.round(tot*100)+'%',0x9fd8ff,.45);
    if(rG<.5)stApply(a,o,A);applyDmg(a,o,A);onHitPassives(a,o,A);
    if(a&&!a.dead&&!a.remote&&rG>.6){a.stun=Math.max(a.stun,.1);a.poseT=Math.min(a.poseT,.1)}
    if(!A.normal){o.vx+=dx*1.4*(1-rG);o.vz+=dz*1.4*(1-rG)}o.recoil={dx,dz,k:.25+(1-rG)*.6,t:0,lv:'high',tw:0};o.tint=.08;
    if(rG<.45){o.stun=Math.max(o.stun,.12+A.dmg*.006);o.hitT=-1}shake(.05);updateHud();return}
  stApply(a,o,A);applyDmg(a,o,A);onHitPassives(a,o,A);if(!A.thorn&&pbAdd(o,'thorns')>0&&a&&!a.dead){const back=A.dmg*pbAdd(o,'thorns');setTimeout(()=>{if(game.state==='play')hit(o,a,-dx,-dz,{dmg:back,kb:.2,normal:1,thorn:1})},50)}if(A.steal&&a.C.atk.lifesteal){a.pct=Math.max(0,a.pct-A.dmg*a.C.atk.lifesteal);spark(a.x,a.y+1.6,a.z,0xfff2a0,.4)}const Wt=o.C.weight*(o.ground?1.3:1);if(A.normal){o.vx*=.2;o.vz*=.2;o.mvx2=0;o.mvz2=0}else{const f=(1.5+o.pct*.03)*A.kb/Wt;o.vx=o.vx*.25+dx*f;o.vz=o.vz*.25+dz*f;
  const lift=o.pct>85&&A.kb>1.15?(o.pct-85)*.022*A.kb/Wt:0;if(lift>.4){o.vy=Math.max(o.vy,1.4+lift);o.ground=false}}
  const as=a&&a.atk&&a.atk.s;o.hitLv=a&&a.atk&&a.atk.sp?'high':HIT_LV(as);o.recoil={dx,dz,k:Math.min(1.5,.45+A.dmg*.045+A.kb*.3),t:0,lv:o.hitLv,tw:(as&&/hook|Side|Sweep|spin/.test(as))?(R()<.5?-1:1):0};
  {const gr=a&&a.ch&&WGRIP[a.ch.weapon],blade=gr==='dagger'||gr==='sword1'||gr==='sword2'||gr==='spear',magic=gr==='staff2'||gr==='wand'||(a&&a.atk&&a.atk.sp),cc=a&&CLS_FX[a.C.cls]||0xffd27a;
   if(magic){shockwave(hx,hy-1.2,hz,cc,1.6+A.kb*.6);for(let i=0;i<6;i++)spark(hx+(R()-.5)*.6,hy+(R()-.5)*.6,hz+(R()-.5)*.6,cc,.5)}
   else if(blade){for(let i=0;i<4;i++)spark(hx+(R()-.5)*.5,hy+(R()-.5)*.7,hz+(R()-.5)*.5,0xe8f2ff,.45)}}
  if(!arm){o.stun=Math.min(.6,.24+A.dmg*.011+o.pct*.0015);if(A.stun)o.stun=Math.max(o.stun,A.stun);o.poseT=0;o.hitT=-1}else spark(o.x,o.y+1.4,o.z,0xffc94a,.8);o.tint=.15;
  spark(hx,hy,hz,0xffd27a,1.1+o.pct*.004);shake(Math.min(.35,.1+o.pct*.002));updateHud()}

// ---------- SP, dopas pasivas, dopas activas nuevas, burlas ----------
const SP_MAX=100,COST={sp:25,pw:40,dp:30,cu:30};
const costOf=(slot,id)=>{const S=CAT[slot][id];return S&&S.cost!=null?S.cost:S&&(S.amt||S.hot)?22:COST[slot]};
const pbv=(p,k)=>p.pb&&p.pb[k]&&p.pb[k].t>0?p.pb[k].v:1;
const pbAdd=(p,k)=>p.pb&&p.pb[k]&&p.pb[k].t>0?p.pb[k].v:0;
function setPB(p,k,v,t){(p.pb||(p.pb={}))[k]={v,t}}
const pasList=p=>(p.C.pas||[]).map(id=>CAT.pas[id]).filter(Boolean);
const pasK=(p,k)=>pasList(p).find(P=>P.k===k);
const lowOn=p=>!!pasK(p,'lowHP')&&p.pct>(p.C.maxHP||100)*.75;
// texto flotante y efectos de aura / hechizo que se carga
const FLOATS=[],CHARGES=[];
function floatTxt(p,txt,col,life=1){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex(txt,'#'+new THREE.Color(col).getHexString()),transparent:true,depthTest:false}));
  s.scale.set(1.5,.27,1);s.renderOrder=12;s.position.set(p.x,p.y+2.5,p.z);scene.add(s);FLOATS.push({s,t0:performance.now(),life,p})}
function aura(p,col,k=1){shockwave(p.x,(p.y||0)+.05,p.z,col,2.2*k);for(let i=0;i<14*k;i++){const a=R()*Math.PI*2;spark(p.x+Math.cos(a)*.5,p.y+R()*2.3,p.z+Math.sin(a)*.5,col,.45)}}
function chargeFx(p,col,dur=.9,then){CHARGES.push({p,col,t:0,dur,then})}
function fxTick(dt){for(let i=FLOATS.length-1;i>=0;i--){const f=FLOATS[i];const k=(performance.now()-f.t0)/1000/f.life;f.s.position.set(f.p.x+(f.ox||0),f.p.y+(f.y0||2.4)+k*(f.rise||.7),f.p.z);f.s.material.opacity=Math.max(0,k<.55?.9:.9*(1-(k-.55)/.45));if(k>=1){scene.remove(f.s);f.s.material.map&&f.s.material.map.dispose();f.s.material.dispose();FLOATS.splice(i,1)}}
  for(let i=CHARGES.length-1;i>=0;i--){const c=CHARGES[i];c.t+=dt;const k=c.t/c.dur,p=c.p;
    for(let j=0;j<3;j++){const a=c.t*9+j*2.1,r=.75-k*.45;spark(p.x+Math.cos(a)*r,p.y+.2+k*2.1+j*.15,p.z+Math.sin(a)*r,c.col,.35+k*.25)}
    if(k>=1){CHARGES.splice(i,1);aura(p,c.col,1.2);if(c.then)try{c.then()}catch(e){}}}}
function pasFire(p,P){floatTxt(p,P.n,P.col);aura(p,P.col,.8);p.pasFlash=P;p.pasFlashT=.8}
function pasReady(p,P){p.pasCd=p.pasCd||{};if((p.pasCd[P.n]||0)>0)return false;p.pasCd[P.n]=P.cd||0;return true}
// cada cuadro: tiempos, regeneración y pasivas que dependen del estado
function stateTick(p,dt){
  if(p.pb)for(const k in p.pb)p.pb[k].t-=dt;if(p.pasCd)for(const k in p.pasCd)p.pasCd[k]-=dt;
  p.armorT=(p.armorT||0)-dt;p.lsT=(p.lsT||0)-dt;p.emoteT=(p.emoteT||0)-dt;p.pasFlashT=(p.pasFlashT||0)-dt;p.noHit=(p.noHit||0)+dt;
  if(p.def)p.defT=(p.defT||0)+dt;else p.defT=0;
  if(p.burT>0){p.burT-=dt;if(R()<.6)spark(p.x+(R()-.5)*.6,(groundAt(p.x,p.z)??p.y)+.1,p.z+(R()-.5)*.6,0xc9a46a,.45);
    if(p.burT<=0){shockwave(p.x,p.y+.05,p.z,0xc9a46a,3.2);for(let i=0;i<14;i++)spark(p.x+(R()-.5),p.y+R()*1.6,p.z+(R()-.5),0xd8b47a,.6);if(game.state==='play')ringHit(p,1.8,{dmg:6*PW(p),kb:1.05},0xc9a46a);shake(.1)}}
  if(p.vanT>0){p.vanT-=dt;if(R()<.12)spark(p.x+(R()-.5)*.5,p.y+R()*2,p.z+(R()-.5)*.5,0x8a6aff,.25);if(p.vanT<=0)aura(p,0xb46bff,.6)}
  let spr=5;
  for(const P of pasList(p)){
    if(P.k==='regen'&&p.noHit>(P.wait||2.5)&&p.pct>0)p.pct=Math.max(0,p.pct-P.v*p.C.mods.heal*(p.regK??1)*dt);
    else if(P.k==='regenSP')spr+=P.v;
    else if(P.k==='onEngage'&&p.engaged&&!p.wasEng&&pasReady(p,P)){setPB(p,'spd',P.spd,P.dur);if(P.jump)setPB(p,'jmp',P.jump,P.dur);pasFire(p,P)}}
  p.wasEng=p.engaged;spr+=pbAdd(p,'spr')+((p.C.rx&&p.C.rx.spr)||0);if(p.st&&p.st.curse>0)spr*=.5;if(p.spBlockT>0)spr=0;stTick(p,dt);if(p.trailT>0){p.trailT-=dt;if(R()<.8)spark(p.x-p.dir.x*.4,p.y+.5+R()*1.4,p.z-p.dir.z*.4,0xffee5a,.4)}p.spv=Math.min(SP_MAX,(p.spv??SP_MAX)+spr*dt);supportPassiveTick(p,dt)}
function pay(p,slot){const c=costOf(slot,p.C[slot])*((p.C.rx&&p.C.rx.costM)||1);if((p.spv??SP_MAX)<c){if((p.noSpT||0)<performance.now()){p.noSpT=performance.now()+900;floatTxt(p,'Falta SP',0x5ab0ff,.8)}return false}p.spv-=c;return true}
// al cubrirse: parry y reflejo
function blockPassives(a,o,dx,dz,A){const Pp=pasK(o,'parry');
  if(Pp&&o.defT<Pp.win){floatTxt(o,Pp.riposte?'¡CONTRAATAQUE!':'¡PARRY!',0xffffff);spark(o.x-dx*.3,o.y+1.4,o.z-dz*.3,0xffffff,1.5);shake(.12);
    if(a){a.stun=Math.max(a.stun,Pp.stun);a.poseT=0;a.hitT=-1;a.tint=.12}
    if(Pp.riposte&&a)setTimeout(()=>{if(game.state==='play'&&!o.dead)hit(o,a,-dx,-dz,{dmg:9*PW(o),kb:1.3})},140);return true}
  const Pr=pasK(o,'reflect');if(Pr&&a&&!a.dead){const back=A.dmg*Pr.v;floatTxt(o,Pr.n,Pr.col,.8);setTimeout(()=>{if(game.state==='play')hit(o,a,-dx,-dz,{dmg:back,kb:Pr.push?1:.25})},60)}
  return false}
// después de que el golpe entra
function onHitPassives(a,o,A){
  let st=pbAdd(a,'steal')+(a.lsT>0?.25:0);const V=pasK(a,'steal');if(V)st+=V.v;if(st>0)a.pct=Math.max(0,a.pct-A.dmg*st);
  const Pc=pasK(a,'onCombo');if(Pc){const now=game.matchSec;a.hitCnt=(now-(a.lastHitAt||-9)<2.5)?(a.hitCnt||0)+1:1;a.lastHitAt=now;
    if(a.hitCnt>=3&&pasReady(a,Pc)){a.hitCnt=0;setPB(a,'dmg',Pc.dmg,Pc.dur);setPB(a,'cdm',Pc.cdm,Pc.dur);if(Pc.steal)setPB(a,'steal',Pc.steal,Pc.dur);pasFire(a,Pc)}}
  const Ph=pasK(o,'onHit');if(Ph&&pasReady(o,Ph)){setPB(o,'take',Ph.take,Ph.dur);if(Ph.armor)o.armorT=Math.max(o.armorT||0,Ph.dur);pasFire(o,Ph)}}
// dopas activas (teclas 3 y 4)
function useActive(p,slot){const id=p.C[slot],S=CAT.dp[id];if(!S)return;p[slot+'Cd']=S.cd*CDR(p);if(S.dur&&(S.em||S.ico))(p.fxOn||(p.fxOn={}))['dp_'+id]={em:S.em||S.ico,t:S.dur};
  if(castActive(p,S)||furiaUse(p,S)||aceroUse(p,S)||buffActive(p,S)||supportActive(p,S)||rpgActive(p,S)||newActive(p,S)){updateHud();return}
  if(S.act==='armor'){p.armorT=S.dur;aura(p,S.col,1.1);floatTxt(p,S.n,S.col)}
  else if(S.act==='berserk'){p.armorT=S.dur;setPB(p,'dmg',1.35,S.dur);setPB(p,'spd',1.15,S.dur);p.lsT=S.dur;p.buff=null;aura(p,S.col,1.6);shake(.15);floatTxt(p,S.n,S.col)}
  else if(S.act==='burrow'){floatTxt(p,S.n,S.col,.8);p.burT=S.dur;p.inv=Math.max(p.inv,S.dur+.15);shockwave(p.x,p.y+.05,p.z,S.col,2.6);for(let i=0;i<16;i++)spark(p.x+(R()-.5),p.y+R()*1.2,p.z+(R()-.5),0xd8b47a,.6)}
  else if(S.act==='vanish'){p.vanT=S.dur;p.inv=Math.max(p.inv,1);p.critNext=true;for(let i=0;i<20;i++)spark(p.x+(R()-.5)*.8,p.y+R()*2.2,p.z+(R()-.5)*.8,S.col,.5);floatTxt(p,S.n,S.col)}
  else if(S.amt||S.hot){if(S.sp2)p.spv=Math.min(SP_MAX,(p.spv??0)+S.sp2);if(S.hot){p.hotT=S.dur;p.hotV=S.hot*p.C.mods.heal}else p.pct=Math.max(0,p.pct-S.amt*p.C.mods.heal);for(let i=0;i<12;i++)spark(p.x+(R()-.5)*.9,p.y+R()*2.3,p.z+(R()-.5)*.9,0x6dff8e,.5);floatTxt(p,S.n,0x6dff8e)}
  else{p.buff=id;p.buffT=S.dur;if(S.healNow)p.pct=Math.max(0,p.pct-S.healNow*p.C.mods.heal);for(let i=0;i<10;i++)spark(p.x+(R()-.5),p.y+R()*2.2,p.z+(R()-.5),S.col,.6);floatTxt(p,S.n,S.col)}
  updateHud()}

// ---------- habilidades ----------
const T_dag=(()=>{const c=makeCanvas(48,14),g=c.getContext('2d');const gr=g.createLinearGradient(0,0,48,0);gr.addColorStop(0,'rgba(180,107,255,0)');gr.addColorStop(1,'rgba(200,140,255,.85)');
  g.fillStyle=gr;g.fillRect(0,4,36,6);g.fillStyle='#efe6ff';g.beginPath();g.moveTo(47,7);g.lineTo(30,2);g.lineTo(30,12);g.fill();g.fillStyle='#3a2a1e';g.fillRect(22,5,8,4);return new THREE.CanvasTexture(c)})();
const T_fire=(()=>{const c=makeCanvas(48,48),g=c.getContext('2d');const gr=g.createRadialGradient(24,24,0,24,24,24);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.3,'#ffb340');gr.addColorStop(.65,'rgba(255,80,20,.8)');gr.addColorStop(1,'rgba(160,20,0,0)');g.fillStyle=gr;g.fillRect(0,0,48,48);return new THREE.CanvasTexture(c)})();
const projs=[];
function shoot(p,a,tex,sc,spd,life,A,boom){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));s.scale.set(...sc);
  const x=p.x+Math.cos(a)*.6,z=p.z+Math.sin(a)*.6,y=p.y+1.3;s.position.set(x,y,z);scene.add(s);projs.push({s,owner:p,x,y,z,dx:Math.cos(a),dz:Math.sin(a),spd,life,A,boom,spin:tex===T_fire})}
function ringHit(p,r,A,col){shockwave(p.x,p.y,p.z,col,r*2);damageProps(p.x,p.z,r,A.dmg*1.6,0,0,false);for(const o of enemiesOf(p))if(o&&!o.dead){const dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz);if(d<r&&Math.abs(o.y-p.y)<1.4)hit(p,o,dx||1,dz,A)}}
const PW=p=>p.C.mods.pwr,CDR=p=>p.C.mods.cdr;
function useSpecial(p){const id=p.C.sp,S=CAT.sp[id];aura(p,CLS_FX[p.C.cls]||0xffd27a,.55);p.spCd=S.cd*CDR(p);p.combo=2;p.comboT=0;aimAt(p,8);p.poseT=ATK_T;p.hitT=.14;floatTxt(p,S.n,0xffe2a8,.9);const k=PW(p);
  if(genSpecial(p,S,k)||newSpecial(p,id,k)){updateHud();return}
  if(id==='pasoSombrio'){p.atk={w:'crossW',s:'cross',n:2,sp:1,mul:1.7*k,kbm:1.9,range:1.6};p.vx=p.dir.x*17;p.vz=p.dir.z*17;p.inv=Math.max(p.inv,.3);p.spDash=.3;p.dashCol=0xb46bff}
  else if(id==='punoTrueno'){p.atk={w:'bolW',s:'bolado',n:2,sp:1,mul:1.7*k,kbm:1.9,range:1.9,wave:0xffc94a};p.poseT=ATK_T+.15;p.hitT=.25}
  else if(id==='giroAcero'){p.atk={w:'spinW',s:'spin',n:2,sp:1,mul:1.4*k,kbm:1.6,range:2.1,radial:true};p.hitT=.16}
  else if(id==='rayoArcano'){p.atk={w:'hadoW',s:'hado',n:2,sp:1};p.hitT=-1;const a0=Math.atan2(p.dir.z,p.dir.x);shoot(p,a0,T_orb,[1.8,.5,1],24,.6,{dmg:12*k,kb:1.3})}
  else if(id==='flechaCargada'){p.atk={w:'jabW',s:'jab',n:2,sp:1};p.poseT=ATK_T+.2;p.hitT=-1;setTimeout(()=>{if(game.state!=='play')return;const a0=Math.atan2(p.dir.z,p.dir.x),sm=shotMul(p);shoot(p,a0,T_arrow,[1.9,.5,1],22,.8*sm.life,{dmg:14*k*sm.dmg,kb:1.6});shake(.08)},260)}
  else if(id==='luzSagrada'){p.atk={w:'hadoW',s:'hado',n:2,sp:1};p.hitT=-1;ringHit(p,2.3,{dmg:8*k,kb:1.25},0xfff2a0);p.pct=Math.max(0,p.pct-10*p.C.mods.heal);for(let i=0;i<10;i++)spark(p.x+(R()-.5),p.y+R()*2.2,p.z+(R()-.5),0xfff2a0,.5)}
  else{p.atk={w:'crossW',s:'cross',n:2,sp:1,mul:1.5*k,kbm:1.5,range:1.6};p.vx=p.dir.x*12;p.vz=p.dir.z*12;p.spDash=.22;p.dashCol=0xffd27a}
  updateHud()}
function usePower(p){const id=p.C.pw,S=CAT.pw[id];aura(p,CLS_FX[p.C.cls]||0xffd27a,.7);p.pwCd=S.cd*CDR(p);aimAt(p,9);p.atk={w:'crossW',s:'smash',n:1,sp:1};p.poseT=ATK_T;p.hitT=-1;floatTxt(p,S.n,0xffe2a8,.9);
  const a0=Math.atan2(p.dir.z,p.dir.x),k=PW(p);if(genSpecial(p,S,k)){updateHud();return}
  if(newPower(p,id,k)){updateHud();return}
  if(id==='dagasSombrias'){for(const da of [-.22,0,.22])shoot(p,a0+da,T_dag,[1.1,.32,1],14,.55,{dmg:5*k,kb:.6})}
  else if(id==='bolaFuego'){p.atk={w:'hadoW',s:'hado',n:1,sp:1};shoot(p,a0,T_fire,[.9,.9,1],9,1.1,{dmg:10*k,kb:1.25},1)}
  else if(id==='rugidoBronce'){ringHit(p,2.4,{dmg:9*k,kb:1.3},0xffc94a);setTimeout(()=>shockwave(p.x,p.y,p.z,0xffe7a0,5),120);shake(.2)}
  else if(id==='palmaChi'){p.atk={w:'hadoW',s:'hado',n:1,sp:1};const o=oppOf(p);for(let i=1;i<=3;i++)spark(p.x+p.dir.x*i*.7,p.y+1.2,p.z+p.dir.z*i*.7,0x9fd8ff,.8);
    if(o&&!o.dead){const dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz);if(d<2.6&&Math.abs(o.y-p.y)<1.3&&(dx*p.dir.x+dz*p.dir.z)/(d||1)>.4)hit(p,o,dx,dz,{dmg:7*k,kb:1.7})}}
  else if(id==='lluviaFlechas'){const o=oppOf(p);const tx=o?o.x:p.x+p.dir.x*3,tz=o?o.z:p.z+p.dir.z*3,ty=o?o.y:p.y;
    for(let i=0;i<9;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:T_arrow,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(1,.26,1);s.material.rotation=-Math.PI/2;
      const x=tx+(R()-.5)*2.4,z=tz+(R()-.5)*2.4;s.position.set(x,ty+6+R()*2,z);scene.add(s);fx.push({s,t:-R()*.2,life:.6,size:0,fall:{y0:s.position.y,y1:ty+.3}})}
    setTimeout(()=>{if(game.state!=='play'||!o||o.dead)return;if(Math.hypot(o.x-tx,o.z-tz)<1.8)hit(p,o,o.x-p.x||.01,o.z-p.z,{dmg:12*k,kb:.7});shockwave(tx,ty,tz,0x9fff80,3)},600)}
  else{ringHit(p,2,{dmg:6*k,kb:1.1},0x9fd8ff);shake(.12)}
  if(p.C.mods.bonusArrow)shoot(p,a0,T_arrow,[1.1,.28,1],17,.6,{dmg:6,kb:.8});
  updateHud()}
// ===================== BARRA DE HABILIDADES: 10 espacios, 5 en pantalla y se gira =====================
const KIT_MAX=10,KIT_VIS=5;
const kitCat=e=>e.split(':')[0],kitId=e=>e.split(':')[1];
const kitOk=e=>{const c=kitCat(e),id=kitId(e);return !!(CAT[c]&&CAT[c][id])&&owns(c,id)};
function kitOf(ch){let K=Array.isArray(ch.kit)?ch.kit.slice(0,KIT_MAX):null;const own=!!K;
  if(!K){K=['sp:'+ch.sp,'pw:'+ch.pw,'dp:'+ch.dp,'dp:'+ch.cu]}
  K=K.map(e=>e&&(own?kitOk(e):!!(CAT[kitCat(e)]&&CAT[kitCat(e)][kitId(e)]))?e:null);while(K.length<KIT_MAX)K.push(null);return K}
function kitPages(p){const K=p.C.kit||[];let last=0;K.forEach((e,i)=>{if(e)last=i});return last>=KIT_VIS?2:1}
function kitSlots(p){const K=p.C.kit||[],pg=p.kpage||0,keys=p.i&&!game.online?['6','7','8','9','0']:['1','2','3','4','5'];
  return [0,1,2,3,4].map(j=>{const i=pg*KIT_VIS+j,e=K[i];return {i,e,c:e&&kitCat(e),id:e&&kitId(e),key:keys[j]}})}
const kitSlotOf=c=>c==='sp'?'sp':c==='pw'?'pw':'dp';
function useKit(p,i,nb){const e=(p.C.kit||[])[i];if(!e)return;p.kcd=p.kcd||[];if((p.kcd[i]||0)>0)return;const c=kitCat(e),id=kitId(e),sl=kitSlotOf(c);
  if(sl==='sp'&&(p.poseT>0||!nb))return;if(sl==='pw'&&!nb)return;
  if(CAT[c][id].cast&&p.silT>0){floatTxt(p,'🤐 silenciado',0xc8b8ff,.6);return}
  if(id==='asura'&&!(p.furyT>0)){floatTxt(p,'Golpe Asura: sólo en Furia',0xff9a3a,.7);return}
  if(id==='cuerpoAcero'&&(p.spheres||0)<4){floatTxt(p,'Cuerpo de acero: necesitas 4 esferas ('+(p.spheres||0)+'/4)',0xffc06a,.7);return}
  if(id==='furia'&&(p.spheres||0)<4){floatTxt(p,'Furia: necesitas 4 esferas ('+(p.spheres||0)+'/4)',0xffc06a,.7);return}
  const prev=p.C[sl];p.C[sl]=id;if(!pay(p,sl)){p.C[sl]=prev;return}
  const lv=p.remote||p.cpu?1:skLv(c,id),S0=CAT[c][id],dur0=S0.dur,pw0=p.C.mods.pwr;p.C.mods.pwr=pw0*(1+.15*(lv-1));if(dur0)S0.dur=dur0*(1+.12*(lv-1));
  try{p._lv=lv;if(sl==='sp')useSpecial(p);else if(sl==='pw')usePower(p);else useActive(p,'dp')}finally{p._lv=1;p.C.mods.pwr=pw0;if(dur0)S0.dur=dur0}
  if(p.cast&&p.cast.slot==null){p.cast.slot=i;p.cast.cost=costOf(c,id)}
  {const kd=skKind(c,S0);if(lv>=3&&(kd==='buff'||kd==='basic')&&p.kcd&&p.kcd[i]>0){if(kd==='buff'){cleanse(p);if(lv>=5)p.spv=Math.min(SP_MAX,(p.spv??0)+15)}else{setPB(p,'dmg',1.3,3);if(lv>=5)p.spv=Math.min(SP_MAX,(p.spv??0)+costOf(c,id)*.25)}}}
  p.kcd[i]=Math.max(.2,(p[sl+'Cd']||CAT[c][id].cd||1)*(1-.06*(lv-1)));(p.kcdM||(p.kcdM=[]))[i]=p.kcd[i];p[sl+'Cd']=0;p.kLast=i;updateHud()}
function kitStep(p,inp,dt,ctrl,nb,edge){if(p.remote&&inp._kp!=null&&inp._kp!==p.kpage){p.kpage=inp._kp;buildBar(p)}const B0=buffOf(p),cdt=dt*(B0&&B0.cdBoost||1);p.kcd=p.kcd||[];for(let i=0;i<KIT_MAX;i++)if(p.kcd[i]>0)p.kcd[i]-=cdt;
  if(p.remote&&inp._bt!=null)p.bullet=inp._bt;if(edge('blt')&&isGun(p))cycleBullet(p);
  if(edge('rot')){const n=kitPages(p);p.kpage=((p.kpage||0)+1)%n;if(n>1){floatTxt(p,'⟳ barra '+(p.kpage+1)+'/'+n,0xffd27a,.5);buildBar(p)}}
  for(let j=0;j<KIT_VIS;j++)if(edge('k'+(j+1))&&ctrl)useKit(p,(p.kpage||0)*KIT_VIS+j,nb)}
function barHTML(p){if(!(p.C.kit&&!p.cpu))return slotDefs(p).map(([c,id,,key],j)=>'<button class="sl'+(j===2?' gap':'')+'" data-p="'+p.i+'" data-s="'+(j+1)+'" title="'+CAT[c][id].n+' · '+costOf(c,id)+' SP"><b>'+(CAT[c][id].em||CAT[c][id].ico)+'</b><kbd>'+key+'</kbd><i></i></button>').join('');
  const n=kitPages(p);return kitSlots(p).map((s,j)=>s.e?'<button class="sl ks" data-p="'+p.i+'" data-j="'+j+'" title="'+CAT[s.c][s.id].n+' · '+costOf(s.c,s.id)+' SP"><b>'+(CAT[s.c][s.id].em||CAT[s.c][s.id].ico)+'</b><kbd>'+s.key+'</kbd><i></i></button>':'<button class="sl ks empty" disabled><b>·</b><kbd>'+s.key+'</kbd></button>').join('')+
    (n>1?'<button class="sl rot" data-p="'+p.i+'" title="Girar la barra"><b>⟳</b><kbd>'+(p.i&&!game.online?'U':'X')+'</kbd><em>'+((p.kpage||0)+1)+'/'+n+'</em></button>':'')}
function buildBar(p){const el_=document.getElementById('hp'+p.i);if(!el_)return;const bar=el_.querySelector('.bar');if(!bar)return;bar.innerHTML=barHTML(p);wireBar(el_)}
addEventListener('wheel',e=>{const b=e.target.closest&&e.target.closest('.bar');if(!b||game.state!=='play')return;const c=b.closest('.card');const p=c&&players[+c.id.slice(2)];if(p&&!p.cpu&&p.C.kit&&kitPages(p)>1)p.kclk='rot'},{passive:true});
function wireBar(root){root.querySelectorAll('.sl').forEach(b=>b.onclick=()=>{const p=players[+b.dataset.p];if(!p||p.cpu)return;
  if(b.classList.contains('rot'))p.kclk='rot';else if(b.dataset.j!=null)p.kclk='k'+(+b.dataset.j+1);else p.clk=+b.dataset.s})}
function barTick(p,el_){if(!(p.C.kit&&!p.cpu))return false;const S=kitSlots(p);el_.querySelectorAll('.sl.ks').forEach((b,j)=>{const s=S[j];if(!s||!s.e)return;const cd=(p.kcd&&p.kcd[s.i])||0,mx=(p.kcdM&&p.kcdM[s.i])||1,k=Math.max(0,Math.min(1,cd/mx));
    const ic=b.querySelector('i');if(ic)ic.style.height=(k*100)+'%';b.classList.toggle('rdy',k<=0);{let sv=b.querySelector('s');if(!sv){sv=document.createElement('s');b.appendChild(sv)}sv.textContent=cd>0?Math.ceil(cd):''}b.classList.toggle('nosp',(p.spv??100)<costOf(kitSlotOf(s.c),s.id))});return true}
// ===================== CORRER RÁPIDO: pisada al ritmo de la velocidad y pose de carrera =====================
function runPose(p,f,tgt,dt){const sp=p.spdNow||0,fast=f.walking>0&&sp>5.8&&!(p.poseT>0)&&!p.def&&!(p.stun>0)&&p.ground;p.sprintK=(p.sprintK||0)+((fast?1:0)-(p.sprintK||0))*Math.min(1,dt*8);
  if(p.sprintK<.02)return tgt;const k=p.sprintK,ph=(f.stepT||0)*Math.PI*2,L=(a,b)=>(a||0)+(b-(a||0))*k;tgt={...tgt};
  const ninja=p.ch.cls==='asesino'||p.ch.disc==='sombra'||WGRIP[p.ch.weapon]==='dagger';
  if(ninja){   // carrera del asesino: torso muy adelante, mirada al frente y los brazos estirados hacia la espalda
    tgt.sp=L(tgt.sp,-.66);tgt.hd=L(tgt.hd,.46);tgt.sy=L(tgt.sy,0);tgt.hy=L(tgt.hy,0);tgt.aFu=L(tgt.aFu,-.95);tgt.aFf=L(tgt.aFf,.18);tgt.aFx=L(tgt.aFx,.32);tgt.aNu=L(tgt.aNu,-.95);tgt.aNf=L(tgt.aNf,.18);tgt.aNx=L(tgt.aNx,.32);tgt.wbF=L(tgt.wbF,1.25);tgt.wbN=L(tgt.wbN,1.25)}
  else{const s=Math.sin(ph);   // carrera atlética: brazos que bombean contrarios a las piernas
    tgt.sp=L(tgt.sp,-.34);tgt.hd=L(tgt.hd,.2);tgt.aFu=L(tgt.aFu,.3+s*1.0);tgt.aFf=L(tgt.aFf,1.75);tgt.aNu=L(tgt.aNu,.3-s*1.0);tgt.aNf=L(tgt.aNf,1.75);tgt.sy=L(tgt.sy,s*.2)}
  // rodilla más alta al correr
  if(tgt.lFt!=null&&tgt.lFt>.3)tgt.lFt+=.25*k;if(tgt.lNt!=null&&tgt.lNt>.3)tgt.lNt+=.25*k;
  // polvo en los pies
  p.dustT=(p.dustT||0)-dt;if(k>.5&&p.dustT<=0){p.dustT=.07;const gy=groundAt(p.x,p.z)??p.y;spark(p.x-p.dir.x*.25+(R()-.5)*.2,gy+.06,p.z-p.dir.z*.25+(R()-.5)*.2,ninja?0xb8a8d8:0xc8b89a,.32)}
  return tgt}

function useDopa(p){useActive(p,'dp')}
function useCura(p){useActive(p,'cu')}
function stepProjs(dt){const {rx,rz,fx:cfx,fz:cfz}=camAxes();
  for(let i=projs.length-1;i>=0;i--){const q=projs[i];q.life-=dt;const px=q.x,pz=q.z;q.x+=q.dx*q.spd*dt;q.z+=q.dz*q.spd*dt;q.s.position.set(q.x,q.y,q.z);
    q.s.material.rotation=q.spin?q.life*8:Math.atan2((q.dx*cfx+q.dz*cfz)*Math.sin(el),q.dx*rx+q.dz*rz);
    let gone=q.life<=0;const gg=groundAt(q.x,q.z);if(gg!==null&&gg>q.y){gone=true;spark(q.x,q.y,q.z,0xb46bff,.5)}
    for(const o of enemiesOf(q.owner)){if(gone)break;if(!o.dead&&o.inv<=0&&q.y>o.y&&q.y<o.y+2.3){const sx=q.x-px,sz=q.z-pz,L2=sx*sx+sz*sz||1,u=Math.max(0,Math.min(1,((o.x-px)*sx+(o.z-pz)*sz)/L2));   // revisa todo el trayecto
      if(Math.hypot(o.x-(px+sx*u),o.z-(pz+sz*u))<.55){hit(q.owner,o,q.dx,q.dz,q.A);gone=true}}}
    if(!gone&&damageProps(q.x,q.z,.15,q.A.dmg,q.dx,q.dz,false))gone=true;
    if(gone){if(q.boom)shockwave(q.x,q.y-1,q.z,0xff7a2a,2.4);scene.remove(q.s);projs.splice(i,1)}}}

// ---------- cofres por tiempo jugado ----------
let chest=null;
const chestTex=canvasT(64,64,(c)=>{c.fillStyle='#6a3a1a';c.fillRect(0,0,64,64);c.fillStyle='#4a2812';for(let i=0;i<64;i+=8)c.fillRect(0,i,64,2);c.fillStyle='#e8b45a';c.fillRect(0,0,64,6);c.fillRect(0,58,64,6);c.fillRect(0,0,6,64);c.fillRect(58,0,6,64);c.fillRect(28,24,8,14)});
function spawnChest(){if(chest||!save.pending||game.online)return;let x,z,g,tries=0;
  do{x=MAP.center.x+(R()-.5)*8;z=MAP.center.z+(R()-.5)*8;g=groundAt(x,z);tries++}while((g===null||g>1.6||(MAP.id==='cripta'&&g<-.2))&&tries<60);
  if(g===null)return;const grp=new THREE.Group();const mt=new THREE.MeshStandardMaterial({map:chestTex,roughness:.6});
  const base=new THREE.Mesh(new THREE.BoxGeometry(.8,.5,.55),mt);base.position.y=.25;grp.add(base);const lid=new THREE.Mesh(new THREE.CylinderGeometry(.275,.275,.8,12,1,false,0,Math.PI),mt);lid.rotation.z=Math.PI/2;lid.position.y=.5;grp.add(lid);
  const glow=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,2.2,20,1,true),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));glow.position.y=1.1;grp.add(glow);
  const l=new THREE.PointLight(0xffc860,1.4,5,2);l.position.y=1;grp.add(l);grp.position.set(x,g,z);scene.add(grp);chest={grp,x,z,y:g,glow};flash('¡APARECIÓ UN COFRE!')}
function rollReward(k){const W_=k<=1?{raro:80,epico:20}:k===2?{raro:50,epico:45,legend:5}:k===3?{raro:25,epico:55,legend:20}:{epico:50,legend:50};
  const pool=[];for(const cat in CAT)for(const id in CAT[cat]){const it=CAT[cat][id];if(!it.free&&!owns(cat,id)&&W_[it.r])pool.push({cat,id,w:W_[it.r]})}
  if(!pool.length)return null;let r=R()*pool.reduce((s,q)=>s+q.w,0);for(const q of pool){r-=q.w;if(r<=0)return q}return pool[0]}
function grant(cat,id){save.owned[cat+':'+id]=1;persist()}
function openChest(){if(!chest)return;scene.remove(chest.grp);chest=null;const k=save.pending;save.pending=0;save.chests=k;
  const rw=rollReward(k);let html;
  if(rw){grant(rw.cat,rw.id);const it=CAT[rw.cat][rw.id];html='<div class="rw" style="--rc:'+RAR[it.r].c+'"><small>'+CAT_NAMES[rw.cat]+' · '+RAR[it.r].n+'</small><b>'+it.n+'</b><span>'+(it.d||'')+'</span></div>'}
  else{const pts=100*k;save.pts+=pts;html='<div class="rw" style="--rc:#e8b45a"><small>Ya tienes todo</small><b>+'+pts+' puntos</b></div>'}
  persist();for(let i=0;i<24;i++)spark(chest?0:players[0].x+(R()-.5)*2,players[0].y+R()*2.5,players[0].z+(R()-.5)*2,0xffd27a,.8);
  showModal('¡Cofre abierto! (premio '+k+')',html+'<p class="mut">Siguiente cofre a las '+chestHour(k+1)+' h de juego acumulado.</p>')}
function tickProgress(dt){if(game.state!=='play')return;const before=Math.floor(save.playSec/60);save.playSec+=dt;game.matchSec+=dt;
  if(Math.floor(save.playSec/60)>before){const m=Math.floor(save.playSec/60);const g=1+(save.char.cls==='mercante'&&m%4===0?1:0);save.pts+=g;persist();toast('+'+g+' punto'+(g>1?'s (mercante)':'')+' · '+fmtTime(save.playSec)+' jugados')}
  const k=save.chests+1;if(!save.pending&&save.playSec>=chestHour(k)*3600){save.pending=k;persist()}
  if(save.pending&&!chest)spawnChest();
  if(chest){chest.glow.rotation.y+=dt;chest.glow.material.opacity=.12+Math.sin(performance.now()/300)*.05}}
const fmtTime=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+' h '+m+' min':m+' min'};

// ---------- HUD ----------
function slotDefs(p){return [['sp',p.C.sp,'spCd',p.i?'7':'1'],['pw',p.C.pw,'pwCd',p.i?'8':'2'],['dp',p.C.dp,'dpCd',p.i?'9':'3'],['cu',p.C.cu,'cuCd',p.i?'0':'4']]}
function updateHud(){players.forEach(p=>{const el_=document.getElementById('hp'+p.i);if(!el_)return;
  const mh=maxHP(p),v=Math.max(0,Math.round(mh-p.pct)),fr=v/mh*100;{const pc=el_.querySelector('.pct'),sf=Math.max(0,(p.sta??staMax(p))/staMax(p));pc.innerHTML='<span class="hrt">❤</span>'+v;const h=pc.firstChild;h.style.animationDuration=(.32+.95*sf).toFixed(2)+'s';h.style.color=sf<.3?'#ff3a3a':sf<.6?'#ff8a6a':'#fff';pc.classList.toggle('hitf',p.hpFlash>0);
  const sb=el_.querySelector('.stb i');if(sb)sb.style.width=(sf*100)+'%';const gb=el_.querySelector('.gdb i');if(gb){gb.style.width=((p.grd??grdMax(p))/grdMax(p)*100)+'%';gb.parentNode.classList.toggle('brk',p.grdBroken>0);gb.parentNode.classList.toggle('on',p.gST>0)}}
  el_.querySelector('.pct').style.color=fr>60?'#fff':fr>35?'#ffd27a':fr>15?'#ff9a4a':'#ff4a3a';const hb=el_.querySelector('.hpb i');if(hb)hb.style.width=fr+'%';stsTick(p,el_);const shb=el_.querySelector('.hpb u');if(shb)shb.style.width=Math.min(100,(p.shieldHP||0)*2)+'%';
  el_.querySelector('.stk').innerHTML='<i></i>'.repeat(Math.max(0,p.stocks))+'<i class="off"></i>'.repeat(3-Math.max(0,p.stocks))})}
function buildHud(){const h=document.getElementById('hud');h.innerHTML='';
  players.forEach(p=>{if(p.mob)return;const d=document.createElement('div');d.className='card p'+p.i;d.id='hp'+p.i;
    d.innerHTML='<div class="face" style="border-color:'+PCOL[p.i]+'">'+(p.C.name||'?').slice(0,3).toUpperCase()+'</div><div><div class="who" style="color:'+PCOL[p.i]+'">'+(p.cpu?'CPU':'P'+(p.i+1))+'</div><div class="tn" style="color:'+PCOL[p.i]+'">'+p.C.name+'</div><div class="nm">'+p.C.name+' · '+p.C.role+'</div><div class="stk"></div><div class="sts"></div><div class="hpb"><i></i><u></u></div><div class="stb"><i></i><span>RESISTENCIA</span></div><div class="gdb"><i></i><span>GUARDIA</span></div><div class="spb"><i></i><span>SP</span></div><div class="bar">'+barHTML(p)+
      '</div><div class="pasv">'+pasList(p).map(P=>'<span title="'+P.n+'">'+P.em+'</span>').join('')+'</div></div><div class="pct">0%</div>';
    h.appendChild(d)});
  wireBar(h);updateHud()}
function stsTick(p,el_){const sti=el_.querySelector('.sts');if(sti){const L=fxList(p),key=L.map(e=>e.em+Math.ceil(e.t)).join();if(sti.dataset.k!==key){sti.dataset.k=key;sti.innerHTML=L.map(e=>'<span class="fx'+(e.bad?' bad':'')+'">'+e.em+(e.t>0?'<small>'+Math.ceil(e.t)+'s</small>':'')+'</span>').join('')}}}
function hudTick(){players.forEach(p=>{const el_=document.getElementById('hp'+p.i);if(!el_)return;stsTick(p,el_);const kitB=barTick(p,el_);
  if(!kitB)el_.querySelectorAll('.sl').forEach((b,j)=>{const [c,id,key]=slotDefs(p)[j];const k=Math.max(0,Math.min(1,p[key]/(CAT[c][id].cd*p.C.mods.cdr)));b.querySelector('i').style.height=(k*100)+'%';b.classList.toggle('rdy',k<=0)});
  const sb=el_.querySelector('.spb i');if(sb)sb.style.width=((p.spv??100))+'%';
  if(!kitB)el_.querySelectorAll('.sl').forEach((b,j)=>{const [c,id]=slotDefs(p)[j];b.classList.toggle('nosp',(p.spv??100)<costOf(c,id))});
  const pv=el_.querySelectorAll('.pasv span');pasList(p).forEach((P,j)=>{if(pv[j])pv[j].classList.toggle('on',p.pasFlashT>0&&p.pasFlash===P)});
  el_.classList.toggle('buff',p.buffT>0||pbv(p,'dmg')>1||p.armorT>0);el_.classList.toggle('eng',p.engaged)});
  if(typeof touchTick==='function')touchTick();
  const pt=document.getElementById('ptsBadge');if(pt)pt.textContent=save.pts+' pts · '+fmtTime(save.playSec)}
let flashT=0,flashTo=0;function flash(t){const f=document.getElementById('flash');f.textContent=t;f.style.opacity=1;flashT=1.4;clearTimeout(flashTo);flashTo=setTimeout(()=>{f.style.opacity=0;flashT=0},1400)}
let toastT=0;function toast(t){const e=document.getElementById('toast');e.textContent=t;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),2200)}
function showModal(title,html){const m=document.getElementById('modal');m.querySelector('h3').textContent=title;m.querySelector('.mb').innerHTML=html;m.classList.add('show')}
document.getElementById('modalOk').onclick=()=>document.getElementById('modal').classList.remove('show');

// ---------- partida ----------
function clearMatch(){propsReset();minionsClear();for(const q of players)q.st=null;players.forEach(removePlayer);players=[];projs.forEach(q=>scene.remove(q.s));projs.length=0;fx.forEach(e=>scene.remove(e.s));fx.length=0;if(chest){scene.remove(chest.grp);chest=null}}
// ---------- jefes con nombre y habilidad propia ----------
const BOSSES={10:{n:'El Portero',ab:['onda']},20:{n:'El Carnicero',ab:['furia']},30:{n:'La Bruja del Foso',ab:['fantasmas']},40:{n:'La Sombra',ab:['sombra']},
  50:{n:'El Espejo',ab:['clones']},60:{n:'El Titán',ab:['onda','furia']},70:{n:'El Liche',ab:['fantasmas','regen']},80:{n:'El Asesino Real',ab:['sombra','clones']},
  90:{n:'El Rey Caído',ab:['onda','regen','furia']},100:{n:'El Señor del Foso',ab:['fases','onda','clones']}};
const BOSS_AB={onda:'🌊 Onda de choque',furia:'😡 Furia al 50%',fantasmas:'👻 Invoca fantasmas',sombra:'🌑 Aparece a tu espalda',clones:'👥 Invoca clones',regen:'💚 Se regenera',fases:'💀 Dos fases'};
function bossAI(p,dt){const B=p.bossDef;if(!B||p.dead||game.state!=='play')return;const me=players[0];if(!me||me.dead)return;p.abT=(p.abT||0)-dt;const hp=1-p.pct/maxHP(p);
  if(B.ab.includes('fases')&&!p.phase2&&hp<.5){p.phase2=true;p.pct=Math.max(0,p.pct-maxHP(p)*.4);p.sta=staMax(p);p.wrap.scale.multiplyScalar(1.12);setPB(p,'dmg',1.3,999);setPB(p,'spd',1.15,999);flash('¡'+B.n.toUpperCase()+' · SEGUNDA FASE!');aura(p,0xff2a2a,2.2);shake(.3)}
  if(B.ab.includes('furia')&&!p.enraged&&hp<.5){p.enraged=true;setPB(p,'dmg',1.4,999);setPB(p,'spd',1.2,999);floatTxt(p,'😡 ¡FURIA!',0xff4a2a,.9);aura(p,0xff4a2a,1.8);(p.fxOn||(p.fxOn={})).furia={em:'😡',t:999}}
  if(B.ab.includes('regen')&&(p.noHit||0)>2&&p.pct>0)p.pct=Math.max(0,p.pct-maxHP(p)*.012*dt);
  if(p.abT>0)return;const opts=B.ab.filter(a=>['onda','fantasmas','sombra','clones'].includes(a));if(!opts.length){p.abT=99;return}
  const a=opts[(R()*opts.length)|0];p.abT=(a==='onda'?6:a==='sombra'?8:13)*(p.phase2?.7:1);
  if(a==='onda'){floatTxt(p,'🌊',0x9fd8ff,.6);p.tellT=.6;setTimeout(()=>{if(!p.dead&&game.state==='play')ringHit(p,3.2,{dmg:p.C.atk.dmg*1.4,kb:1.2,stun:.4},0x9fd8ff)},600)}
  else if(a==='fantasmas')summon(p,'fantasma',3,8);
  else if(a==='clones')summon(p,'clon',2,7);
  else if(a==='sombra'){for(let i=0;i<14;i++)spark(p.x+(R()-.5),p.y+R()*2,p.z+(R()-.5),0x5a3a8a,.5);const nx=me.x-me.dir.x*1.1,nz=me.z-me.dir.z*1.1;if(groundAt(nx,nz)!==null){p.x=nx;p.z=nz}
    const dx=me.x-p.x,dz=me.z-p.z,d=Math.hypot(dx,dz)||1;p.dir={x:dx/d,z:dz/d};for(let i=0;i<14;i++)spark(p.x+(R()-.5),p.y+R()*2,p.z+(R()-.5),0x8a5aff,.5);floatTxt(p,'🌑',0xb48aff,.6)}}
// ---------- enemigos élite (aura y una ventaja) ----------
const ELITES={veloz:{n:'Veloz',em:'⚡',col:0x6ad8ff},espinas:{n:'Espinas',em:'🌵',col:0x8aff6a},regenera:{n:'Regenera',em:'💚',col:0x6dff8e},coloso:{n:'Coloso',em:'🗿',col:0xffb02a}};
function makeElite(p){const k=Object.keys(ELITES)[(R()*4)|0],E=ELITES[k];p.elite=k;(p.fxOn||(p.fxOn={})).elite={em:E.em,t:999};
  if(k==='veloz')p.C.speed*=1.3;if(k==='coloso'){p.C.maxHP=Math.round(p.C.maxHP*1.6);p.wrap.scale.multiplyScalar(1.15);p.C.weight=(p.C.weight||1)*1.3}
  const ring=new THREE.Mesh(new THREE.RingGeometry(.55,.75,24),new THREE.MeshBasicMaterial({color:E.col,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending}));ring.rotation.x=-Math.PI/2;scene.add(ring);p.eliteRing=ring;return E}
function eliteTick(p,dt){if(!p.elite||p.dead)return;if(p.eliteRing){p.eliteRing.position.set(p.x,p.y+.04,p.z);p.eliteRing.material.opacity=.45+Math.sin(game.matchSec*6)*.2}
  if(p.elite==='regenera'&&p.pct>0)p.pct=Math.max(0,p.pct-maxHP(p)*.02*dt)}
// ---------- cofre del jefe: una pieza de equipo segura ----------
function bossChest(){const pool=[];for(const c of ['head','face','torso','back','neck','arm','legs','feet','weapon'])for(const id in CAT[c]){const it=CAT[c][id];if(!owns(c,id)&&it.price&&!it.cls)pool.push([c,id])}
  if(!pool.length){const g=60;save.pts+=g;persist();return 'Ya tienes todo el equipo: +'+g+' pts'}
  const [c,id]=pool[(R()*pool.length)|0];save.owned[c+':'+id]=1;persist();const it=CAT[c][id];return (it.em||it.ico||'🎁')+' '+it.n+' <small style="color:'+(RAR[it.r]||RAR.comun).c+'">('+(RAR[it.r]||RAR.comun).n+')</small>'}
// ---------- mis mejores partidas (récords en este dispositivo) ----------
function saveRun(lv,won){const L=save.waveRuns||(save.waveRuns=[]);L.push({lv,k:WAVE.kills,t:Math.round(game.matchSec),d:new Date().toLocaleDateString('es-MX'),c:save.char.name||'Peleador'});
  L.sort((a,b)=>b.lv-a.lv||a.t-b.t);L.length=Math.min(L.length,5);persist()}
function runsHTML(){const L=save.waveRuns||[];if(!L.length)return '';return '<div class="runs"><b>🏆 Mis mejores partidas</b>'+L.map((r,i)=>'<div>'+(i+1)+'. Nivel '+r.lv+' · '+r.k+' bajas · '+fmtTime(r.t)+' · '+r.d+'</div>').join('')+'</div>'}
// ---------- íconos sobre la cabeza: dopas activas, buffs, debuffs y estados ----------
function fxList(p){const L=[],F=p.fxOn||{},add=(em,t,bad)=>{if(em)L.push({em,t:t??0,bad})};for(const k in F)add(F[k].em,F[k].t>90?0:F[k].t);
  if(p.buff&&p.buffT>0){const B=CAT.dp[p.buff];if(B&&!F['dp_'+p.buff])add(B.em||B.ico,p.buffT)}
  if(p.gST>0)add('🛡',p.gST);if(p.vanT>0)add('🌫',p.vanT);if(p.burT>0)add('⛏',p.burT);if(p.armorT>0)add('🪨',p.armorT);if(p.hotT>0)add('💚',p.hotT);if(p.shieldHP>0)add('🔰',0);
  const pb=p.pb||{},pt=k=>pb[k]&&pb[k].t>0&&pb[k].t<90?pb[k].t:0;if(pb.dmg&&pb.dmg.t>0&&pb.dmg.v>1&&!F.food_dmg)add('💢',pt('dmg'));if(pb.dodge&&pb.dodge.t>0)add('🌀',pt('dodge'));if(pb.spd&&pb.spd.t>0&&!F.food_spd)add(pb.spd.v>1?'⚡':'🐌',pt('spd'),pb.spd.v<1);if(pb.take&&pb.take.t>0&&pb.take.v<1&&!F.food_take)add('🧱',pt('take'));
  if(p.grdBroken>0)add('💔',p.grdBroken,1);
  const S=p.st||{},m={burn:'quemar',bleed:'desangrar',slow:'congelar',wet:'mojar',shock:'electro',curse:'embrujar'};for(const k in m)if(S[k]>0)add(ELEM[m[k]].em+(k==='bleed'&&S.bleedN>1?S.bleedN:''),S[k],1);if(S.poison>0)add('☠',S.poison,1);
  if(p.regK===0&&p.pct>0)add('🚫',0,1);if(p.silT>0)add('🤐',p.silT,1);return L}
function fxIcons(p){return fxList(p).map(e=>e.em+(e.t>0?Math.ceil(e.t):'')).join('|')}
function iconTex(s){const L=s.split('|').map(x=>{const m=x.match(/^(.*?)(\d+)?$/u);return m});const n=L.length,c=makeCanvas(Math.max(36,n*34+6),46),g=c.getContext('2d');
  g.fillStyle='rgba(10,8,14,.6)';g.beginPath();g.roundRect?g.roundRect(0,0,c.width,46,10):g.rect(0,0,c.width,46);g.fill();g.textAlign='center';
  L.forEach((m,i)=>{const x=20+i*34,raw=m[0];const tm=raw.match(/(\d+)$/),em=tm?raw.slice(0,raw.length-tm[1].length):raw;g.font='22px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.textBaseline='middle';g.fillText(em,x,17);
    if(tm){g.font='bold 12px Inter, sans-serif';g.fillStyle='#fff';g.fillText(tm[1]+'s',x,38)}});const t=new THREE.CanvasTexture(c);t.userData={w:c.width,h:46};return t}
function fxIconTick(dt){cageTick(dt);for(const p of players){const F=p.fxOn;if(F)for(const k in F){F[k].t-=dt;if(F[k].t<=0)delete F[k]}
    eliteTick(p,dt);if(p.bossDef&&!p.remote)bossAI(p,dt);
    const s=p.dead?'':fxIcons(p);if(s!==p.icoStr){p.icoStr=s;if(!p.icoS){p.icoS=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false}));p.icoS.renderOrder=13;p.icoS.center.set(.5,0);scene.add(p.icoS)}
      if(p.icoS.material.map)p.icoS.material.map.dispose();if(s){const t=iconTex(s);p.icoS.material.map=t;p.icoS.material.needsUpdate=true;p.icoS.scale.set(t.userData.w/46*.5,.5,1)}p.icoS.visible=!!s}
    if(p.icoS&&p.icoS.visible){const top=(p.wrap?p.wrap.scale.y/MSCALE:1);p.icoS.position.set(p.x,p.y+3.0*top,p.z)}}}

// ===================== ÓRDENES POR VOZ: habilidades, balas, armas, objetivo, cámara y gestos =====================
// Usa el reconocimiento de voz del navegador (Chrome/Edge en computadora y Android; Safari en iPhone con fallas). Se prende y apaga con el botón 🎤.
const SRc=window.SpeechRecognition||window.webkitSpeechRecognition;
const VOZ={on:false,rec:null,busy:false,last:'',lastT:0,swapT:0};
const vnorm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ ]/g,' ').replace(/\s+/g,' ').trim();
const vcomp=s=>vnorm(s).replace(/ /g,'');
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let pr=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const cu=[i];for(let j=1;j<=n;j++)cu[j]=Math.min(pr[j]+1,cu[j-1]+1,pr[j-1]+(a[i-1]===b[j-1]?0:1));pr=cu}return pr[n]}
// ¿la frase dice este nombre? junto, separado o con un error chico
function saysName(u,name){const c=vcomp(name),uc=u.replace(/ /g,'');if(c.length<3)return false;if(uc.includes(c))return true;const tol=c.length>=9?2:c.length>=5?1:0;if(!tol)return false;
  const w=u.split(' '),k=vnorm(name).split(' ').length;for(let i=0;i<w.length;i++)for(let L=Math.max(1,k-1);L<=k+1&&i+L<=w.length;L++)if(lev(w.slice(i,i+L).join(''),c)<=tol)return true;return false}
const vMe=()=>players.find(q=>q&&!q.cpu&&!q.remote&&(game.online||q.i===0));
const vLog=(()=>{const d=document.createElement('div');d.id='vozLog';document.body.appendChild(d);return d})();
function vSay(txt,ok){vLog.innerHTML='🎤 '+txt;vLog.className=ok===true?'ok':ok===false?'no':'';vLog.style.opacity=1;clearTimeout(vLog._t);vLog._t=setTimeout(()=>vLog.style.opacity=0,2200)}
function pressKey(code,ms=140){keys[code]=true;setTimeout(()=>{keys[code]=false},ms)}
// cambiar de arma en plena pelea: cambia el modelo, el estilo de ataque y las estadísticas
function swapWeapon(p,id,fromNet){if(!p||!CAT.weapon[id]||p.ch.weapon===id)return false;const M=p.M;
  if(M.wpn)for(const w of M.wpn)w.g.parent&&w.g.parent.remove(w.g);if(M.wx)for(const g of M.wx)g.parent&&g.parent.remove(g);M.wpn=[];M.wx=[];
  p.ch.weapon=id;weaponModel(M,id);M.root.traverse(o=>{if(o.isMesh&&o.material!==DOJO.R3.inkMat)o.castShadow=true});
  const kit=p.C.kit,dm=p.dummy?p.C.maxHP:null;p.C=specFrom(p.ch);if(kit)p.C.kit=kit;if(dm)p.C.maxHP=dm;p.combo=0;p.cd=.3;p.poseT=0;p.fireT=0;
  for(let i=0;i<14;i++)spark(p.x+(R()-.5)*.8,p.y+.8+R()*1.2,p.z+(R()-.5)*.8,0xffd27a,.4);floatTxt(p,'⚔ '+CAT.weapon[id].n,0xffd27a,.9);sfx('anvil');
  if(game.online&&!fromNet&&!p.remote)netSend({t:'wpn',id});buildHud();return true}
// las órdenes
function vSkill(me,u){let hit=null;if(me&&me.C.kit)me.C.kit.forEach((e,i)=>{if(!e)return;const it=CAT[kitCat(e)][kitId(e)];if(it&&saysName(u,it.n)&&(!hit||it.n.length>hit[1].n.length))hit=[i,it]});return hit}
function vozCmd(raw,interim){const u=vnorm(raw);if(!u)return false;const me=vMe();
  // mientras hablas sólo se atienden habilidades de tu barra (lo más rápido); lo demás espera la frase completa
  if(interim){if(!me||game.state!=='play'||/\b(arma|cambia|cambiar|usa|usar|saca|sacar|equipa|equipar|bala|balas|objetivo|barra|camara)\b/.test(u))return false;const h=vSkill(me,u);if(!h||(me.kcd&&me.kcd[h[0]]>0))return false;useKit(me,h[0],true);VOZ.last=u;VOZ.lastT=performance.now();vSay(raw+' → '+h[1].n,true);return true}const now=performance.now();if(u===VOZ.last&&now-VOZ.lastT<1500)return;
  const done=t=>{VOZ.last=u;VOZ.lastT=now;vSay(raw+' → '+t,true)};
  // partida y cámara (sirven también fuera de la pelea)
  if(/\b(revancha|otra vez|de nuevo)\b/.test(u)&&game.state==='over'){rematch();return done('revancha')}
  if(/\b(rendirme|me rindo|rendirse)\b/.test(u)&&game.state==='play'){askSurrender();return done('¿rendirte?')}
  if(/\bcamara (dinamica|fija)\b|\bcambiar camara\b/.test(u)){toggleCam();return done('cámara')}
  if(/\bgirar camara\b|\bgira la camara\b/.test(u)){rotate(/izquierda/.test(u)?-1:1);return done('girar cámara')}
  if(/\bvista (lateral|isometrica)\b/.test(u)){toggleView();return done('vista')}
  // armas: «arma katares», «cambiar a minigun», «usa la lanza» o sólo el nombre del arma
  {const wantW=/\b(arma|cambia|cambiar|usa|usar|saca|sacar|equipa|equipar)\b/.test(u);let best=null;
    for(const id in CAT.weapon){const w=CAT.weapon[id];if(!w||w.hidden||!w.n)continue;const nm=[w.n,id,w.n.split(' ')[0]];if(nm.some(n=>n.length>=4&&saysName(u,n))){if(!best||w.n.length>best[1].n.length)best=[id,w]}}
    if(best&&(wantW||!/\b(bala|balas)\b/.test(u)&&!vSkill(me,u))){const [id,w]=best;if(!owns('weapon',id))return vSay(raw+' → no tienes '+w.n,false);
      if(me&&game.state==='play'){if(now-VOZ.swapT<1500)return vSay(raw+' → espera para cambiar otra vez',false);VOZ.swapT=now;swapWeapon(me,id)}
      save.char.weapon=id;persist();if(game.state==='menu'&&typeof refreshPreview==='function')refreshPreview();return done('arma '+w.n)}}
  if(!me||game.state!=='play')return vSay(raw+' → (fuera de la pelea)',false);
  // balas del pistolero
  if(/\bbala|balas|municion\b/.test(u)){if(!isGun(me))return vSay(raw+' → no traes arma de fuego',false);
    const map=[[/fuego|ignea|incendiaria/,1],[/hielo|gelida|congelante/,2],[/electric|rayo|trueno/,3],[/agua/,4],[/veneno/,5],[/perforante|perfora/,6],[/explosiva|explota|bomba/,7],[/normal|comun/,0]];
    for(const [re,i] of map)if(re.test(u)){me.bullet=i;const b=BULLETS[i];floatTxt(me,b.em+' Balas: '+b.n,parseInt(b.col.slice(1),16),.8);return done('balas '+b.n)}
    cycleBullet(me);return done('siguiente bala')}
  // barra y objetivo
  if(/\b(girar barra|gira la barra|siguiente barra|cambiar barra)\b/.test(u)){const n=kitPages(me);me.kpage=((me.kpage||0)+1)%n;buildBar(me);return done('barra '+(me.kpage+1)+'/'+n)}
  if(/\bobjetivo\b/.test(u)){const E=enemiesOf(me).filter(x=>x&&!x.dead);if(!E.length)return vSay(raw+' → no hay enemigos',false);
    if(/jefe/.test(u)){const b=E.find(x=>x.boss||x.isBoss);if(b){me.tgt=b;floatTxt(b,'🎯',0xff6a6a,.5);return done('objetivo: jefe')}}
    if(/cercano/.test(u)){me.tgt=null;me.tgt=pickTarget(me);}else{const i=E.indexOf(me.tgt);me.tgt=E[(i+1)%E.length]}floatTxt(me.tgt,'🎯',0xff6a6a,.5);return done('siguiente objetivo')}
  // gestos
  for(const k in EMOTES){const E=EMOTES[k];if(saysName(u,E.n)||saysName(u,k)){me.ch.emote=k;pressKey(CTRL[game.online?0:me.i].em[0]);return done('gesto '+E.n)}}
  // habilidades de tu barra, por su nombre
  {const hit=vSkill(me,u);
    if(hit){const [i,it]=hit;if((me.kcd&&me.kcd[i]>0)){return vSay(raw+' → '+it.n+' en recarga ('+Math.ceil(me.kcd[i])+' s)',false)}useKit(me,i,true);return done(it.n)}}
  vSay(raw+' → ¿?',false)}
function vozStart(){if(!SRc){showModal('Órdenes por voz','<p>Este navegador no tiene reconocimiento de voz. Funciona en <b>Chrome</b> o <b>Edge</b> (computadora y Android) y en <b>Safari</b> de iPhone.</p>');return}
  if(!VOZ.rec){const r=new SRc();r.lang='es-MX';r.continuous=true;r.interimResults=true;r.maxAlternatives=2;VOZ.rec=r;
    VOZ.done=new Set();r.onstart=()=>VOZ.done.clear();
    r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const R_=e.results[i],t=R_[0].transcript;if(VOZ.done.has(i))continue;
        if(R_.isFinal){VOZ.done.add(i);vozCmd(t)}else if(vozCmd(t,true))VOZ.done.add(i)}};
    r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){VOZ.on=false;vozLbl();vSay('no hay permiso para el micrófono',false)}};
    r.onend=()=>{VOZ.busy=false;if(VOZ.on)setTimeout(()=>{if(VOZ.on&&!VOZ.busy)try{VOZ.rec.start();VOZ.busy=true}catch(_){}},250)}}
  try{VOZ.rec.start();VOZ.busy=true}catch(_){}VOZ.on=true;vozLbl();vSay('escuchando… di el nombre de una habilidad, «bala de fuego», «arma lanza»…')}
function vozStop(){VOZ.on=false;try{VOZ.rec&&VOZ.rec.stop()}catch(_){}vozLbl();vSay('micrófono apagado')}
function vozLbl(){const b=document.getElementById('vozB');if(b){b.textContent=VOZ.on?'🎤 Voz: sí':'🎙 Voz';b.classList.toggle('on',VOZ.on)}}
function vozButton(){const T=document.getElementById('tools');if(!T||document.getElementById('vozB'))return;const b=document.createElement('button');b.id='vozB';b.onclick=()=>VOZ.on?vozStop():vozStart();T.appendChild(b);vozLbl()}
setInterval(vozButton,1000);
addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat&&!(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)))VOZ.on?vozStop():vozStart()});

// ===================== CONTROL (GAMEPAD): Steam Deck, Xbox, PlayStation =====================
// Mando 1 → jugador 1 (o tú en línea), mando 2 → jugador 2. Se lee con la Gamepad API del navegador.
const PAD={prev:[{},{}],list:[],seen:false};
const padDz=v=>Math.abs(v)<.22?0:(v-Math.sign(v)*.22)/.78;
function padRead(){const L=navigator.getGamepads?[...navigator.getGamepads()].filter(g=>g&&g.connected):[];PAD.list=L;
  if(L.length&&!PAD.seen){PAD.seen=true;document.body.classList.add('pad');toast('🎮 Control conectado: '+(L[0].id.split('(')[0].trim()||'mando'))}
  if(!L.length&&PAD.seen){PAD.seen=false;document.body.classList.remove('pad')}
  for(let i=0;i<2;i++){const g=L[i],pv=PAD.prev[i];if(!g)continue;const b=j=>!!(g.buttons[j]&&(g.buttons[j].pressed||g.buttons[j].value>.5)),ed=j=>b(j)&&!pv[j];
    // fuera de la pelea: A = revancha al terminar, Menú = menú; en la pelea: Menú = rendirse, stick derecho = girar cámara / cambiar objetivo
    if(ed(9)){if(game.state==='play')askSurrender();else if(game.state==='over')openMenu('main')}
    if(ed(0)&&game.state==='over')rematch();
    const rx=padDz(g.axes[2]||0),ry=padDz(g.axes[3]||0);
    if(Math.abs(rx)>.75&&!pv.rx)rotate(rx>0?1:-1);
    if(ry<-.75&&!pv.ry&&game.state==='play'){const me=players.find(q=>q&&!q.cpu&&!q.remote&&(game.online||q.i===i));if(me){const E=enemiesOf(me).filter(x=>x&&!x.dead);if(E.length){const k=E.indexOf(me.tgt);me.tgt=E[(k+1)%E.length];floatTxt(me.tgt,'🎯',0xff6a6a,.5)}}}
    for(let j=0;j<17;j++)pv[j]=b(j);pv.rx=Math.abs(rx)>.75;pv.ry=ry<-.75}}
function padInput(i){const g=PAD.list[i];if(!g)return null;const b=j=>!!(g.buttons[j]&&(g.buttons[j].pressed||g.buttons[j].value>.5));
  let sx=padDz(g.axes[0]||0),sy=-padDz(g.axes[1]||0);if(b(15))sx=1;if(b(14))sx=-1;if(b(12))sy=1;if(b(13))sy=-1;
  return {sx,sy,atk:b(0),jump:b(1),def:b(2),k1:b(3),k2:b(4),k3:b(5),k4:b(6),k5:b(7),rot:b(8),em:b(10),blt:b(11)}}
{const ri0=readInput;readInput=function(p){const I=ri0(p);if(!I||I===NOIN||p.remote||p.cpu||p.dummy)return I;const G=padInput(game.online?0:p.i);if(!G)return I;
  const o={...I};if(G.sx||G.sy){o.sx=G.sx;o.sy=G.sy}for(const k of ['atk','jump','def','k1','k2','k3','k4','k5','rot','em','blt'])o[k]=o[k]||G[k];
  if(!p.C.kit){o.sp=o.sp||G.k1;o.pw=o.pw||G.k2;o.dp=o.dp||G.k3;o.cu=o.cu||G.k4}return o}}
addEventListener('gamepadconnected',()=>padRead());


// ---------- el piso se cuartea con poderes y golpes fuertes ----------
const CRACKS=[];
const T_crack=(()=>{const c=makeCanvas(128,128),x=c.getContext('2d');x.lineCap='round';
  const br=(px,py,a,len,w,d)=>{if(d>4||len<4)return;let X=px,Y=py;x.lineWidth=w;x.beginPath();x.moveTo(X,Y);const n=4+(Math.random()*3|0);for(let i=0;i<n;i++){a+=(Math.random()-.5)*.7;X+=Math.cos(a)*len/n;Y+=Math.sin(a)*len/n;x.lineTo(X,Y);if(Math.random()<.35)br(X,Y,a+(Math.random()<.5?-1:1)*(.5+Math.random()*.6),len*.5,w*.6,d+1)}x.stroke()};
  x.strokeStyle='rgba(18,14,10,.95)';for(let k=0;k<9;k++)br(64,64,k/9*6.28+Math.random()*.4,40+Math.random()*22,3.2,0);
  x.strokeStyle='rgba(255,240,220,.18)';x.lineWidth=1;for(let k=0;k<9;k++){x.beginPath();x.arc(64,64,8+k*2,0,6.28);x.stroke()}
  const gr=x.createRadialGradient(64,64,0,64,64,22);gr.addColorStop(0,'rgba(20,16,12,.7)');gr.addColorStop(1,'rgba(20,16,12,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
function floorCrack(x,z,size){if(!MAP||game.state==='menu')return;const y=groundAt(x,z);if(y==null)return;let fl=null;for(const f of (MAP.floats||[]))if(x>f.x0&&x<f.x1&&z>f.z0&&z<f.z1)fl=f;
  const yy=fl?fl.top:y;const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:T_crack,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  m.rotation.set(-Math.PI/2,0,R()*6.28);m.scale.setScalar(.2);m.position.set(x,yy+.02,z);m.renderOrder=2;scene.add(m);CRACKS.push({m,t:0,s:size});
  if(CRACKS.length>14){const o=CRACKS.shift();scene.remove(o.m)}
  for(let i=0;i<Math.round(6+size*3);i++){const a=R()*6.28,r=R()*size*.4;spark(x+Math.cos(a)*r,yy+.1+R()*.4,z+Math.sin(a)*r,0x9a8a7a,.45)}}
function crackTick(dt){for(let i=CRACKS.length-1;i>=0;i--){const c=CRACKS[i];c.t+=dt;c.m.scale.setScalar(c.s*Math.min(1,.2+c.t*9));const k=c.t>7?Math.max(0,1-(c.t-7)/2):1;c.m.material.opacity=k;if(c.t>9||game.state==='menu'){scene.remove(c.m);CRACKS.splice(i,1)}}}
{const sw0=shockwave;shockwave=function(x,y,z,col,size=4){sw0(x,y,z,col,size);if(size>=2.4&&game.state==='play')floorCrack(x,z,Math.min(4.2,size*.62))}}
{const ad1=applyDmg;applyDmg=function(a,o,A){ad1(a,o,A);if(game.state==='play'&&o.ground&&(A.crit&&A.kb>=1.1||A.kb>=1.6||A.dmg>=16))floorCrack(o.x+(R()-.5)*.4,o.z+(R()-.5)*.4,A.dmg>=16||A.crit?1.6:1.2)}}
// ===================== MONJE: mano limpia, esferas de energía, Furia y Golpe Asura =====================
// Pelea con los puños (daño neutro), combos agresivos y rápido; poca vida, pero el equipo de defensa le rinde 50% más
// y le da resistencia contra golpes y magia. Al pegar junta esferas de energía (hasta 4) que giran a su alrededor.
Object.assign(CAT.cls.monje,{d:'Artes marciales a mano limpia: combos agresivos y rápido. Poca vida, pero su equipo de defensa le rinde 50% más y lo hace resistente a golpes y magia. Al pegar junta esferas de energía; con 4 entra en Furia y desata el Golpe Asura.',
  speed:5.4,dmg:1.12,cd:.82,combo:[['jabW','jab'],['crossW','cross'],['hookW','hook'],['chamber','highkick']]});
Object.assign(CAT.cls.monje.kit,{weapon:'punos',sp:'cienPunos',pw:'asura',dp:'furia'});
CLS_BASE.monje={agi:5,fue:5,vit:0,des:2};
CAT.dp.furia={n:'Furia',cls:'monje',d:'Consume tus 4 esferas de energía. Por 12 s: +30% de ataque, −25% de daño físico, −25% de daño mágico y +10% de velocidad. Sólo en Furia puedes lanzar el Golpe Asura.',r:'comun',free:1,cd:20,ico:'🔥',em:'🔥',dur:12,col:0xff5a2a,act:'furia'};
CAT.cu&&CAT.cu!==CAT.dp&&(CAT.cu.furia=CAT.dp.furia);
Object.assign(CAT.pw.asura,{free:1,d:'Sólo en Furia. Gastas todo tu SP: daño = tu ataque × (8 + SP ÷ 10) + 25 + 15 por nivel (como en Ragnarok). Termina la Furia y no recuperas SP por 6 s. Se corta si te pegan. · Casteo 0.7 s (individual) · se interrumpe'});
CAT.pw.asura.cast.t=.7;
function monkApply(ch,C){if(ch.cls!=='monje')return C;C.maxHP=Math.round((C.maxHP||100)*.85);
  // la defensa del equipo vale 50% más y se vuelve resistencia física y mágica
  let d=0;for(const s of SLOTS){const x=CAT[s]&&CAT[s][ch[s]];if(x&&x.st&&x.st.def>0)d+=x.st.def}C.mods.take*=Math.max(.65,1-d*1.5*.03);
  C.res=C.res||{};for(const k of ['quemar','congelar','electro','embrujar','aturdir'])C.res[k]=Math.min(.6,(C.res[k]||0)+d*.03);
  if(ch.weapon==='punos'&&!(ch.ench&&ch.ench!=='ninguno'))C.elem=null;return C}
// esferas de energía girando
const T_sphere=(()=>{const c=makeCanvas(32,32),g=c.getContext('2d'),gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,230,1)');gr.addColorStop(.35,'rgba(255,190,80,.95)');gr.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})();
function monkGain(p){if(p.ch.cls!=='monje'||p.dead)return;p.sphHits=(p.sphHits||0)+1;if(p.sphHits<3)return;p.sphHits=0;if((p.spheres||0)>=4)return;p.spheres=(p.spheres||0)+1;sfx('magic');
  if(p.spheres===4)floatTxt(p,'🔥 ¡4 esferas! Furia lista',0xff9a3a,.9);else floatTxt(p,'● esfera '+p.spheres+'/4',0xffc06a,.5)}
function monkTick(dt){for(const p of players){if(!p)continue;const n=p.ch&&p.ch.cls==='monje'&&!p.dead&&game.state!=='menu'?(p.spheres||0):0;
    if(!p.sphS){if(!n)continue;p.sphS=[0,1,2,3].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:T_sphere,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));s.scale.set(.34,.34,1);scene.add(s);return s})}
    const t=performance.now()/1000;p.sphS.forEach((s,i)=>{s.visible=i<n;if(!s.visible)return;const a=t*2.6+i*Math.PI/2;s.position.set(p.x+Math.cos(a)*.75,p.y+1.25+Math.sin(t*3+i)*.12,p.z+Math.sin(a)*.75);const k=p.furyT>0?1.3:1;s.scale.set(.34*k,.34*k,1)});
    if(p.furyT>0){p.furyT-=dt;if(R()<.5)spark(p.x+(R()-.5)*.8,p.y+.2+R()*1.8,p.z+(R()-.5)*.8,R()<.5?0xff5a2a:0xffb04a,.4);if(p.furyT<=0)floatTxt(p,'Furia terminó',0xcfd6e0,.6)}
    if(p.spBlockT>0)p.spBlockT-=dt;if(p.steelT>0){p.steelT-=dt;if(R()<.3)spark(p.x+(R()-.5)*.9,p.y+.3+R()*1.6,p.z+(R()-.5)*.9,0xd8e0ea,.35);if(p.steelT<=0)floatTxt(p,'Cuerpo de acero terminó',0xcfd6e0,.6)}}}
function _fu(){}

{const sc1=startCast;startCast=function(p,S,k){if(S!==CAT.pw.asura)return sc1(p,S,k);if(!(p.furyT>0)){floatTxt(p,'Golpe Asura: sólo en Furia',0xff9a3a,.7);return true}
  const spAll=(p.spv??0)+(S.cost||0),r=sc1(p,S,k);if(p.cast&&p.cast.S===S){
    const lv=p._lv||1,atk=(p.C.atk.dmg||8)*pbv(p,'dmg'),dmg=atk*(8+spAll/10)+25+15*lv;p.cast.C={...p.cast.C,dmg:dmg/Math.max(.5,k||1)};p.spv=0;p.spheres=0;p.spBlockT=6;p.furyT=.01;floatTxt(p,'💥 ASURA · '+Math.round(dmg),0xff7a2a,1)}return r}}
{const ad2=applyDmg;applyDmg=function(a,o,A){ad2(a,o,A);if(a&&a!==o&&a.ch&&a.ch.cls==='monje'&&!A.thorn&&game.state==='play')monkGain(a)}}
CAT.dp.cuerpoAcero={n:'Cuerpo de acero',cls:'monje',d:'Consume tus 4 esferas. Por 30 s recibes 75% menos daño (físico y mágico), pero caminas 40% más lento, atacas 25% más lento, no esquivas y no puedes usar ninguna habilidad activa (las pasivas siguen solas).',r:'raro',price:160,cd:40,ico:'🛡',em:'🛡',dur:30,col:0xb8c4d0,act:'acero'};
function aceroUse(p,S){if(S.act!=='acero')return false;if((p.spheres||0)<4){floatTxt(p,'Necesitas 4 esferas ('+(p.spheres||0)+'/4)',0xffc06a,.8);return true}
  p.spheres=0;p.steelT=S.dur;setPB(p,'take',.25,S.dur);setPB(p,'spd',.6,S.dur);aura(p,S.col,1.5);floatTxt(p,'🛡 ¡CUERPO DE ACERO!',S.col,1);sfx('anvil');return true}
{const sa1=startAttack;startAttack=function(p){sa1(p);if(p.steelT>0)p.cd=(p.cd||0)*1.33}}
{const py0=pay;pay=function(p,slot){if(p.steelT>0){if((p.noSpT||0)<performance.now()){p.noSpT=performance.now()+900;floatTxt(p,'🛡 Cuerpo de acero: sin habilidades',0xb8c4d0,.8)}return false}return py0(p,slot)}}
function furiaUse(p,S){if(S.act!=='furia')return false;if((p.spheres||0)<4){floatTxt(p,'Necesitas 4 esferas ('+(p.spheres||0)+'/4)',0xffc06a,.8);p.dpCd=.5;return true}
  p.spheres=0;p.furyT=S.dur;setPB(p,'dmg',1.3,S.dur);setPB(p,'take',.75,S.dur);setPB(p,'spd',1.1,S.dur);aura(p,S.col,1.5);floatTxt(p,'🔥 ¡FURIA!',S.col,1);shake(.15);sfx('boom');return true}

// ---------- los muros de alrededor del escenario también se destruyen, poco a poco (aguantan muchísimo) ----------
const WALL_HP=260,_wm=new THREE.Matrix4().makeScale(0,0,0),_wc=new THREE.Color(),_wo=new THREE.Object3D();
function isRimWall(m,x,z){const H=m.H;if(!H||!H[x]||H[x][z]==null||H[x][z]<.9)return false;if(x===0||z===0||x===m.W-1||z===m.D-1)return true;
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const r=H[x+dx];if(!r||r[z+dz]==null)return true}return false}
function wallDamage(px,pz,r,dmg){const m=MAP;if(!m||!m._cellE||!m.H||game.state==='menu')return;m.wallHP=m.wallHP||{};const R2=r+.8;
  for(let x=Math.floor(px-R2);x<=Math.floor(px+R2);x++)for(let z=Math.floor(pz-R2);z<=Math.floor(pz+R2);z++){const key=x*1000+z,L=m._cellE[key];if(!L||!isRimWall(m,x,z))continue;
    if(Math.hypot(x+.5-px,z+.5-pz)>R2)continue;if(!m.H0)m.H0=m.H.map(c=>c.slice());const hp0=m.wallHP[key]??WALL_HP,hp=hp0-dmg;m.wallHP[key]=hp;
    const top=m.H[x][z];spark(x+.5,top*.6,z+.5,0xb8b0a0,.4);
    // se va cuarteando: cada tercio de daño se oscurece y suelta polvo
    if(Math.floor(hp0/(WALL_HP/3))!==Math.floor(hp/(WALL_HP/3))&&hp>0){for(const c of L){c.im.getColorAt(c.i,_wc);_wc.multiplyScalar(.8);c.im.setColorAt(c.i,_wc);c.im.instanceColor.needsUpdate=true}
      for(let i=0;i<10;i++)spark(x+R(),R()*top,z+R(),0x9a9080,.5);floorCrack(x+.5,z+.5,1.2)}
    if(hp<=0){for(const c of L)if(c.e.yb>=0){c.im.setMatrixAt(c.i,_wm);c.im.instanceMatrix.needsUpdate=true}m.H[x][z]=0;shake(.2);sfx('boom');
      for(let i=0;i<14;i++){const s=.12+R()*.2,mm=new THREE.Mesh(new THREE.BoxGeometry(s,s*.7,s),new THREE.MeshStandardMaterial({color:0x8a8478,roughness:.9}));mm.position.set(x+R(),R()*top+.2,z+R());mm.castShadow=true;scene.add(mm);
        DEBRIS.push({m:mm,v:new THREE.Vector3((R()-.5)*5,3+R()*3,(R()-.5)*5),w:(R()-.5)*14,t:0})}
      for(let i=0;i<20;i++)spark(x+R(),R()*top,z+R(),0xc8c0b0,.6)}}}
function wallsReset(m){if(!m||!m.H0)return;for(const key in (m.wallHP||{})){const L=m._cellE[key];if(!L)continue;for(const c of L){const e=c.e;_wo.position.set(e[0],e[1],e[2]);_wo.rotation.set(0,e[7]||0,0);_wo.scale.set(e[4]||1,e[5]||1,e[6]||1);_wo.updateMatrix();c.im.setMatrixAt(c.i,_wo.matrix);_wc.setRGB(...e[3]);c.im.setColorAt(c.i,_wc);c.im.instanceMatrix.needsUpdate=true;c.im.instanceColor.needsUpdate=true}}
  m.H=m.H0.map(c=>c.slice());m.H0=null;m.wallHP={}}
{const dp0=damageProps;damageProps=function(x,z,r,dmg,dx,dz,front){const a=dp0(x,z,r,dmg,dx,dz,front);wallDamage(x,z,r,dmg);return a}}
{const pr0=propsReset;propsReset=function(){pr0();for(const id in MAPS)wallsReset(MAPS[id])}}
// ===================== PISO, PILARES Y LOSAS QUE CEDEN · MARCAS DE MAGIA EN EL SUELO · RUPTURA DE EQUIPO · DESPUÉS DE GANAR =====================
const SUB_MAPS=new Set(['patio','obra','galeria']);   // escenarios con subnivel debajo del piso
const FLOOR_HP=140,PILLAR_HP=180;
function cellSet(m,x,z,newTop,hideFrom){const L=m._cellE&&m._cellE[x*1000+z];if(!L)return;if(!m.H0)m.H0=m.H.map(c=>c.slice());m.dirty=m.dirty||{};m.dirty[x*1000+z]=1;
  for(const c of L){if(c.e.yb>=hideFrom){c.im.setMatrixAt(c.i,_wm);c.im.instanceMatrix.needsUpdate=true}}m.H[x][z]=newTop}
// hundimiento tipo cráter: baja el bloque de arriba
function cellSink(m,x,z,dy){const L=m._cellE&&m._cellE[x*1000+z];if(!L||m.H[x][z]==null)return;const h=m.H[x][z];if(h>.4||h<-.6)return;if(!m.H0)m.H0=m.H.map(c=>c.slice());m.dirty=m.dirty||{};m.dirty[x*1000+z]=1;
  const nh=Math.max(-.6,h-dy);for(const c of L){if(c.e.yb>=h-.5-1e-3&&c.e.yb<h){const e=c.e;_wo.position.set(e[0],e[1]-(h-nh)-(c.e._sunk||0),e[2]);c.e._sunk=0;_wo.rotation.set(0,e[7]||0,0);_wo.scale.set(e[4]||1,e[5]||1,e[6]||1);_wo.updateMatrix();c.im.setMatrixAt(c.i,_wo.matrix);c.im.instanceMatrix.needsUpdate=true;e._sunkTot=(e._sunkTot||0)+(h-nh)}}m.H[x][z]=nh}
function floorDamage(x,y,z,amt,crater){const m=MAP;if(!m||!m.H||!m._cellE||game.state==='menu')return;
  // losa del segundo piso
  for(const F of (m.floats||[]))if(F.slabHP!=null&&x>F.x0&&x<F.x1&&z>F.z0&&z<F.z1&&y>=F.top-.7){F.slabHP-=amt;if(F.slabHP<=0)slabCollapse(m,F);else if(R()<.5)floorCrack(x,z,1.2);return}
  const cx=Math.floor(x),cz=Math.floor(z);if(!m.H[cx]||m.H[cx][cz]==null)return;m.floorHP=m.floorHP||{};
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){const X=cx+dx,Z=cz+dz;if(!m.H[X]||m.H[X][Z]==null||m.H[X][Z]>.4||isRimWall(m,X,Z))continue;const k=X*1000+Z,w=dx||dz?.45:1;
    const hp=(m.floorHP[k]??FLOOR_HP)-amt*w;m.floorHP[k]=hp;
    if(crater)cellSink(m,X,Z,dx||dz?.12:.28);
    if(hp<=0&&SUB_MAPS.has(m.id)&&m.H[X][Z]>-1){cellSet(m,X,Z,-1.5,-1.5);shake(.25);sfx('boom');for(let i=0;i<16;i++)spark(X+R(),.2,Z+R(),0x9a8a7a,.6);
      for(let i=0;i<10;i++){const s=.15+R()*.25,mm=new THREE.Mesh(new THREE.BoxGeometry(s,s*.6,s),new THREE.MeshStandardMaterial({color:0x7a7468,roughness:.9}));mm.position.set(X+R(),0,Z+R());scene.add(mm);DEBRIS.push({m:mm,v:new THREE.Vector3((R()-.5)*3,1+R()*2,(R()-.5)*3),w:(R()-.5)*10,t:0})}
      if(dx===0&&dz===0)floatTxt({x:X+.5,y:0,z:Z+.5},'¡el piso cedió!',0xffb06a,.9)}}}
// pilares (columnas sueltas, no los muros de la orilla)
function isPillar(m,x,z){const H=m.H;if(!H[x]||H[x][z]==null||H[x][z]<2||isRimWall(m,x,z))return false;let n=0;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(H[x+dx]&&H[x+dx][z+dz]!=null&&H[x+dx][z+dz]<1)n++;return n>=3}
function pillarDamage(px,pz,r,dmg){const m=MAP;if(!m||!m._cellE||!m.H)return;m.pilHP=m.pilHP||{};const R2=r+.8;
  for(let x=Math.floor(px-R2);x<=Math.floor(px+R2);x++)for(let z=Math.floor(pz-R2);z<=Math.floor(pz+R2);z++){if(!isPillar(m,x,z)||Math.hypot(x+.5-px,z+.5-pz)>R2)continue;const k=x*1000+z;
    const hp=(m.pilHP[k]??PILLAR_HP)-dmg;m.pilHP[k]=hp;spark(x+.5,1+R()*1.5,z+.5,0xb8b0a0,.4);
    if(hp<=0){const top=m.H[x][z];cellSet(m,x,z,0,0);m.pilDown=(m.pilDown||0)+1;shake(.25);sfx('boom');floatTxt({x:x+.5,y:top,z:z+.5},'¡pilar derribado!',0xffb06a,.9);
      for(let i=0;i<14;i++){const s=.15+R()*.22,mm=new THREE.Mesh(new THREE.BoxGeometry(s,s*.7,s),new THREE.MeshStandardMaterial({color:0x8e8a84,roughness:.9}));mm.position.set(x+R(),R()*top,z+R());scene.add(mm);DEBRIS.push({m:mm,v:new THREE.Vector3((R()-.5)*5,2+R()*3,(R()-.5)*5),w:(R()-.5)*14,t:0})}
      for(const F of (m.floats||[]))if(F.slabHP!=null&&x>=F.x0-1&&x<=F.x1&&z>=F.z0-1&&z<=F.z1){F.slabHP-=60;if(m.pilDown>=3||F.slabHP<=0)slabCollapse(m,F)}}}}
// la losa se desploma: los de arriba caen y los de abajo reciben el golpe
function slabCollapse(m,F){if(F.down)return;F.down=true;const i=m.floats.indexOf(F);if(i>=0)m.floats.splice(i,1);if(m===MAP){const j=floats.indexOf(F);if(j>=0)floats.splice(j,1)}
  shake(.5);sfx('ko');flash('¡SE DESPLOMÓ EL PISO!');const S=F.mesh[0],T=F.mesh[1];const y0=S.position.y,t0=performance.now();
  (function fall(){const k=Math.min(1,(performance.now()-t0)/650);S.position.y=y0-(y0-.16)*k*k;S.rotation.z=.12*k;S.rotation.x=-.06*k;T.position.y=S.position.y+.15;if(k<1)requestAnimationFrame(fall);else{T.visible=false;floorCrack((F.x0+F.x1)/2,(F.z0+F.z1)/2,4)}})();
  for(const q of m.props||[])if(q.alive&&q.y>=F.top-.1&&q.x>F.x0&&q.x<F.x1&&q.z>F.z0&&q.z<F.z1){q.y=0;q.mesh.position.y=0}
  setTimeout(()=>{for(const p of players)if(p&&!p.dead&&p.y<1.5&&p.x>F.x0&&p.x<F.x1&&p.z>F.z0&&p.z<F.z1&&!p.remote){p.pct+=14*(p.C.mods.take||1);p.stun=Math.max(p.stun,.7);floatTxt(p,'¡aplastado!',0xff7a5a,.8);updateHud()}
    for(let n=0;n<30;n++)spark(F.x0+R()*(F.x1-F.x0),.3+R()*1.5,F.z0+R()*(F.z1-F.z0),0xa8a49c,.7)},600)}
function floorReset(m){if(!m)return;if(m.dirty&&m._cellE){for(const key in m.dirty){const L=m._cellE[key];if(!L)continue;for(const c of L){const e=c.e;e._sunkTot=0;_wo.position.set(e[0],e[1],e[2]);_wo.rotation.set(0,e[7]||0,0);_wo.scale.set(e[4]||1,e[5]||1,e[6]||1);_wo.updateMatrix();c.im.setMatrixAt(c.i,_wo.matrix);c.im.instanceMatrix.needsUpdate=true}}}
  if(m.H0){m.H=m.H0.map(c=>c.slice());m.H0=null}m.dirty={};m.floorHP={};m.pilHP={};m.pilDown=0;m.wallHP={};
  for(const F of (m.allFloats||[])){F.down=false;F.slabHP=F.slabMax;if(!m.floats.includes(F))m.floats.push(F);if(F.mesh){F.mesh[0].position.y=F.top-.14;F.mesh[0].rotation.set(0,0,0);F.mesh[1].position.y=F.top+.005;F.mesh[1].visible=true}}}
// la losa de La Obra aguanta muchísimo y se cae si derriban 3 pilares
if(MAPS.obra){const F=MAPS.obra.floats[0];F.slabHP=F.slabMax=900;MAPS.obra.allFloats=[F]}
{const wr0=wallsReset;wallsReset=function(m){wr0(m);floorReset(m)}}
{const dp1=damageProps;damageProps=function(x,z,r,dmg,dx,dz,front){const a=dp1(x,z,r,dmg,dx,dz,front);pillarDamage(x,z,r,dmg);return a}}
// golpes demoledores y poderes castigan el piso; el Asura deja cráter
{const sw1=shockwave;shockwave=function(x,y,z,col,size=4){sw1(x,y,z,col,size);if(size>=2.4&&game.state==='play')floorDamage(x,y,z,size*6,size>=4)}}
{const ad3=applyDmg;applyDmg=function(a,o,A){ad3(a,o,A);if(game.state!=='play'||!o)return;
  const big=A.dmg>=30;if(o.ground&&(big||A.dmg>=16||A.crit&&A.kb>=1.1))floorDamage(o.x,o.y,o.z,A.dmg*(big?2.2:1),big);
  if(A.magic||A.fieldEl){const el=A.elem;if(el==='quemar'||el==='congelar'||el==='electro')floorMark(el,o.x,o.y,o.z,Math.min(2.4,.9+A.dmg*.05))}
  // el mercante rompe equipo
  if(A.brkW)breakGear(o,A.brkW);else if(a&&a.ch&&a.ch.cls==='mercante'&&A.crit&&R()<.08)breakGear(o,1)}}
// marcas en el suelo según la magia: quemado que crece, escarcha que congela la zona, estática que chispea
const FMARKS=[];const MARK_TEX={};
function markTex(t){if(MARK_TEX[t])return MARK_TEX[t];const c=makeCanvas(128,128),g=c.getContext('2d');
  if(t==='quemar'){const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(10,6,4,.95)');gr.addColorStop(.5,'rgba(40,18,8,.75)');gr.addColorStop(.8,'rgba(120,40,10,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
    for(let i=0;i<40;i++){g.fillStyle='rgba(255,'+(90+Math.random()*90|0)+',20,'+(.3+Math.random()*.6)+')';const a=Math.random()*6.28,r=Math.random()*40;g.fillRect(64+Math.cos(a)*r,64+Math.sin(a)*r,2,2)}}
  else if(t==='congelar'){const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(230,248,255,.9)');gr.addColorStop(.6,'rgba(160,220,255,.55)');gr.addColorStop(1,'rgba(160,220,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
    g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.5;for(let k=0;k<10;k++){const a=k/10*6.28;g.beginPath();g.moveTo(64,64);const L=30+Math.random()*28;g.lineTo(64+Math.cos(a)*L,64+Math.sin(a)*L);g.stroke();for(const f of [.4,.7]){const px=64+Math.cos(a)*L*f,py=64+Math.sin(a)*L*f;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a+.6)*8,py+Math.sin(a+.6)*8);g.moveTo(px,py);g.lineTo(px+Math.cos(a-.6)*8,py+Math.sin(a-.6)*8);g.stroke()}}}
  else{const gr=g.createRadialGradient(64,64,2,64,64,62);gr.addColorStop(0,'rgba(120,150,255,.55)');gr.addColorStop(1,'rgba(60,80,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
    g.strokeStyle='rgba(220,235,255,.95)';g.lineWidth=1.6;for(let k=0;k<7;k++){let x=64,y=64,a=Math.random()*6.28;g.beginPath();g.moveTo(x,y);for(let s=0;s<6;s++){a+=(Math.random()-.5)*1.4;x+=Math.cos(a)*9;y+=Math.sin(a)*9;g.lineTo(x,y)}g.stroke()}}
  return MARK_TEX[t]=new THREE.CanvasTexture(c)}
function floorMark(t,x,y,z,size){if(!MAP)return;let gy=groundAt(x,z);for(const F of (MAP.floats||[]))if(x>F.x0&&x<F.x1&&z>F.z0&&z<F.z1&&y>=F.top-.5)gy=F.top;if(gy==null)return;
  for(const M of FMARKS)if(M.t===t&&Math.hypot(M.x-x,M.z-z)<1.3){M.s=Math.min(4.5,M.s+size*.35);M.age=0;return}   // la zona crece si sigues pegando ahí
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:markTex(t),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,blending:t==='electro'?THREE.AdditiveBlending:THREE.NormalBlending}));
  m.rotation.set(-Math.PI/2,0,R()*6.28);m.position.set(x,gy+.025,z);m.renderOrder=3;scene.add(m);FMARKS.push({m,t,x,z,y:gy,s:size,cur:.2,age:0});if(FMARKS.length>18){const o=FMARKS.shift();scene.remove(o.m)}}
function marksTick(dt){for(let i=FMARKS.length-1;i>=0;i--){const M=FMARKS[i];M.age+=dt;M.cur+=(M.s-M.cur)*Math.min(1,dt*6);M.m.scale.setScalar(M.cur);const life=M.t==='quemar'?16:12;M.m.material.opacity=M.age>life-3?Math.max(0,(life-M.age)/3):1;
    if(M.t==='quemar'&&R()<.25)spark(M.x+(R()-.5)*M.cur*.6,M.y+.15,M.z+(R()-.5)*M.cur*.6,R()<.5?0xff7a2a:0x5a4a40,.35);
    if(M.t==='electro'){if(R()<.35)spark(M.x+(R()-.5)*M.cur*.7,M.y+.1+R()*.3,M.z+(R()-.5)*M.cur*.7,0xbfd8ff,.3);M.m.material.opacity*=.7+.3*Math.random()}
    if(M.t==='congelar'&&R()<.12)spark(M.x+(R()-.5)*M.cur*.6,M.y+.2+R()*.4,M.z+(R()-.5)*M.cur*.6,0xffffff,.3);
    // la zona queda activa: el que la pisa sigue recibiendo el efecto (sin daño fuerte)
    if(game.state==='play'&&M.age<life-3){M.tk=(M.tk||0)-dt;if(M.tk<=0){M.tk=.6;for(const p of players){if(!p||p.dead||p.remote||Math.hypot(p.x-M.x,p.z-M.z)>M.cur*.45||Math.abs(p.y-M.y)>1)continue;const S=p.st||(p.st={});
      if(M.t==='quemar')S.burn=Math.max(S.burn||0,1.2);else if(M.t==='congelar')S.slow=Math.max(S.slow||0,.8);else{S.shock=Math.max(S.shock||0,.3);if(S.wet>0){p.stun=Math.max(p.stun,.25)}}}}}
    if(M.age>life||game.state==='menu'){scene.remove(M.m);FMARKS.splice(i,1)}}}
// ---------- el mercante rompe el equipo del rival ----------
const SHIELD_OFF={espadaEscudo:'espadaLarga',lanzaEscudo:'lanza'};
function breakGear(o,lvl){if(!o||o.dead||!o.ch)return;const w=o.ch.weapon;let what='';
  if(SHIELD_OFF[w]&&R()<.5){swapWeapon(o,SHIELD_OFF[w],true);what='🛡 ¡escudo roto!'}
  else if(w&&w!=='punos'){swapWeapon(o,'punos',true);what='⚔ ¡arma rota! a mano limpia'}
  else if(!o.armBroken){o.armBroken=true;o.C.mods.take*=1.25;what='👕 ¡armadura rota! (+25% de daño)';const card=document.getElementById('hp'+o.i);if(card)card.classList.add('broke')}
  if(!what)return;floatTxt(o,what,0xffb06a,1.1);sfx('anvil');shake(.15);
  for(let i=0;i<14;i++){const s=.06+R()*.12,mm=new THREE.Mesh(new THREE.BoxGeometry(s,s*.4,s*1.6),new THREE.MeshStandardMaterial({color:what[0]==='👕'?0x6a5a4a:0xb8bcc6,metalness:.5,roughness:.4}));mm.position.set(o.x+(R()-.5)*.4,o.y+1.1,o.z+(R()-.5)*.4);scene.add(mm);DEBRIS.push({m:mm,v:new THREE.Vector3((R()-.5)*4,2+R()*2.5,(R()-.5)*4),w:(R()-.5)*16,t:0})}}
CAT.sp.quiebraArmas={n:'Quiebra armas',cls:'mercante',d:'Cargas un golpe de herrero (no se interrumpe) y le rompes al rival el arma, el escudo o la armadura: sin arma pelea a mano limpia; sin armadura recibe 25% más de daño. El mercante también puede romper equipo de vez en cuando con sus críticos. · Casteo 0.6 s (individual) · inquebrantable',
  r:'raro',price:150,cd:14,cost:32,em:'🔨',cast:{t:.6,int:0,tg:'one',dmg:9,col:0xffb06a,fx:'strike',range:4,brkW:1,pose:'axChopW',w:'axChopW',s:'axChop'}};
// el golpe del casteo lleva la orden de romper equipo
{const cf1=castFire;castFire=function(p){const c=p.cast;if(c&&c.S&&c.S.cast&&c.S.cast.brkW){const C=c.C||c.S.cast,t=c.tgt&&!c.tgt.dead?c.tgt:pickTarget(p);
    if(t&&Math.hypot(t.x-p.x,t.z-p.z)<(C.range||4)){castEnd(p);const d=Math.hypot(t.x-p.x,t.z-p.z)||1,nx=(t.x-p.x)/d,nz=(t.z-p.z)/d;p.x=t.x-nx*1.1;p.z=t.z-nz*1.1;p.dir={x:nx,z:nz};p.atk={w:C.w,s:C.s,n:2,sp:1};p.poseT=ATK_T;p.hitT=-1;
      setTimeout(()=>{if(game.state!=='play'||t.dead)return;hit(p,t,nx,nz,{dmg:C.dmg*c.k,kb:1.2,stun:.3,brkW:1});shockwave(t.x,t.y+.05,t.z,C.col,1.8)},110);return}}cf1(p)}}
// íconos: armadura rota
{const fl0=fxList;fxList=function(p){const L=fl0(p);if(p.armBroken)L.push({em:'👕',t:0,bad:1});if(p.steelT>0)L.push({em:'🛡',t:p.steelT});if(p.furyT>0)L.push({em:'🔥',t:p.furyT});return L}}
// ---------- después de ganar: el fondo no se oscurece, el ganador se sigue moviendo y, si quedó con poca vida o resistencia, puede seguir golpeando al que cayó ----------
{const eg1=endGame;endGame=function(w){eg1(w);game.postT=12;game.finisher=!!(w&&((w.pct>maxHP(w)*.65)||(w.sta!=null&&w.sta<staMax(w)*.35)));
  const L=players.find(q=>q&&q!==w&&q.dead);if(L)L.koSpot=1;if(game.finisher&&w&&!w.cpu&&!w.remote)setTimeout(()=>floatTxt(w,'¡Remata! golpea al que cayó',0xff7a5a,1.2),900)}}
{const ri1=readInput;readInput=function(p){if(game.state==='over'&&game.postT>0&&p===game.winner&&!p.remote&&!p.cpu){game.state='play';try{return ri1(p)}finally{game.state='over'}}return ri1(p)}}
function postTick(dt){if(game.state!=='over'||!(game.postT>0))return;game.postT-=dt;const w=game.winner;if(!w||w.cpu||w.remote)return;
  // remate en el piso: sólo si el ganador quedó con poca vida o poca resistencia
  if(game.finisher&&w.poseT>0&&w.atk&&!w._fin){const L=players.find(q=>q&&q!==w&&q.dead);if(L&&Math.hypot(L.x-w.x,L.z-w.z)<(w.C.atk.range||1.5)+.6){w._fin=1;const dmg=(w.C.atk.dmg||6)*(.8+R()*.4);
      setTimeout(()=>{dmgPop(L,dmg,R()<.25?'c':'n');sfx('hit');spark(L.x,L.y+.4,L.z,0xffd27a,.6);floorCrack(L.x,L.z,1);L.f.downT=1;L.vy=2.5;shake(.08)},80)}}
  if(!(w.poseT>0))w._fin=0}

// ===================== SALA DE PRUEBAS: prueba cualquier peleador contra un muñeco =====================
const PRAC={on:false,who:'mine',dummy:'quieto',sp:true,cd:true,all:true,slot:0,tab:'sp',cls:'*',open:true,total:0,last:0,hits:0,log:[],max:0};
function renderPractice(){const el_=document.getElementById('pracBody');const opts=[['mine','⭐ Tu peleador · '+save.char.name]].concat(Object.keys(PRESETS).map(k=>[k,PRESETS[k].name+' · '+(CAT.cls[PRESETS[k].cls]||{n:''}).n+' · '+(CAT.weapon[PRESETS[k].weapon]||{n:''}).n]));
  const tog=(k,on,lbl)=>'<button class="pt pr-t'+(on?' on':'')+'" data-k="'+k+'">'+lbl+'</button>';
  el_.innerHTML='<p class="mut tip">Entra a una arena tranquila con un muñeco de práctica que no se muere. Prueba combos, habilidades, armas y estilos sin perder nada.</p>'+
    '<h4>¿Con quién quieres probar?</h4><div class="prlist">'+opts.map(([k,n])=>'<button class="pt pr-who'+(PRAC.who===k?' on':'')+'" data-k="'+k+'">'+n+'</button>').join('')+'</div>'+
    '<h4>El muñeco</h4><div class="lkrow">'+[['quieto','🧍 Quieto'],['guardia','🛡 Se cubre'],['esquiva','💨 Se mueve'],['pelea','🥊 Pelea']].map(([k,n])=>'<button class="pt pr-d'+(PRAC.dummy===k?' on':'')+'" data-k="'+k+'">'+n+'</button>').join('')+'</div>'+
    '<h4>Ayudas</h4><div class="lkrow">'+tog('sp',PRAC.sp,'🔷 SP infinito')+tog('cd',PRAC.cd,'⏱ Sin recarga')+tog('all',PRAC.all,'📚 Todas las habilidades')+'</div>'+
    '<div class="row"><button class="big" id="prGo">▶ Entrar a la sala</button><button data-go="main">Volver</button></div>';
  el_.querySelectorAll('.pr-who').forEach(b=>b.onclick=()=>{PRAC.who=b.dataset.k;renderPractice()});el_.querySelectorAll('.pr-d').forEach(b=>b.onclick=()=>{PRAC.dummy=b.dataset.k;renderPractice()});
  el_.querySelectorAll('.pr-t').forEach(b=>b.onclick=()=>{PRAC[b.dataset.k]=!PRAC[b.dataset.k];renderPractice()});el_.querySelector('#prGo').onclick=startPractice;
  el_.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>showScreen(b.dataset.go))}
function startPractice(){game.online=false;game.waves=false;clearMatch();selectMap((m=>['foso','tren'].includes(m)?'plaza':m)(pickMap('own')));game.practice=true;PRAC.on=true;Object.assign(PRAC,{total:0,last:0,hits:0,log:[],max:0});
  const ch=PRAC.who==='mine'?save.char:{...PRESETS[PRAC.who]};
  const dum={...PRESETS[Object.keys(PRESETS)[1]],name:'Muñeco',cls:'novato',weapon:'punos',color:'#8a8a8a'};
  players=[makePlayer(0,ch,false),makePlayer(1,dum,PRAC.dummy!=='quieto')];const d=players[1];d.dummy=true;d.C={...d.C,maxHP:9999,name:'Muñeco de práctica'};d.lb.material.map=labelTex('🎯 Muñeco de práctica','#c8c8c8');d.lb.material.needsUpdate=true;
  for(const p of players)p.stocks=3;game.winner=null;game.state='play';game.matchSec=0;showScreen(null);document.getElementById('over').classList.remove('show');document.body.classList.remove('inmenu');buildHud();flash('SALA DE PRUEBAS');pracHud();pracSkills()}
// en la sala de pruebas: todas las habilidades del juego, sin comprarlas; tocas una y queda en la casilla elegida de tu barra
const pracBox=(()=>{const d=document.createElement('div');d.id='pracSk';d.style.display='none';document.body.appendChild(d);return d})();
let pracFirst=true;function pracSkills(){const me=players[0];if(pracFirst){pracFirst=false;if(document.body.classList.contains('touch'))PRAC.open=false;PRAC.job=me&&me.ch.cls||'novato'}if(!game.practice||!PRAC.all||!me){pracBox.style.display='none';return}pracBox.style.display='block';
  if(!Array.isArray(me.C.kit))me.C.kit=[];while(me.C.kit.length<KIT_MAX)me.C.kit.push(null);
  // por Job: cada profesión con sus especiales, poderes y dopas; «Todos» son las que puede usar cualquiera
  const cnt=k=>['sp','pw','dp'].reduce((n,c)=>n+Object.keys(CAT[c]).filter(id=>{const it=CAT[c][id];return it&&it.n&&!it.hidden&&(k==='-'?!it.cls||!CAT.cls[it.cls]:it.cls===k)}).length,0);
  const jobs=Object.keys(CAT.cls).map(k=>[k,CAT.cls[k].n]).concat([['-','Todos']]).filter(([k])=>cnt(k)>0);if(!jobs.some(j=>j[0]===PRAC.job))PRAC.job=jobs[0]?jobs[0][0]:'-';
  const ofJob=c=>Object.keys(CAT[c]).filter(id=>{const it=CAT[c][id];if(!it||it.hidden||typeof it!=='object'||!it.n)return false;return PRAC.job==='-'?!it.cls||!CAT.cls[it.cls]:it.cls===PRAC.job});
  const inK=e=>me.C.kit.indexOf(e),item=(c,id)=>{const it=CAT[c][id],e=c+':'+id,k=inK(e);return '<button class="ps-it'+(k>=0?' on':'')+'" data-e="'+e+'" title="'+(it.d||'').replace(/"/g,'')+'"><b>'+(it.em||it.ico||'✦')+'</b><span>'+it.n+(it.cast?' <i>'+(it.cast.int?'✦':'🔒')+it.cast.t+'s</i>':'')+(k>=0?' <i>['+(k+1)+']</i>':'')+'</span></button>'};
  const grp=[['sp','⚡ Especiales'],['pw','💥 Poderes'],['dp','✨ Dopas']].map(([c,n])=>{const L=ofJob(c);return L.length?'<div class="ps-h">'+n+' <small>'+L.length+'</small></div>'+L.map(id=>item(c,id)).join(''):''}).join('');
  pracBox.innerHTML='<button class="ps-tg">📚 Habilidades por Job '+(PRAC.open?'▾':'▸')+'</button>'+(PRAC.open?'<div class="ps-in"><div class="ps-row ps-jobs">'+jobs.map(([k,n])=>'<button class="ps-tab'+(PRAC.job===k?' on':'')+'" data-k="'+k+'">'+n+' <small>'+cnt(k)+'</small></button>').join('')+'</div>'+
    '<div class="ps-row ps-sl"><span>Poner en:</span>'+me.C.kit.map((e,i)=>'<button class="ps-s'+(PRAC.slot===i?' on':'')+'" data-i="'+i+'" title="'+(e?CAT[kitCat(e)][kitId(e)].n:'vacía')+'">'+(e?(CAT[kitCat(e)][kitId(e)].em||CAT[kitCat(e)][kitId(e)].ico):i+1)+'</button>').join('')+'</div>'+
    '<div class="ps-list">'+(grp||'<p class="mut">Sin habilidades.</p>')+'</div></div>':'');
  pracBox.querySelector('.ps-tg').onclick=()=>{PRAC.open=!PRAC.open;pracSkills()};if(!PRAC.open)return;
  pracBox.querySelectorAll('.ps-tab').forEach(b=>b.onclick=()=>{PRAC.job=b.dataset.k;pracSkills()});
  pracBox.querySelectorAll('.ps-s').forEach(b=>b.onclick=()=>{PRAC.slot=+b.dataset.i;pracSkills()});
  pracBox.querySelectorAll('.ps-it').forEach(b=>b.onclick=()=>{const e=b.dataset.e,old=inK(e);if(old>=0)me.C.kit[old]=null;me.C.kit[PRAC.slot]=e;(me.kcd||(me.kcd=[]))[PRAC.slot]=0;
    me.kpage=Math.floor(PRAC.slot/KIT_VIS);const it=CAT[kitCat(e)][kitId(e)];floatTxt(me,(it.em||it.ico||'')+' '+it.n+' → '+(PRAC.slot+1),0xffd27a,.8);PRAC.slot=(PRAC.slot+1)%KIT_MAX;buildBar(me);pracSkills()});
  pracBox.querySelectorAll('button,select').forEach(x=>x.addEventListener('pointerdown',ev=>ev.stopPropagation()))}
// cámara: siempre centrada entre los peleadores y se abre lo necesario para que nadie quede fuera de la toma
const _cv=new THREE.Vector3(),_cq=new THREE.Quaternion();
function camFit(){const me=players.find(q=>q&&!q.cpu&&!q.remote)||players[0],P=[];
  for(const p of players){if(!p||(game.waves&&p.dead))continue;if(game.waves&&me&&p!==me&&Math.hypot(p.x-me.x,p.z-me.z)>18)continue;P.push(p.y<-2&&SPAWN[p.i]?{x:SPAWN[p.i].x,y:0,z:SPAWN[p.i].z}:p)}
  if(!P.length)return {x:CENTER.x,z:CENTER.z,h:9.5};let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of P){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)}
  const cx=(x0+x1)/2,cz=(z0+z1)/2,cy=camTarget.y;_cq.copy(cam.quaternion).invert();let mx=0,my=0;
  for(const p of P)for(const dy of [0,2.4]){_cv.set(p.x-cx,(p.y||0)+dy-cy,p.z-cz).applyQuaternion(_cq);mx=Math.max(mx,Math.abs(_cv.x));my=Math.max(my,Math.abs(_cv.y))}
  const asp=innerWidth/innerHeight,mob=typeof MOBILE!=='undefined'&&MOBILE,need=Math.max(my+(mob?2.6:1.8),(mx+(mob?2.8:2))/asp),base=(mob?5.6:6.6)/(userZoom||1);
  const h=Math.min(28,Math.max(base,need)),off=h*(mob?.14:.06);return {x:cx-Math.cos(yaw)*off,z:cz-Math.sin(yaw)*off,h:h*(mob?1.08:1.04)}}
// el muñeco: quieto, se cubre, se mueve o pelea en serio
function dummyInput(p,base){const m=PRAC.dummy;if(m==='quieto')return NOIN;p.dT=(p.dT||0)-1/60;
  if(m==='guardia'){if(p.dT<=0){p.dT=1.6;p.dTog=!p.dTog}return {...NOIN,def:!!p.dTog&&!(p.gST>0)}}
  if(m==='esquiva'){if(p.dT<=0){p.dT=.9+R()*.8;p.dSx=(R()-.5)*2;p.dSy=(R()-.5)*2}return {...NOIN,sx:p.dSx||0,sy:p.dSy||0,jump:R()<.01}}
  return base}
function pracTick(dt){if(!game.practice||game.state!=='play'){if(pracBox.style.display!=='none')pracBox.style.display='none';return}const me=players[0],d=players[1];if(!me||!d)return;
  if(PRAC.sp)me.spv=SP_MAX;if(PRAC.cd){me.spCd=me.pwCd=me.dpCd=me.cuCd=0;if(me.kcd)me.kcd.fill(0)}
  // el muñeco no muere: se recupera solo si no le pegas 2.5 s
  if((d.noHit||0)>2.5){d.pct=Math.max(0,d.pct-maxHP(d)*.5*dt);d.sta=staMax(d)}if(d.pct>maxHP(d)*.9)d.pct=maxHP(d)*.5;d.sta=Math.max(d.sta??0,staMax(d)*.3);
  if(me.pct>maxHP(me)*.85)me.pct=maxHP(me)*.4;me.sta=Math.max(me.sta??0,staMax(me)*.3);
  const now=game.matchSec;PRAC.log=PRAC.log.filter(e=>now-e.t<5);pracHudT=(typeof pracHudT==='number'?pracHudT:0)-dt;if(pracHudT<=0){pracHudT=.25;pracHud()}}
let pracHudT=0;
function pracDmg(a,o,dmg){if(!game.practice||!o.dummy)return;PRAC.total+=dmg;PRAC.last=dmg;PRAC.hits++;PRAC.max=Math.max(PRAC.max,dmg);PRAC.log.push({t:game.matchSec,d:dmg});floatTxt(o,'-'+dmg.toFixed(1),0xffffff,.55)}
function pracHud(){const card=document.getElementById('hp0');if(!card||!game.practice)return;let e=card.querySelector('.wvline');if(!e){e=document.createElement('div');e.className='wvline';const inf=card.children[1];inf.insertBefore(e,inf.firstChild)}
  const dps=PRAC.log.reduce((s,x)=>s+x.d,0)/5;e.innerHTML='<b>🎯 PRUEBAS</b><span>Daño '+PRAC.total.toFixed(0)+'</span><span>Último '+PRAC.last.toFixed(1)+'</span><span>Máx '+PRAC.max.toFixed(1)+'</span><span>DPS '+dps.toFixed(1)+'</span><span>Golpes '+PRAC.hits+'</span>'}

// ===================== MODO OLEADAS: sobrevive en El Foso de las Oleadas =====================
const WAVE={n:0,kills:0,toSpawn:0,spawnT:0,pause:0,boss:false,bossOut:false,pts:0,t0:0};
// en oleadas cada jugador pelea contra el enemigo más cercano; en duelo, contra el otro jugador
function oppOf(p){if(!game.waves)return players[1-p.i];if(p.mob)return players[0];let b=null,bd=1e9;for(const q of players)if(q.mob&&!q.dead){const d=(q.x-p.x)**2+(q.z-p.z)**2;if(d<bd){bd=d;b=q}}return b}
function enemiesOf(p){if(!game.waves){const o=players[1-p.i];return o?[o]:[]}return p.mob?[players[0]]:players.filter(q=>q.mob&&!q.dead)}
function waveHudEl(){let e=document.getElementById('waveHud');if(!e){e=document.createElement('div');e.id='waveHud';document.body.appendChild(e)}return e}
function waveHud(){const e0=waveHudEl();e0.style.display='none';const card=document.getElementById('hp0');if(!game.waves||!card){return}let e=card.querySelector('.wvline');if(!e){e=document.createElement('div');e.className='wvline';const inf=card.children[1];inf.insertBefore(e,inf.firstChild)}const alive=players.filter(q=>q.mob&&!q.dead).length;
  e.innerHTML='<b>NIVEL '+Math.max(1,WAVE.n)+'/'+WAVE_MAX+'</b><span>'+(WAVE.n%10===0&&WAVE.n?'👑 JEFE':'👹 '+(alive+WAVE.toSpawn))+'</span><span>💀 '+WAVE.kills+'</span><span>⭐ +'+WAVE.pts+'</span><span>🏆 '+(save.bestWave||0)+'</span>'}
const WAVE_MAX=100;
// bendiciones: al vencer a un jefe eliges una mejora que dura toda la partida
const BLESS={fuerza:{n:'🗡 Furia',d:'+12% de daño',f:p=>{p.C.atk={...p.C.atk,dmg:p.C.atk.dmg*1.12};p.C.mods.pwr*=1.12}},
  piel:{n:'🛡 Piel de hierro',d:'-10% de daño recibido',f:p=>{p.C.mods.take*=.9}},
  vida:{n:'❤ Corazón de jefe',d:'+15% de vida máxima',f:p=>{p.C.maxHP=Math.round(p.C.maxHP*1.15)}},
  aliento:{n:'💨 Segundo aire',d:'+20% de resistencia y guardia',f:p=>{p.C.staMax=Math.round((p.C.staMax||100)*1.2);p.C.grdMax=Math.round((p.C.grdMax||100)*1.2);p.sta=staMax(p);p.grd=grdMax(p)}},
  vel:{n:'⚡ Pies ligeros',d:'+8% de velocidad',f:p=>{p.C.speed*=1.08}},
  sp:{n:'✨ Espíritu',d:'+30% de poder de habilidades',f:p=>{p.C.mods.pwr*=1.3}}};
function blessPick(){const me=players[0];if(!me)return;WAVE.choosing=true;const ks=Object.keys(BLESS).sort(()=>R()-.5).slice(0,3);
  const loot=bossChest();showModal('Elige una bendición','<p class="loot">🎁 Cofre del jefe: '+loot+'</p><p>Esta mejora te dura hasta que acabe la partida.</p><div class="row">'+ks.map(k=>'<button class="bls" data-k="'+k+'"><b>'+BLESS[k].n+'</b><br><small>'+BLESS[k].d+'</small></button>').join('')+'</div>');
  const m=document.getElementById('modal');m.querySelectorAll('.bls').forEach(b=>b.onclick=()=>{const B=BLESS[b.dataset.k];me.C={...me.C,mods:{...me.C.mods}};B.f(me);(WAVE.bless=WAVE.bless||[]).push(B.n);m.classList.remove('show');WAVE.choosing=false;floatTxt(me,B.n,0xffd27a,.9);aura(me,0xffd27a,1.2);updateHud()})}
// al entrar: empezar en el nivel 1 o seguir desde el último jefe vencido (punto de control)
function askWaves(){const ck=save.waveCk||0;if(!ck){startWaves(0);return}
  showModal('El Foso de las Oleadas','<p>Tu punto de control: venciste al jefe del nivel '+ck+'.</p><div class="row"><button id="wvCk" class="on">Seguir desde el nivel '+(ck+1)+'</button><button id="wv1">Empezar en el nivel 1</button></div>');
  const m=document.getElementById('modal');m.querySelector('#wvCk').onclick=()=>{m.classList.remove('show');startWaves(ck)};m.querySelector('#wv1').onclick=()=>{m.classList.remove('show');startWaves(0)}}
function startWaves(from=0){game.online=false;clearMatch();selectMap('foso');game.waves=true;WAVE.from=from;
  players=[makePlayer(0,save.char,false)];WAVE.bless=[];WAVE.choosing=false;Object.assign(WAVE,{n:from,kills:0,toSpawn:0,spawnT:0,pause:3,boss:false,bossOut:false,pts:0});
  game.winner=null;game.state='play';game.matchSec=0;showScreen(null);document.getElementById('over').classList.remove('show');document.body.classList.remove('inmenu');buildHud();waveHud();flash('¡SOBREVIVE!')}
// un enemigo por nivel; cada 10 niveles sale un jefe
function nextWave(){WAVE.n++;const n=WAVE.n;WAVE.boss=n%10===0;WAVE.bossOut=false;WAVE.toSpawn=1;WAVE.spawnT=.6;
  flash(WAVE.boss?'NIVEL '+n+' · ¡JEFE!':'NIVEL '+n);waveHud()}
const MOB_POOL=()=>Object.keys(PRESETS);
function mobBar(p){const bg=new THREE.Sprite(new THREE.SpriteMaterial({color:0x200a0a,depthTest:false,transparent:true,opacity:.8}));bg.center.set(0,.5);bg.scale.set(1.1,.11,1);bg.renderOrder=11;
  const fg=new THREE.Sprite(new THREE.SpriteMaterial({color:p.boss?0xffb02a:0xff4a3a,depthTest:false}));fg.center.set(0,.5);fg.scale.set(1.06,.07,1);fg.renderOrder=12;scene.add(bg,fg);p.bar={bg,fg}}
function spawnMob(boss){const n=WAVE.n,pool=MOB_POOL(),ch=PRESETS[pool[(R()*pool.length)|0]],p=makePlayer(1,ch,true);p.mob=true;p.boss=boss;p.stocks=1;p.mobLv=n;
  // dificultad: más vida, daño y velocidad con cada oleada; el jefe aguanta mucho más
  const hpK=(.5+.05*n)*(boss?2.8:1),dmgK=(.5+.03*n)*(boss?1.25:1),spdK=Math.min(1.25,.84+.004*n+(boss?.05:0));
  p.C={...p.C,mods:{...p.C.mods},maxHP:Math.round(p.C.maxHP*hpK),staMax:Math.round((p.C.staMax||100)*Math.max(.6,hpK*.9)),grdMax:Math.round((p.C.grdMax||100)*(.6+.04*n)),atk:{...p.C.atk,dmg:p.C.atk.dmg*dmgK},speed:p.C.speed*spdK};
  p.sta=staMax(p);p.grd=grdMax(p);p.lazyK=Math.max(0,.5-.03*n);
  if(boss){p.C.res={...(p.C.res||{})};for(const k in ELEM)p.C.res[k]=Math.min(.5,(p.C.res[k]||0)+.1+n*.002);p.C.mods.take*=.9}
  const gs=MAP.gates||[{x:CENTER.x+5,z:CENTER.z}],gt=gs[(R()*gs.length)|0];p.x=gt.x+(R()-.5)*.6;p.z=gt.z+(R()-.5)*.6;p.y=groundAt(p.x,p.z)??0;p.inv=.7;
  const dx=players[0].x-p.x,dz=players[0].z-p.z,d=Math.hypot(dx,dz)||1;p.dir={x:dx/d,z:dz/d};
  if(boss){p.wrap.scale.multiplyScalar(1.35);p.C.weight=(p.C.weight||1)*1.6;const B=BOSSES[n]||BOSSES[Math.min(100,Math.ceil(n/10)*10)];p.bossDef=B;p.abT=4;p.C.name=B.n;flash('👑 '+B.n+' · '+B.ab.map(a=>BOSS_AB[a]).join(' · '))}
  else if(n>=5&&R()<Math.min(.35,.12+n*.003)){const E=makeElite(p);p.C.name='Élite '+E.n+' · '+p.C.name;p.pts2=1}
  p.lb.material.map=labelTex((boss?'👑 ':'Nv '+n+' · ')+p.C.name,boss?'#ffb02a':p.elite?'#ffe07a':'#ff6a5a');p.lb.material.needsUpdate=true;mobBar(p);
  shockwave(p.x,p.y+.05,p.z,boss?0xffb02a:0xff4a2a,boss?3:1.8);for(let i=0;i<14;i++)spark(p.x+(R()-.5),p.y+R()*2.2,p.z+(R()-.5),boss?0xffd27a:0xff5a3a,.6);
  players.push(p);waveHud()}
function mobDie(p,byKO){p.dead=true;p.goneT=.7;WAVE.kills++;const g=(p.boss?10+Math.floor(WAVE.n/2):1+Math.floor(WAVE.n/10))*(p.elite?2:1);WAVE.pts+=g;save.pts+=g;persist();
  floatTxt(p,'+'+g+' pts',0xffd27a,.8);hitStop=.08;shake(.12);for(let i=0;i<16;i++)spark(p.x+(R()-.5),p.y+R()*2,p.z+(R()-.5),0xff6a4a,.7);
  // a veces suelta una esfera de vida
  if(R()<(p.boss?1:.15)&&typeof addHealOrb==='function')addHealOrb(p.x,p.z);waveHud()}
function waveOver(won){if(game.state!=='play')return;game.state='over';const lv=won?WAVE_MAX:WAVE.n;saveRun(won?WAVE_MAX:Math.max(0,WAVE.n-1),won);const best=Math.max(save.bestWave||0,won?WAVE_MAX:WAVE.n-1);const rec=best>(save.bestWave||0);save.bestWave=best;persist();
  const o=document.getElementById('over');o.querySelector('h2').innerHTML=won?'¡CONQUISTASTE EL FOSO!':'CAÍSTE EN EL NIVEL '+lv;o.querySelector('h2').style.color=won?'#ffd27a':'#ff6a5a';
  o.querySelector('p').textContent=(won?'Venciste los 100 niveles. ':'')+'Derrotaste '+WAVE.kills+' enemigos en '+fmtTime(game.matchSec)+' y ganaste '+WAVE.pts+' puntos. '+(rec?'¡Nuevo récord: nivel '+best+'!':'Tu récord: nivel '+best+'.')+(save.waveCk?' Punto de control: nivel '+save.waveCk+'.':'');{let r=o.querySelector('.runs');if(r)r.remove();o.querySelector('p').insertAdjacentHTML('afterend',runsHTML())}o.classList.add('show');waveHud()}
function waveTick(dt){if(!game.waves){const e=document.getElementById('waveHud');if(e&&e.style.display!=='none')e.style.display='none';return}
  // los enemigos no se enciman entre sí
  const mobs=players.filter(q=>q.mob&&!q.dead);
  for(let i=0;i<mobs.length;i++)for(let j=i+1;j<mobs.length;j++){const a=mobs[i],b=mobs[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d<.8&&d>1e-4){const k=(.8-d)*.5;a.x-=dx/d*k;a.z-=dz/d*k;b.x+=dx/d*k;b.z+=dz/d*k}}
  for(let i=players.length-1;i>=1;i--){const p=players[i];if(!p.mob)continue;
    if(p.bar){const f=Math.max(0,1-p.pct/maxHP(p))*Math.max(0,Math.min(1,(p.sta??1)/staMax(p)*1.2));const y=p.y+2.52*(p.wrap.scale.y/MSCALE);p.bar.bg.position.set(p.x-.55,y,p.z);p.bar.fg.position.set(p.x-.53,y,p.z);p.bar.fg.scale.x=1.06*Math.min(f,Math.max(0,1-p.pct/maxHP(p)))||.001;p.bar.bg.visible=p.bar.fg.visible=!p.dead}
    if(p.dead){p.goneT-=dt;if(p.wrap)p.wrap.scale.multiplyScalar(Math.max(.5,1-dt*2.5));if(p.goneT<=0){removePlayer(p);players.splice(i,1)}}}
  if(game.state!=='play')return;
  const alive=mobs.length;
  if(WAVE.choosing)return;
  if(WAVE.pause>0){WAVE.pause-=dt;if(WAVE.pause<=0)nextWave();return}
  if(WAVE.toSpawn>0){WAVE.spawnT-=dt;const cap=1;if(WAVE.spawnT<=0&&alive<cap){WAVE.spawnT=Math.max(.45,1.1-WAVE.n*.04);const b=WAVE.boss&&!WAVE.bossOut&&WAVE.toSpawn===1;if(b)WAVE.bossOut=true;WAVE.toSpawn--;spawnMob(b)}}
  else if(alive===0){const me=players[0],bz=WAVE.n%10===0;const g=bz?15+WAVE.n:2+Math.floor(WAVE.n/5);WAVE.pts+=g;save.pts+=g;
    if(bz)save.waveCk=Math.max(save.waveCk||0,WAVE.n);persist();
    if(WAVE.n>=WAVE_MAX){waveOver(true);return}
    flash(bz?'¡JEFE VENCIDO! +'+g+' pts · punto de control':'¡NIVEL '+WAVE.n+' SUPERADO! +'+g+' pts');if(me&&!me.dead){me.pct=Math.max(0,me.pct-maxHP(me)*(bz?1:.25));if(bz&&me.stocks<3){me.stocks++;floatTxt(me,'+1 vida',0xff6a8a,.8)}me.sta=staMax(me);me.grd=grdMax(me);me.spv=SP_MAX;aura(me,0x7dff9a,1.2);updateHud()}
    WAVE.pause=bz?4:2.2;if(bz&&WAVE.n<WAVE_MAX)blessPick();save.bestWave=Math.max(save.bestWave||0,WAVE.n);persist();waveHud()}}
// en oleadas los enemigos de las primeras rondas a veces sólo caminan; las especiales salen desde la oleada 4
function mobInput(p,inp){p.mobT=(p.mobT||0)-1/60;if(p.mobT<=0){p.mobT=.45+R()*.6;p.mobLazy=R()<p.lazyK}
  if(p.mobLazy)inp={...inp,atk:false,sp:false,pw:false,dp:false,cu:false,def:false};if(WAVE.n<4)inp={...inp,sp:false,pw:false,dp:false,cu:false};return inp}

function homeMap(cls){const id=CLS_HOME[cls]||'plaza';return MAPS[id]?id:'plaza'}
function pickMap(ctx,rv){if(save.map!=='auto'&&MAPS[save.map])return save.map;return homeMap(ctx==='duel'&&rv?rv.cls:save.char.cls)}
function startGame(){game.online=false;game.waves=false;game.practice=false;clearMatch();
  const rv=save.rival==='random'?PRESETS[Object.keys(PRESETS)[(R()*Object.keys(PRESETS).length)|0]]:PRESETS[save.rival]||PRESETS.murillo;selectMap(pickMap('duel',rv));
  players=[makePlayer(0,save.char,false),makePlayer(1,rv,save.vsCpu)];
  game.winner=null;game.state='play';game.matchSec=0;showScreen(null);document.getElementById('over').classList.remove('show');document.body.classList.remove('inmenu');buildHud();flash('¡A PELEAR!')}
function rematch(){if(game.state==='play'){askSurrender();return}if(game.waves){startWaves(WAVE.from||0);return}if(game.practice){startPractice();return}if(game.online){if(NET.host)netStart();else toast('El anfitrión inicia la revancha');return}startGame()}
function endGame(w){game.state='over';game.winner=w;const o=document.getElementById('over');
  o.querySelector('h2').innerHTML=game.online?(w.remote?'Gana '+w.C.name:'¡GANASTE!'):'¡GANA '+(w.cpu?'CPU':'P'+(w.i+1))+'!';o.querySelector('h2').style.color=PCOL[w.i];
  o.querySelector('p').textContent=w.C.name+' se queda con '+MAP.name+'. Tiempo de la pelea: '+fmtTime(game.matchSec)+' · llevas '+save.pts+' puntos.';o.classList.add('show')}
window.__dbg={keys,scene,PRAC,floorDamage:(...a)=>floorDamage(...a),pillarDamage:(...a)=>pillarDamage(...a),floorMark:(...a)=>floorMark(...a),breakGear:(o,l)=>breakGear(o,l),backupCode:()=>backupCode(),readBackup:c=>readBackup(c),get game(){return game},wallDamage:(x,z,r,d)=>wallDamage(x,z,r,d),propsReset:()=>propsReset(),vozCmd:(t,i)=>vozCmd(t,i),swapWeapon:(p,id)=>swapWeapon(p,id),get cam(){return cam},CENTER,cpuInput:p=>cpuInput(p),FIELDS,addField:(p,t,x,z,C)=>addField(p,t,x,z,C),fieldTick:d=>fieldTick(d),stApply:(a,o,A)=>stApply(a,o,A),weaponShot:(p,f)=>weaponShot(p,f),cycleBullet:p=>cycleBullet(p),makeCode:(c,id)=>makeCode(c,id),readCode:s=>readCode(s),missions:()=>missions(),renderHerrero:()=>renderHerrero(),HER,endGame:w=>endGame(w),castTick:d=>castTick(d),pickTarget:p=>pickTarget(p),resolveAttack:p=>resolveAttack(p),useKit:(p,i,nb)=>useKit(p,i,nb),skUp:(c,id)=>skUp(c,id),skLv:(c,id)=>skLv(c,id),pracHud:()=>pracHud(),pracTick:d=>pracTick(d),MAPS,get MAP(){return MAP},ORBS,pickLoot:(p,o)=>pickLoot(p,o),damageProps:(...a)=>damageProps(...a),get T(){return typeof TOUCH!=='undefined'?TOUCH:null},startWaves:(f)=>startWaves(f),WAVE,oppOf:p=>oppOf(p),setPart:p=>setPart(p),specFrom:c=>specFrom(c),CAT,tryThrow:(p)=>tryThrow(p),poseShot:(a,b,c)=>poseShot(a,b,(typeof c==='string'?undefined:c)),PZ:DOJO.PZ,get FLOATS(){return FLOATS},get CHARGES(){return CHARGES},thumbRender:(a,b)=>thumbRender(a,b),get TH(){return TH},hit:(...a)=>hit(...a),weaponShot:(...a)=>weaponShot(...a),get projs(){return projs},get touch(){return typeof TOUCH!=='undefined'?TOUCH:null},get players(){return players},game,save,get nfx(){return fx.length},selectMap,startGame,openMenu:(s)=>openMenu(s),get CREATE(){return CREATE},refreshPreview:()=>refreshPreview(),demoCombo:()=>demoCombo(),apAt:(n,t)=>{const p=previewP;const c=p.C.combo[n];p.atk={w:c[0],s:c[1],n};p.poseT=ATK_T-t;const G=DOJO.guardOf(p.f);const r=attackPose(p,G);p.poseT=0;return r},guardP:()=>{const p=previewP;return DOJO.guardOf(p.f)},get previewP(){return previewP},get MAP(){return MAP},spawnChest,openChest};

// ===================== MENÚ DE INICIO, CREADOR, TIENDA, COFRES Y APOYO =====================
let previewP=null;
function refreshPreview(){if(game.state!=='menu')return;players.forEach(removePlayer);previewP=makePlayer(0,previewChar(),false);players=[previewP]}
function openMenu(scr='main'){game.waves=false;game.practice=false;if(game.online){netSend({t:'left'});game.online=false}clearMatch();game.state='menu';document.getElementById('over').classList.remove('show');document.getElementById('hud').innerHTML='';
  selectMap(pickMap('own'));document.body.classList.add('inmenu');refreshPreview();showScreen(scr)}
function showScreen(id){if(id!=='create'){if(CREATE.hots)CREATE.hots.style.display='none';if(CREATE.try){CREATE.try=null;CREATE.sel=null;if(game.state==='menu')setTimeout(refreshPreview,0)}}const ci_=document.getElementById('cInfo');if(ci_)ci_.style.display=id==='create'&&!IS_TOUCH&&innerWidth>=900?'block':'none';document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('show',s.id==='scr-'+id));document.getElementById('menu').classList.toggle('show',!!id);
  if(id==='main')renderMain();if(id==='create')renderCreate();if(id==='shop')renderShop();if(id==='chest')renderChest();if(id==='play')renderPlay();if(id==='support')renderSupport();if(id==='online')renderOnline();if(id==='practice')renderPractice();if(id==='herrero')renderHerrero()}
function renderMain(){document.getElementById('mainSub').innerHTML='<b>'+save.char.name+'</b> · '+CAT.cls[save.char.cls].n+' · '+CAT.weapon[save.char.weapon].n+'<br><span class="mut">'+save.pts+' puntos · '+fmtTime(save.playSec)+' jugados · siguiente cofre a las '+chestHour(save.chests+1)+' h</span>'}
// ---------- creador 3D: personaje al centro, imágenes de cada pieza y vista previa de efectos ----------
const PARTS={general:{n:'General',cats:['cls']},head:{n:'Cabeza',cats:['head','face','hair']},torso:{n:'Torso',cats:['torso','back','neck']},
  arms:{n:'Brazos',cats:['weapon','ench','arm']},stats:{n:'Stats',cats:['stats']},legs:{n:'Piernas',cats:['legs','feet']},pose:{n:'Pelea',cats:['disc']},look:{n:'Estética',cats:['look']},skills:{n:'Habilidades',cats:['kit','pas']}};
const PART_CAM={general:{h:2.3,y:1.2},head:{h:.95,y:2.12},torso:{h:1.45,y:1.55},arms:{h:1.7,y:1.45},legs:{h:1.45,y:.62},stats:{h:2.3,y:1.2},look:{h:1.6,y:1.6},pose:{h:2.2,y:1.2},skills:{h:2.3,y:1.2}};
const CREATE={part:'general',cat:{},yaw:.45,drag:null,hots:null,sel:null,try:null};
const inCreate=()=>game.state==='menu'&&document.getElementById('scr-create').classList.contains('show');
const isGear=c=>c==='weapon'||c==='off'||c==='hair'||SLOTS.includes(c);
function menuCam(){const k=inCreate()?PART_CAM[CREATE.part]:PART_CAM.general;let h=k.h,y=k.y,side=1.3*h/2.5;
  const pn=document.querySelector('.scr.side.show');
  if(pn){const r=pn.getBoundingClientRect();
    if(r.top>innerHeight*.25){h=h*innerHeight/Math.max(120,r.top)*.95;y-=(innerHeight/2-r.top/2)/innerHeight*2*h*1.15;side=0}
    else if(r.right<innerWidth*.6){const ci=document.getElementById('cInfo'),R2=ci&&ci.offsetParent?ci.getBoundingClientRect().left:innerWidth;const c=(r.right+R2)/2;side=(innerWidth/2-c)*2*h/innerHeight}
    else if(r.left>innerWidth*.2){side=(innerWidth/2-r.left/2)*2*h/innerHeight}else side=0}
  return {h,y,side}}
function partOf(o){const M=previewP&&previewP.M;if(!M)return null;
  for(;o;o=o.parent){if(o===M.head)return 'head';if(o===M.arm.f.up||o===M.arm.n.up)return 'arms';if(o===M.leg.f.th||o===M.leg.n.th)return 'legs';if(o===M.root)return 'torso'}return null}
const ray=new THREE.Raycaster(),rayP=new THREE.Vector2();
function pickPart(cx,cy){if(!previewP)return null;rayP.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(rayP,cam);
  const hit=ray.intersectObject(previewP.M.root,true).find(h=>h.object.visible!==false);return hit?partOf(hit.object):null}
function setPart(p){if(!PARTS[p])return;if(CREATE.try){CREATE.try=null;refreshPreview()}CREATE.part=p;CREATE.sel=null;renderCreate()}
(function(){const cv=renderer.domElement;
  cv.addEventListener('pointerdown',e=>{if(!inCreate())return;CREATE.drag={x:e.clientX,y:e.clientY,yaw:CREATE.yaw,moved:0}});
  addEventListener('pointermove',e=>{const d=CREATE.drag;if(!d)return;const dx=e.clientX-d.x;d.moved=Math.max(d.moved,Math.abs(dx)+Math.abs(e.clientY-d.y));if(d.moved>6)CREATE.yaw=d.yaw+dx*.012});
  addEventListener('pointerup',e=>{const d=CREATE.drag;CREATE.drag=null;if(!d||!inCreate()||d.moved>6)return;const p=pickPart(e.clientX,e.clientY);if(p)setPart(p)});
  cv.addEventListener('pointermove',e=>{if(!inCreate()||CREATE.drag)return;cv.style.cursor=pickPart(e.clientX,e.clientY)?'pointer':''});})();
const HOT_AT={head:M=>M.head,torso:M=>M.spine,arms:M=>M.arm.f.hand,legs:M=>M.leg.f.sh};
const HOT_OFF={head:[0,16,0],torso:[0,30,0],arms:[0,0,0],legs:[0,0,0]};
function creatorTick(){let box=CREATE.hots;const show=inCreate()&&previewP;thumbPump();
  if(!box){box=CREATE.hots=document.createElement('div');box.id='hots';document.body.appendChild(box);
    box.innerHTML=Object.keys(HOT_AT).map(k=>'<button class="hot" data-p="'+k+'"><i></i>'+PARTS[k].n+'</button>').join('');
    box.querySelectorAll('.hot').forEach(b=>b.onclick=()=>setPart(b.dataset.p))}
  box.style.display=show?'block':'none';if(!show)return;const v=new THREE.Vector3();
  for(const b of box.children){const k=b.dataset.p,o=HOT_AT[k](previewP.M);v.set(...HOT_OFF[k]);o.localToWorld(v);v.project(cam);
    b.style.transform='translate('+((v.x+1)/2*innerWidth).toFixed(0)+'px,'+((1-v.y)/2*innerHeight).toFixed(0)+'px)';b.classList.toggle('on',CREATE.part===k);
    b.style.visibility=(CREATE.part==='general'||CREATE.part===k)&&Math.abs(v.x)<1&&Math.abs(v.y)<1&&!previewP.burT&&!(previewP.vanT>0)?'visible':'hidden'}}
// ---- imágenes: miniaturas 3D de la ropa y armas; iconos dibujados para lo demás ----
const TH={r:null,scene:null,cam:null,cache:{},q:[],wait:{}};
function thumbInit(){if(TH.r)return;TH.r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});TH.r.setPixelRatio(1);TH.r.setSize(104,104);
  TH.r.outputEncoding=THREE.sRGBEncoding;TH.r.toneMapping=THREE.ACESFilmicToneMapping;TH.r.toneMappingExposure=1.15;
  TH.scene=new THREE.Scene();TH.scene.add(new THREE.HemisphereLight(0xffffff,0x3a4050,1.05));const dl=new THREE.DirectionalLight(0xfff4e0,1.1);dl.position.set(4,6,5);TH.scene.add(dl);
  TH.cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,100)}
const thumbChar=(cat,id)=>{const c=save.char;let ch={...c,head:'ninguno',face:'ninguno',back:'ninguno',neck:'ninguno',arm:'ninguno',weapon:'punos'};
  if(cat==='cls')ch={...c,...CAT.cls[id].kit,cls:id,color:CAT.cls[id].color};else ch[cat]=id;if(cat==='back')ch.torso=c.torso;return ch};
const thumbKey=(cat,id)=>{const c=save.char;return cat+':'+id+':'+c.body+':'+c.color+':'+c.hairColor+':'+(cat==='head'||cat==='face'?c.hair:'')+':'+(cat==='cls'?'':c.torso+c.legs)};
function thumbURL(cat,id){const k=thumbKey(cat,id);if(TH.cache[k])return TH.cache[k];if(!TH.wait[k]){TH.wait[k]=1;TH.q.push([cat,id,k])}return null}
function thumbRender(cat,id){thumbInit();const ch=thumbChar(cat,id),def=defFrom(ch);const M=DOJO.r3Build(def);dressModel(M,def);for(const m of M.mats)m.toneMapped=false;
  const w=new THREE.Group();w.add(M.root);M.root.visible=true;w.scale.setScalar(MSCALE);TH.scene.add(w);const G={...DOJO.guardOf({def})};G.hw=0;G.by=0;DOJO.r3Apply(M,G);
  const back=cat==='back';w.rotation.y=back?Math.PI*.78:-.55;w.updateMatrixWorld(true);
  const tg=cat==='head'||cat==='face'||cat==='hair'?[M.head]:cat==='weapon'?[M.arm.f.hand,M.arm.n.hand]:cat==='arm'?[M.arm.f.fo,M.arm.n.fo]:cat==='legs'?[M.leg.f.th,M.leg.n.th]:cat==='feet'?[M.leg.f.ft,M.leg.n.ft]:cat==='torso'||cat==='neck'||cat==='back'?[M.spine]:[M.root];
  const box=new THREE.Box3();for(const o of tg)box.expandByObject(o);
  if(cat==='torso'||cat==='neck'){box.max.y=Math.min(box.max.y,box.min.y+(box.max.y-box.min.y)*.62)}
  const c=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3()),hh=Math.max(sz.x,sz.y,sz.z)*.62+.04;
  TH.cam.left=-hh;TH.cam.right=hh;TH.cam.top=hh;TH.cam.bottom=-hh;TH.cam.updateProjectionMatrix();TH.cam.position.set(c.x+5,c.y+1.6,c.z+3.5);TH.cam.lookAt(c);
  TH.r.render(TH.scene,TH.cam);const url=TH.r.domElement.toDataURL('image/png');TH.scene.remove(w);return url}
function poseShot(ch,pose,yaw){thumbInit();TH.r.setSize(220,260);const def=defFrom(ch);const M=DOJO.r3Build(def);dressModel(M,def);for(const m of M.mats)m.toneMapped=false;
  const w=new THREE.Group();w.add(M.root);M.root.visible=true;w.scale.setScalar(MSCALE);TH.scene.add(w);const G={...DOJO.guardOf({def}),...(pose||{})};G.hw=0;G.by=G.by||0;DOJO.r3Apply(M,G);bladeApply(M,G);
  w.rotation.y=yaw??-.55;w.updateMatrixWorld(true);const box=new THREE.Box3().expandByObject(w);const c=box.getCenter(new THREE.Vector3()),hh=1.45;
  TH.cam.left=-hh*220/260;TH.cam.right=hh*220/260;TH.cam.top=hh;TH.cam.bottom=-hh;TH.cam.updateProjectionMatrix();TH.cam.position.set(c.x+5,c.y+1.6,c.z+3.5);TH.cam.lookAt(c);
  TH.r.render(TH.scene,TH.cam);const url=TH.r.domElement.toDataURL('image/png');TH.scene.remove(w);TH.r.setSize(104,104);return url}
function thumbPump(){if(!TH.q.length)return;const t0=performance.now();while(TH.q.length&&performance.now()-t0<14){const [cat,id,k]=TH.q.shift();
  try{TH.cache[k]=thumbRender(cat,id)}catch(e){TH.cache[k]=iconURL('❔','#888')}delete TH.wait[k];
  document.querySelectorAll('img[data-tk="'+CSS.escape(k)+'"]').forEach(im=>{im.src=TH.cache[k];im.classList.add('ok')});break}}
const IC={};
function iconURL(em,col){const k=em+col;if(IC[k])return IC[k];const c=makeCanvas(96,96),g=c.getContext('2d');const gr=g.createRadialGradient(48,40,6,48,48,50);
  gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(.5,col);gr.addColorStop(1,'rgba(10,12,20,.95)');g.fillStyle=gr;g.beginPath();g.arc(48,48,46,0,Math.PI*2);g.fill();
  g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.35)';g.stroke();g.font='50px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(em,48,52);return IC[k]=c.toDataURL()}
const colHex=v=>'#'+new THREE.Color(v).getHexString();
function itemImg(cat,id){const it=CAT[cat][id];
  if(isGear(cat)&&id!=='ninguno'){const u=thumbURL(cat,id);return '<img data-tk="'+thumbKey(cat,id)+'" src="'+(u||iconURL('⌛','#33384a'))+'" class="'+(u?'ok':'')+'">'}
  if(cat==='cls'){const u=thumbURL('cls',id);return '<img data-tk="'+thumbKey('cls',id)+'" src="'+(u||iconURL(it.em||'👤',it.color))+'" class="'+(u?'ok':'')+'">'}
  const col=it.col!=null?colHex(it.col):RAR[it.r||'comun'].c;return '<img src="'+iconURL(id==='ninguno'?'🚫':(it.em||'✦'),cat==='disc'?'#8a5a2a':col)+'">'}
function tile(cat,id,sel){const it=CAT[cat][id],own=owns(cat,id),r=RAR[it.r||'comun'],tr=it.tier?TIER[it.tier]:'';
  const req=it.req&&!owns(cat,it.req);
  return '<button class="tile'+(sel?' sel':'')+(own?'':' lock')+(CREATE.sel&&CREATE.sel.cat===cat&&CREATE.sel.id===id?' cur':'')+'" data-cat="'+cat+'" data-id="'+id+'" style="--rc:'+r.c+'" title="'+it.n+'">'+
    itemImg(cat,id)+'<b>'+it.n+'</b>'+(tr?'<u>'+tr+'</u>':'')+(own?'':'<em>'+(req?'🔒 req.':it.cls&&!it.price&&cat!=='cls'?'🔒 '+CAT.cls[it.cls].n:'🔒 '+(it.price||'—'))+'</em>')+(sel?'<i>✓</i>':'')+'</button>'}
let visibleIds=(cat,c)=>Object.keys(CAT[cat]).filter(id=>!CAT[cat][id].hidden&&(!CAT[cat][id].fem||c.body==='fem'));
function fixFem(c){if(c.body==='fem')return;const kit=CAT.cls[c.cls].kit;for(const k of ['torso','legs'])if(CAT[k][c[k]]&&CAT[k][c[k]].fem)c[k]=kit[k]}
// personaje con la pieza que se está probando (aunque no sea tuya)
function tryChar(sel){const c=save.char;if(!sel)return c;const {cat,id}=sel;
  if(cat==='cls')return {...c,...CAT.cls[id].kit,cls:id,color:CAT.cls[id].color,disc:CLS_DISC[id]};
  if(cat==='pas'){const P=CAT.pas[id],a=c.pas.filter(x=>x!==id&&!(CAT.pas[x].k===P.k));if(!c.pas.includes(id))a.unshift(id);return {...c,pas:a.slice(0,3)}}
  if(cat==='dp')return c.dp===id||c.cu===id?c:{...c,dp:id};
  return {...c,[cat]:id}}
const previewChar=()=>CREATE.try?tryChar(CREATE.try):save.char;
function equipped(cat,id,c=save.char){if(cat==='pas')return c.pas.includes(id);if(cat==='dp')return c.dp===id||c.cu===id;return c[cat]===id}
// tabla de status: actual → con la pieza
function statsRows(a,b){const A=specFrom(a),B=specFrom(b),pct=v=>Math.round(v*100);
  const spR=c=>5+(c.pas||[]).reduce((s,id)=>s+((CAT.pas[id]||{}).k==='regenSP'?CAT.pas[id].v:0),0),hpR=c=>(c.pas||[]).reduce((s,id)=>s+((CAT.pas[id]||{}).k==='regen'?CAT.pas[id].v:0),0)+B.mods.regen*0;
  const rows=[['Vida máx',A.maxHP,B.maxHP,0],['Resistencia',A.staMax||100,B.staMax||100,0],['Esquiva',A.flee||0,B.flee||0,0],['Precisión',A.hit||0,B.hit||0,0],['Velocidad',A.speed,B.speed,1],['Daño',A.atk.dmg,B.atk.dmg,1],['Empuje',A.atk.kb,B.atk.kb,2],['Alcance',A.atk.range,B.atk.range,2],['Defensa',2-A.mods.take,2-B.mods.take,'%'],
    ['Peso',A.weight,B.weight,2],['Poder',A.mods.pwr,B.mods.pwr,'%'],['Recarga',2-A.mods.cdr,2-B.mods.cdr,'%'],['Bloqueo',A.mods.block,B.mods.block,'%b'],['SP por s',spR(a),spR(b),1],['Regenera %/s',hpR(a)+A.mods.regen,hpR(b)+B.mods.regen,1]];
  return rows.map(([n,x,y,f])=>{const fm=v=>f==='%'?pct(v)+'%':f==='%b'?pct(v)+'%':v.toFixed(f);const d=y-x,cl=Math.abs(d)<1e-6?'':d>0?' up':' dn';
    const w=n==='Peso'?'':Math.max(4,Math.min(100,n==='Vida máx'||n==='Resistencia'?y/3:n==='Esquivar'?y*200:(f==='%'||f==='%b'?y*60:n==='Velocidad'?y*14:n==='Daño'?y*7:n==='SP por s'?y*5:n==='Regenera %/s'?y*25:y*45)));
    return '<div class="srow'+cl+'"><small>'+n+'</small><span class="sbar"><i style="width:'+w+'%"></i></span><b>'+fm(y)+(cl?'<em>'+(d>0?'▲':'▼')+'</em>':'')+'</b></div>'}).join('')}
function infoHTML(compact){const sel=CREATE.sel,c=save.char;let h='';if(compact&&!sel)return '';
  if(!sel){h='<div class="ihd"><b>'+(c.name||'Peleador')+'</b><span>'+CAT.cls[c.cls].n+' · '+(DISC[c.disc]||{}).n+'</span></div><p class="mut">Toca una pieza, habilidad o dopa para probarla y ver cómo cambian tus status.</p>'}
  else{const {cat,id}=sel,it=CAT[cat][id],own=owns(cat,id),eq=equipped(cat,id),r=RAR[it.r||'comun'];
    const meta=[CAT_NAMES[cat==='dp'?'dp':cat]?(cat==='dp'?'Dopa activa':CAT_NAMES[cat]):cat,r.n,it.tier?TIER[it.tier]:''].filter(Boolean).join(' · ');
    h='<div class="ihd" style="--rc:'+r.c+'">'+itemImg(cat,id)+'<div><small>'+meta+'</small><b>'+it.n+'</b></div></div><p>'+(it.d||'')+'</p>';
    if(cat==='sp'||cat==='pw'||cat==='dp')h+='<p class="mut">Cuesta '+costOf(cat==='dp'?'dp':cat,id)+' SP · recarga '+it.cd+' s</p>';
    {const sl=itemSets(cat,id);if(sl.length)h+='<p class="mut">Parte de: '+sl.map(k=>'<b>'+SETS[k].em+' '+SETS[k].n+'</b> ('+setCount(previewChar(),SETS[k])+'/'+Object.keys(SETS[k].pieces).length+')').join(', ')+'</p>'}
    if(it.req)h+='<p class="mut">Requiere: <b>'+CAT[cat][it.req].n+'</b>'+(owns(cat,it.req)?' ✓':'')+'</p>';
    h+='<div class="ibtn">';
    const viaCls=!own&&it.cls&&!it.price&&cat!=='cls';
    if(viaCls)h+='<button class="on" id="iCls">Viene con la profesión '+CAT.cls[it.cls].n+' · '+CAT.cls[it.cls].price+' pts</button>';
    else if(!own)h+='<button class="on" id="iBuy">Desbloquear · '+(it.price||'—')+' pts</button>';
    else if(cat==='dp')h+='<button class="'+(c.dp===id?'on':'')+'" id="iK3">Tecla 3</button><button class="'+(c.cu===id?'on':'')+'" id="iK4">Tecla 4</button>';
    else if(cat==='pas')h+='<button class="on" id="iEq">'+(eq?'Quitar':'Equipar')+' ('+c.pas.length+'/3)</button>';
    else if(!eq)h+='<button class="on" id="iEq">Equipar</button>';else h+='<button disabled>Equipado ✓</button>';
    if(!isGear(cat))h+='<button id="iFx">▶ Ver efecto</button>';
    h+='</div>';if(!own)h+='<p class="mut">Te lo estás probando: así se vería. Tienes '+save.pts+' pts.</p>'}
  if(compact){const rows=statsRows(save.char,previewChar()).split('</div>').filter(r=>/srow (up|dn)/.test(r));if(rows.length)h+='<div class="stats2">'+rows.join('</div>')+'</div>';return h}
  h+='<h4>Status</h4><div class="stats2">'+statsRows(save.char,previewChar())+'</div>';return h}
function wireInfo(root){const sel=CREATE.sel;if(!sel)return;const {cat,id}=sel,c=save.char,q=s=>root.querySelector(s);
  if(q('#iBuy'))q('#iBuy').onclick=()=>{const it=CAT[cat][id];if(it.req&&!owns(cat,it.req)){showModal('Primero necesitas '+CAT[cat][it.req].n,'<p>'+it.n+' es la mejora superior de <b>'+CAT[cat][it.req].n+'</b>. Desbloquea esa primero.</p>');return}buyFlow(cat,id,()=>{equipSel(true);renderCreate()})};
  if(q('#iEq'))q('#iEq').onclick=()=>{equipSel(true);renderCreate()};
  if(q('#iCls'))q('#iCls').onclick=()=>buyFlow('cls',CAT[cat][id].cls,()=>{equipSel(true);renderCreate()});
  if(q('#iK3'))q('#iK3').onclick=()=>{if(c.cu===id)c.cu=c.dp;c.dp=id;persist();CREATE.try=null;refreshPreview();renderCreate()};
  if(q('#iK4'))q('#iK4').onclick=()=>{if(c.dp===id)c.dp=c.cu;c.cu=id;persist();CREATE.try=null;refreshPreview();renderCreate()};
  if(q('#iFx'))q('#iFx').onclick=()=>showEffect(cat,id)}
function equipSel(toggle){const sel=CREATE.sel;if(!sel)return;const {cat,id}=sel,c=save.char;if(!owns(cat,id))return;
  if(cat==='cls'){c.cls=id;Object.assign(c,CAT.cls[id].kit);c.color=CAT.cls[id].color;c.disc=CLS_DISC[id];fixFem(c)}
  else if(cat==='pas'){if(c.pas.includes(id)){if(toggle)c.pas=c.pas.filter(x=>x!==id)}else{const P=CAT.pas[id];c.pas=c.pas.filter(x=>CAT.pas[x].k!==P.k);if(c.pas.length>=3)c.pas.pop();c.pas.unshift(id)}}
  else if(cat==='dp'){if(c.dp!==id&&c.cu!==id)c.dp=id}
  else c[cat]=id;CREATE.try=null;persist();refreshPreview()}
// muestra cómo se ve: hechizo que se carga y luego la habilidad, dopa o pasiva sobre el personaje
function showEffect(cat,id){const p=previewP;if(!p)return;const it=CAT[cat][id],col=it.col!=null?it.col:cat==='sp'?0xffd27a:cat==='pw'?0x9fd8ff:0xe8b45a,sup=it.tier===3;
  p.spCd=p.pwCd=p.dpCd=p.cuCd=0;p.spv=SP_MAX;
  chargeFx(p,sup?0xffd84a:col,sup?1.3:.8,()=>{if(previewP!==p)return;
    if(cat==='sp'){p.C.sp=id;useSpecial(p)}else if(cat==='pw'){p.C.pw=id;usePower(p)}
    else if(cat==='dp'){p.C.dp=id;useActive(p,'dp')}
    else if(cat==='pas'){const P=CAT.pas[id];pasFire(p,P);if(P.k==='onHit'||P.k==='onEngage'||P.k==='onCombo'){p.armorT=P.armor?1.2:0}}
    else if(cat==='disc'){demoCombo()}
    else aura(p,col,1)})}
// editor de la barra de habilidades (10 espacios; en pelea se ven 5 y se gira)
const KF={sp:'⚔ Especiales',pw:'☄ Poderes',dp:'⚡ Dopas activas'};
function kitSave(c,K){c.kit=K.slice(0,KIT_MAX);const f=t=>{const e=K.find(e=>e&&kitCat(e)===t);return e&&kitId(e)};c.sp=f('sp')||c.sp;c.pw=f('pw')||c.pw;const ds=K.filter(e=>e&&kitCat(e)==='dp').map(kitId);if(ds[0])c.dp=ds[0];if(ds[1])c.cu=ds[1];persist();refreshPreview()}
function kitEditor(c,el_,h){const K=kitOf(c);if(CREATE.ks==null)CREATE.ks=Math.max(0,K.indexOf(null));const ks=CREATE.ks,kf=CREATE.kf||(CREATE.kf='sp');
  h+='<p class="mut tip">Tienes <b>10 espacios</b>. En la pelea se ven 5 a la vez: gira la barra con <kbd>X</kbd> (o ⟳ en el teléfono) para usar los otros 5. Toca un espacio y luego la habilidad que quieres ahí.</p>';
  const slot=i=>{const e=K[i],it=e&&CAT[kitCat(e)][kitId(e)];return '<button class="kslot'+(i===ks?' sel':'')+(e?'':' empty')+'" data-i="'+i+'"><kbd>'+(i<5?i+1:'⟳'+(i-4))+'</kbd>'+(it?'<b>'+(it.em||it.ico)+'</b><span>'+it.n+'</span><small>Nv '+skLv(kitCat(e),kitId(e))+' · '+costOf(kitSlotOf(kitCat(e)),kitId(e))+' SP · '+(it.cd||0)+' s</small>':'<b>＋</b><span>Vacío</span>')+'</button>'};
  h+='<div class="kitrow"><em>Barra 1</em>'+[0,1,2,3,4].map(slot).join('')+'</div><div class="kitrow"><em>Barra 2</em>'+[5,6,7,8,9].map(slot).join('')+'</div>';
  h+='<div class="row2"><button id="kDel" class="pt">Quitar del espacio '+(ks+1)+'</button><button id="kLeft" class="pt">◀ Mover</button><button id="kRight" class="pt">Mover ▶</button></div>';
  h+='<div class="tabs">'+Object.keys(KF).map(t=>'<button class="tb kft'+(t===kf?' on':'')+'" data-t="'+t+'">'+KF[t]+'</button>').join('')+'</div>';
  const ids=Object.keys(CAT[kf]).sort((a,b)=>(owns(kf,b)-owns(kf,a))||((CAT[kf][a].price||0)-(CAT[kf][b].price||0)));
  h+='<div class="klist">'+ids.map(id=>{const it=CAT[kf][id],own=owns(kf,id),inK=K.indexOf(kf+':'+id),r=RAR[it.r||'comun'];
    const lv=skLv(kf,id);return '<button class="kit-it'+(own?'':' lock')+(inK>=0?' on':'')+'" data-id="'+id+'" style="--rc:'+r.c+'"><b>'+(it.em||it.ico||'✦')+'</b><div><strong>'+it.n+(own?' <em class="klv">Nv '+lv+'/'+SK_MAX+'</em>':'')+'</strong><span>'+(it.d||'')+'</span>'+(own?'<span class="kpk">Ahora (Nv '+lv+'): '+perkLine(kf,id,lv)+'</span>'+(lv<SK_MAX?'<span class="kpk nx">Al subir a Nv '+(lv+1)+': '+perkNext(kf,id,lv)+'</span>':''):'<span class="kpk nx">Bonus de nivel: Nv 3 ★ '+PERK_TXT[perkKey(kf,it)][0]+' · Nv 5 ★★ '+PERK_TXT[perkKey(kf,it)][1]+'</span>')+'<small>'+r.n+' · '+costOf(kitSlotOf(kf),id)+' SP · recarga '+(it.cd||0)+' s'+(inK>=0?' · en espacio '+(inK+1):'')+'</small></div>'+(own?'':'<i>🔒 '+(it.price||'?')+' pts</i>')+(own&&lv<SK_MAX?'<span class="kup" data-id="'+id+'">⬆ Mejorar · '+skUpCost(kf,id)+' pts</span>':own?'<span class="kup max">★ Máximo</span>':'')+'</button>'}).join('')+'</div><p class="mut tip">Cada nivel: +15% de poder, +12% de duración, −6% de recarga y −8% de tiempo de casteo. Además cada habilidad gana un bonus propio ★ en Nv 3 y ★★ en Nv 5.</p>';
  el_.innerHTML=h;wireCreate(el_);const ci=document.getElementById('cInfo');if(ci){ci.innerHTML=infoHTML();wireInfo(ci)}
  el_.querySelectorAll('.tabs .tb:not(.kft)').forEach(b=>b.onclick=()=>{CREATE.cat[CREATE.part]=b.dataset.t;renderCreate()});
  el_.querySelectorAll('.kslot').forEach(b=>b.onclick=()=>{CREATE.ks=+b.dataset.i;renderCreate()});
  el_.querySelectorAll('.kft').forEach(b=>b.onclick=()=>{CREATE.kf=b.dataset.t;renderCreate()});
  el_.querySelector('#kDel').onclick=()=>{K[ks]=null;kitSave(c,K);renderCreate()};
  const mv=d=>{const j=ks+d;if(j<0||j>=KIT_MAX)return;[K[ks],K[j]]=[K[j],K[ks]];CREATE.ks=j;kitSave(c,K);renderCreate()};el_.querySelector('#kLeft').onclick=()=>mv(-1);el_.querySelector('#kRight').onclick=()=>mv(1);
  el_.querySelectorAll('.kup[data-id]').forEach(u=>u.onclick=e=>{e.stopPropagation();if(skUp(kf,u.dataset.id)){chargeFx(previewP,0xffd27a,.8);renderCreate()}});
  el_.querySelectorAll('.kit-it').forEach(b=>b.onclick=()=>{const id=b.dataset.id;if(!owns(kf,id)){buyFlow(kf,id,renderCreate);return}const e=kf+':'+id,at=K.indexOf(e);
    if(at>=0&&at!==ks){K[at]=K[ks]}K[ks]=e;const nx=K.indexOf(null);if(nx>=0&&at<0)CREATE.ks=nx;kitSave(c,K);chargeFx(previewP,CAT[kf][id].col||0xffd27a,.6);renderCreate()});
  document.getElementById('ptsTop').textContent=save.pts+' pts'}
function wireCreate(el_){el_.querySelectorAll('.parts .pt').forEach(b=>b.onclick=()=>setPart(b.dataset.p))}
function liveGuard(c){if(!previewP)return;const d=previewP.f.def;d.gAdj={lean:c.gLean,hand:c.gHand,wide:c.gWide};delete d._G;delete d._B;delete d._rc}
function demoCombo(){const p=previewP;if(!p)return;const C=specFrom(previewChar()).combo;C.forEach((cb,i)=>setTimeout(()=>{if(previewP!==p)return;p.atk={w:cb[0],s:cb[1],n:i};p.poseT=ATK_T},i*430))}
function selectTile(cat,id){CREATE.sel={cat,id};const own=owns(cat,id),gear=isGear(cat)||cat==='cls';
  if(own&&(gear||cat==='disc')){equipSel(false);CREATE.sel={cat,id};if(cat==='cls')chargeFx(previewP,0xe8b45a,.7);if(cat==='disc')setTimeout(demoCombo,250)}
  else{CREATE.try={cat,id};refreshPreview();if(cat==='cls')chargeFx(previewP,0xe8b45a,.7);if(cat==='disc')setTimeout(demoCombo,250)}
  renderCreate();if(!gear&&cat!=='disc')setTimeout(()=>showEffect(cat,id),120)}
function renderCreate(){const c=save.char,el_=document.getElementById('createBody'),P=PARTS[CREATE.part];
  let cat=CREATE.cat[CREATE.part];if(!P.cats.includes(cat))cat=CREATE.cat[CREATE.part]=P.cats[0];
  let h='<div class="parts">'+Object.keys(PARTS).map(k=>'<button class="pt'+(k===CREATE.part?' on':'')+'" data-p="'+k+'">'+PARTS[k].n+'</button>').join('')+'</div>';
  if(CREATE.part==='general'){h+='<div class="row2"><label>Nombre <input id="chName" maxlength="14" value="'+(c.name||'').replace(/"/g,'')+'"></label></div>'+
    '<div class="sw">Cuerpo '+Object.keys(BODIES).map(k=>'<button class="bd'+(c.body===k?' sel':'')+'" data-b="'+k+'">'+BODIES[k]+'</button>').join('')+'</div>'+
    '<div class="sw">Color '+COLORS.map(k=>'<button class="cw'+(c.color===k?' sel':'')+'" data-c="'+k+'" style="background:'+k+'"></button>').join('')+'</div>'+
    '<div class="sw">Pelo '+HAIRC.map(k=>'<button class="cw hc'+(c.hairColor===k?' sel':'')+'" data-h="'+k+'" style="background:'+k+'"></button>').join('')+'</div>'+
    '<div class="sl"><label>Estatura <input type="range" id="slH" min="0.9" max="1.12" step="0.01" value="'+c.hgt+'"></label><span>'+(c.hgt<.96?'Bajito':c.hgt>1.06?'Alto':'Normal')+'</span></div>'+
    '<div class="sl"><label>Complexión <input type="range" id="slB" min="0.84" max="1.3" step="0.01" value="'+c.bld+'"></label><span>'+(c.bld<.94?'Delgado':c.bld>1.12?'Robusto':'Atlético')+'</span></div>'+
    '<h4>Profesión</h4>'}
  if(CREATE.part==='stats'){const st=c.stats,cost=statCost(c),C0=specFrom(c);
    h+='<h4>Mejora tus stats</h4><p class="mut tip">Cada punto cuesta más que el anterior. Siguiente punto: <b>'+cost+' pts</b> · tienes '+save.pts+' pts.</p>';
    const SPp=statParts(c);h+='<p class="mut tip">Tu profesión y disciplina te dan un bonus base; el equipo de la tienda compensa lo que te falte.</p>';h+=Object.keys(STATS).map(k=>'<div class="strow"><span class="se">'+STATS[k].em+'</span><div><b>'+STATS[k].n+' <em>'+SPp.tot[k]+'</em></b><small class="stsrc">comprados '+st[k]+'/'+STAT_MAX+(SPp.base[k]?' · base +'+SPp.base[k]:'')+(SPp.it[k]?' · equipo '+(SPp.it[k]>0?'+':'')+SPp.it[k]:'')+'</small><small>'+STATS[k].d+'</small><span class="sbar"><i style="width:'+(st[k]/STAT_MAX*100)+'%"></i></span></div><button class="stp" data-k="'+k+'"'+(st[k]>=STAT_MAX||save.pts<cost?' disabled':'')+'>+</button></div>').join('');
    h+='<div class="row2"><button id="stReset" class="pt">Reiniciar stats (te regresa los puntos)</button></div>';
    h+='<h4>Tu personaje</h4><p class="mut">❤ Vida máxima <b>'+C0.maxHP+'</b> · 💛 resistencia <b>'+C0.staMax+'</b> · 🛡 guardia <b>'+C0.grdMax+'</b> · 🎯 precisión <b>'+(C0.hit||0)+'</b> · 💨 esquiva <b>'+(C0.flee||0)+'</b> · 🔮 defensa mágica <b>'+Math.round((C0.mdef||0)*100)+'%</b> · crítico '+Math.round((C0.critC||0)*100)+'% · daño '+ELEM[C0.elem].em+' '+ELEM[C0.elem].n+'</p>';
    const rs=Object.keys(C0.res).filter(e=>C0.res[e]>0);h+='<p class="mut">Resistencias: '+(rs.length?rs.map(e=>ELEM[e].em+' '+Math.round(C0.res[e]*100)+'%').join(' · '):'ninguna (consíguelas con armaduras y accesorios)')+'</p>';
    const AS=activeSets(c);h+='<h4>Conjuntos de equipo</h4>'+Object.keys(SETS).map(id=>{const S=SETS[id],n=setCount(c,S),tot=Object.keys(S.pieces).length;return '<div class="setrow'+(n>=2?' on':'')+'"><b>'+S.em+' '+S.n+' <em>'+n+'/'+tot+'</em></b>'+S.b.map(b=>'<small class="'+(n>=b[0]?'ok':'')+'">'+b[0]+' piezas: '+b[1]+'</small>').join('')+'</div>'}).join('');
    el_.innerHTML=h;wireCreate(el_);const ci=document.getElementById('cInfo');if(ci){ci.innerHTML=infoHTML();wireInfo(ci)}
    el_.querySelectorAll('.stp').forEach(b=>b.onclick=()=>{const k=b.dataset.k,co=statCost(c);if(save.pts<co||c.stats[k]>=STAT_MAX)return;save.pts-=co;c.stats[k]++;persist();refreshPreview();chargeFx(previewP,0xffd84a,.6);renderCreate()});
    el_.querySelector('#stReset').onclick=()=>{let back=0;const tmp={stats:{...c.stats}};while(statSpent(tmp)>0){for(const k in tmp.stats)if(tmp.stats[k]>0){tmp.stats[k]--;back+=statCost(tmp);break}}c.stats={vit:0,fue:0,def:0,agi:0,esp:0};save.pts+=back;persist();refreshPreview();renderCreate()};
    document.getElementById('ptsTop').textContent=save.pts+' pts';return}
  if(CREATE.part==='look'){const L=c.look||(c.look={});const sw=(arr,key,cls)=>arr.map(k=>'<button class="cw '+cls+(c[key]===k?' sel':'')+'" data-v="'+k+'" style="background:'+k+'"></button>').join('');
    const opts=(obj,key)=>Object.keys(obj).map(k=>'<button class="pt lk'+((c[key]||'ninguna')===k?' on':'')+'" data-k="'+key+'" data-v="'+k+'">'+obj[k]+'</button>').join('');
    h+='<h4>Estética</h4><p class="mut tip">Todo lo de aquí es sólo de apariencia: no cambia tus stats, defensas ni efectos.</p>';
    h+='<div class="sw">Piel '+sw(SKINS,'skin','lsk')+'</div><div class="sw">Pelo '+sw(HAIRC,'hairColor','lhc')+'</div><div class="sw">Ropa '+sw(COLORS,'color','lcl')+'</div>';
    h+='<h4>Peinado</h4><div class="lkrow">'+Object.keys(CAT.hair).map(k=>'<button class="pt lk'+(c.hair===k?' on':'')+'" data-k="hair" data-v="'+k+'">'+CAT.hair[k].n+'</button>').join('')+'</div>';
    h+='<h4>Vello facial</h4><div class="lkrow">'+opts(BEARDS,'beard')+'</div><h4>Pintura y marcas</h4><div class="lkrow">'+opts(MARKS,'mark')+'</div>';
    h+='<h4>Apariencia del equipo</h4><p class="mut tip">Viste una pieza que ya tengas sin perder los stats de la que traes equipada.</p>'+LOOK_SLOTS.map(s=>{const ids=Object.keys(CAT[s]).filter(id=>owns(s,id)&&!(c.body!=='fem'&&/vestido/.test(id)));
      return '<div class="sl"><label>'+CAT_NAMES[s]+' <select class="lks" data-s="'+s+'"><option value="">Igual que mi equipo ('+(CAT[s][c[s]]||{n:'—'}).n+')</option>'+ids.map(id=>'<option value="'+id+'"'+(L[s]===id?' selected':'')+'>'+CAT[s][id].n+'</option>').join('')+'</select></label></div>'}).join('');
    h+='<div class="row2"><button id="lkReset" class="pt">Quitar apariencia del equipo</button></div>';
    el_.innerHTML=h;wireCreate(el_);const ci=document.getElementById('cInfo');if(ci){ci.innerHTML=infoHTML();wireInfo(ci)}
    const done=()=>{persist();refreshPreview();renderCreate()};
    el_.querySelectorAll('.lsk').forEach(b=>b.onclick=()=>{c.skin=b.dataset.v;done()});el_.querySelectorAll('.lhc').forEach(b=>b.onclick=()=>{c.hairColor=b.dataset.v;done()});el_.querySelectorAll('.lcl').forEach(b=>b.onclick=()=>{c.color=b.dataset.v;done()});
    el_.querySelectorAll('.lk').forEach(b=>b.onclick=()=>{c[b.dataset.k]=b.dataset.v;done()});
    el_.querySelectorAll('.lks').forEach(x=>x.onchange=()=>{if(x.value)L[x.dataset.s]=x.value;else delete L[x.dataset.s];done()});
    el_.querySelector('#lkReset').onclick=()=>{c.look={};done()};
    document.getElementById('ptsTop').textContent=save.pts+' pts';return}
  if(CREATE.part==='pose'){h+='<h4>Disciplina de pelea</h4><p class="mut tip">Combate real gratis: box estilista, box fajador, kickboxing y callejero. Las artes avanzadas se desbloquean.</p>'}
  if(P.cats.length>1)h+='<div class="tabs">'+P.cats.map(t=>'<button class="tb'+(t===cat?' on':'')+'" data-t="'+t+'">'+(t==='dp'?'Dopas activas':CAT_NAMES[t])+'</button>').join('')+'</div>';
  if(cat==='pas')h+='<p class="mut tip">Se activan solas. Equipa hasta 3 · '+c.pas.map(id=>CAT.pas[id].em).join(' ')+'</p>';
  if(cat==='kit'){kitEditor(c,el_,h);return}
  if(cat==='dp')h+='<p class="mut tip">Tecla 3: '+CAT.dp[c.dp].em+' '+CAT.dp[c.dp].n+' · Tecla 4: '+CAT.dp[c.cu].em+' '+CAT.dp[c.cu].n+'</p>';
  h+='<div class="tgrid">'+visibleIds(cat,c).map(id=>tile(cat,id,equipped(cat,id))).join('')+'</div>';
  if(CREATE.part==='pose'){h+='<h4>Ajusta tu guardia</h4>'+[['gLean','Inclinación','Echado atrás','Agachado'],['gHand','Altura de manos','Bajas','Altas'],['gWide','Postura','Cerrada','Abierta']].map(([k,n,a,b])=>
      '<div class="sl"><label>'+n+' <input type="range" class="gs" data-k="'+k+'" min="-1" max="1" step="0.05" value="'+c[k]+'"></label><span>'+(c[k]<-.3?a:c[k]>.3?b:'Normal')+'</span></div>').join('')+
    '<div class="row2"><button id="tryCombo" class="pt on">▶ Probar combo</button><button id="resetG" class="pt">Guardia normal</button></div>'+
    '<h4>Burla y pose de victoria (tecla T)</h4><div class="tgrid">'+Object.keys(EMOTES).map(k=>'<button class="tile em'+(c.emote===k?' sel':'')+'" data-em="'+k+'" style="--rc:#e8b45a"><img src="'+iconURL(EMOTES[k].em,'#6a4a2a')+'"><b>'+EMOTES[k].n+'</b></button>').join('')+'</div>'}
  if(cat==='torso'&&c.body!=='fem')h+='<p class="mut tip">Los vestidos aparecen con el cuerpo femenino.</p>';
  if((IS_TOUCH||innerWidth<900)&&!CREATE.sel)h+='<h4>Status</h4><div class="stats2">'+statsRows(c,c)+'</div>';
  if(IS_TOUCH||innerWidth<900){const ii=infoHTML(true);if(ii){const k=h.indexOf('</div>')+6;h=h.slice(0,k)+'<div class="infoIn">'+ii+'</div>'+h.slice(k)}}
  el_.innerHTML=h;wireCreate(el_);
  const ci=document.getElementById('cInfo');if(ci){ci.innerHTML=infoHTML();wireInfo(ci)}wireInfo(el_);
  const nm=el_.querySelector('#chName');if(nm){nm.oninput=e=>{c.name=e.target.value.trim()||'Peleador';persist()};nm.onchange=()=>refreshPreview()}
  el_.querySelectorAll('#slH,#slB').forEach(r=>{r.onchange=()=>{c[r.id==='slH'?'hgt':'bld']=+r.value;persist();refreshPreview();renderCreate()}});
  el_.querySelectorAll('.bd').forEach(b=>b.onclick=()=>{const was=c.body;c.body=b.dataset.b;if(c.body==='fem'&&was!=='fem'&&c.hair==='corto')c.hair='largo';if(c.body!=='fem'&&was==='fem'&&c.hair==='largo')c.hair='corto';fixFem(c);persist();refreshPreview();renderCreate()});
  el_.querySelectorAll('.cw:not(.hc)').forEach(b=>b.onclick=()=>{c.color=b.dataset.c;persist();refreshPreview();renderCreate()});
  el_.querySelectorAll('.hc').forEach(b=>b.onclick=()=>{c.hairColor=b.dataset.h;persist();refreshPreview();renderCreate()});
  el_.querySelectorAll('.tb').forEach(b=>b.onclick=()=>{CREATE.cat[CREATE.part]=b.dataset.t;renderCreate()});
  el_.querySelectorAll('.tile[data-cat]').forEach(b=>b.onclick=()=>selectTile(b.dataset.cat,b.dataset.id));
  el_.querySelectorAll('.tile[data-em]').forEach(b=>b.onclick=()=>{c.emote=b.dataset.em;persist();renderCreate();if(previewP)previewP.emoteT=1.8});
  el_.querySelectorAll('.gs').forEach(r=>{r.oninput=()=>{c[r.dataset.k]=+r.value;persist();liveGuard(c)};r.onchange=()=>renderCreate()});
  const tc=el_.querySelector('#tryCombo');if(tc){tc.onclick=demoCombo;el_.querySelector('#resetG').onclick=()=>{c.gLean=c.gHand=c.gWide=0;persist();liveGuard(c);renderCreate()}}
  document.getElementById('ptsTop').textContent=save.pts+' pts'}

function itemCard(cat,id,sel){const it=CAT[cat][id],own=owns(cat,id),r=RAR[it.r];
  return '<button class="it'+(sel?' sel':'')+(own?'':' lock')+'" data-cat="'+cat+'" data-id="'+id+'" style="--rc:'+r.c+'"><small>'+r.n+(it.cls&&cat!=='cls'?' · de '+CAT.cls[it.cls].n:it.free?' · gratis':'')+'</small><b>'+(own?'':'🔒 ')+it.n+'</b><span>'+(it.d||'')+'</span>'+(own?'':'<em>'+(it.price||'—')+' pts</em>')+'</button>'}
function statLine(){const s=specFrom(save.char),m=s.mods,pc=v=>(v>=1?'+':'')+Math.round((v-1)*100)+'%';
  const bits=[['Velocidad',s.speed.toFixed(1)],['Daño',s.atk.dmg.toFixed(1)],['Alcance',s.atk.ranged?(s.atk.ranged==='arrow'?'flechas':'orbes'):s.atk.range.toFixed(1)],['Peso',s.weight.toFixed(2)]];
  if(m.take!==1)bits.push(['Daño recibido',pc(m.take)]);if(m.pwr!==1)bits.push(['Poder',pc(m.pwr)]);if(m.cdr!==1)bits.push(['Recarga',pc(m.cdr)]);if(m.heal!==1)bits.push(['Curas',pc(m.heal)]);
  if(m.block)bits.push(['Bloqueo','+'+Math.round(m.block*100)+'%']);if(m.regen)bits.push(['Regeneración',m.regen+'%/s']);if(s.atk.lifesteal)bits.push(['Robo de vida',Math.round(s.atk.lifesteal*100)+'%']);
  return bits.map(b=>'<span><small>'+b[0]+'</small><b>'+b[1]+'</b></span>').join('')}
function buyFlow(cat,id,after){const it0=CAT[cat][id],it=save.char.cls==='mercante'&&it0.price?{...it0,price:Math.round(it0.price*.85)}:it0;if(it.req&&!owns(cat,it.req)){showModal('Primero necesitas '+CAT[cat][it.req].n,'<p>'+it.n+' es la mejora superior. Desbloquea primero <b>'+CAT[cat][it.req].n+'</b>.</p>');return}
  if(save.pts>=it.price){showModal('¿Desbloquear '+it.n+'?','<div class="rw" style="--rc:'+RAR[it.r].c+'"><small>'+CAT_NAMES[cat]+' · '+RAR[it.r].n+'</small><b>'+it.n+'</b><span>'+(it.d||'')+'</span></div><p>Cuesta <b>'+it.price+' puntos</b>; tienes '+save.pts+'.</p><button class="on" id="buyYes">Desbloquear</button>');
    document.getElementById('buyYes').onclick=()=>{save.pts-=it.price;grant(cat,id);document.getElementById('modal').classList.remove('show');toast(it.n+' desbloqueado');after&&after()}}
  else showModal(it.n+' está bloqueado','<p>Necesitas <b>'+it.price+' puntos</b> (tienes '+save.pts+'). Ganas 1 punto por cada minuto de pelea.</p><p class="mut">También puede salir en un cofre por tiempo jugado o desbloquearse con apoyo.</p>')}
const SHOP_TABS={hab:{n:'✨ Habilidades',cats:['sp','pw','dp','pas']},arma:{n:'⚔ Armas',cats:['weapon','ench']},ropa:{n:'🛡 Ropa y armaduras',cats:['torso','head','legs','feet']},acc:{n:'💍 Accesorios',cats:['face','back','neck','arm','hair']},prof:{n:'🎓 Profesiones y estilos',cats:['cls','disc']}};
let SHOP_TAB='hab';
function renderShop(){const el_=document.getElementById('shopBody');let h='<div class="tabs shoptabs">'+Object.keys(SHOP_TABS).map(t=>'<button class="tb stab'+(t===SHOP_TAB?' on':'')+'" data-t="'+t+'">'+SHOP_TABS[t].n+'</button>').join('')+'</div>';
  for(const cat of SHOP_TABS[SHOP_TAB].cats){const ids=Object.keys(CAT[cat]).filter(id=>!CAT[cat][id].free&&!CAT[cat][id].hidden);if(!ids.length)continue;
    h+='<h4>'+CAT_NAMES[cat]+'</h4><div class="grid">'+ids.map(id=>itemCard(cat,id,false).replace('class="it','class="it shop')).join('')+'</div>'}
  el_.innerHTML=h;el_.querySelectorAll('.stab').forEach(b=>b.onclick=()=>{SHOP_TAB=b.dataset.t;renderShop()});el_.querySelectorAll('.it').forEach(b=>b.onclick=()=>{const {cat,id}=b.dataset;if(owns(cat,id)){toast('Ya lo tienes');return}buyFlow(cat,id,renderShop)});
  document.getElementById('ptsShop').textContent=save.pts+' pts · '+fmtTime(save.playSec)+' jugados'}
function renderChest(){const k=save.chests+1,next=chestHour(k)*3600,el_=document.getElementById('chestBody');
  const pct=Math.min(100,save.playSec/next*100);
  el_.innerHTML='<p>Por jugar mucho tiempo aparece un <b>cofre</b> en el mapa con un arma, equipo o habilidad al azar. Entre más tiempo acumulado, más raro el premio.</p>'+
    '<div class="prog"><i style="width:'+pct+'%"></i></div><p>'+fmtTime(save.playSec)+' de '+chestHour(k)+' h para el cofre #'+k+(save.pending?' · <b>¡ya está listo! aparece en tu próxima pelea</b>':'')+'</p>'+
    '<table class="tbl"><tr><th>Cofre</th><th>Horas jugadas</th><th>Rareza</th></tr>'+[1,2,3,4,5,6].map(i=>'<tr class="'+(i<=save.chests?'done':'')+'"><td>#'+i+'</td><td>'+chestHour(i)+' h</td><td>'+(i===1?'Raro / Épico':i===2?'Raro / Épico / Legendario (poco)':i===3?'Épico / Legendario':'Épico o Legendario')+'</td></tr>').join('')+'</table>'}
function renderPlay(){const el_=document.getElementById('playBody');
  el_.innerHTML='<h4>Arena</h4><div class="grid"><button class="it'+(save.map==='auto'?' sel':'')+'" data-map="auto" style="--rc:#7dffb0"><b>🏠 La casa de cada peleador</b><span>Peleas en el escenario de tu rival, según su estilo de pelea (en la sala de pruebas, en el tuyo).</span></button>'+MAP_ORDER.map(id=>'<button class="it'+(save.map===id?' sel':'')+'" data-map="'+id+'" style="--rc:#e8b45a"><b>'+MAPS[id].name+'</b><span>'+MAPS[id].desc+(MAPS[id].homeOf?' <i class="hm">🏠 Casa de: '+MAPS[id].homeOf.map(c=>CAT.cls[c]?CAT.cls[c].n:c).join(', ')+'</i>':'')+'</span></button>').join('')+'</div>'+
    '<h4>Rival</h4><div class="grid">'+Object.keys(PRESETS).concat(['random']).map(id=>{const P=PRESETS[id];return '<button class="it'+(save.rival===id?' sel':'')+'" data-rv="'+id+'" style="--rc:#6bb6ff"><b>'+(P?P.name:'Aleatorio')+'</b><span>'+(P?CAT.cls[P.cls].n+' · '+CAT.weapon[P.weapon].n+' · '+CAT.torso[P.torso].n:'Un rival al azar')+'</span></button>'}).join('')+'</div>'+
    '<div class="row2"><label><input type="checkbox" id="vsCpu"'+(save.vsCpu?' checked':'')+'> El rival lo controla la CPU (desmárcalo para 2 jugadores)</label></div>';
  el_.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>{save.map=b.dataset.map;persist();selectMap(pickMap('own'));renderPlay()});
  el_.querySelectorAll('[data-rv]').forEach(b=>b.onclick=()=>{save.rival=b.dataset.rv;persist();renderPlay()});
  el_.querySelector('#vsCpu').onchange=e=>{save.vsCpu=e.target.checked;persist()}}
// apoyo: el creador pone su enlace de donación y reparte códigos de canje
const DONATE_URL='';            // ← enlace de donación del creador (Ko-fi, PayPal, Mercado Pago…)
const DONATION_CODES={};        // ← códigos de canje: {'CODIGO':'legend'|'epico'|'raro'}
function renderSupport(){const el_=document.getElementById('supportBody');
  el_.innerHTML='<p>Las armas, estilos y equipo también se pueden conseguir apoyando al creador del juego. Quien apoya recibe un <b>código de canje</b> que abre un cofre especial.</p>'+
    (DONATE_URL?'<p><a class="btnlink" href="'+DONATE_URL+'" target="_blank" rel="noopener">Ir a la página de apoyo</a></p>':'<p class="mut">El creador todavía no configura su enlace de apoyo.</p>')+
    '<div class="row2"><label>Código de canje <input id="redeem" maxlength="24" placeholder="ESCRIBE TU CÓDIGO"></label><button class="on" id="redeemBtn">Canjear</button></div>';
  el_.querySelector('#redeemBtn').onclick=()=>{const code=el_.querySelector('#redeem').value.trim().toUpperCase();const r=DONATION_CODES[code];const used=save.owned['code:'+code];
    if(!r||used){showModal('Código no válido','<p>'+(used?'Ese código ya se usó en este navegador.':'Revisa que esté bien escrito.')+'</p>');return}
    save.owned['code:'+code]=1;const k=r==='legend'?5:r==='epico'?3:1;const rw=rollReward(k);if(rw){grant(rw.cat,rw.id);const it=CAT[rw.cat][rw.id];showModal('¡Gracias por tu apoyo!','<div class="rw" style="--rc:'+RAR[it.r].c+'"><small>'+CAT_NAMES[rw.cat]+' · '+RAR[it.r].n+'</small><b>'+it.n+'</b><span>'+(it.d||'')+'</span></div>')}else{save.pts+=300;persist();showModal('¡Gracias por tu apoyo!','<p>Ya tenías todo: +300 puntos.</p>')}}}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go;if(g==='fight')startGame();else if(g==='waves')askWaves();else showScreen(g)});
// ===================== MENÚS: ficha de stats clara, creador ordenado y respaldo para cambiar de dispositivo =====================
// creador: pestañas agrupadas en Apariencia · Equipo · Combate
Object.assign(PARTS.general,{n:'🧍 Cuerpo y profesión'});Object.assign(PARTS.head,{n:'🙂 Cabeza'});Object.assign(PARTS.look,{n:'✨ Estética'});Object.assign(PARTS.torso,{n:'👕 Torso'});
Object.assign(PARTS.arms,{n:'⚔ Arma y brazos'});Object.assign(PARTS.legs,{n:'👖 Piernas'});Object.assign(PARTS.pose,{n:'🥋 Estilo de pelea'});Object.assign(PARTS.stats,{n:'📊 Stats'});Object.assign(PARTS.skills,{n:'📚 Habilidades'});
for(const k of Object.keys(STATS)){save.char.stats=save.char.stats||{};if(save.char.stats[k]==null)save.char.stats[k]=0}
const PART_GROUPS=[['Apariencia',['general','head','look']],['Equipo',['torso','arms','legs']],['Combate',['pose','stats','skills']]];
// ficha de combate: total, y cuánto viene de la base (profesión + disciplina), de tus stats comprados y del equipo
function statSheet(c){const noBuy={...c,stats:{}},noGear={...c,refs:{weapon:(c.refs||{}).weapon}};for(const s of SLOTS){if(s==='weapon')continue;const L=Object.keys(CAT[s]||{});noGear[s]=CAT[s]&&CAT[s].ninguno?'ninguno':L.find(id=>CAT[s][id].free)||c[s]}
  const T=specFrom(c),B=specFrom(noBuy),G=specFrom(noGear),SPp=statParts(c);
  const rows=[['❤','Vida máxima',C=>C.maxHP,0],['⚔','Ataque físico',C=>C.atk.dmg,1],['🔮','Ataque mágico',C=>C.atk.dmg*(C.matk||1)*(1+(statParts(c).tot.esp||0)*.025),1],
    ['🛡','Defensa física',C=>(1-(C.mods.take||1))*100,'%'],['🔰','Defensa mágica',C=>(C.mdef||0)*100,'%'],['🎯','Precisión',C=>C.hit||0,0],['💨','Esquiva',C=>C.flee||0,0],
    ['💥','Crítico',C=>(C.critC||0)*100,'%'],['💛','Resistencia',C=>C.staMax||100,0],['🏃','Velocidad de movimiento (m/s)',C=>C.speed,1],['⚔','Velocidad de ataque (ASPD)',C=>Math.max(100,Math.min(195,Math.round(200-C.atk.cd*100))),0],['👊','Golpes por segundo',C=>1/Math.max(.08,C.atk.cd),1],['💫','Aturdimiento recibido',C=>(C.resStun||1)*100,'%'],['💤','Sueño recibido',C=>(C.resSleep||1)*100,'%'],['⏳','Casteo más rápido',C=>(C.castR||0)*100,'%']];
  const fmt=(v,d)=>d==='%'?Math.round(v)+'%':d?(+v).toFixed(1):Math.round(v);
  const chip=(v,d,cls,lbl)=>Math.abs(v)<(d==='%'?.5:d?.05:.5)?'':'<i class="'+cls+'">'+(v>0?'+':'')+fmt(v,d)+' '+lbl+'</i>';
  let h='<div class="sheet"><div class="shh"><span>Stat</span><span>Total</span><span>De dónde sale</span></div>';
  for(const [em,n,f,d] of rows){const t=f(T),fromBuy=t-f(B),fromGear=t-f(G),base=t-fromBuy-fromGear;
    h+='<div class="shr"><span>'+em+' '+n+'</span><b>'+fmt(t,d)+'</b><span class="src"><i class="b0">'+fmt(base,d)+' base</i>'+chip(fromBuy,d,'b1','stats')+chip(fromGear,d,'b2','equipo')+'</span></div>'}
  h+='</div><p class="mut tip"><i class="b0 lg">base</i> = profesión + disciplina · <i class="b1 lg">stats</i> = los puntos que compraste · <i class="b2 lg">equipo</i> = lo que te dan armas, armaduras y accesorios (incluye el herrero).</p>';
  // barras de cada stat: base / comprados / equipo
  h+='<div class="stbars">'+Object.keys(STATS).map(k=>{const b=SPp.base[k]||0,u=(c.stats||{})[k]||0,e=SPp.it[k]||0,tot=Math.max(1,b+u+Math.max(0,e)),W=x=>(x/Math.max(30,tot)*100).toFixed(1)+'%';
    return '<div class="sbx"><span>'+STATS[k].em+' '+STATS[k].n+' <b>'+SPp.tot[k]+'</b></span><i class="bar"><u class="b0" style="width:'+W(b)+'"></u><u class="b1" style="width:'+W(u)+'"></u><u class="b2" style="width:'+W(Math.max(0,e))+'"></u></i></div>'}).join('')+'</div>';
  return h}
{const rc0=renderCreate;renderCreate=function(){rc0();const el_=document.getElementById('createBody');if(!el_)return;
  // agrupar las pestañas
  const bar=el_.querySelector('.parts');if(bar){bar.innerHTML=PART_GROUPS.map(([g,L])=>'<div class="pgrp"><small>'+g+'</small><div>'+L.map(k=>'<button class="pt'+(k===CREATE.part?' on':'')+'" data-p="'+k+'">'+PARTS[k].n+'</button>').join('')+'</div></div>').join('');
    bar.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>setPart(b.dataset.p))}
  if(CREATE.part==='stats'){const hs=[...el_.querySelectorAll('h4')].find(x=>/Tu personaje/.test(x.textContent));if(hs){const p=hs.nextElementSibling;const box=document.createElement('div');box.innerHTML='<h4>📋 Ficha de combate</h4>'+statSheet(save.char);hs.replaceWith(box);if(p&&p.tagName==='P')p.remove()}
    const rs=el_.querySelector('#stReset');if(rs){const o=rs.onclick;rs.onclick=()=>{o&&o();const c=save.char;for(const k of Object.keys(STATS))c.stats[k]=0;persist();refreshPreview();renderCreate()}}}}}
// ---------- respaldo: llevar tu progreso a otro dispositivo ----------
const BK_SALT='solo-pvp·respaldo·cybercadtm';
function backupCode(){const j=JSON.stringify(save);const b=btoa(unescape(encodeURIComponent(j)));return 'SPVPSAVE-'+fnv(j+BK_SALT)+'-'+b}
function readBackup(code){try{const m=/^SPVPSAVE-([a-z0-9]+)-([A-Za-z0-9+/=]+)$/.exec(code.replace(/\s+/g,''));if(!m)return null;const j=decodeURIComponent(escape(atob(m[2])));if(fnv(j+BK_SALT)!==m[1])return null;const d=JSON.parse(j);return d&&d.char&&typeof d.pts==='number'?d:null}catch(e){return null}}
function openBackup(){const code=backupCode(),sum=save.char.name+' · '+save.pts+' pts · '+Object.keys(save.owned||{}).length+' cosas compradas';
  showModal('💾 Pasar mi progreso a otro dispositivo','<p><b>En este dispositivo:</b> copia el código o descarga el archivo. Lleva tu peleador, puntos, compras, mejoras del herrero, niveles de habilidades, rango y misiones.</p><p class="mut">'+sum+'</p>'+
    '<textarea readonly id="bkOut" style="width:100%;height:70px;font:11px monospace">'+code+'</textarea><div class="row"><button class="big" id="bkCp">Copiar código</button><button id="bkDl">Descargar archivo</button></div>'+
    '<hr style="opacity:.2"><p><b>En el otro dispositivo:</b> pega el código o sube el archivo. Reemplaza lo que tenga guardado ahí.</p><textarea id="bkIn" placeholder="SPVPSAVE-…" style="width:100%;height:60px;font:11px monospace"></textarea>'+
    '<div class="row"><button id="bkGo">Cargar código</button><label class="pt" style="cursor:pointer">Subir archivo<input type="file" id="bkFile" accept=".txt,.json" style="display:none"></label></div><p class="mut" id="bkMsg"></p>');
  const msg=t=>{document.getElementById('bkMsg').textContent=t};
  document.getElementById('bkCp').onclick=()=>{try{navigator.clipboard.writeText(code);msg('¡Código copiado!')}catch(e){document.getElementById('bkOut').select();msg('Selecciónalo y cópialo.')}};
  document.getElementById('bkDl').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code],{type:'text/plain'}));a.download='solo-pvp-respaldo-'+(save.char.name||'peleador').replace(/\W+/g,'_')+'.txt';a.click();msg('Archivo descargado.')};
  const load=txt=>{const d=readBackup(txt||'');if(!d)return msg('Ese código no es válido o está incompleto.');
    if(!confirm('¿Reemplazar lo guardado aquí con '+d.char.name+' ('+d.pts+' pts)?'))return;try{localStorage.setItem(SAVE_KEY,JSON.stringify(d))}catch(e){return msg('No se pudo guardar.')}msg('¡Listo! Recargando…');setTimeout(()=>location.reload(),500)};
  document.getElementById('bkGo').onclick=()=>load(document.getElementById('bkIn').value);
  document.getElementById('bkFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>load(String(r.result));r.readAsText(f)}}

document.addEventListener('click',e=>{if(e.target&&e.target.closest&&e.target.closest('#bkBtn'))openBackup()});
