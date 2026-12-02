// Año en el que se activará el calendario
const ANIO = 2026;

// Ponlo en 'true' para probar abrir todos los cajones del 1 al 24 hoy mismo.
// Acuérdate de volver a ponerlo en 'false' antes de entregarlo.
const MODO_PRUEBA = false;

// Mensajes del día 1 al 24.
// Puedes escribir varias líneas usando comillas invertidas (` `).
const MENSAJES = [
  `Primer dia de esta locura que te he organizado, no se como saldra pero bueno. Quien nos diria que una estafa iba a hacer algo tan grande. Te amo cariño`,
  `Siempre supe que tu ibas a ser la persona que me iba acompañar el resto de mi vida`,
  `El tenerte entre mis brazos es la mejor sensación del mundo, solo decirte que sonrias, que esa carita no te la tiene que apagar nada ni nadie`,
  `Pienso todo lo que hemos vivido y puedo decir que si Madrid nos demostro que nos queriamos, Edimburgo me enseño que tu eras la persona con la que tanto habia soñado`,
  `Te juro que me quedaria embobado todo el dia mirandote y viendo el pedazo de mujer que tengo a mi lado`,
  `Tu, que eres esa persona que me divierto con ella como si fuera un mejor amigo, defenderia como a un hermano y amaria como dos amantes`,
  `Aunque no lo creas, durante todo este tiempo, cada vez que te veia hubiese querido reunir esas fuerzas para poder hablarte`,
  `Cuando te vi el viernes santo del año pasado, estabas tan guapa, que lo que mas me hubiese apetecido es, poder acomodarte el pelo detras de la oreja y decirte lo guapa que estabas`,
  `Me encanta la relación que tenemos, es tan absolutamente sana que dios, es lo que siempre he querido con la persona que he querido`,
  `Que aunque no sepa que cold es frio, siempre sabre, que tu eres mi alma gemela`,
  `Que nos viesemos tanto, no eran casualidades, era el destino forzandonos a estar juntos`,
  `Que yo soy feliz al verte sonreir!`,
  `Que el sonido de tu risa, es el sonido que mas me gusta`,
  `Siempre me ha parecido super heavy que aparecieses en mis sueños, en fin casualidades`,
  `Fiestas de Santa Pola y tu, no sabes cuanto habia deseado que volviese a pasar`,
  `Como me la sudo todo por recuperarte, mudanza, charla con Jose y Laura, todo porque queria estar contigo`,
  `Volver a sentir un festival Disney con ilusión y no padeciendo  por verte....`,
  `Hemos vivido tanto en tan poco tiempo que me encanta!!`,
  `No hay mejor sensación, que ver que tu pareja es feliz y esta tranquila`,
  `Escucha la canción LA LLAMADA, quiero transmitirte todo lo que transmite esa canción`,
  `Jooo esto esta llegando a su fin, pero lo nuestro no tiene fin. Vamos a ser para toda la vida`,
  `La loteria me ha tocado contigo y no lo que sortean hoy`,
  `Penultimo dia de calendario, esto se va acabando. Habra que disfrutarlo con las mismas ganas que con las que disfrutamos cada momento juntos`,
  `Bueno cariño 24 de Diciembre esto se acaba, la verdad que en la vida me veria yo haciendo algo de este tipo, pero sinceramente tu te mereces esto y mucho mas. No hay dia que no piense lo feliz que soy contigo. Esto nacio de una calentada de decir "Que le puedo regalar que sea diferente", espero que esto haya cumplido tus expectativas, jamas podre darte todo lo que mereces, pero nunca dejare nada en la recamara de lo que te pude dar y no te di. En la casa tengo un pequeño complice que tiene algo para ti. Espero que te lo den. Te ama, esa persona que lo daria todo por ti.`
];