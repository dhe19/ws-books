'use strict';

const recorridos = [
  { id: 'orillas', title: 'Al borde del agua', text: 'Costas, cauces y oficios que miden el tiempo por las mareas.', books: ['agua', 'sal', 'puentes', 'isla'] },
  { id: 'casa', title: 'Puertas adentro', text: 'La memoria de una casa cabe en sus ventanas y en sus objetos.', books: ['patio', 'atlas', 'costura', 'invierno'] },
  { id: 'calle', title: 'A pie de calle', text: 'Cuatro miradas a los ritmos y los encuentros de la ciudad.', books: ['oficio', 'turno', 'esquina', 'mercado'] }
];

const libros = [
  {
    id: 'agua', title: 'El peso del agua', author: 'Inés Leal', genre: 'Narrativa',
    note: 'Una hija vuelve a la casa de su madre en la costa. La marea ha movido todo salvo una mesa.',
    pages: [
      { title: 'El regreso', paragraphs: ['La primera noche puse un vaso de agua en la mesa para saber si la casa se movía. Mi madre decía que las casas cercanas al mar terminan por aprender sus costumbres. El vaso no se movió. Yo tampoco.', 'Al amanecer encontré arena en la cerradura. Abrí la puerta con el hombro y vi las sillas vueltas hacia la ventana, como si alguien hubiera estado esperando el regreso de un barco.'] },
      { title: 'La higuera', paragraphs: ['Por encima del muro asomaba la higuera del vecino. Había crecido en mi ausencia hasta tocar nuestro tejado. Esa rama, que nadie me había escrito para contarme, fue la primera cosa que me hizo sentir que había vuelto.', 'A mediodía el vecino me pasó un plato por encima de la tapia. Dejé el vaso en su sitio. Puse dos higos al lado. Así empecé a poner la mesa.'] }
    ]
  },
  {
    id: 'oficio', title: 'El oficio de mirar', author: 'Tomás Bell', genre: 'Ensayo',
    note: 'Un pintor aprende a prestar atención entre su taller y un puesto de fruta.',
    pages: [
      { title: 'Un durazno', paragraphs: ['En el puesto de fruta, la vendedora alza un durazno hacia la lámpara. Ella busca un golpe. Yo busco el nombre del color que acaba de encenderse bajo su pulgar. Estamos mirando el mismo durazno y cada uno se lleva algo distinto.', 'Esa tarde vuelvo al taller y borro la mitad del dibujo. Había puesto todas las sombras en su sitio. Me faltaba el instante en que una mano decide dar la vuelta a la fruta.'] },
      { title: 'Cambiar de lugar', paragraphs: ['Al día siguiente le pido que me deje estar detrás del puesto. Desde allí veo la fruta contra el oscuro de los abrigos. Un solo paso ha cambiado mi paleta entera.', 'En la libreta anoto una instrucción para el aprendiz que sigo siendo. Antes de afilar el lápiz, busca otro sitio donde poner los pies.'] }
    ]
  },
  {
    id: 'patio', title: 'Patio interior', author: 'Elisa Peral', genre: 'Poesía',
    note: 'Las conversaciones de un edificio viajan de ventana en ventana.',
    pages: [
      { title: 'Domingo', paragraphs: ['Mi vecino sacude un mantel.\nCaen tres migas y un domingo.\nLa paloma del alero\nsabe cuál de los cuatro le pertenece.', 'Por la tarde sube el olor del café.\nUna cucharita toca el borde de una taza.\nEn este patio aprendimos los nombres\nmucho después de conocer las voces.'] },
      { title: 'Tendedero', paragraphs: ['Cuando se apaga la última ventana\nqueda al fondo la sábana blanca,\nun pequeño trozo de casa\nque se quedó a dormir afuera.', 'A las seis la recoge una mano.\nEl aire tarda un rato\nen perder la forma\nde una cama tendida.'] }
    ]
  },
  {
    id: 'atlas', title: 'Atlas de lo mínimo', author: 'Nora Vidal', genre: 'Ensayo',
    note: 'Un inventario de los objetos que caben en un bolsillo y de las vidas que llevan consigo.',
    pages: [
      { title: 'El forro', paragraphs: ['El primer mapa que dibujé fue el forro de un abrigo. Tenía un agujero cerca de la costura y en ese territorio sin nombre habían ido a parar dos botones, una llave inútil y una fotografía doblada.', 'Saqué cada cosa con una paciencia impropia de mis ocho años. Sobre la mesa las ordené por tamaño. Mi abuelo las ordenó por inviernos. Desde entonces sospecho que todo atlas necesita al menos dos leyendas.'] },
      { title: 'Una llave', paragraphs: ['Le pregunté por la llave. Ya no abría ninguna puerta. Mi abuelo la usaba para marcar con el diente más largo la profundidad a la que sembraba los frijoles.', 'En el mapa hice un dibujo de la llave. Años después, cuando vi su primera huerta, entendí que me había faltado dibujar el surco.'] }
    ]
  },
  {
    id: 'sal', title: 'Cuaderno de sal', author: 'Vera Lanza', genre: 'Poesía',
    note: 'Un diario en verso desde las mesas de una salina y el borde de sus canales.',
    pages: [
      { title: 'La cosecha blanca', paragraphs: ['La pala dibuja un surco.\nEl sol se queda en el mango.\nMi hermana y yo recogemos\nlos cristales más grandes\npara oír qué dicen al caer.', 'En las suelas de mi padre\nentra el mar a nuestra casa.\nLe basta cruzar la cocina\npara dejar dos costas.'] },
      { title: 'Víspera de lluvia', paragraphs: ['Hoy cubrimos los montones.\nBajo la lona azul\nla sal tiene el contorno de un animal\nque se ha echado a dormir.', 'Suena el primer trueno.\nAlguien apoya un vaso en la mesa.\nToda la tarde cabe\nen esas dos cosas que suenan.'] }
    ]
  },
  {
    id: 'costura', title: 'Puntada de vuelta', author: 'Mara Linde', genre: 'Narrativa',
    note: 'Una modista encuentra una carta cosida al dobladillo de un vestido de fiesta.',
    pages: [
      { title: 'El dobladillo', paragraphs: ['La señora pidió que le acortara el vestido exactamente el ancho de un pulgar. Cuando descosí la primera puntada cayó sobre mis rodillas un papel de arroz. Tenía una fecha y el dibujo de una casa con tres balcones.', 'Me quedé mirando la tinta. Desde niña yo dibujaba las ventanas de la misma manera, con dos trazos torcidos que nunca terminaban de encontrarse.'] },
      { title: 'Tres balcones', paragraphs: ['Al volver por su vestido, la señora se sentó en el banquito del probador. Le mostré el papel. Pasó un dedo por el balcón de en medio y me dijo que en aquel había pasado una noche entera esperando.', 'Guardé el hilo blanco. Saqué el azul. Quería que, si otra mujer abría esa costura dentro de treinta años, encontrara algo que le diera ganas de preguntar.'] }
    ]
  },
  {
    id: 'turno', title: 'El último turno', author: 'Bruno Olas', genre: 'Narrativa',
    note: 'En la lavandería de la estación, un encargado descubre que alguien paga por lavar un pañuelo limpio.',
    pages: [
      { title: 'Centrifugado', paragraphs: ['A las once se oía pasar el mercancías. En ese momento vibraban juntas las seis máquinas y el cajón de las monedas se abría un dedo. Yo lo cerraba con la rodilla mientras doblaba las sábanas del hotel.', 'Un jueves entró un hombre con un pañuelo blanco. Lo puso en la lavadora más grande y pagó el ciclo completo. Se quedó frente a la ventanilla con las manos en los bolsillos.'] },
      { title: 'La máquina seis', paragraphs: ['Volvió todos los jueves. Una noche le dije que podía sentarse. Me explicó que, desde el sitio exacto donde estaba de pie, alcanzaba a ver en el cristal la hora de llegada de los trenes.', 'Puse una silla con el respaldo contra la máquina seis. La semana siguiente se sentó. El pañuelo siguió dando vueltas.'] }
    ]
  },
  {
    id: 'puentes', title: 'La sombra del puente', author: 'Leo Astil', genre: 'Ensayo',
    note: 'Un paseo por las ciudades que se aprenden desde abajo, a la altura del río.',
    pages: [
      { title: 'Debajo del paso', paragraphs: ['Un puente se describe casi siempre desde arriba. Se cuenta lo que une, los minutos que ahorra. En una piragua el puente empieza mucho antes, cuando aparece una franja de frío sobre los antebrazos.', 'La sombra es también parte de la construcción. Allí paran los pescadores, las golondrinas ensayan sus vueltas y el vecino de la orilla deja enfriar las sandías.'] },
      { title: 'Una medida del río', paragraphs: ['En el pilar sur hay tres rayas a lápiz. Una mujer me dijo que su padre las hacía al final de los veranos secos. Las he buscado en los planos municipales sin encontrarlas.', 'Los planos miden la luz entre dos apoyos. Esas rayas miden la distancia entre el verano en que un niño aprendió a nadar y aquel otro en que ya alcanzaba el fondo de puntillas.'] }
    ]
  },
  {
    id: 'esquina', title: 'Semáforo en ámbar', author: 'Luz Tamayo', genre: 'Poesía',
    note: 'Versos sobre quienes comparten unos segundos de espera en el mismo cruce.',
    pages: [
      { title: 'Cambio de luz', paragraphs: ['Hay una esquina donde aguardan\nun panadero y un violín.\nEl pan todavía cruje.\nEl arco duerme en su caja.', 'Dura un semáforo\nla pequeña orquesta\nque hace la calle\ncon lo que llevamos.'] },
      { title: 'Último cruce', paragraphs: ['El charco guarda\nuna lámpara encendida.\nCruza el barrendero\ny la reparte en otras siete.', 'Amanece:\nla avenida se recoge\nlos últimos pliegues\nde su abrigo amarillo.'] }
    ]
  },
  {
    id: 'invierno', title: 'Habitación de invierno', author: 'Julia Arce', genre: 'Narrativa',
    note: 'Dos hermanas vacían una habitación que apenas recuerdan de la misma manera.',
    pages: [
      { title: 'El aparador', paragraphs: ['Mi hermana recordaba un aparador junto a la ventana. Yo recordaba un hueco. Apartamos la alfombra y apareció un rectángulo de madera clara, lo bastante grande para sostener cualquiera de las dos versiones.', 'Terminamos por sentarnos dentro del rectángulo. Afuera, el camión de mudanzas tenía la puerta abierta y el motor apagado.'] },
      { title: 'La última caja', paragraphs: ['En la última caja pusimos una campanilla sin badajo. Mi hermana la agitó por costumbre. Antes de que pudiera reírse, la vecina del piso de arriba golpeó el suelo dos veces con el bastón.', 'Durante un momento volvimos a ser niñas. Contestamos dando dos palmadas. Era así como nos avisaban que el pan estaba listo.'] }
    ]
  },
  {
    id: 'isla', title: 'Inventario de la isla', author: 'Alicia Mora', genre: 'Narrativa',
    note: 'En una isla sin correo, el farero lleva registro de lo que llega envuelto en algas.',
    pages: [
      { title: 'Lo que devuelve el mar', paragraphs: ['El lunes llegó una zapatilla roja. El martes, una naranja. El miércoles no llegó nada y esa casilla vacía fue la que más trabajo me costó llenar.', 'Mi antecesor había dejado un libro de tapas negras. En la primera página se leía que únicamente debían registrarse los objetos útiles. Tardé una semana en tachar aquella última palabra.'] },
      { title: 'Remitente', paragraphs: ['Una mañana encontré un sobre sin carta. El agua había disuelto la dirección en tres líneas azules. Lo dejé secar entre las páginas del inventario.', 'Pasado el verano, la tapa negra conservaba su olor de sal. Metí dentro la semilla de aquella naranja. Por primera vez tuve algo que enviar en sentido contrario.'] }
    ]
  },
  {
    id: 'mercado', title: 'Manual del pregón', author: 'Silvia Niel', genre: 'Ensayo',
    note: 'Una cartografía sonora del mercado antes de que se levanten todas las persianas.',
    pages: [
      { title: 'La primera voz', paragraphs: ['El mercado abre antes por el oído. Con las persianas todavía a media altura, se distingue la tablilla de los pescados al caer, el tarro de cobre del puesto de café y la risa de quien cuenta mal las servilletas a propósito.', 'Intenté dibujar las calles del mercado guiándome por los sonidos. En el papel, el pasillo de las hierbas quedó más estrecho que en la realidad. Las hojas frescas apenas hacen ruido.'] },
      { title: 'Una pausa', paragraphs: ['Le pregunté a una vendedora qué palabra repetía más. Se quedó pensando. Luego levantó una mandarina, la peló en un solo giro y me dio un gajo.', 'En mi cuaderno, debajo de la pregunta, pegué la espiral de cáscara. A la mañana siguiente había perfumado también las páginas donde hablaba de otras voces.'] }
    ]
  }
];

const conversaciones = {
  agua: ['¿En qué momento la casa vuelve a sentirse habitada?', '¿Qué cambia al poner dos higos junto al vaso?', '¿Qué objeto escogerías para contar un regreso?'],
  oficio: ['¿Qué ve la vendedora en el durazno que el pintor pasa por alto?', '¿Cómo cambia el dibujo cuando el narrador cruza el mostrador?', '¿Desde dónde mirarías una escena que crees conocer?'],
  patio: ['¿Dónde aparece el tiempo en la imagen de las migas?', '¿Qué sabemos de los vecinos por sus sonidos?', '¿Qué imagen del tendedero te gustaría releer en voz alta?']
};
