# Empresarios SURA · Formulario guiado por video (2018)

Landing de **Seguros SURA** para el sector empresas: en lugar de un formulario largo, una asesora en video guía la conversación. El video se detiene en cada pregunta, aparece solo el campo que toca y, al responder, sigue el siguiente tramo. Nombre, correo, empresa, intereses, ciudad, celular verificado por SMS y cómo quieres recibir la asesoría: un formulario de nueve pasos que se siente como una charla.

Lo desarrollé en **McCANN Colombia** en 2018, en mis inicios como desarrollador web. El código se conserva tal como se entregó; abajo está lo único que se cambió para poder publicarlo.

- **Caso en mi portafolio (con el recorrido en video):** https://imderf.com/work-empresarios-sura

![La asesora pide el nombre y aparece el campo](docs/hero.webp)

## El recorrido

1. Portada en bucle: "Estás a un PLAY de encontrar oportunidades en el entorno de tu empresa" → **Haz clic aquí**.
2. Nombre del empresario.
3. Correo.
4. Empresa o razón social y NIT.
5. Asesor (opcional).
6. Temas de interés: cambios del consumidor, reputación, talento humano, transformación digital, finanzas.
7. Número de empleados y ciudad.
8. Celular, con un **código de verificación por SMS**.
9. Asesoría virtual o presencial, política de datos y reCAPTCHA → "Tus datos han sido registrados exitosamente".

Mientras espera cada respuesta, el video repite un tramo corto en bucle para que la asesora "siga ahí"; si un dato no es válido, salta a un tramo de aviso.

| | |
|---|---|
| ![Empresa y NIT](docs/empresa.webp) | ![Temas de interés](docs/intereses.webp) |
| ![Código de verificación por SMS](docs/codigo.webp) | ![Asesoría y política de datos](docs/asesoria.webp) |

![Registro completado](docs/gracias.webp)

## Cómo está construido

| Pieza | Para qué |
|---|---|
| Un solo video largo con marcas de tiempo (`js/main.js`) | El evento `timeupdate` muestra cada paso en su segundo y hace los bucles de espera; cada respuesta válida salta al siguiente tramo (`currentTime`) |
| Video en bucle de portada y versión móvil del video | Portada antes del PLAY; en celular, una versión propia del video, con controles |
| HTML5, CSS3, Bootstrap 3, jQuery y jQuery UI | Maquetación, animaciones de entrada de cada paso y validaciones en el navegador |
| PHP + MySQL (`save.php`, `sendsms.php`, `validatesms.php`) | Guardar el registro, generar el código y validarlo, con límite de intentos |
| Twilio (SDK de PHP incluido en `twilio-php-master/`) | Envío del código de verificación por SMS |
| reCAPTCHA v2 y Salesforce Web-to-Lead | Filtro de bots y envío del lead al CRM de SURA |
| Google Analytics / Tag Manager | Medición de cada paso del embudo (`dataLayer.push` en cada clic) |

```
site/index.html      La landing con los nueve pasos
site/gracias.html    Cierre del registro
site/js/main.js      Línea de tiempo del video y validación de cada paso
site/js/save.js      Envío final (escritorio y móvil) y Salesforce
site/*.php           Base de datos y SMS
site/video/          Video principal, bucle de portada y versión móvil
```

## Qué se cambió para publicarlo (2026)

El repositorio original guardaba el sitio y un respaldo de la base de datos dentro de dos `.zip`. Para hacerlo público:

- **Se descomprimió el sitio** y se publicó con la misma fecha y el mismo mensaje del commit original (16 de abril de 2019).
- **Credenciales reemplazadas por marcadores** (`TU_TWILIO_AUTH_TOKEN`, `TU_CLAVE_BD`, `TU_SECRETO_RECAPTCHA`…).
- **Correos de personas reemplazados** por correos de ejemplo.
- **Sin el respaldo de la base de datos:** tenía los datos personales de quienes se registraron.

Los archivos originales se conservan en privado.

## Notas de época

- Hay copias de respaldo con la fecha en el nombre (`main.jsbk-16-10-2018`, `save.js-dañado`…): así se versionaba antes de usar Git en serio.
- Las consultas SQL se arman pegando lo que llega del formulario (sin parámetros): no reutilizar este código tal cual.
- Usa Universal Analytics, que Google apagó en 2023.

## Créditos

- **Arquitectura del software:** Kevin España, McCANN Colombia.
- **Desarrollo web:** Imderf Ríos, McCANN Colombia.
- **Cliente:** Seguros SURA Colombia. Marca, video y contenidos pertenecen a SURA.
