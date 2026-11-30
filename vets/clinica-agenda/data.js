window.TOUR = {
 "id": "clinica-agenda",
 "title": "Seguimiento clínico y agenda",
 "subtitle": "Recorrido guiado de funciones",
 "version": "Revisión 7 · 30/11/2026",
 "groups": [
  {
   "name": "Agenda",
   "screens": [
    "4.1",
    "4.2",
    "4.3",
    "4.4"
   ]
  },
  {
   "name": "Seguimiento clínico",
   "screens": [
    "4.6",
    "4.7",
    "4.8",
    "4.9",
    "4.10"
   ]
  },
  {
   "name": "Hospitalización",
   "screens": [
    "4.11",
    "4.12",
    "4.13",
    "4.14"
   ]
  },
  {
   "name": "Derivaciones",
   "screens": [
    "4.15"
   ]
  },
  {
   "name": "Ajustes",
   "screens": [
    "4.16",
    "4.18"
   ]
  }
 ],
 "screens": {
  "4.1": {
   "code": "4.1",
   "title": "Agenda del día",
   "file": "mockups/4.1.html",
   "w": 1440,
   "goal": "Ver en una sola pantalla todos los turnos del día, por médico, y actuar sobre cada uno sin salir de la agenda.",
   "f": [
    {
     "k": "contador-sala",
     "t": "Contador de sala de espera",
     "d": "Muestra cuántas mascotas están esperando en este momento y lleva a la sala de espera."
    },
    {
     "k": "vista actualizar",
     "t": "Vista y actualizar",
     "d": "Cambia entre la agenda del día y la semanal, y actualiza con los cambios hechos por otros usuarios.",
     "go": [
      "4.2"
     ]
    },
    {
     "k": "nuevo",
     "t": "Nuevo turno",
     "d": "Abre el formulario de alta de turno o bloqueo.",
     "go": [
      "4.3"
     ]
    },
    {
     "k": "fecha",
     "t": "Navegación por fechas",
     "d": "Botón Hoy, flechas para día anterior y siguiente, y selector de fecha."
    },
    {
     "k": "medicos canceladas",
     "t": "Filtros",
     "d": "Elige qué médicos se muestran como columnas y si se ven los turnos cancelados, que por defecto no ocupan lugar."
    },
    {
     "k": "columna-medico",
     "t": "Una columna por médico",
     "d": "Cada médico tiene su columna con sus turnos. Así se ve de un vistazo la carga de cada uno."
    },
    {
     "k": "todo-el-dia",
     "t": "Eventos de todo el día",
     "d": "Guardias, licencias o bloqueos que ocupan el día completo. Se marcan arriba y sombrean toda la columna del médico."
    },
    {
     "k": "hora-actual",
     "t": "Línea de hora actual",
     "d": "Línea roja que marca la hora en curso."
    },
    {
     "k": "turno",
     "t": "Turno",
     "d": "Cada turno muestra motivo, mascota, familia, horario y estado, con el color elegido para el turno."
    },
    {
     "k": "preparacion derivado",
     "t": "Marcas del turno",
     "d": "Avisan si el turno requiere preparación previa (por ejemplo ayuno), que se incluye en los mensajes automáticos al dueño, y si la mascota viene derivada de una veterinaria asociada.",
     "go": [
      "4.15"
     ]
    },
    {
     "k": "cancelada",
     "t": "Turno cancelado",
     "d": "Se ve atenuado cuando está activado Mostrar canceladas."
    },
    {
     "k": "hospitalizado",
     "t": "Mascota hospitalizada",
     "d": "Marca los turnos de mascotas que están internadas en ese momento.",
     "go": [
      "4.11"
     ]
    },
    {
     "k": "bloqueo",
     "t": "Bloqueo",
     "d": "Horario reservado sin paciente, por ejemplo una reunión de coordinación. No admite turnos encima."
    },
    {
     "k": "seleccionado",
     "t": "Panel del turno seleccionado",
     "d": "Al hacer click en un turno se abre su resumen a la derecha, con estado, mascota, familia, motivo y preparación."
    },
    {
     "k": "acciones-turno reenviar",
     "t": "Acciones del turno",
     "d": "Pasar a sala de espera, marcar Asistió o No asistió, abrir la ficha o el turno, reenviar el recordatorio por WhatsApp o cancelar indicando si cancela el cliente o la clínica.",
     "go": [
      "4.4",
      "4.6"
     ]
    },
    {
     "k": "reconfirmar",
     "t": "Por reconfirmar",
     "d": "Lista los turnos cuyos dueños no respondieron el recordatorio, para llamarlos."
    },
    {
     "k": "sala",
     "t": "Resumen de sala de espera",
     "d": "Muestra quién está esperando y desde cuándo, con acceso a la sala completa.",
     "go": [
      "4.4"
     ]
    }
   ]
  },
  "4.2": {
   "code": "4.2",
   "title": "Agenda semanal",
   "file": "mockups/4.2.html",
   "w": 1497,
   "goal": "Ver la semana completa para planificar y encontrar huecos libres.",
   "f": [
    {
     "k": "semana",
     "t": "Navegación por semanas",
     "d": "Botón Esta semana y flechas para moverse de semana."
    },
    {
     "k": "chips-medicos",
     "t": "Médicos visibles",
     "d": "Chips de color para mostrar u ocultar médicos. Cada médico tiene su color en la semana."
    },
    {
     "k": "dia subcolumna",
     "t": "Días y médicos",
     "d": "Un día por columna; dentro de cada día, los turnos simultáneos de distintos médicos se ven lado a lado."
    },
    {
     "k": "todo-el-dia",
     "t": "Eventos de todo el día",
     "d": "Guardias, licencias o feriados que ocupan el día completo. Se marcan arriba y sombrean todo el día."
    },
    {
     "k": "turno",
     "t": "Turno",
     "d": "Click para ver el detalle; también se puede arrastrar a otro día u hora."
    },
    {
     "k": "bloqueo",
     "t": "Bloqueo",
     "d": "Horario reservado sin paciente."
    }
   ]
  },
  "4.3": {
   "code": "4.3",
   "title": "Alta y edición de turno o bloqueo",
   "file": "mockups/4.3.html",
   "w": 980,
   "goal": "Crear o modificar un turno con todo lo necesario: médico, mascota, preparación y mensajes al dueño.",
   "f": [
    {
     "k": "tipo",
     "t": "Tipo",
     "d": "Cita clínica, cirugía, bloqueo u otro. El tipo define qué campos se piden."
    },
    {
     "k": "titulo color",
     "t": "Título y color",
     "d": "Texto y color con que se ve el turno en la agenda."
    },
    {
     "k": "nota",
     "t": "Nota de seguimiento",
     "d": "Nota de uso interno. No la ve el dueño."
    },
    {
     "k": "cuando",
     "t": "Cuándo",
     "d": "Fecha, hora de inicio, duración y hora de fin. Admite Todo el día."
    },
    {
     "k": "medico dueno mascota",
     "t": "Médico, dueño y mascota",
     "d": "Médico asignado, que define en qué columna de la agenda aparece el turno, y búsqueda de la familia y su mascota, con opción de dar de alta un dueño o una mascota nuevos sin salir del formulario."
    },
    {
     "k": "preparacion",
     "t": "Preparación previa",
     "d": "Texto libre con la preparación previa (por ejemplo ayuno). Se agrega al recordatorio y al WhatsApp de confirmación."
    },
    {
     "k": "estado",
     "t": "Estado",
     "d": "Por confirmar, Confirmada, Asistió, No asistió, Cancelada por cliente o Cancelada por clínica."
    },
    {
     "k": "confirmacion recordatorios vista-previa",
     "t": "Mensajes al dueño",
     "d": "WhatsApp de confirmación en el momento y recordatorios automáticos días antes, con su fecha, hora y estado de envío. La vista previa muestra cómo le llega el mensaje, con la preparación incluida."
    },
    {
     "k": "entrada",
     "t": "Entrada clínica del turno",
     "d": "Cada turno crea su entrada en la historia clínica, vacía hasta la consulta.",
     "go": [
      "4.7"
     ]
    },
    {
     "k": "bloqueo",
     "t": "Si es un bloqueo",
     "d": "Pide un motivo en texto libre (por ejemplo «Reunión de coordinación»), el médico (o todos) y el horario. No tiene estado, entrada clínica, preparación ni mensajes."
    },
    {
     "k": "registro",
     "t": "Historial del turno",
     "d": "Quién creó o cambió el turno y cuándo, los mensajes automáticos enviados y si el dueño confirmó o no respondió."
    },
    {
     "k": "pie",
     "t": "Acciones",
     "d": "Eliminar, abrir la ficha, pasar a sala de espera, cancelar o guardar.",
     "go": [
      "4.6",
      "4.4"
     ]
    }
   ]
  },
  "4.4": {
   "code": "4.4",
   "title": "Sala de espera",
   "file": "mockups/4.4.html",
   "w": 1424,
   "goal": "Saber quién llegó, a qué viene y cuánto lleva esperando, y pasarlo a atención en orden.",
   "f": [
    {
     "k": "agregar",
     "t": "Agregar mascota",
     "d": "Suma a la sala una mascota con o sin turno (por ejemplo, una consulta espontánea)."
    },
    {
     "k": "ver-atendidos",
     "t": "Ver atendidos",
     "d": "Muestra también las mascotas ya atendidas en el día."
    },
    {
     "k": "atendido",
     "t": "Marcar atendido",
     "d": "Casilla para sacar la mascota de la sala cuando pasa a consulta."
    },
    {
     "k": "llego turno motivo espera",
     "t": "Datos de cada mascota",
     "d": "Hora de llegada, turno asociado (hora, motivo y médico), motivo de consulta y minutos de espera, actualizados en el momento."
    },
    {
     "k": "sin-turno prioridad",
     "t": "Sin turno y prioridad",
     "d": "Identifica a las mascotas que llegaron sin turno y marca los casos que deben atenderse antes."
    },
    {
     "k": "acciones",
     "t": "Acciones",
     "d": "Abrir la entrada clínica, abrir la ficha u hospitalizar directamente desde la sala.",
     "go": [
      "4.7",
      "4.6",
      "4.12"
     ]
    }
   ]
  },
  "4.6": {
   "code": "4.6",
   "title": "Ficha de la mascota",
   "file": "mockups/4.6.html",
   "w": 1473,
   "goal": "Tener toda la historia clínica de la mascota en una línea de tiempo, con sus datos, alertas y pendientes a mano.",
   "f": [
    {
     "k": "encabezado",
     "t": "Encabezado",
     "d": "Nombre, número de ficha, especie, familia y, si corresponde, la veterinaria que la derivó."
    },
    {
     "k": "ficha-familia unificar",
     "t": "Familia y unificar",
     "d": "Lleva a la ficha de la familia o une esta ficha con una duplicada de la misma mascota, para que la historia quede en una sola."
    },
    {
     "k": "barra-estado",
     "t": "Barra de estado",
     "d": "Estado de atención, si tiene internación activa y seguimientos."
    },
    {
     "k": "nuevo-turno hospitalizar",
     "t": "Nuevo turno y hospitalizar",
     "d": "Agenda un turno para esta mascota o inicia su ingreso a hospitalización.",
     "go": [
      "4.3",
      "4.12"
     ]
    },
    {
     "k": "botones nuevo-registro",
     "t": "Nuevo registro",
     "d": "Accesos para crear registros clínicos (intervención, estudio, resultado, evolución) y cargar el peso.",
     "go": [
      "4.7"
     ]
    },
    {
     "k": "aviso",
     "t": "Aviso de seguimiento",
     "d": "Programa un WhatsApp al dueño para una fecha (por ejemplo, control o vacuna)."
    },
    {
     "k": "receta",
     "t": "Receta",
     "d": "Crea una receta para esta mascota.",
     "go": [
      "4.10"
     ]
    },
    {
     "k": "enviar-informe",
     "t": "Enviar informe",
     "d": "Arma y envía el informe clínico a la familia y a la veterinaria derivante.",
     "go": [
      "4.8"
     ]
    },
    {
     "k": "entrada miniaturas",
     "t": "Entrada en la línea de tiempo",
     "d": "Cada entrada muestra fecha, médico, tipo, contenido, si viene de una derivación y las miniaturas de las imágenes y PDF adjuntos."
    },
    {
     "k": "informe-enviado",
     "t": "Registro de envío",
     "d": "Queda constancia de a quién se envió el informe y por qué medio."
    },
    {
     "k": "unificada",
     "t": "Registro de unificación",
     "d": "Las entradas que vienen de una ficha unificada indican de cuál, cuándo y quién unificó."
    },
    {
     "k": "datos numero-ficha",
     "t": "Datos de la mascota",
     "d": "Foto, familia, contacto principal, número de ficha editable, especie, raza, sexo y edad."
    },
    {
     "k": "alertas",
     "t": "Alertas",
     "d": "Alergias u otras advertencias que se muestran destacadas en la ficha y en las recetas.",
     "go": [
      "4.10"
     ]
    },
    {
     "k": "pendientes",
     "t": "Pendientes",
     "d": "Próximos turnos, avisos de seguimiento programados y estudios sin resultado.",
     "go": [
      "4.9"
     ]
    }
   ]
  },
  "4.7": {
   "code": "4.7",
   "title": "Nueva y edición de entrada clínica",
   "file": "mockups/4.7.html",
   "w": 1240,
   "goal": "Registrar la consulta, estudio o evolución con texto, imágenes, peso y parámetros en un solo lugar.",
   "f": [
    {
     "k": "etiquetas",
     "t": "Datos de la mascota",
     "d": "Recordatorio de a quién corresponde la entrada."
    },
    {
     "k": "tipo",
     "t": "Tipo de entrada",
     "d": "Intervención, solicitud de estudios, indicación de seguimiento, resultado clínico, evolución de internación y otros."
    },
    {
     "k": "secciones",
     "t": "Secciones de texto",
     "d": "Anamnesis, examen, diagnóstico, tratamiento y otras, según el tipo."
    },
    {
     "k": "archivos camara",
     "t": "Imágenes y archivos",
     "d": "Adjunta JPG, PNG, GIF, WebP y PDF; saca fotos con la cámara del dispositivo o pega imágenes con Ctrl/Cmd + V."
    },
    {
     "k": "fecha medicos",
     "t": "Fecha y médicos",
     "d": "Fecha y hora (por defecto la del momento) y uno o varios médicos tratantes."
    },
    {
     "k": "turno derivante",
     "t": "Turno y derivante",
     "d": "Vincula la entrada con el turno que la originó y, si la mascota vino derivada, con esa veterinaria.",
     "go": [
      "4.15"
     ]
    },
    {
     "k": "peso",
     "t": "Peso",
     "d": "Registra el peso en la ficha sin salir de la entrada."
    },
    {
     "k": "parametros",
     "t": "Parámetros del examen",
     "d": "Temperatura, frecuencia cardíaca y demás parámetros del catálogo.",
     "go": [
      "4.18"
     ]
    },
    {
     "k": "acciones",
     "t": "Acciones derivadas",
     "d": "Crear receta o aviso de seguimiento a partir de esta entrada.",
     "go": [
      "4.10"
     ]
    },
    {
     "k": "cirugia",
     "t": "Cirugía",
     "d": "Marca la entrada como cirugía."
    },
    {
     "k": "pie",
     "t": "Exportar, cancelar o guardar",
     "d": "Exporta la entrada a PDF o la guarda."
    },
    {
     "k": "guardar-enviar",
     "t": "Guardar y enviar informe",
     "d": "Guarda y abre directamente el envío del informe.",
     "go": [
      "4.8"
     ]
    }
   ]
  },
  "4.8": {
   "code": "4.8",
   "title": "Enviar informe clínico",
   "file": "mockups/4.8.html",
   "w": 1180,
   "goal": "Mandar el informe a la familia y a la veterinaria derivante por WhatsApp, email o ambos.",
   "f": [
    {
     "k": "entradas",
     "t": "Entradas incluidas",
     "d": "Elige qué entradas de la ficha forman parte del informe."
    },
    {
     "k": "incluir-pdf",
     "t": "Incluir el PDF",
     "d": "Casilla para elegir si el informe se envía con el PDF adjunto o no."
    },
    {
     "k": "pdf",
     "t": "Vista previa del PDF",
     "d": "Informe con el encabezado de la clínica configurado en Ajustes.",
     "go": [
      "4.16"
     ]
    },
    {
     "k": "destinatarios dest-fam dest-der otro",
     "t": "Destinatarios y medio",
     "d": "Se proponen los contactos de la familia y los de la veterinaria derivante, con su WhatsApp y su email y el medio preferido marcado. Cada uno puede recibirlo por WhatsApp, por email o por los dos, y se pueden sumar otros.",
     "go": [
      "4.15"
     ]
    },
    {
     "k": "audio",
     "t": "Audio opcional",
     "d": "Grabá un audio que acompaña el informe por WhatsApp."
    },
    {
     "k": "email",
     "t": "Texto del email",
     "d": "Texto editable que acompaña el PDF por email."
    },
    {
     "k": "descargar enviar",
     "t": "Descargar o enviar",
     "d": "Descarga el PDF sin enviarlo o lo envía a todos los destinatarios marcados, dejando el registro en la ficha.",
     "go": [
      "4.6"
     ]
    }
   ]
  },
  "4.9": {
   "code": "4.9",
   "title": "Estudios pendientes",
   "file": "mockups/4.9.html",
   "w": 1440,
   "goal": "Que ningún estudio solicitado quede sin resultado.",
   "f": [
    {
     "k": "filtros",
     "t": "Filtros",
     "d": "Por médico y por veterinaria derivante."
    },
    {
     "k": "solicitado estudio derivante espera",
     "t": "Datos de cada estudio",
     "d": "Cuándo se pidió, qué se pidió, para qué mascota y familia, qué médico lo solicitó, la veterinaria derivante si corresponde y los días que lleva sin resultado."
    },
    {
     "k": "cargar abrir",
     "t": "Cargar resultado o abrir ficha",
     "d": "Abre una entrada de Resultado clínico vinculada a la solicitud, o lleva a la ficha de la mascota.",
     "go": [
      "4.7",
      "4.6"
     ]
    }
   ]
  },
  "4.10": {
   "code": "4.10",
   "title": "Receta",
   "file": "mockups/4.10.html",
   "w": 1060,
   "goal": "Hacer la receta en segundos y enviarla al dueño.",
   "f": [
    {
     "k": "alerta",
     "t": "Alerta de la mascota",
     "d": "Las alergias de la ficha se muestran arriba de la receta."
    },
    {
     "k": "medico",
     "t": "Médico y fecha",
     "d": "Quién firma la receta y cuándo."
    },
    {
     "k": "lineas agregar",
     "t": "Medicamentos",
     "d": "Cada línea: medicamento y presentación, dosis, frecuencia, duración e indicaciones. Se agregan las líneas que hagan falta."
    },
    {
     "k": "generales",
     "t": "Indicaciones generales",
     "d": "Texto libre para dieta, controles y cuidados."
    },
    {
     "k": "linea-tiempo",
     "t": "Queda en la ficha",
     "d": "La receta se guarda en la línea de tiempo de la mascota.",
     "go": [
      "4.6"
     ]
    },
    {
     "k": "whatsapp guardar",
     "t": "Enviar por WhatsApp y guardar",
     "d": "Casilla «Enviar por WhatsApp al guardar»: si está marcada, al guardar la receta se envía en PDF al contacto principal; si no, solo se guarda."
    }
   ]
  },
  "4.11": {
   "code": "4.11",
   "title": "Tablero de hospitalizados",
   "file": "mockups/4.11.html",
   "w": 1351,
   "goal": "Ver de un vistazo a todos los internados, sus tareas atrasadas y los boxes libres.",
   "f": [
    {
     "k": "resumen",
     "t": "Resumen",
     "d": "Cantidad de internados, boxes libres y tareas atrasadas."
    },
    {
     "k": "ingresar",
     "t": "Ingresar mascota",
     "d": "Inicia un ingreso a hospitalización.",
     "go": [
      "4.12"
     ]
    },
    {
     "k": "filtros",
     "t": "Filtros",
     "d": "Por médico responsable, por box y solo con tareas atrasadas."
    },
    {
     "k": "tarjeta",
     "t": "Tarjeta por box",
     "d": "Box, mascota, familia y médico responsable. Click abre la ficha de internación.",
     "go": [
      "4.13"
     ]
    },
    {
     "k": "dias",
     "t": "Días de internación",
     "d": "Desde cuándo está internada."
    },
    {
     "k": "alerta",
     "t": "Alertas",
     "d": "Alergias o advertencias de la ficha."
    },
    {
     "k": "proxima",
     "t": "Próxima tarea",
     "d": "La próxima indicación a cumplir y si hay alguna atrasada."
    },
    {
     "k": "ultimo parte",
     "t": "Último registro y parte",
     "d": "Lo último que se registró en la internación y cuándo se envió el último parte a la familia."
    },
    {
     "k": "libre",
     "t": "Box libre",
     "d": "Boxes disponibles, con acceso directo para ingresar una mascota ahí.",
     "go": [
      "4.12"
     ]
    }
   ]
  },
  "4.12": {
   "code": "4.12",
   "title": "Ingreso a hospitalización",
   "file": "mockups/4.12.html",
   "w": 900,
   "goal": "Internar una mascota con box, responsable y plan inicial en un solo paso.",
   "f": [
    {
     "k": "mascota",
     "t": "Mascota",
     "d": "Mascota y familia, y desde dónde se ingresa (por ejemplo, la sala de espera)."
    },
    {
     "k": "fecha medico",
     "t": "Fecha y responsable",
     "d": "Fecha y hora de ingreso (por defecto la del momento) y médico responsable de la internación."
    },
    {
     "k": "motivo",
     "t": "Motivo de ingreso",
     "d": "Texto que queda en la ficha de internación."
    },
    {
     "k": "box",
     "t": "Box o jaula",
     "d": "Solo se muestran los libres.",
     "go": [
      "4.18"
     ]
    },
    {
     "k": "plan",
     "t": "Plan inicial",
     "d": "Opción de cargar las indicaciones al ingresar; abre la ficha de internación.",
     "go": [
      "4.13"
     ]
    },
    {
     "k": "ingresar",
     "t": "Ingresar",
     "d": "Confirma el ingreso; la mascota aparece en el tablero.",
     "go": [
      "4.11"
     ]
    }
   ]
  },
  "4.13": {
   "code": "4.13",
   "title": "Ficha de internación",
   "file": "mockups/4.13.html",
   "w": 1440,
   "goal": "Separar lo que indica el médico de lo que hace el equipo, con registro de quién hizo cada cosa y cuándo.",
   "f": [
    {
     "k": "encabezado",
     "t": "Encabezado",
     "d": "Box, mascota, familia, responsable, días de internación y alertas."
    },
    {
     "k": "acciones evolucion parte cambiar-box",
     "t": "Acciones de la internación",
     "d": "Nueva evolución en la historia clínica, enviar en el momento un parte a la familia por WhatsApp y mover la mascota a otro box libre.",
     "go": [
      "4.7"
     ]
    },
    {
     "k": "alta",
     "t": "Dar de alta",
     "d": "Abre el egreso de la internación.",
     "go": [
      "4.14"
     ]
    },
    {
     "k": "se-pide",
     "t": "Lo que se pide",
     "d": "Indicaciones del médico activas para esta internación."
    },
    {
     "k": "nueva-indicacion",
     "t": "Nueva indicación",
     "d": "Medicación, control o tarea con dosis, vía y frecuencia."
    },
    {
     "k": "indicacion atrasada",
     "t": "Indicación",
     "d": "Qué, cuánto, cada cuánto, quién la indicó y cuándo, con la próxima hora a cumplir marcada si está atrasada."
    },
    {
     "k": "acciones-indicacion",
     "t": "Registrar, editar o suspender",
     "d": "Registrar su cumplimiento, cambiarla o suspenderla."
    },
    {
     "k": "suspendida",
     "t": "Indicación suspendida",
     "d": "Queda visible y atenuada, con quién y cuándo la indicó."
    },
    {
     "k": "registrar",
     "t": "Registrar lo hecho",
     "d": "Elige la indicación y anota si se hizo, con observaciones."
    },
    {
     "k": "se-hace",
     "t": "Lo que se hace",
     "d": "Registro de la internación, lo más reciente arriba. Cada línea queda con usuario y hora."
    }
   ]
  },
  "4.14": {
   "code": "4.14",
   "title": "Alta de hospitalización",
   "file": "mockups/4.14.html",
   "w": 960,
   "goal": "Cerrar la internación dejando todo en orden: informe, receta, control y box libre.",
   "f": [
    {
     "k": "tipo",
     "t": "Tipo de egreso",
     "d": "Alta, Fallecido o Derivado."
    },
    {
     "k": "fecha",
     "t": "Fecha y hora",
     "d": "Momento del egreso."
    },
    {
     "k": "indicaciones",
     "t": "Indicaciones al alta",
     "d": "Texto con formato para la familia."
    },
    {
     "k": "siguientes",
     "t": "Siguientes pasos",
     "d": "Crear receta, programar aviso de seguimiento y agendar control.",
     "go": [
      "4.10",
      "4.3"
     ]
    },
    {
     "k": "informe audio",
     "t": "Informe de alta",
     "d": "Destinatarios (familia y derivante) y medio para cada uno, con audio opcional por WhatsApp.",
     "go": [
      "4.8"
     ]
    },
    {
     "k": "al-confirmar variantes",
     "t": "Qué pasa al confirmar",
     "d": "Se cierran las tareas pendientes, se libera el box, la mascota sale del tablero y se cancela el parte diario. Fallecido marca la mascota y cancela los mensajes automáticos pendientes, pidiendo confirmación. Derivado pide la clínica de destino y envía el informe por email."
    },
    {
     "k": "confirmar",
     "t": "Confirmar alta",
     "d": "Cierra la internación.",
     "go": [
      "4.11"
     ]
    }
   ]
  },
  "4.15": {
   "code": "4.15",
   "title": "Veterinarias asociadas",
   "file": "mockups/4.15.html",
   "w": 1440,
   "goal": "Administrar las veterinarias que derivan pacientes y a quién se le mandan los informes.",
   "f": [
    {
     "k": "nueva",
     "t": "Nueva veterinaria",
     "d": "Alta de una veterinaria asociada."
    },
    {
     "k": "lista col-contactos col-derivados col-estado",
     "t": "Listado",
     "d": "Todas las veterinarias asociadas, con cuántos contactos tiene cada una, cuántas mascotas derivó y si está activa."
    },
    {
     "k": "datos",
     "t": "Datos",
     "d": "Nombre, teléfono y dirección."
    },
    {
     "k": "contactos agregar-contacto",
     "t": "Contactos",
     "d": "Personas de la veterinaria que reciben los informes, con WhatsApp y email. Se agregan las que hagan falta."
    },
    {
     "k": "por-defecto",
     "t": "Medio por defecto",
     "d": "Para cada contacto se marca si recibe por WhatsApp, email o ambos. Al enviar un informe se proponen los marcados y se pueden cambiar.",
     "go": [
      "4.8"
     ]
    },
    {
     "k": "notas",
     "t": "Notas",
     "d": "Información interna sobre el convenio."
    },
    {
     "k": "derivadas",
     "t": "Mascotas derivadas",
     "d": "Lista de mascotas derivadas por esta veterinaria, con el último informe enviado.",
     "go": [
      "4.6"
     ]
    },
    {
     "k": "sin-acceso",
     "t": "Sin acceso al sistema",
     "d": "Las veterinarias asociadas no entran al sistema: reciben los informes por WhatsApp o email."
    }
   ]
  },
  "4.16": {
   "code": "4.16",
   "title": "Ajustes · General y agenda",
   "file": "mockups/4.16.html",
   "w": 1440,
   "goal": "Configurar el horario de la agenda y el encabezado de los PDF.",
   "f": [
    {
     "k": "pestanas",
     "t": "Pestañas de ajustes",
     "d": "General y agenda, y Catálogos.",
     "go": [
      "4.18"
     ]
    },
    {
     "k": "agenda horario duracion",
     "t": "Agenda",
     "d": "Hora de apertura y cierre, que define el rango visible de la agenda, y duración por defecto de un turno."
    },
    {
     "k": "documentos",
     "t": "Encabezado de los PDF",
     "d": "Logo, nombre, dirección y teléfono para el PDF del informe clínico y de las recetas."
    }
   ]
  },
  "4.18": {
   "code": "4.18",
   "title": "Ajustes · Catálogos",
   "file": "mockups/4.18.html",
   "w": 1440,
   "goal": "Definir los boxes de internación y los parámetros de monitoreo.",
   "f": [
    {
     "k": "boxes",
     "t": "Boxes o jaulas",
     "d": "Boxes de internación con su tipo y si están activos.",
     "go": [
      "4.11"
     ]
    },
    {
     "k": "parametros",
     "t": "Parámetros de monitoreo",
     "d": "Parámetros con su unidad para el examen clínico y la internación.",
     "go": [
      "4.7"
     ]
    }
   ]
  }
 }
};
