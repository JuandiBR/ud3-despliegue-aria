# Plan de despliegue · carta 1.1.0

1. Planificación
   - Qué cambia: se añade un bocadillo a la carta.
   - Día y hora, y por qué: un día laborable a las 21:15, después del cierre y fuera de la hora punta.
   - Quién supervisa y puede arreglarlo: la persona responsable del despliegue, con acceso a Tomcat y al WAR anterior.
2. Desarrollo: el cambio se hace en el proyecto local.
3. Pruebas: pasar las pruebas de Maven y revisar que la carta muestra el bocadillo con el precio previsto.
4. Despliegue
   - Estrategia: recrear el despliegue de la carta. Puede haber un corte breve mientras Tomcat carga la nueva versión.
   - Pasos: generar el WAR, guardar una copia con su versión y copiarlo a Tomcat como carta.war.
5. Supervisión: abrir la carta, comprobar que muestra la versión 1.1.0, revisar los productos y sus precios y mirar la terminal de Tomcat.

Rollback
   - Se activa si la carta deja de responder o aparece un precio incorrecto.
   - Se restaura carta-1.0.0.war copiándolo a Tomcat como carta.war. Después se comprueba que vuelven la versión 1.0.0 y los tres productos originales.
