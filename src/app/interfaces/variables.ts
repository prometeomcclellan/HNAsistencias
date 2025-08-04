

export const versionAndroid = {
    versionNumero: '1',
    versionCodigo: '1.0.9',
    apiLevel: '33',
    apiVersion: '13',
    apiVersionMinima: '10',
    derechos: 'Derechos Reservados HELP & Porsalud'
}

export const versionIOS = {
    versionNumero: '1',
    versionCodigo: '1.0.9'
}

export const otpValidateResponse = {
  responseOK: "Codigo de activacion valido.",
  responseError: "El codigo de activacion no es valido."
};

export const appVersion = '1.0.9';
export const appId_Android = '933f4b23-d19f-4ba8-bbf9-8cf28812a668';
export const appId_iOS = '933f4b23-d19f-4ba8-bbf9-8cf28812a668';
export const appId = '933f4b23-d19f-4ba8-bbf9-8cf28812a668';
//'fd7b92e7-68f5-4395-9742-0a543b9e8382';

// da94f896-3936-4550-87d3-6021e755623c viejita en android
//export const appId_Android = '27176f71-c2e2-4702-b8a1-ac43939a930d';
//export const appId_iOS = 'fee7be5f-add2-4d78-ad8b-b4dd48dae89e';

/*
function makeLicense(length:any) {
    var result = "";
    var characters = '0123456789';
    for (var i = 0; i < length; i++) {
      result += characters[Math.floor(Math.random() * characters.length)];
    }
    if (result) {
      
    }
    result = result.match(/\d{1,4}/g).join("-");
    return result;
  }
  */

export const licenseCode = 'HELPS-12345678'; //+makeLicense(16);

export const initMessage = 'Hola, necesitas ayuda con la atención ';
export const supportIcon = "../../assets/img/asistencia.sv";

export const responses = [
  {text:'Por supuesto, puedes explicarme un poco más por favor? Cuál es la situación?'},
  {text:'Por supuesto, si me explicas un poco más, puedo brindarte algo que ayude a solucionar tu situación.'},
  {text:'Absolutamente sí, dame algunos detalles y un poco de tiempo para traerte una buena solución.'},
]

export const personaTipos = [
  'Acompañante',
  'Testigo',
  'Lesionado',
  'Tercero'
]

export const estadosAgente = [
  '#10069f',
  'gray',
  'orange',
  'red',
  'red'
]

export const seguimientosEstados = [
  {id:33, color:'yellow', estado:'Creacion', LbTipoSeguimiento: "CREACIÓN DEL SERVICIO"},
  {id:30, color:'green', estado:'Arribo o salida', LbTipoSeguimiento: "ARRIBO DEL PROVEEDOR"},
  {id:24, color:'gray', estado:'Contacto', LbTipoSeguimiento: "PROVEEDOR CONFIRMA CONTACTO"}
]

export const colorEstadosAtenciones = [
  {id:1, estado: 'EN SOLICITUD', color:'yellow'},
  {id:2, estado: 'ABIERTA', color:'green'},
  {id:3, estado: 'CANCELADA POR CLIENTE', color:'red'},
  {id:4, estado: 'CANCELADA POR PROVEEDOR', color:'red'},
  {id:5, estado: 'CANCELADA POR CENTRAL', color:'red'},
  {id:6, estado: 'ASIGNADA/ABIERTA', color:'green'},
  {id:7, estado: 'CERRADO', color:'red'},
  {id:8, estado: 'ANULADA', color:'orange'},
  {id:9, estado: 'CANCELACION POSTERIOR', color:null},
  {id:10, estado: 'PENDIENTE DE ACEPTACION DEL PROVEEDOR', color:null},
  {id:11, estado: 'PROVEEDOR FINALIZO ATENCION POR APP', color:null},
]

export const modalTransicionData = [
  {titulo: 'Marcar lugar de destino?', icono: '../../assets/img/marcadores.svg', accion: 'Marcar', contenido: 'Si la asistencia consta de ser remolcado por una grua y/o se va a finalizar el servicio en otra ubicación, tal como un taller, selecciona la segunda ubicación en el mapa para trazar la ruta.'},
  {titulo: 'Solicitud de Servicio', icono: '../../assets/img/formulario.svg', accion: 'Completar', contenido: 'Las solicitudes de servicio están sujetas a los términos de uso y privacidad del app. Puedes revisarlos en la sección de Términos y Condiciones.'},
  {titulo: 'Continuar', icono: '../../assets/img/marcadores.svg', accion: 'Continuar', contenido: 'Las solicitudes de servicio están sujetas a los términos de uso y privacidad del app. Puedes revisarlos en la sección de Términos y Condiciones.'},
  {titulo: 'Continuar', icono: '../../assets/img/formulario.svg', accion: 'Continuar', contenido: 'Tienes una solicitud en proceso. Las solicitudes de servicio están sujetas a los términos de uso y privacidad del app. Puedes revisarlos en la sección de Términos y Condiciones. Deseas continuar?'},
]

export const modalTransicionTitulos = [
  {
    tituloMarcarDestino: 'Marcar lugar de destino?',
    tituloFormulario: 'Solicitar Servicio',
    tituloContinuar: 'Continuar'
  }
]

export const modalTransicionContenido = [
  {
    contenMarcarDestino: 'Si la asistencia consta de ser remolcado por una grua y/o se va a finalizar el servicio en otra ubicación, tal como un taller, selecciona la segunda ubicación en el mapa para trazar la ruta.',
    contenFormulario: 'Las solicitudes de servicio están sujetas a los términos de uso y privacidad del app. Puedes revisarlos en la sección de Términos y Condiciones.',
    contenContinuar: 'Las solicitudes de servicio están sujetas a los términos de uso y privacidad del app. Puedes revisarlos en la sección de Términos y Condiciones.'
  }
]

export const modalTransicionIconos = [
  {
    iconoMarcarDestino: '../../assets/img/marcadores.svg',
    iconoFormulario: '../../assets/img/formulario.svg',
    iconoContinuar: '../../assets/img/marcadores.svg'
  }
]

export const modalTransicionAcciones = [
  {
    accionMarcarDestino: 'Marcar',
    accionFormulario: 'Completar',
    accionContinuar: 'Continuar'
  }
]

export const indexCategoriasDireccion = [
  3, 4, 5, 7, 8
]

export const categoriasServicioDestino = [
  4, 5, 6
]


export const emailpassResponse = 'Contraseña y correo actualizados con exito.';






