# Hackathon_CodigoFacilito_AWS
Juego de memoria usando HTML y JavaScript. Se usó Amplify para publicar el frontend, Lambda para validar y devolver los puntajes y DynamoDB para guardar el ranking. 

Juego web de memoria para aprender servicios de AWS: encontrás los pares y, con cada acierto, leés para qué sirve ese servicio. Incluye un ranking online de los 10 mejores puntajes.

Proyecto para la hackathon de Código Facilito impulsada por AWS (reto Videojuegos).

Demo: https://demo-aws-hackathon.amplify.app 

Cómo se juega:
Da vuelta dos cartas por turno.
Encontrá los 8 pares en la menor cantidad de intentos y de tiempo.
Guardá tu puntaje con un apodo

Limitaciones y mejoras futuras
La API es pública y el puntaje se calcula en el navegador, por lo que se puede falsificar.
El rol de Lambda debería limitarse a los permisos mínimos.
Se podrían agregar niveles y más servicios de AWS.
