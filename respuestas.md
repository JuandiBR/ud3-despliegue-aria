Respuestas · UD3 Servidores de aplicaciones

Nombre y apellidos: Juan Diego Borrego Ramos
Grupo: 2 DAW
Repositorio: https://github.com/JuandiBR/ud3-despliegue-aria

1. ¿Qué diferencia hay entre un servidor web y uno de aplicaciones?
Pon un ejemplo de contenido estático y otro dinámico de tu práctica. De las tres capas, ¿cuál no tiene un servidor propio y qué consecuencia tiene al reiniciar?

Un servidor web entrega archivos y uno de aplicaciones puede ejecutar código para responder. index.html mostraba siempre las 09:00 y hora.jsp calculaba la hora en cada visita. La capa de datos no tiene servidor propio, así que los pedidos guardados en memoria se pierden al reiniciar la API.

2. ¿Cuándo se ejecutaron init(), doGet() y destroy()?
¿Por qué el contador volvió a 1? ¿Qué relación hay entre una JSP y un servlet?

init() se ejecutó en la primera visita, doGet() en cada visita y destroy() al parar la carta. Al volver a arrancar se creó un servlet nuevo y el contador volvió a 1. Tomcat tradujo la JSP de la hora a un servlet que calcula la hora en cada petición.

3. ¿Qué hace mvn package antes de generar el WAR?
¿Por qué no se incluye en él la API de Servlets? ¿Para qué sirve web.xml?

Maven valida, compila y ejecuta las pruebas antes de crear el WAR. La API de Servlets queda fuera porque ya la aporta Tomcat. El archivo web.xml indica qué servlet atiende cada ruta y qué páginas se usan al entrar o ante un error 404.

4. ¿Cómo llegó el error de la 1.1.0 a producción?
¿Por qué la corrección es la 1.1.1 y no la 1.2.0? ¿Qué habría cambiado con blue-green o con canary?

Las pruebas iniciales no comprobaban el precio del bocadillo y dejaron pasar los 45,00 €. La 1.1.1 corrige el precio a 4,50 € sin añadir funciones. Con blue-green se podría volver rápido a la versión anterior y con canary el fallo habría afectado primero a pocos usuarios.

5. ¿Qué diferencia hay entre package.json y package-lock.json?
¿Qué cambió entre desarrollo y producción sin tocar el código? ¿Qué aportarían PM2 y Nginx?

El archivo package.json declara qué dependencias necesita el proyecto y package-lock.json guarda las versiones exactas. En producción, la API usó el puerto 4000 y ocultó al cliente los detalles del error. PM2 podría reiniciar la API si falla y Nginx podría recibir las peticiones y reenviarlas por proxy, con HTTPS.

6. ¿Tu pipeline hace distribución o implementación continua?
¿Por qué? ¿Qué habría que añadir para pasar de una a otra?

El pipeline hace distribución continua. Ejecuta las pruebas y deja el WAR listo para descargar. Para hacer implementación continua faltaría desplegarlo y verificarlo automáticamente en Tomcat.
