window.TOUR = {
 id: "savia-router",
 title: "Savia Router",
 subtitle: "Recorrido guiado de funciones",
 version: "Revisión 2 · 30/11/2026",
 mail: "info@softlogic.app",
 groups: [
  {name: "Operación del día", screens: ["1.1", "1.2", "1.3", "1.4", "1.5"]},
  {name: "Visitas", screens: ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7"]},
  {name: "Recursos", screens: ["3.1", "3.2", "3.3"]}
 ],
 screens: {
  "1.1": {
   code: "1.1", title: "Inicio", file: "mockups/dashboard.html", w: 1440,
   goal: "Muestra de un vistazo cómo viene el día: visitas, camiones, alertas y avance de cada ruta.",
   f: [
    {k: "menu", t: "Menú principal", d: "Da acceso a todas las secciones de la aplicación. Los números indican lo que hay para atender en cada una.", r: ["En rojo se marcan las secciones con algo urgente, como visitas fallidas sin replanificar."], go: ["2.4"]},
    {k: "fecha", t: "Día a consultar", d: "Cambia el día que se muestra. Por defecto abre en el día de hoy."},
    {k: "buscar", t: "Buscar y ayuda", d: "Busca cualquier visita por tracking, cliente o conductor desde cualquier pantalla."},
    {k: "kpis", t: "Indicadores del día", d: "Cantidad de visitas, cuántas se completaron, vehículos en ruta, fallidas y puntualidad, con los kilómetros recorridos sobre los planificados."},
    {k: "detenidos", t: "Camiones detenidos y pausas", d: "Avisa cuando un camión lleva más de 10 minutos detenido fuera de una visita. Muestra cuánto tiempo lleva detenido y cuál es su próxima visita.", r: ["Las pausas del día quedan registradas: si un camión estuvo detenido y después retomó, la pausa sigue en la lista con su horario y duración, y queda marcada en el mapa.", "El tiempo de aviso se ajusta en Configuración."], go: ["1.5"]},
    {k: "mapa", t: "Mapa en vivo", d: "Ubicación de cada camión y el avance de su ruta. Los camiones detenidos aparecen con una alerta naranja y los minutos detenidos, y las pausas que ya terminaron con un símbolo de pausa en el lugar donde ocurrieron."},
    {k: "progreso", t: "Progreso de rutas", d: "Avance de cada conductor, hora estimada de fin y si va en hora o con retraso.", go: ["1.4"]},
    {k: "horas", t: "Visitas por hora", d: "Compara, hora a hora, las visitas completadas con las planificadas. Cuenta tanto las entregas como los retiros."},
    {k: "sesion", t: "Usuario y empresa", d: "Muestra quién está usando la aplicación y para qué empresa. Desde acá se cambia de cuenta o se cierra la sesión."}
   ]
  },
  "1.2": {
   code: "1.2", title: "Planificar · Rutas base", file: "mockups/planificar.html", w: 1440, h: 900,
   goal: "Prepara las rutas del día a partir de las rutas base de cada ventana horaria y de las visitas pendientes.",
   f: [
    {k: "pasos", t: "Pasos de la planificación", d: "Indica en qué paso está la planificación: elegir visitas, revisar flota y reglas, y ver el resultado."},
    {k: "pestanas", t: "Rutas base, visitas y reglas", d: "Las tres partes de la planificación: las rutas base de cada ventana, las visitas a repartir y la flota con sus reglas.", go: ["1.3"]},
    {k: "ventana", t: "Ventana horaria", d: "Cada ventana horaria es una zona (por códigos postales) con su franja de horario y una ruta base asignada a un conductor.", r: ["Muestra cuántas visitas fijas tiene y cuántas visitas del día se van a insertar en ella.", "Las ventanas pueden superponerse. Para las visitas que caen en la zona compartida se elige a qué ventana van, o se deja que lo resuelva la optimización.", "Al tocar una ventana se resalta su zona en el mapa."]},
    {k: "fijas", t: "Visitas fijas", d: "Son las visitas que la ruta base hace siempre, en un lugar y a una hora fijos. Se marcan con un candado y no se mueven al optimizar.", r: ["Muestra la dirección, la frecuencia (diaria, lunes a viernes, etc.) y la hora.", "Se puede evitar la ruta base del día entera, con el interruptor, o solo algunas visitas fijas, desmarcándolas. Las que se omiten quedan tachadas."]},
    {k: "resumen", t: "Resumen", d: "Cuántas visitas se van a planificar, cuántas son fijas y cuántas rutas base se usan."},
    {k: "savia", t: "Sugerir desbordar a Savia", d: "Si está marcado, al optimizar se proponen para Savia las visitas que la flota propia no puede cubrir, para que Savia las haga con su flota. Antes de optimizar se ve cuántas visitas quedan sin capacidad.", r: ["Como al replanificar, solo se pueden desbordar retiros o entregas sin retiro."], go: ["2.7"]},
    {k: "optimizar", t: "Optimizar", d: "Arma las rutas: inserta cada visita del día en la ruta base de su zona, respetando las visitas fijas. Las que quedan fuera de zona van a las rutas libres.", go: ["1.4"]},
    {k: "filtros", t: "Filtros del mapa", d: "Muestra en el mapa todas las visitas o solo retiros, entregas, replanificadas o prioritarias. También prende o apaga las zonas de las ventanas."},
    {k: "zonas", t: "Zonas de las ventanas", d: "Cada ventana horaria se dibuja como un área punteada con su nombre y franja, y así se ve qué visitas caen en cada zona. Su ruta base se marca con una línea y las visitas fijas quedan como cuadrados con candado y su hora."},
    {k: "replan", t: "Visitas replanificadas", d: "Las visitas que fallaron antes y se vuelven a planificar aparecen en fucsia, con una flecha circular. El relleno indica si es retiro o entrega, igual que las demás.", go: ["2.4"]},
    {k: "leyenda", t: "Referencias", d: "Explica los símbolos del mapa: depósito, visita fija, zona de ventana, retiro, entrega y replanificada.", r: ["Retiro: círculo violeta lleno. Entrega: círculo blanco con borde violeta."]}
   ]
  },
  "1.3": {
   code: "1.3", title: "Planificar · Visitas", file: "mockups/planificar-visitas.html", w: 1440, h: 900,
   goal: "Lista de visitas para elegir cuáles entran en la planificación del día.",
   f: [
    {k: "buscar", t: "Buscar y elegir", d: "Alterna entre las visitas sin asignar y las ya asignadas, y busca por cliente, dirección o tracking."},
    {k: "crear", t: "Importar o crear visitas", d: "Carga visitas desde un Excel o crea una nueva a mano."},
    {k: "seleccion", t: "Selección y filtros", d: "Marca o desmarca todas las visitas a la vez y filtra la lista. Solo las visitas marcadas entran en la planificación."},
    {k: "visita", t: "Datos de cada visita", d: "Cliente, dirección y contacto, si es retiro o entrega, la ventana pedida, el peso y la ventana horaria a la que pertenece.", r: ["Si la visita cae en dos ventanas que se superponen, se ven las dos. Se puede elegir una a mano, como en esta visita, o dejar que decida la optimización."]},
    {k: "replan", t: "Visita replanificada", d: "Muestra en fucsia que la visita falló antes, en qué intento va, qué día falló y por qué.", go: ["2.4"]}
   ]
  },
  "1.4": {
   code: "1.4", title: "Rutas", file: "mockups/rutas.html", w: 1440, h: 1250,
   goal: "Resultado de la optimización: la ruta de cada conductor con el orden de las paradas y la hora estimada de llegada.",
   f: [
    {k: "vistas", t: "Mapa, cronograma o tabla", d: "Cambia la forma de ver las rutas: sobre el mapa, en una línea de tiempo o como tabla."},
    {k: "exportar", t: "Exportar", d: "Descarga las rutas para compartirlas o imprimirlas."},
    {k: "enviar", t: "Enviar a conductores", d: "Manda a cada conductor su ruta a la aplicación del celular y pasa el día a monitoreo.", go: ["1.5"]},
    {k: "resumen", t: "Resumen", d: "Total de rutas, visitas y kilómetros a recorrer."},
    {k: "ruta", t: "Ruta de cada conductor", d: "Conductor y vehículo, cantidad de visitas, kilómetros, duración y horario, con un gráfico de la carga a lo largo de la ruta.", r: ["La carga baja con cada entrega y sube con cada retiro. Se marca el punto más cargado frente a la capacidad del vehículo.", "Al tocar una ruta se resalta en el mapa y se despliegan sus paradas."]},
    {k: "paradas", t: "Orden de las paradas", d: "Cada parada con su número, cliente, dirección, hora estimada y ventana pedida. Se pueden arrastrar para cambiar el orden dentro de la ruta.", r: ["La etiqueta indica si es retiro o entrega.", "El sistema controla que una entrega no se haga antes de su retiro, tanto si van en el mismo viaje como en viajes distintos."]},
    {k: "fija", t: "Visita fija", d: "Las visitas que vienen de la ruta base se ven con un candado, en un cuadrado, y con la etiqueta FIJA en lugar de la ventana. No se pueden mover.", go: ["1.2"]},
    {k: "lugar", t: "Lugar conocido y varias visitas", d: "Cuando la dirección coincide con una dirección conocida, la parada lleva una estrella y muestra el nombre del lugar.", r: ["Las visitas que comparten dirección se juntan en una sola parada. Se ven todas en la misma parada, cada una con su tipo y su tracking."], go: ["2.3"]},
    {k: "referencias", t: "Referencias del mapa", d: "Explica los símbolos de las paradas: retiro, entrega, lugar conocido y visita fija."},
    {k: "colores", t: "Color de cada ruta", d: "Cada ruta tiene un color propio en el mapa y en las listas, con el nombre de su conductor."}
   ]
  },
  "1.5": {
   code: "1.5", title: "Monitoreo", file: "mockups/monitoreo.html", w: 1440, h: 900,
   goal: "Sigue en vivo a los camiones durante el día y muestra las visitas que entraron después de la salida.",
   f: [
    {k: "filtro", t: "Elegir ruta", d: "Muestra todas las rutas o enfoca una sola."},
    {k: "vivo", t: "Actualización en vivo", d: "Indica cuándo se actualizaron por última vez las posiciones de los camiones."},
    {k: "referencias", t: "Referencias y visitas del día", d: "Explica los símbolos del mapa. El interruptor muestra u oculta las visitas pedidas hoy que todavía no tienen ruta.", r: ["En las visitas completadas o fallidas, el ícono de retiro o entrega reemplaza al tilde o la cruz."]},
    {k: "nuevas", t: "Visitas pedidas hoy", d: "Las visitas que entraron después de la salida aparecen con un borde rojo que late, para asignarlas a una ruta en curso."},
    {k: "vehiculo", t: "Ficha del vehículo", d: "Conductor, vehículo, próxima parada con su hora estimada, velocidad, kilómetros recorridos y batería del celular. Permite escribirle al conductor."},
    {k: "avance", t: "Avance del día", d: "Porcentaje del día completado, con el detalle de completadas, en camino, fallidas y pendientes."},
    {k: "pedidas", t: "Pedidas hoy, sin asignar", d: "Lista de las visitas que llegaron después de la salida. Para cada una sugiere la ruta con menor desvío y cuántos minutos le agrega.", r: ["Esta función requiere muchas pruebas antes de usarse en la operación diaria."]},
    {k: "rutas", t: "Rutas en curso", d: "Avance de cada ruta, si va en hora o con retraso. Al tocar una se enfoca en el mapa."}
   ]
  },
  "2.1": {
   code: "2.1", title: "Visitas", file: "mockups/visitas.html", w: 1440, h: 900,
   goal: "Lista de todas las visitas del día con su estado, ruta y hora estimada.",
   f: [
    {k: "crear", t: "Importar o crear", d: "Carga visitas desde un Excel o crea una nueva a mano."},
    {k: "estados", t: "Visitas por estado", d: "Separa las visitas en programadas, en camino, completadas, fallidas y sin asignar, con la cantidad de cada una."},
    {k: "filtros", t: "Buscar y filtrar", d: "Busca por tracking, cliente, dirección o teléfono y filtra por fecha, tipo y ruta. Permite elegir columnas y descargar la lista."},
    {k: "lista", t: "Datos de cada visita", d: "Tracking, retiro o entrega, cliente, dirección, ventana pedida, ruta y número de parada, hora estimada y estado.", r: ["La tabla es continua: al acercarse al final se cargan solas las siguientes filas."]},
    {k: "detalle", t: "Abrir una visita", d: "Al tocar el tracking se abre el detalle completo de la visita.", go: ["2.2"]},
    {k: "masivas", t: "Acciones sobre varias", d: "Con varias visitas marcadas se pueden desasignar de su ruta, reprogramar o imprimir etiquetas.", r: ["Una visita no se pasa directamente de una ruta a otra: se desasigna y queda disponible para volver a asignarla."]},
   ]
  },
  "2.2": {
   code: "2.2", title: "Detalle de visita", file: "mockups/visita-detalle.html", w: 1440,
   goal: "Toda la información de una visita: dónde está, cuándo llega y qué pasó con ella.",
   f: [
    {k: "acciones", t: "Seguimiento, reprogramar y editar", d: "Copia el link de seguimiento para mandarle al cliente, cambia la fecha de la visita o edita sus datos."},
    {k: "trayecto", t: "Retiro y entrega", d: "Tracking de la visita y sus dos partes, el retiro y la entrega, con los mismos íconos que en el mapa. Para cada una se ve si ya está asignada a un recorrido, si ese recorrido está en marcha y si la visita ya se hizo y con qué resultado.", r: ["El retiro y la entrega pueden ir en recorridos distintos.", "Si el retiro falla, la entrega se cancela automáticamente."]},
    {k: "eta", t: "Horas estimadas de llegada", d: "Una para el retiro y otra para la entrega, cada una con su ventana pedida y si se cumple. Cuando ya se hizo, muestra la hora real."},
    {k: "estado", t: "Estado de la visita", d: "Línea de tiempo con cada paso, desde que se creó la visita hasta que se completa."},
    {k: "paquete", t: "Paquete", d: "Bultos, peso, medidas, monto a cobrar y la nota para el conductor."},
    {k: "conductor", t: "Mapa y conductor", d: "Dónde está el camión, quién lo maneja y en qué parada de su ruta está esta visita. Con Quitar del recorrido la visita sale de la ruta y queda sin asignar."},
    {k: "destinatario", t: "Destinatario", d: "Nombre y teléfono de quien recibe, con acceso directo para escribirle por WhatsApp, y los avisos que ya se le mandaron.", r: ["El mensaje de WhatsApp le pide reconfirmar o cancelar la visita. Debajo del ícono se ve lo que respondió: reconfirmó o canceló."]},
    {k: "prueba", t: "Prueba de entrega", d: "Lo que el conductor tiene que registrar en la aplicación al entregar: foto, firma y, si se pide, nombre y documento o una palabra clave.", r: ["La palabra clave le llega al destinatario por WhatsApp y se la dice al conductor al recibir."]},
    {k: "historial", t: "Actualizaciones", d: "Historial de lo que pasó con la visita, con fecha y hora."}
   ]
  },
  "2.3": {
   code: "2.3", title: "Direcciones conocidas", file: "mockups/direcciones.html", w: 1440, h: 900,
   goal: "Guarda los lugares a los que se va seguido, con su punto exacto, horario, tiempo de parada e instrucciones para el conductor.",
   f: [
    {k: "crear", t: "Importar o crear", d: "Carga direcciones desde un archivo o agrega una nueva a mano."},
    {k: "buscar", t: "Buscar y filtrar", d: "Busca por nombre, cliente o dirección y filtra las que tienen visitas hoy, las de rutas base o las que hay que revisar.", r: ["Cuando la dirección de una visita coincide con una dirección conocida, la visita se marca con una estrella y usa sus datos."]},
    {k: "lista", t: "Lista de direcciones", d: "Cada dirección con su ventana horaria y el tiempo previsto de parada. Las visitas se ven al abrir la ficha.", r: ["Una dirección puede estar en más de una ventana horaria; en ese caso se ven todas.", "Las que pertenecen a una ruta base llevan un candado."]},
    {k: "referencias", t: "Mapa", d: "Ubica cada dirección con una estrella. La seleccionada se resalta en negro con su nombre."},
    {k: "ficha", t: "Ficha de la dirección", d: "Nombre, tipo de lugar, zona y si pertenece a una ruta base, con las visitas de los últimos 30 días, el porcentaje de éxito y la última visita."},
    {k: "parada", t: "Tiempo previsto de parada", d: "Minutos que lleva atender este lugar. Al planificar se usa este tiempo en lugar del tiempo por defecto."},
    {k: "horario", t: "Horario y contacto", d: "Días y horas de atención del lugar, y la persona de contacto con su teléfono."},
    {k: "instrucciones", t: "Instrucciones para el conductor", d: "Cómo entrar, dónde estacionar o a quién pedir. El conductor las ve en la aplicación al llegar."},
    {k: "hoy", t: "Visitas de hoy", d: "Las visitas de hoy a este lugar, con su ruta y hora estimada."},
    {k: "acciones", t: "Editar y ajustar el punto", d: "Edita los datos, corrige el punto exacto en el mapa o abre la ruta base o las visitas del lugar.", go: ["1.2"]}
   ]
  },
  "2.4": {
   code: "2.4", title: "Visitas fallidas", file: "mockups/fallidas.html", w: 1440,
   goal: "Junta las visitas que no se pudieron completar para volver a planificarlas.",
   f: [
    {k: "kpis", t: "Resumen de fallos", d: "Fallidas de hoy, cuántas faltan replanificar, cuántas ya se replanificaron para hoy y el porcentaje de fallo de los últimos 7 días."},
    {k: "pestanas", t: "Por replanificar, replanificadas y devueltas", d: "Separa las visitas que hay que resolver, las que ya tienen nueva fecha y las que se devolvieron al remitente."},
    {k: "filtros", t: "Buscar y filtrar", d: "Busca por tracking, cliente o dirección y filtra por motivo o conductor."},
    {k: "fallo", t: "Datos de cada fallo", d: "Cuándo falló, con qué conductor y ruta, el motivo, la nota del conductor, si hay foto y en qué intento va.", r: ["Los puntos muestran los intentos usados sobre el máximo permitido."]},
    {k: "replanificar", t: "Replanificar", d: "Abre el panel para darle una nueva fecha y ventana a la visita. También se pueden marcar varias y replanificarlas juntas.", go: ["2.5"]},
    {k: "motivos", t: "Motivos de los últimos 7 días", d: "Cantidad de fallos por motivo, para ver qué es lo que más falla."},
    {k: "reglas", t: "Reglas de reintento", d: "Máximo de intentos antes de devolver al remitente, aviso automático al cliente y prioridad desde el segundo intento."}
   ]
  },
  "2.5": {
   code: "2.5", title: "Replanificar visita", file: "mockups/fallidas-replan.html", w: 1440, h: 1150,
   goal: "Le da una nueva fecha a una visita fallida y la devuelve a la planificación.",
   f: [
    {k: "fallo", t: "Qué pasó", d: "Motivo del fallo, fecha y hora, conductor, número de intento, la nota del conductor y la foto."},
    {k: "mapa", t: "Ubicación", d: "Muestra en el mapa dónde está la visita."},
    {k: "fecha", t: "Nueva fecha", d: "Elige el día en que se vuelve a intentar: hoy, mañana o los próximos días hábiles."},
    {k: "ventana", t: "Ventana horaria", d: "Elige la franja horaria del nuevo intento, o cualquier hora."},
    {k: "asignacion", t: "Agregar a la planificación o desbordar a Savia", d: "La visita vuelve a Planificar sin asignar, marcada como replanificada, y se inserta en la ruta base de su zona al optimizar.", r: ["Si la nueva fecha es hoy, también se puede insertar directamente en una ruta en curso; se muestra cuántos minutos le agrega.", "También se puede desbordar a Savia para que la haga con su flota. Esta opción está disponible solo si la visita es un retiro o una entrega sin retiro."], go: ["1.3", "2.7"]},
    {k: "direccion", t: "Dirección", d: "Permite corregir la dirección antes del nuevo intento, por ejemplo cuando el conductor reportó que estaba mal."},
    {k: "aviso", t: "Prioridad y aviso al cliente", d: "Marca la visita como prioritaria y le avisa al cliente por WhatsApp la nueva fecha y franja. Se muestra el mensaje antes de mandarlo."},
    {k: "confirmar", t: "Confirmar", d: "Guarda la nueva fecha. La visita pasa a la pestaña de replanificadas."}
   ]
  },
  "2.6": {
   code: "2.6", title: "Extravíos", file: "mockups/extravios.html", w: 1440,
   goal: "Sigue los bultos que se perdieron en algún punto del recorrido hasta encontrarlos o cerrar el caso.",
   f: [
    {k: "vista", t: "Abiertos y cerrados", d: "Separa los extravíos que siguen en búsqueda o reclamo de los que ya se resolvieron."},
    {k: "reportar", t: "Reportar extravío", d: "Abre un caso nuevo cuando falta un bulto."},
    {k: "kpis", t: "Resumen", d: "Casos abiertos, valor declarado en riesgo, tiempo medio de resolución y porcentaje de bultos extraviados en 30 días."},
    {k: "bulto", t: "Datos de cada extravío", d: "Visita, cliente, último escaneo conocido, días abierto, valor y bultos faltantes, estado y responsable."},
    {k: "escaneo", t: "Último escaneo", d: "Dónde, cuándo y quién registró el bulto por última vez. Es el punto de partida de la búsqueda."},
    {k: "traza", t: "Trazabilidad", d: "Todos los pasos del bulto, desde que se creó la visita hasta el paso donde dejó de escanearse."},
    {k: "pasos", t: "Pasos de búsqueda", d: "Lista de cosas a revisar: depósito, conductor, vehículo y destinatario. Se marcan a medida que se hacen."},
    {k: "acciones", t: "Resolver el caso", d: "Marca el bulto como encontrado para reenviarlo, avisa al cliente o abre el reclamo."}
   ]
  },
  "2.7": {
   code: "2.7", title: "Desborde a Savia", file: "mockups/desborde.html", w: 1440,
   goal: "Muestra el estado de los envíos que se delegaron a Savia porque la flota propia no los podía cubrir.",
   f: [
    {k: "periodo", t: "Período", d: "Muestra los envíos de hoy, de los últimos 7 días o de los últimos 30."},
    {k: "aviso", t: "Gestión en Savia", d: "La solicitud y la gestión de estos envíos se hacen en Savia. Acá se ve el estado de cada uno, actualizado por Savia."},
    {k: "kpis", t: "Resumen", d: "Envíos en curso, entregados y fallidos, y el costo del período."},
    {k: "pestanas", t: "Por estado", d: "Separa todos los envíos, los que están en curso, los entregados y los fallidos."},
    {k: "envio", t: "Datos de cada envío", d: "Tracking de la visita y código de seguimiento de Savia, cliente, por qué se desbordó, cuándo se pidió, el estado en Savia, la hora estimada o de entrega y el costo.", r: ["La barra muestra el avance: solicitado, aceptado, retirado, en reparto y entregado."]},
    {k: "detalle", t: "Ficha del envío", d: "Al tocar un envío se ve su código de Savia, el cliente, la ubicación en el mapa, el motivo, el servicio, la carga y el costo."},
    {k: "estado", t: "Estado en Savia", d: "Cada paso del envío en Savia con fecha y hora, incluido el conductor de Savia que lo lleva."},
    {k: "enlaces", t: "Ver en Savia", d: "Abre el envío en Savia o copia el link de seguimiento para mandarle al cliente."}
   ]
  },
  "3.1": {
   code: "3.1", title: "Flota", file: "mockups/flota.html", w: 1440,
   goal: "Vehículos, conductores y depósitos disponibles para armar las rutas.",
   f: [
    {k: "pestanas", t: "Vehículos, conductores y depósitos", d: "Cambia entre la lista de vehículos, la de conductores y la de depósitos.", r: ["Conductores: estado de la aplicación, vehículo y ruta de hoy, libreta, visitas y éxito de los últimos 30 días, y calificación.", "Depósitos: dirección, horario de carga, vehículos asignados, responsable y muelles ocupados en este momento."]},
    {k: "agregar", t: "Agregar", d: "Da de alta un vehículo, un conductor o un depósito, según la pestaña abierta."},
    {k: "kpis", t: "Resumen", d: "Vehículos en ruta y envíos desbordados a Savia en los últimos 7 días."},
    {k: "vehiculo", t: "Ficha del vehículo", d: "Matrícula, modelo, capacidad, volumen y turno; odómetro, próximo service, vencimiento del seguro y consumo; la carga de hoy y quién lo maneja.", r: ["Los vencimientos cercanos se marcan en naranja."]},
    {k: "taller", t: "Vehículo no disponible", d: "Un vehículo que no está disponible se marca así y no se usa al planificar."},
    {k: "savia", t: "Flota Savia", d: "Muestra cuántos envíos se delegaron a Savia hoy, cuántos siguen en curso y cuántos en la semana.", go: ["2.7"]}
   ]
  },
  "3.2": {
   code: "3.2", title: "Reportes", file: "mockups/reportes.html", w: 1440,
   goal: "Indicadores del período para ver cómo viene la operación y dónde mejorar.",
   f: [
    {k: "periodo", t: "Período y rutas", d: "Elige el período (hoy, 7 días, 30 días o fechas a elección) y si se ven todas las rutas o una."},
    {k: "exportar", t: "Exportar", d: "Descarga los reportes del período."},
    {k: "kpis", t: "Indicadores", d: "Visitas, éxito, entregas a tiempo, kilómetros recorridos y desbordes a Savia del período."},
    {k: "dias", t: "Visitas por día", d: "Visitas completadas y fallidas de cada día. Al pasar el mouse se ve el detalle."},
    {k: "puntualidad", t: "Entregas a tiempo", d: "Porcentaje de visitas dentro de su ventana horaria, día por día, frente a la meta."},
    {k: "motivos", t: "Motivos de fallo", d: "Cuántas visitas fallaron por cada motivo.", go: ["2.4"]},
    {k: "ventanas", t: "Puntualidad por ventana", d: "Cumplimiento de cada ventana horaria, con sus visitas y visitas fijas por día."},
    {k: "savia", t: "Desborde a Savia", d: "Envíos delegados a Savia, su costo, su éxito y la evolución por semana.", go: ["2.7"]},
    {k: "conductores", t: "Desempeño por conductor", d: "Visitas, éxito, puntualidad, kilómetros por visita, tiempo promedio de servicio y fallidas de cada conductor."}
   ]
  },
  "3.3": {
   code: "3.3", title: "Configuración · Cuenta Savia", file: "mockups/configuracion.html", w: 1440,
   goal: "Muestra la cuenta de Savia conectada a la aplicación. Los envíos, estados y etiquetas se sincronizan automáticamente.",
   more: ["En el menú de la izquierda también están los datos de la empresa, los usuarios y sus permisos, las notificaciones y los valores por defecto de la planificación."],
   f: [
    {k: "secciones", t: "Secciones", d: "Agrupa la configuración en cuenta, operación e integraciones."},
    {k: "cuenta", t: "Cuenta conectada", d: "Cuenta de Savia vinculada, quién la conectó y desde cuándo, y la última sincronización. La sincronización es automática; también se puede forzar en el momento o abrir Savia."}
   ]
  }
 }
};
