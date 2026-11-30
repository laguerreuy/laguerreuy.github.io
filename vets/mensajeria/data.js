window.TOUR = {
 "title": "Servicio de mensajería",
 "subtitle": "Recorrido guiado de funciones",
 "version": "Revisión 3 · 30/11/2026",
 "groups": [
  {
   "name": "Atención de conversaciones",
   "screens": [
    "2.1",
    "2.2",
    "2.4"
   ]
  },
  {
   "name": "Mensajes automáticos",
   "screens": [
    "2.6",
    "2.8"
   ]
  },
  {
   "name": "En el celular",
   "screens": [
    "2.1c",
    "2.2c"
   ]
  }
 ],
 "screens": {
  "2.1": {
   "code": "2.1",
   "title": "Bandeja de conversaciones",
   "file": "mockups/2.1.html",
   "w": 1465,
   "alt": "2.1c",
   "goal": "Ver y atender en un solo lugar las conversaciones de todos los números de WhatsApp de la clínica, incluidas las llamadas perdidas.",
   "f": [
    {
     "k": "sin-responder",
     "t": "Contador de sin responder",
     "d": "Cantidad de conversaciones que esperan respuesta de la clínica. También aparece como número rojo junto a Bandeja."
    },
    {
     "k": "menu menu-contraer",
     "t": "Menú de secciones",
     "d": "Bandeja, Seguimientos, Programados, Subscripciones, Directorio, Estadísticas y Ajustes, cada una con su ícono. Con este botón, al pie del menú, el menú se achica y queda solo con los íconos. Así la bandeja gana espacio. Se vuelve a expandir con el mismo botón.",
     "r": [
      "Cada usuario ve solo las secciones para las que tiene permiso (se configura en Usuarios y permisos)."
     ]
    },
    {
     "k": "filtros-rapidos filtros-llamadas filtros-otros",
     "t": "Filtros",
     "d": "Mías, Sin responsable o Todas; solo las llamadas perdidas o solo las que nadie devolvió; por categoría o por el número de la clínica que recibió el mensaje. La búsqueda es por nombre, familia, mascota o teléfono.",
     "r": [
      "Todos los usuarios con permiso de bandeja ven las conversaciones de todos los números.",
      "Requieren el permiso «Llamadas perdidas».",
      "Las conversaciones cerradas solo aparecen al filtrar por estado."
     ]
    },
    {
     "k": "fila-urgente",
     "t": "Urgencias primero",
     "d": "Las conversaciones de Urgencias van siempre arriba y resaltadas en rojo.",
     "r": [
      "Se avisa a los usuarios conectados y el cliente recibe automáticamente el teléfono de urgencias.",
      "El resto se ordena por tiempo de espera, de mayor a menor."
     ]
    },
    {
     "k": "fila-normal",
     "t": "Qué muestra cada conversación",
     "d": "Nombre y familia, último mensaje, número que la recibió (etiqueta de color), categoría, estado, tiempo de espera y responsable.",
     "r": [
      "Estados: Sin responder, En curso o Cerrada.",
      "El tiempo cuenta desde el último mensaje del cliente; si la clínica ya respondió, dice «Esperando al cliente».",
      "«Sin responsable» quiere decir que todavía nadie la tiene asignada."
     ]
    },
    {
     "k": "fila-llamada fila-devuelta",
     "t": "Llamadas perdidas en la bandeja",
     "d": "Cada llamada perdida en los teléfonos de la clínica, por línea o por WhatsApp, entra a la bandeja como una conversación más, con un ícono de teléfono. Cuando alguien devuelve la llamada, la conversación pasa a «Devuelta» y muestra quién lo hizo. Sigue abierta hasta que se cierra.",
     "r": [
      "Los intentos del mismo número en poco tiempo (30 min por defecto) se agrupan en una sola conversación.",
      "Se asigna con la misma matriz que los mensajes y avisa en todos los dispositivos de los usuarios conectados de ese número.",
      "Solo para los teléfonos y líneas vinculadas al sistema.",
      "Quien llamó recibe un mensaje de WhatsApp automático, con un texto que se configura en Ajustes."
     ]
    },
    {
     "k": "fila-desconocido",
     "t": "Número que no está en el directorio",
     "d": "Si quien escribe o llama no está cargado, se muestra el número. Desde el panel de familia se lo crea o se lo agrega a una familia existente."
    },
    {
     "k": "conv-encabezado",
     "t": "Conversación abierta",
     "d": "Al elegir una conversación de la lista se abre al lado, con sus datos y acciones. Se explica en detalle en la pantalla 2.2.",
     "go": [
      "2.2"
     ]
    },
    {
     "k": "marcar-devuelta",
     "t": "Marcar devuelta",
     "d": "Si la llamada se devolvió por otro medio, se marca a mano.",
     "r": [
      "La marca queda registrada en el historial de la conversación, con el usuario que la hizo y la hora."
     ]
    },
    {
     "k": "crear-visita",
     "t": "Crear visita de urgencia",
     "d": "Abre el alta de una visita a domicilio con los datos del contacto.",
     "r": [
      "Solo aparece si la clínica tiene también la app de urgencias."
     ]
    },
    {
     "k": "registro-llamada",
     "t": "Detalle de la llamada",
     "d": "En la conversación queda cada intento: hora, si fue por línea o por WhatsApp, a qué número llamó y cuánto sonó."
    },
    {
     "k": "evento-alerta mensaje-llamada llamada-devuelta",
     "t": "Eventos automáticos",
     "d": "El sistema deja registro de lo que hace solo: alertas enviadas y a quién se asignó. Apenas se pierde una llamada, quien llamó recibe un WhatsApp automático, por ejemplo para avisarle que la clínica lo va a llamar. Cuando sale una llamada a ese número desde un teléfono de la clínica, se registra como devolución: quién llamó, desde qué teléfono y cuánto duró.",
     "r": [
      "También quedan registrados los traspasos, cambios de categoría, cierres y llamadas marcadas como devueltas a mano, con autor y hora.",
      "El texto se configura en Ajustes.",
      "Sale solo para las llamadas a los teléfonos y líneas vinculadas al sistema.",
      "El tiempo hasta la devolución cuenta en las estadísticas.",
      "Desde la computadora no se llama: la llamada se devuelve desde el teléfono."
     ]
    },
    {
     "k": "familia",
     "t": "Panel de la familia",
     "d": "El contexto del cliente sin salir de la conversación: integrantes, mascotas, subscripciones y envíos programados. Se explica en detalle en la pantalla 2.2.",
     "go": [
      "2.2"
     ]
    }
   ]
  },
  "2.2": {
   "code": "2.2",
   "title": "Conversación",
   "file": "mockups/2.2.html",
   "w": 1465,
   "alt": "2.2c",
   "goal": "Responder al cliente y gestionar la conversación: categoría, responsable, seguimientos y notas del equipo.",
   "more": [
    "Las notas de voz que manda el cliente se transcriben automáticamente.",
    "Si el usuario no tiene permiso para responder en ese número, el campo de texto aparece deshabilitado con un aviso."
   ],
   "f": [
    {
     "k": "encabezado",
     "t": "Datos de la conversación",
     "d": "Contacto, familia, teléfono, número de la clínica que la recibió, categoría, estado y quién la tiene asignada."
    },
    {
     "k": "acciones",
     "t": "Acciones",
     "d": "Recategorizar, Traspasar y Cerrar (pantalla 2.4), Programar seguimiento (pantalla 2.6) y Crear visita de urgencia.",
     "r": [
      "Crear visita solo aparece si la clínica tiene la app de urgencias.",
      "En las llamadas perdidas se suma «Marcar devuelta»."
     ],
     "go": [
      "2.4",
      "2.6"
     ]
    },
    {
     "k": "aviso-seguimiento",
     "t": "Aviso de seguimiento pendiente",
     "d": "Si hay un mensaje programado para esta familia, se ve arriba del chat con Editar y Cancelar. Sirve, por ejemplo, para no mandar el seguimiento si el cliente ya escribió."
    },
    {
     "k": "historial",
     "t": "Conversaciones anteriores",
     "d": "Cada conversación nueva se separa de las anteriores, que quedan a mano con «ver historial».",
     "r": [
      "Una conversación se cierra a mano o sola tras unos días sin actividad. Si el cliente vuelve a escribir, se abre una nueva."
     ]
    },
    {
     "k": "menu-automatico evento-asignacion",
     "t": "Menú y asignación automáticos",
     "d": "Cuando el cliente escribe después de un rato sin actividad, recibe un menú para elegir el motivo. Su respuesta define la categoría. Con la categoría elegida, la matriz de asignación entrega la conversación al primer usuario conectado que atiende ese número y esa categoría.",
     "r": [
      "Las categorías las define la veterinaria en Ajustes; Urgencias es fija.",
      "Si el cliente escribe texto libre en vez de elegir, queda «Sin categoría» y la etiqueta un usuario.",
      "Fuera de horario recibe además una respuesta automática según la categoría, con el teléfono de urgencias.",
      "Si no hay nadie conectado, queda sin responsable hasta que alguien se conecte."
     ]
    },
    {
     "k": "nota-mencion",
     "t": "Notas internas y menciones",
     "d": "Mensajes para el equipo, en amarillo, que el cliente no ve. Con @ se menciona a un compañero y le llega una notificación."
    },
    {
     "k": "audio",
     "t": "Audios de la veterinaria",
     "d": "Cualquier usuario puede grabar un audio y mandarlo como audio de WhatsApp. Se ve con reproductor, duración y autor.",
     "r": [
      "Los audios que manda la clínica no se transcriben.",
      "Por el número oficial (API), si pasaron más de 24 h desde el último mensaje del cliente, primero sale un aviso y el audio se envía cuando el cliente responde."
     ]
    },
    {
     "k": "selector pie-nota",
     "t": "Al cliente / Nota interna",
     "d": "Elige si lo que se escribe va al cliente o queda como nota interna para el equipo. Al elegir Nota interna, el pie se pone amarillo, el botón pasa a «Guardar nota» y desaparecen adjuntar, audio y respuestas rápidas. Así no se le puede mandar al cliente algo pensado para el equipo."
    },
    {
     "k": "respuestas-rapidas",
     "t": "Respuestas rápidas",
     "d": "Textos frecuentes listos para enviar con un clic: link de pago, horarios, envíos."
    },
    {
     "k": "redactar",
     "t": "Escribir, adjuntar y grabar",
     "d": "Adjuntar archivo o imagen, escribir, grabar un audio (se escucha antes de enviarlo) y enviar."
    },
    {
     "k": "regla-24h",
     "t": "Regla de las 24 horas",
     "d": "Por el número oficial de WhatsApp (API), si pasaron más de 24 h desde el último mensaje del cliente, Meta solo permite enviar plantillas aprobadas.",
     "r": [
      "En los números compartidos de la clínica se escribe libremente."
     ]
    },
    {
     "k": "familia-selector",
     "t": "Familia del contacto",
     "d": "Nombre de la familia y acceso a la ficha completa.",
     "r": [
      "Si una persona está en dos familias, el selector permite elegir cuál ver."
     ]
    },
    {
     "k": "familia-comentarios",
     "t": "Comentarios internos ocultos",
     "d": "Avisa que la familia tiene comentarios internos y solo los muestra si se pide, para no dejarlos a la vista."
    },
    {
     "k": "familia-integrantes familia-mascotas familia-subs familia-programados",
     "t": "Datos de la familia",
     "d": "Integrantes con el contacto principal y quién pidió no recibir automáticos; mascotas con su número de ficha y si están activas o fallecidas; planes y estado de pago del mes; y recordatorios y seguimientos pendientes, incluidos los audios que esperan respuesta.",
     "r": [
      "Si la mascota fallece o la familia se da de baja, se cancelan sus envíos automáticos pendientes."
     ],
     "go": [
      "2.8"
     ]
    }
   ]
  },
  "2.4": {
   "code": "2.4",
   "title": "Recategorizar, traspasar y cerrar",
   "file": "mockups/2.4.html",
   "w": 1280,
   "h": 820,
   "goal": "Las tres acciones que cambian quién atiende una conversación o la terminan. Todas quedan registradas en la conversación con autor y hora.",
   "f": [
    {
     "k": "recategorizar lista-categorias aviso-cola",
     "t": "Recategorizar",
     "d": "Cambia la categoría cuando el cliente eligió mal o cambió de tema, entre las categorías activas definidas en Ajustes (se marca la actual). Al recategorizar, la conversación se reasigna según la matriz: la toma quien atiende la nueva categoría."
    },
    {
     "k": "traspasar nota-traspaso",
     "t": "Traspasar",
     "d": "La conversación queda sin responsable y la toma el siguiente usuario conectado de la matriz. Se puede dejar una nota opcional para dar contexto a quien la recibe."
    },
    {
     "k": "cerrar seguimiento-se-mantiene",
     "t": "Cerrar conversación",
     "d": "Pide una confirmación simple. Si el cliente vuelve a escribir, se abre una conversación nueva con este historial visible. Cerrar no cancela los mensajes programados, y el diálogo lo aclara.",
     "r": [
      "Si es una llamada perdida sin devolver, pide confirmar que se cierra sin devolverla."
     ]
    },
    {
     "k": "cierre-automatico",
     "t": "Cierre automático",
     "d": "Las conversaciones sin actividad se cierran solas después de unos días (3 en el ejemplo). Se configura en Ajustes."
    }
   ]
  },
  "2.6": {
   "code": "2.6",
   "title": "Programar seguimiento",
   "file": "mockups/2.6.html",
   "w": 1280,
   "goal": "Dejar programado un mensaje de seguimiento con pocos clics, en texto o en audio.",
   "more": [
    "Se abre desde la conversación y desde el panel de seguimientos. Con la app clínica, también desde la ficha de la mascota, la entrada clínica y el alta de hospitalización."
   ],
   "f": [
    {
     "k": "canal",
     "t": "Sale por el número oficial",
     "d": "Todos los envíos automáticos salen por el número de WhatsApp API, nunca por los teléfonos de la clínica. Así se evita que esos números se bloqueen.",
     "r": [
      "Los envíos por la API usan plantillas aprobadas por Meta y tienen costo por mensaje."
     ]
    },
    {
     "k": "familia-mascota",
     "t": "Familia y mascota",
     "d": "Vienen precargadas según desde dónde se abre (la conversación, la ficha de la mascota, etc.)."
    },
    {
     "k": "destinatario",
     "t": "Destinatario",
     "d": "Por defecto el contacto principal; se puede elegir otro integrante."
    },
    {
     "k": "fecha hora",
     "t": "Fecha y hora de envío",
     "d": "Atajos de fecha (mañana, 48 h, 1 semana o N días), con el día exacto en que sale. La hora es la fija definida en Ajustes y se puede cambiar para este mensaje."
    },
    {
     "k": "contenido audio-grabado",
     "t": "Texto o audio",
     "d": "El seguimiento puede ser una plantilla de texto aprobada, con vista previa con los datos completos, o un audio. El audio se graba en el momento o se sube un archivo, y se puede escuchar, volver a grabar o quitar.",
     "r": [
      "Lo puede grabar cualquier usuario, el veterinario u otro."
     ]
    },
    {
     "k": "plantilla-aviso",
     "t": "Plantilla de aviso",
     "d": "Mensaje aprobado por Meta que le avisa al cliente que tiene un audio esperando."
    },
    {
     "k": "como-llega",
     "t": "Cómo le llega al cliente",
     "d": "Vista previa de la secuencia: 1) a la hora programada sale el aviso, 2) el cliente responde, 3) el audio se envía solo."
    },
    {
     "k": "regla-24h",
     "t": "Por qué el audio espera la respuesta",
     "d": "Meta no permite mandar un audio a quien no escribió en las últimas 24 h. Si el cliente escribió hace poco, el audio sale directo.",
     "r": [
      "Mientras espera, figura en Programados como «Esperando respuesta».",
      "Si no responde en unos días (3 por defecto), se avisa a quien lo grabó."
     ]
    },
    {
     "k": "bloqueos",
     "t": "Cuándo no deja programar",
     "d": "Si el destinatario pidió no recibir automáticos, la mascota falleció o la familia está de baja, no deja programar e indica el motivo."
    },
    {
     "k": "programar",
     "t": "Programar",
     "d": "Confirma el envío. Queda en Mensajes programados, donde se puede editar o cancelar.",
     "go": [
      "2.8"
     ]
    }
   ]
  },
  "2.8": {
   "code": "2.8",
   "title": "Mensajes programados",
   "file": "mockups/2.8.html",
   "w": 1477,
   "goal": "Ver, editar o cancelar en un solo lugar todos los envíos automáticos de todos los sistemas.",
   "f": [
    {
     "k": "pestanas",
     "t": "Pendientes / Enviados y fallidos",
     "d": "Separa lo que falta enviar de lo que ya salió."
    },
    {
     "k": "filtros",
     "t": "Filtros",
     "d": "Por tipo de mensaje, rango de fechas, familia y quién lo programó.",
     "r": [
      "También se podrá filtrar por contenido (texto o audio) y por médico."
     ]
    },
    {
     "k": "lote",
     "t": "Cancelar varios a la vez",
     "d": "Se marcan varias filas y se cancelan juntas."
    },
    {
     "k": "col-envio col-tipo col-origen col-por",
     "t": "Columnas",
     "d": "Cuándo sale cada mensaje; el tipo (seguimiento, recordatorio de pago o de agenda, informe clínico por WhatsApp o email, parte de hospitalización); desde dónde se programó (conversación, ficha, subscripción, internación o turno); y quién lo programó, o «Sistema» si es automático.",
     "r": [
      "Recordatorios de agenda por defecto: 1 semana y 1 día antes del turno.",
      "Los audios se marcan con un micrófono y su duración; mientras esperan respuesta figuran como «Esperando respuesta»."
     ]
    },
    {
     "k": "acciones-fila",
     "t": "Acciones por mensaje",
     "d": "Editar, Cancelar y Ver chat, o Abrir origen para ir al turno, la internación o la ficha que lo generó.",
     "r": [
      "Los audios tienen además «Escuchar»."
     ]
    }
   ]
  },
  "2.1c": {
   "code": "2.1",
   "title": "Bandeja · celular",
   "file": "mockups/2.1c.html",
   "w": 390,
   "h": 844,
   "phone": true,
   "alt": "2.1",
   "goal": "La bandeja adaptada al celular, para atender desde cualquier lugar.",
   "f": [
    {
     "k": "buscador",
     "t": "Buscador",
     "d": "Por nombre, familia, mascota o teléfono."
    },
    {
     "k": "chips",
     "t": "Filtros rápidos",
     "d": "Mías, Sin responsable, Todas, Llamadas y Filtros, que abre el resto de los filtros."
    },
    {
     "k": "fila-urgente",
     "t": "Urgencias arriba",
     "d": "Igual que en la computadora: primeras y resaltadas."
    },
    {
     "k": "fila-llamada",
     "t": "Llamadas perdidas",
     "d": "Con el ícono de teléfono y su estado: Sin devolver o Devuelta.",
     "r": [
      "La alerta de llamada perdida también llega al celular de los usuarios conectados de ese número."
     ]
    },
    {
     "k": "tarjeta",
     "t": "Tarjeta de conversación",
     "d": "Al tocarla, la conversación se abre a pantalla completa.",
     "go": [
      "2.2c"
     ]
    },
    {
     "k": "barra",
     "t": "Barra inferior",
     "d": "Bandeja, Seguimientos, Subscripciones, Directorio y Más (el resto de las secciones)."
    }
   ]
  },
  "2.2c": {
   "code": "2.2",
   "title": "Conversación · celular",
   "file": "mockups/2.2c.html",
   "w": 390,
   "h": 844,
   "phone": true,
   "alt": "2.2",
   "goal": "La conversación a pantalla completa en el celular, con las mismas funciones que en la computadora.",
   "f": [
    {
     "k": "volver",
     "t": "Volver a la bandeja",
     "d": "Regresa a la lista de conversaciones."
    },
    {
     "k": "contacto",
     "t": "Contacto, número y categoría",
     "d": "Quién escribe, por qué número de la clínica y en qué categoría está."
    },
    {
     "k": "familia",
     "t": "Panel de familia",
     "d": "Abre en una pantalla aparte el mismo panel que se ve al costado en la computadora.",
     "go": [
      "2.2"
     ]
    },
    {
     "k": "acciones",
     "t": "Menú de acciones",
     "d": "Recategorizar, Traspasar, Programar seguimiento, Cerrar y, si corresponde, Crear visita o Marcar devuelta."
    },
    {
     "k": "aviso",
     "t": "Seguimiento pendiente",
     "d": "Versión compacta del aviso, con Editar."
    },
    {
     "k": "nota",
     "t": "Notas internas",
     "d": "Las notas del equipo se ven en amarillo, igual que en la computadora."
    },
    {
     "k": "audio",
     "t": "Audios",
     "d": "Se escuchan desde el celular, con autor y duración."
    },
    {
     "k": "selector",
     "t": "Al cliente / Nota interna",
     "d": "Elige si lo que se escribe va al cliente o queda para el equipo."
    },
    {
     "k": "redactar",
     "t": "Adjuntar y escribir",
     "d": "Adjuntar archivo o foto y escribir el mensaje."
    },
    {
     "k": "microfono",
     "t": "Micrófono grande",
     "d": "Pensado para grabar con el pulgar. Al empezar a escribir se convierte en Enviar."
    }
   ]
  }
 }
};
