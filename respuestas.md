# Respuestas · UD3 Servidores de aplicaciones

Nombre y apellidos: Juan Diego Borrego Ramos
Grupo: 2 DAW
Repositorio: https://github.com/JuandiBR/ud3-despliegue-aria

## 1. ¿Qué diferencia hay entre un servidor web y uno de aplicaciones?

Pon un ejemplo de contenido estático y otro dinámico de tu práctica. De las tres capas, ¿cuál no tiene un servidor propio y qué consecuencia tiene al reiniciar?

Un servidor web puede entregar un archivo tal como está, mientras que un servidor de aplicaciones ejecuta código para preparar la respuesta. En esta práctica, `index.html` siempre mostró las 09:00 y `hora.jsp` calculó la hora del servidor en cada petición. La capa de datos carece de un servidor propio y la API guarda los pedidos en memoria. Al reiniciarla, se pierde esa lista de pedidos.

## 2. ¿Cuándo se ejecutaron init(), doGet() y destroy()?

¿Por qué el contador volvió a 1? ¿Qué relación hay entre una JSP y un servlet?

`init()` se ejecutó al visitar la carta por primera vez y `doGet()` se ejecutó en cada visita. Al parar la aplicación, Tomcat llamó a `destroy()`. Al volver a arrancarla se creó una instancia nueva y su primera petición mostró la visita número 1. Tomcat tradujo la JSP de la hora a un servlet y puso la llamada que calcula la hora dentro de `_jspService()`.

## 3. ¿Qué hace mvn package antes de generar el WAR?

¿Por qué no se incluye en él la API de Servlets? ¿Para qué sirve web.xml?

Maven valida el proyecto, compila el código y ejecuta las pruebas antes de empaquetarlo. La API de Servlets tiene el ámbito `provided` porque Tomcat ya la proporciona al ejecutar la aplicación. `web.xml` indica qué servlet atiende `/productos`, qué archivo se abre de inicio y qué página se muestra ante un error 404.

## 4. ¿Cómo llegó el error de la 1.1.0 a producción?

¿Por qué la corrección es la 1.1.1 y no la 1.2.0? ¿Qué habría cambiado con blue-green o con canary?

Las tres pruebas iniciales pasaron porque ninguna revisaba el precio del bocadillo, que aparecía a 45,00 €. La versión 1.1.1 corrige ese precio a 4,50 € y conserva la misma funcionalidad. Con blue-green, la versión anterior habría seguido disponible para devolverle el tráfico rápidamente. Con canary, solo un grupo pequeño habría recibido primero la versión con el precio incorrecto.

## 5. ¿Qué diferencia hay entre package.json y package-lock.json?

¿Qué cambió entre desarrollo y producción sin tocar el código? ¿Qué aportarían PM2 y Nginx?

`package.json` declara las dependencias, sus rangos de versiones y los comandos del proyecto. `package-lock.json` fija las versiones exactas que instala `npm ci`. Al cambiar las variables de entorno, la API pasó del puerto 3000 al 4000 y dejó de mostrar la traza de errores al cliente. PM2 podría reiniciar el proceso si falla y Nginx podría recibir las peticiones y reenviarlas a la API, además de gestionar HTTPS.

## 6. ¿Tu pipeline hace distribución o implementación continua?

¿Por qué? ¿Qué habría que añadir para pasar de una a otra?

El pipeline hace distribución continua porque prueba el código y deja el WAR listo para descargar como `carta-war`. El despliegue en Tomcat se realizó por separado. Para pasar a implementación continua, habría que añadir un trabajo que, tras superar las pruebas, publique y verifique automáticamente la nueva versión en el servidor.
