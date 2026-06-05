Para este juego tenemos que realizar un juego de secuencias y selección de opciones. Para la parte de secuencias podemos utiilzar como ejemplo la mecanica de aparación de los textos de forma secuencial como se está haciando en game1/game.js, con el detalle de que no se puede saltar un texto hasta que haya aparecido completamente en pantalla, es decir, que no salga el botón de siguiente hasta que haya terminado de aparecer en pantalla el texto. También podemos replicar el funcionamiento de un botón de siguiente para ir cambiando la escena. Este botón de siguiente aparecera solamente para cuando no se esté en la etapa de selección de opciones para un acertijo. 
Además tienes que considerar que en esta partie del juego no hay un limite de tiempo, el usuario puede tomarse el tiempo necesario para responder. Los dialogos entre Glubby y Aura tienen que ser los que se detallen en la parte de Dialogos.
Por último, en la parte de Dialogos se detallan los acertijos que debe resolver el usuario además de su respuesta correcta, pero me gustaría que además por como es un juego de opciones que generes 3 respuestas incorrectas para el tema (las respuestas incorrectas tienen que ver con la materia hablada pero no hay que hacerlas muy complicadas dado que es un juego enfocado en niños principalmente).
De momento la unica funcionalidad además de los textos mostrados es la acumulación de puntaje, eso que se muestra en los dialogos de "las luces se atenuan" y otros tipos de acciones en pantalla no los tomes en cuenta, dado que lo unico que tenemos disponible es las escenas descritas a continuación:

1era escena:
de fondo espacio.png y hay que hacer que esté la tierra.png en el centro con un efecto como de que esta moviendose/girando.
En esta escena solamente debe salir un texto en pantalla que diga "En algún lugar del sistema solar" y le dan a siguiente.

2da escena:
de fondo está in_nave.png, al lado izquierdo de la pantalla se encuentra glubby.png y al lado derecho se encuentra aura.png. Deben ser grandes en la pantalla ya que ellos van a ser el elemento principal y los textos deben salir ordenadamente encima de ellos con un globo de texto. Aquí comienza la conversación entre ellos. ienes que considerar que en esta partie del juego no
Aquí se van a ir presentando los acertijos por parte de Aura y las opciones a elegir deben ser clickeables. Estas opciones van a aparecer entre medio de Globby y Aura. Cuando se elige una respuesta se evalua si está correcta o incorrecta. En caso de que esté correcta se suman 10 puntos, en caso de que sea incorrecta se restan 5 puntos. El puntaje debe salir en la esquina derecha de la pantalla.

# Dialogos


Glubby: ¡Atención, Tripulantes! Hemos alcanzado la órbita estable. Mi misión es compilar el "Archivo Tierra", pero los escáneres de la nave están encriptados. AURA, inicializa el sistema.
AURA: Bienvenido, Glubby. Para reactivar la telemetría, los Tripulantes deben resolver el encriptado del Sistema Vital. Activando Secuencia de Seguridad.
AURA (Adivinanza 1 - Media):
Soy un escudo de gas que a los meteoros hace frenar,
un gran manto líquido donde la vida aprendió a nadar,
y una base de roca dura sobre la cual puedes caminar.
Tripulantes, ¿cuáles son nuestros tres nombres formales?
Glubby: ¡Rápido, equipo! Piensen en las tres capas: aire, agua y tierra.
(Los Tripulantes responden: Atmósfera, Hidrósfera, Litósfera).
AURA: Capas identificadas. Pero el análisis muestra daños en su estructura. Activando clave de protección.
AURA (Adivinanza 2 - Media):
Si me llenas de humo, el planeta entero se calentará.
Si llenas mis aguas de plástico, la vida se ahogará.
Si excavas sin límite mi roca, el suelo colapsará.
No soy un castigo, sino una acción urgente de cuidar.
¿Qué "medidas" deben tomar los humanos para podernos salvar?
Glubby: Nos piden soluciones, Tripulantes. ¿Qué acciones podemos tomar hoy mismo para proteger estas tres capas?
(Los Tripulantes proponen: Reducir emisiones, reciclar, usar energías limpias, no contaminar el agua).
AURA: Medidas de protección registradas en la base de datos. Nivel 1 completado.

NIVEL 2: Los Secretos del Valle (OA 17)
(La interfaz de AURA proyecta un mapa holográfico de un denso ecosistema en el sur de Chile llamado "Sector Umbra Nativa". Las pantallas muestran gráficos de barras translúcidos analizando el terreno oscuro y húmedo).
Glubby: ¡Miren esos bosques inmersivos! Es el Sector Umbra Nativa. Necesitamos escanear de qué está hecha esa corteza donde crecen los árboles, pero el escáner exige entender su origen primero.
AURA (Adivinanza 3 - Media-Alta):
No nací en un día, tardé miles de años en mi creación.
Soy hijo del frío, del sol y de la roca en destrucción.
Me mezclo con hojas muertas y bichos en descomposición.
¿Qué material formo bajo tus pies con tanta precisión?
Glubby: Habla de tiempo, rocas rompiéndose y materia orgánica. ¿Qué pisamos en un bosque?
(Los Tripulantes responden: El Suelo y su formación).
AURA: Correcto. Analizando componentes del suelo. Se requiere ajuste de calibración hídrica.
AURA (Adivinanza 4 - Alta):
Si soy de granos grandes y amarillos, el agua se escapa de mis bolsillos.
Si soy fina y pegajosa como masa, el agua se estanca y no pasa.
Si tengo la mezcla perfecta y oscura, doy a las plantas vida segura.
¿Qué "capacidad" estoy midiendo con tanta soltura?
Glubby: ¡Pista! Habla de la arena, la arcilla y la tierra de hoja. ¿Qué es lo que el suelo intenta atrapar para dárselo a las raíces?
(Los Tripulantes responden: La capacidad de retención de agua / Textura del suelo).
AURA: Retención hídrica estabilizada. Alerta roja detectada en los filtros subterráneos.
AURA (Adivinanza 5 - Alta):
Soy el filtro natural más grande, limpiando la lluvia que baja.
Pero si viertes veneno y químicos, rompes mi caja.
Lo que dejas en mi superficie, a los acuíferos subterráneos viaja.
¿Por qué es vital protegerme de la contaminación que encaja?
Glubby: ¡Piénsenlo bien! Si echamos químicos a la tierra... ¿hacia dónde baja ese veneno cuando llueve?
(Los Tripulantes responden: Porque contamina las aguas subterráneas y daña las reservas hídricas).
AURA: Peligro de contaminación comprendido. Sector Umbra Nativa escaneado con éxito.

NIVEL 3: Los Devoradores de Mapas (OA 18)
(La interfaz de AURA parpadea con bordes anaranjados. El mapa tridimensional muestra montañas perdiendo sus bordes, deslizamientos de tierra y ríos de color marrón oscuro).
Glubby: ¡El mapa se está deformando! La tierra fértil está siendo arrancada y empujada hacia el océano. ¿Quién está haciendo esto?
AURA (Adivinanza 6 - Alta):
No tengo manos ni palas, pero arranco los cerros a mi antojo.
A veces soplo invisible y levanto polvo rojo.
A veces fluyo furioso y dejo la ladera en un despojo.
Y a veces, uso grandes máquinas humanas que causan mi enojo.
¿Quiénes son mis tres agentes que causan este desalojo?
Glubby: ¡Tres agentes! Algo que sopla, algo que fluye, y nosotros mismos. ¿Cuáles son?
(Los Tripulantes responden: El viento, el agua y las actividades humanas/maquinaria).
AURA: Agentes erosivos confirmados. Iniciando Desafío Final. Nivel de encriptación: Máximo.
(Las luces de la nave se atenúan. Una ventana flotante central aparece con un candado holográfico gigante).
Glubby: Tripulantes, esta es la última clave. AURA va a preguntar por la consecuencia final de este proceso. Es compleja. ¡Concéntrense en todo lo que hemos aprendido!
AURA (Adivinanza 7 - MUY DIFÍCIL):
Soy el fantasma de un bosque que ya no está,
donde antes hubo verde, hoy solo roca quedará.
Nazco cuando el "agente" arranca la capa vital sin piedad,
y me llevo los nutrientes, dejando atrás la sequedad.
No soy el viento, no soy el agua, soy su cruel resultado final.
¿Cómo se llama mi proceso de desgaste y cuál es mi consecuencia fatal?
(Silencio en la nave. Glubby flota más cerca de la pantalla).
Glubby: Lean con cuidado, Tripulantes. No está preguntando quién lo hace, sino qué es lo que pasa cuando perdemos esa capa llena de nutrientes. ¿Qué proceso es este desgaste y qué le pasa a la tierra cuando ya no puede dar vida?
(Los Tripulantes deben debatir hasta llegar a la respuesta correcta: El proceso es la Erosión, y su consecuencia fatal es la Pérdida de suelo fértil/nutrientes o Desertificación, haciendo imposible la vida vegetal).
AURA: Clave Maestra aceptada. Encriptación anulada.
(La interfaz de la nave se ilumina en un brillante color cian. Los medidores de energía se llenan con un sonido cristalino de victoria. El planeta Tierra en la pantalla recupera sus colores vibrantes).
AURA: Archivo Tierra 100% completado. Descarga de datos hídricos y terrestres finalizada.
Glubby: ¡Lo logramos! Tripulantes, gracias a ustedes descubrimos que todo está conectado. Si cuidamos el agua de la hidrósfera, el suelo de la litósfera actuará como filtro, y si plantamos árboles, el viento de la atmósfera no nos robará la tierra fértil. ¡Misión cumplida, guardianes del planeta!