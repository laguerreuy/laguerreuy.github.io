window.TOUR = {
 "id": "servicios-comunes",
 "title": "Servicios comunes",
 "subtitle": "Recorrido guiado de funciones",
 "version": "Revisión 3 · 30/11/2026",
 "groups": [
  {
   "name": "Acceso",
   "screens": [
    "1.1"
   ]
  },
  {
   "name": "Familias",
   "screens": [
    "1.2",
    "1.3",
    "1.6",
    "1.4"
   ]
  },
  {
   "name": "Administración",
   "screens": [
    "1.5"
   ]
  }
 ],
 "screens": {
  "1.1": {
   "code": "1.1",
   "title": "Inicio de sesión",
   "file": "mockups/1.1.html",
   "w": 600,
   "goal": "Entrar a todos los sistemas de la clínica con un solo usuario.",
   "f": [
    {
     "k": "unico",
     "t": "Un solo usuario para todo",
     "d": "El mismo usuario y contraseña sirven para urgencias, mensajería, clínica e inventario."
    },
    {
     "k": "usuario",
     "t": "Usuario",
     "d": "Cada usuario puede usar una dirección personal o de la empresa para identificarse."
    },
    {
     "k": "olvide",
     "t": "Recuperar contraseña",
     "d": "Si alguien se olvida la contraseña, la recupera desde acá."
    }
   ]
  },
  "1.2": {
   "code": "1.2",
   "title": "Directorio",
   "file": "mockups/1.2.html",
   "w": 1440,
   "goal": "Buscar y administrar las familias de la clínica. Es el mismo directorio para todos los sistemas.",
   "f": [
    {
     "k": "menu",
     "t": "Menú de secciones",
     "d": "Directorio, Contactos de Google y Usuarios y permisos, cada una con su ícono. Cada usuario ve solo las secciones para las que tiene permiso."
    },
    {
     "k": "google",
     "t": "Contactos de Google pendientes",
     "d": "Acceso a los contactos que están en Google y todavía no en el sistema, con la cantidad pendiente.",
     "go": [
      "1.4"
     ]
    },
    {
     "k": "nueva",
     "t": "Nueva familia",
     "d": "Abre una ficha de familia vacía para cargarla.",
     "go": [
      "1.3"
     ]
    },
    {
     "k": "buscar filtros filtro-derivante",
     "t": "Buscar y filtrar",
     "d": "Búsqueda por familia, mascota, número de ficha, teléfono, email o dirección. Filtros: con subscripción, con deuda, de baja, excluidos de mensajes automáticos, derivados, hospitalizados y por veterinaria derivante. Los filtros disponibles dependen de los componentes contratados."
    },
    {
     "k": "col-familia",
     "t": "Familia y contacto principal",
     "d": "Cada fila es una familia, con su contacto principal y teléfono. Al tocarla se abre la ficha de familia.",
     "go": [
      "1.3"
     ]
    },
    {
     "k": "col-mascotas ficha-clinica",
     "t": "Mascotas y acceso a su ficha clínica",
     "d": "Las mascotas de la familia con su número de ficha; las fallecidas se marcan como tales. Al tocar el nombre de una mascota se abre su ficha clínica directamente."
    },
    {
     "k": "col-derivantes",
     "t": "Veterinarias derivantes",
     "d": "Las veterinarias que derivaron a alguna mascota de la familia, más las que se cargaron a mano en la familia. Puede haber más de una."
    },
    {
     "k": "col-alertas",
     "t": "Alertas",
     "d": "Avisos rápidos sobre la familia: pago atrasado, deuda, mascota hospitalizada, persona en dos familias, de baja o excluida de automáticos."
    }
   ]
  },
  "1.3": {
   "code": "1.3",
   "title": "Ficha de familia",
   "file": "mockups/1.3.html",
   "w": 1440,
   "goal": "Ver y editar todos los datos de una familia. Junta en una sola ficha lo que carga cada sistema.",
   "more": [
    "En el celular, los comentarios internos se ven como la misma barra oculta, debajo del encabezado."
   ],
   "f": [
    {
     "k": "encabezado",
     "t": "Familia y contacto principal",
     "d": "Nombre de la familia y su contacto principal, con acceso de vuelta al directorio."
    },
    {
     "k": "acciones unificar-familia",
     "t": "Acciones",
     "d": "Editar familia, unificar con otra familia duplicada, programar un seguimiento y crear una visita de urgencia.",
     "r": [
      "Programar seguimiento y Nueva visita de urgencia aparecen según los módulos contratados."
     ],
     "go": [
      "1.6"
     ]
    },
    {
     "k": "comentarios-ocultos comentarios-abiertos",
     "t": "Comentarios internos",
     "d": "Notas de uso interno sobre la familia. Están ocultas por defecto, por si el cliente está mirando la pantalla: solo se ve una barra con la cantidad. Al tocar «Mostrar» se ven con su autor y fecha y se pueden agregar o editar; se vuelven a ocultar con «Ocultar» o al salir de la ficha.",
     "r": [
      "El mismo indicador aparece en el panel de familia de las conversaciones de WhatsApp.",
      "Solo los ven y editan los usuarios con permiso sobre «Comentarios internos».",
      "Nunca salen en mensajes, informes ni exportaciones."
     ]
    },
    {
     "k": "saldo",
     "t": "Mantiene deuda",
     "d": "Si la familia tiene deuda, se avisa arriba de todo con un cartel simple."
    },
    {
     "k": "mascotas",
     "t": "Mascotas",
     "d": "Cada mascota con especie, raza, sexo, edad, peso, antecedentes, próximo turno y si está hospitalizada."
    },
    {
     "k": "numero-ficha",
     "t": "Número de ficha",
     "d": "Número opcional que se carga a mano, solo con números.",
     "r": [
      "No se puede repetir en la clínica: si se repite, avisa qué mascota ya lo tiene."
     ]
    },
    {
     "k": "ficha-clinica unificar-mascota",
     "t": "Ficha clínica y unificar mascota",
     "d": "Abre la historia clínica de la mascota, o la une con un duplicado para que la historia quede en una sola.",
     "go": [
      "1.6"
     ]
    },
    {
     "k": "activa-fallecida",
     "t": "Activa / Fallecida",
     "d": "Estado de la mascota. Activa viene marcada por defecto.",
     "r": [
      "Marcar una mascota como fallecida pide confirmación y cancela sus envíos automáticos pendientes."
     ]
    },
    {
     "k": "derivada",
     "t": "Derivada de otra veterinaria",
     "d": "Si la mascota llegó derivada, se muestra de qué veterinaria."
    },
    {
     "k": "integrantes",
     "t": "Integrantes",
     "d": "Nombre, teléfono y email de cada integrante, con el contacto principal marcado.",
     "r": [
      "Por integrante se puede excluir de los mensajes automáticos."
     ]
    },
    {
     "k": "chat",
     "t": "Ir al chat",
     "d": "Botón en cada integrante que abre directamente su conversación de WhatsApp."
    },
    {
     "k": "newsletter",
     "t": "Recibe newsletter",
     "d": "Casilla por integrante. Viene marcada si tiene email."
    },
    {
     "k": "otra-familia",
     "t": "Integrante en dos familias",
     "d": "Si una persona pertenece también a otra familia, se avisa con un enlace a esa familia."
    },
    {
     "k": "derivantes",
     "t": "Veterinarias derivantes",
     "d": "Las veterinarias que derivaron a la familia. Se suman las de cada mascota y las que se agregan a mano en la familia.",
     "r": [
      "Las de la familia se agregan desde el listado de veterinarias asociadas y se pueden quitar; las de una mascota se quitan desde la mascota."
     ]
    },
    {
     "k": "direcciones",
     "t": "Direcciones",
     "d": "Varias direcciones por familia, con una principal y notas para llegar."
    },
    {
     "k": "urgencias",
     "t": "Visitas de urgencia",
     "d": "Historial de visitas a domicilio, con su estado de cobro. Aparece solo si se contrata el módulo de urgencias."
    },
    {
     "k": "programados",
     "t": "Mensajes programados",
     "d": "Recordatorios de agenda y de pago, seguimientos y demás envíos pendientes de la familia."
    },
    {
     "k": "baja",
     "t": "Familia de baja",
     "d": "Marca la familia como de baja.",
     "r": [
      "Pide confirmación mostrando cuántos envíos automáticos se cancelan."
     ]
    },
    {
     "k": "google",
     "t": "Sincronización con Google Contacts",
     "d": "Muestra cuándo se sincronizó la familia con los contactos de Google de la clínica."
    }
   ]
  },
  "1.6": {
   "code": "1.6",
   "title": "Unificar duplicados",
   "file": "mockups/1.6.html",
   "w": 1060,
   "goal": "Unir dos familias o dos mascotas que quedaron duplicadas, para que la historia clínica quede en una sola.",
   "more": [
    "Se abre desde la ficha de familia y desde la ficha clínica de la mascota.",
    "Requiere el permiso «Unificar duplicados»."
   ],
   "f": [
    {
     "k": "tipo",
     "t": "Familias o mascotas",
     "d": "Se elige qué se va a unificar."
    },
    {
     "k": "principal duplicada",
     "t": "Ficha principal y duplicada",
     "d": "Se elige la ficha que se queda (por nombre, número de ficha o teléfono) y la que se une a ella y desaparece."
    },
    {
     "k": "comparacion",
     "t": "Elegir qué dato se conserva",
     "d": "Una fila por campo con los dos valores. Por defecto queda el de la principal; si está vacío, el de la duplicada."
    },
    {
     "k": "queda",
     "t": "Cómo queda, editable",
     "d": "Tercera columna con el valor final de cada campo. Se completa con el valor elegido y se puede modificar ahí mismo, por ejemplo para juntar dos alertas en una."
    },
    {
     "k": "historia",
     "t": "Historia clínica unificada",
     "d": "Todas las entradas de las dos mascotas quedan en una sola línea de tiempo, ordenadas por fecha.",
     "r": [
      "Cada entrada que viene de la duplicada queda marcada «Unificada desde…» con la fecha."
     ]
    },
    {
     "k": "registro",
     "t": "Registro",
     "d": "La unificación queda registrada con usuario y hora, incluidos los valores reemplazados."
    }
   ]
  },
  "1.4": {
   "code": "1.4",
   "title": "Contactos de Google pendientes",
   "file": "mockups/1.4.html",
   "w": 1240,
   "goal": "Resolver los contactos que están en Google y todavía no en el sistema.",
   "f": [
    {
     "k": "explicacion",
     "t": "El sistema manda",
     "d": "El sistema sobreescribe los contactos de Google. Cada persona queda como un contacto separado, con los datos de toda su familia. En los teléfonos vinculados a esta cuenta de Google, los contactos aparecen en la libreta de contactos."
    },
    {
     "k": "pestanas",
     "t": "Pendientes / No clientes",
     "d": "Separa los que falta resolver de los que se marcaron como no clientes, que se pueden revertir."
    },
    {
     "k": "col-nombre col-detectado",
     "t": "Contacto en Google",
     "d": "Nombre y teléfono tal como están en Google, y cuándo apareció el contacto."
    },
    {
     "k": "opciones",
     "t": "Resolver el contacto",
     "d": "Tres opciones: asignarlo a una familia que ya existe, crear una familia nueva a partir del contacto o marcarlo NO CLIENTE (proveedores, conocidos y demás), que deja de aparecer como pendiente.",
     "go": [
      "1.3"
     ]
    }
   ]
  },
  "1.5": {
   "code": "1.5",
   "title": "Usuarios y permisos",
   "file": "mockups/1.5.html",
   "w": 1474,
   "goal": "Administrar quién usa los sistemas y qué puede ver y hacer cada uno.",
   "more": [
    "Cada acción de cada usuario queda registrada con usuario y hora.",
    "Quien tiene permiso de escribir en «Usuarios y permisos» no puede quitárselo a sí mismo si es el único que lo tiene."
   ],
   "f": [
    {
     "k": "lista",
     "t": "Lista de usuarios",
     "d": "Un único listado de usuarios para todos los módulos del sistema."
    },
    {
     "k": "nuevo",
     "t": "Nuevo usuario",
     "d": "Da de alta a una persona."
    },
    {
     "k": "col-ahora visto",
     "t": "Conectado ahora",
     "d": "Quién tiene la sesión abierta en este momento. Si no está conectado, muestra la última vez que se lo vio en línea."
    },
    {
     "k": "col-responde",
     "t": "Números en los que responde",
     "d": "En qué números de WhatsApp de la clínica puede contestar."
    },
    {
     "k": "datos",
     "t": "Nombre y usuario",
     "d": "Cada usuario puede usar una dirección personal o de la empresa para identificarse."
    },
    {
     "k": "medico",
     "t": "Aparece en la agenda como médico",
     "d": "Si está marcado, la persona tiene su columna en la agenda de la clínica."
    },
    {
     "k": "copiar",
     "t": "Copiar permisos de…",
     "d": "Para no marcar todo de nuevo: copia los permisos de otro usuario y después se ajustan."
    },
    {
     "k": "permisos regla-permisos",
     "t": "Permisos por sección",
     "d": "Una fila por sección, con dos casillas: Ver y Escribir. Así cada persona tiene exactamente el acceso que necesita. Escribir incluye ver. Si una persona no tiene «Ver» en una sección, esa sección no le aparece en el menú.",
     "r": [
      "Algunas secciones tienen un solo permiso: Unificar duplicados y Estadísticas.",
      "Se muestran solo las secciones de los módulos contratados."
     ]
    },
    {
     "k": "numeros",
     "t": "Números de WhatsApp",
     "d": "En qué números puede responder. Para contestar una conversación hace falta escribir en «Bandeja y conversaciones» y tener ese número habilitado."
    }
   ]
  }
 }
};
