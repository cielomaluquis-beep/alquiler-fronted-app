/* ================================================
   DATA.JS - Datos de prueba (Mock Data)
   Sistema de Alquiler de Cuartos
   ================================================ */

const APP_DATA = {

  propietaria: {
    nombre: 'Carmen Torres',
    email:  'carmen.torres@gmail.com',
    telefono: '958 123 456',
    initials: 'CT',
  },

  cuartos: [
    { id:1, numero:'101', piso:1, tipo:'sin_bano',  precio:300, estado:'ocupado',      descripcion:'Cuarto amplio con ventana al jardín' },
    { id:2, numero:'102', piso:1, tipo:'con_bano',  precio:350, estado:'ocupado',      descripcion:'Cuarto con baño privado y ducha' },
    { id:3, numero:'103', piso:1, tipo:'sin_bano',  precio:300, estado:'disponible',   descripcion:'Cuarto sencillo con buena iluminación' },
    { id:4, numero:'104', piso:1, tipo:'con_bano',  precio:350, estado:'mantenimiento',descripcion:'En remodelación, pintura y piso' },
    { id:5, numero:'201', piso:2, tipo:'sin_bano',  precio:300, estado:'ocupado',      descripcion:'Cuarto con vista al jardín, piso 2' },
    { id:6, numero:'202', piso:2, tipo:'con_bano',  precio:350, estado:'ocupado',      descripcion:'Cuarto amplio con baño y ventana' },
    { id:7, numero:'203', piso:2, tipo:'con_bano',  precio:350, estado:'disponible',   descripcion:'Cuarto luminoso con balcón pequeño' },
    { id:8, numero:'204', piso:2, tipo:'sin_bano',  precio:300, estado:'ocupado',      descripcion:'Cuarto esquinero bien ventilado' },
  ],

  inquilinos: [
    {
      id:1, nombre:'Luis Mamani Quispe',   dni:'70123456', telefono:'987 654 321',
      email:'luis.mamani@gmail.com',       universidad:'UNSA', carrera:'Ing. de Sistemas',
      cuarto_id:1, fecha_ingreso:'2025-01-15',
      contacto_emergencia:'Rosa Quispe',   tel_emergencia:'976 543 210', estado:'activo',
    },
    {
      id:2, nombre:'María García López',   dni:'71234567', telefono:'976 543 210',
      email:'maria.garcia@gmail.com',      universidad:'UCSM', carrera:'Administración',
      cuarto_id:2, fecha_ingreso:'2025-02-01',
      contacto_emergencia:'Pedro García',  tel_emergencia:'965 432 109', estado:'activo',
    },
    {
      id:3, nombre:'Carlos Quispe Huanca', dni:'72345678', telefono:'965 432 109',
      email:'carlos.quispe@gmail.com',     universidad:'UNSA', carrera:'Medicina',
      cuarto_id:5, fecha_ingreso:'2025-01-10',
      contacto_emergencia:'Elena Huanca',  tel_emergencia:'954 321 098', estado:'activo',
    },
    {
      id:4, nombre:'Ana Flores Mendoza',   dni:'73456789', telefono:'954 321 098',
      email:'ana.flores@gmail.com',        universidad:'UCSP', carrera:'Psicología',
      cuarto_id:6, fecha_ingreso:'2025-01-20',
      contacto_emergencia:'Juan Flores',   tel_emergencia:'943 210 987', estado:'activo',
    },
    {
      id:5, nombre:'Pedro Cóndor Ticona',  dni:'74567890', telefono:'943 210 987',
      email:'pedro.condor@gmail.com',      universidad:'UNSA', carrera:'Derecho',
      cuarto_id:8, fecha_ingreso:'2025-03-01',
      contacto_emergencia:'Sofía Ticona',  tel_emergencia:'932 109 876', estado:'activo',
    },
  ],

  cobros: [
    // Abril 2025 (mes actual)
    { id:1,  inquilino_id:1, cuarto_id:1, mes:'2025-04', monto:300, estado:'pagado',   fecha_pago:'2025-04-03', metodo:'efectivo'      },
    { id:2,  inquilino_id:2, cuarto_id:2, mes:'2025-04', monto:350, estado:'pagado',   fecha_pago:'2025-04-05', metodo:'transferencia' },
    { id:3,  inquilino_id:3, cuarto_id:5, mes:'2025-04', monto:300, estado:'pendiente',fecha_pago:null,         metodo:null             },
    { id:4,  inquilino_id:4, cuarto_id:6, mes:'2025-04', monto:350, estado:'atrasado', fecha_pago:null,         metodo:null             },
    { id:5,  inquilino_id:5, cuarto_id:8, mes:'2025-04', monto:300, estado:'pendiente',fecha_pago:null,         metodo:null             },
    // Marzo 2025
    { id:6,  inquilino_id:1, cuarto_id:1, mes:'2025-03', monto:300, estado:'pagado',   fecha_pago:'2025-03-04', metodo:'efectivo'      },
    { id:7,  inquilino_id:2, cuarto_id:2, mes:'2025-03', monto:350, estado:'pagado',   fecha_pago:'2025-03-02', metodo:'transferencia' },
    { id:8,  inquilino_id:3, cuarto_id:5, mes:'2025-03', monto:300, estado:'pagado',   fecha_pago:'2025-03-07', metodo:'efectivo'      },
    { id:9,  inquilino_id:4, cuarto_id:6, mes:'2025-03', monto:350, estado:'pagado',   fecha_pago:'2025-03-03', metodo:'yape'          },
    { id:10, inquilino_id:5, cuarto_id:8, mes:'2025-03', monto:300, estado:'pagado',   fecha_pago:'2025-03-10', metodo:'efectivo'      },
    // Febrero 2025
    { id:11, inquilino_id:1, cuarto_id:1, mes:'2025-02', monto:300, estado:'pagado',   fecha_pago:'2025-02-03', metodo:'efectivo'      },
    { id:12, inquilino_id:2, cuarto_id:2, mes:'2025-02', monto:350, estado:'pagado',   fecha_pago:'2025-02-01', metodo:'transferencia' },
    { id:13, inquilino_id:3, cuarto_id:5, mes:'2025-02', monto:300, estado:'pagado',   fecha_pago:'2025-02-05', metodo:'efectivo'      },
    { id:14, inquilino_id:4, cuarto_id:6, mes:'2025-02', monto:350, estado:'pagado',   fecha_pago:'2025-02-04', metodo:'yape'          },
  ],

  llaves: [
    { id:1, cuarto_id:1, copias:2, entregadas:1, estado:'entregada',  obs:'' },
    { id:2, cuarto_id:2, copias:2, entregadas:1, estado:'entregada',  obs:'' },
    { id:3, cuarto_id:3, copias:2, entregadas:0, estado:'en_casa',    obs:'Cuarto disponible' },
    { id:4, cuarto_id:4, copias:1, entregadas:0, estado:'en_casa',    obs:'En mantenimiento' },
    { id:5, cuarto_id:5, copias:2, entregadas:1, estado:'entregada',  obs:'' },
    { id:6, cuarto_id:6, copias:2, entregadas:1, estado:'entregada',  obs:'' },
    { id:7, cuarto_id:7, copias:2, entregadas:0, estado:'en_casa',    obs:'Cuarto disponible' },
    { id:8, cuarto_id:8, copias:2, entregadas:1, estado:'entregada',  obs:'' },
  ],

  almacen: [
    { id:1, nombre:'Lejía Clorox',        unidad:'litros',   stock:5,  stock_min:3,  categoria:'Desinfectante' },
    { id:2, nombre:'Desinfectante Pino',  unidad:'litros',   stock:2,  stock_min:4,  categoria:'Desinfectante' },
    { id:3, nombre:'Escoba',              unidad:'unidades', stock:3,  stock_min:2,  categoria:'Utensilios'    },
    { id:4, nombre:'Trapeador',           unidad:'unidades', stock:2,  stock_min:2,  categoria:'Utensilios'    },
    { id:5, nombre:'Papel Higiénico',     unidad:'rollos',   stock:8,  stock_min:12, categoria:'Higiene'       },
    { id:6, nombre:'Jabón Líquido',       unidad:'litros',   stock:4,  stock_min:3,  categoria:'Higiene'       },
    { id:7, nombre:'Guantes Limpieza',    unidad:'pares',    stock:3,  stock_min:4,  categoria:'Utensilios'    },
    { id:8, nombre:'Detergente',          unidad:'kg',       stock:6,  stock_min:5,  categoria:'Detergente'    },
  ],

  movimientos: [
    { id:1, producto_id:1, tipo:'entrada', cantidad:3, fecha:'2025-04-01', nota:'Compra mensual' },
    { id:2, producto_id:2, tipo:'salida',  cantidad:1, fecha:'2025-04-05', nota:'Limpieza baños' },
    { id:3, producto_id:5, tipo:'salida',  cantidad:4, fecha:'2025-04-08', nota:'Reposición baños' },
    { id:4, producto_id:6, tipo:'entrada', cantidad:2, fecha:'2025-04-10', nota:'Compra' },
  ],
};
