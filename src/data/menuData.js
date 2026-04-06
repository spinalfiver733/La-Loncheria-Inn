export const dailyMenu = {
  date: new Date().toLocaleDateString('es-MX', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }),
  sections: [
    {
      id: 'sopa',
      title: '1️⃣ Primer Tiempo',
      options: [
        {
          name: 'Sopa María Sabina',
          description: 'Caldo de champiñones con calabacitas, chayotes y elotitos tiernos, en fondeo de consomé de pollo 100% natural',
          extras: ['Cebolla', 'Crema', 'Queso ranchero'],
          image: '/images/sopa-maria-sabina.png'
        },
        {
          name: 'Sopa de Verduras',
          description: 'Con verduras de temporada',
          extras: [],
          image: '/images/sopa-verduras.png'
        },
      ]
    },
    {
      id: 'segundo',
      title: '2️⃣ Segundo Tiempo',
      options: [
        {
          name: 'Spaguetti al Pomodoro',
          description: 'Pasta al dente en salsa pomodoro con banderas de crema y queso fresco',
          extras: ['Crema', 'Queso fresco'],
          image: '/images/spaguetti-pomodoro.png'
        },
        {
          name: 'Arroz Rojo a la Jardinera',
          description: 'Con huevo 1 pza +$15.00',
          extras: [],
          image: '/images/arroz-rojo-jardinera.png'
        },
      ]
    },
    {
      id: 'fuerte',
      title: '3️⃣ Plato Fuerte',
      options: [
        {
          name: 'Pechuga de Pollo o Bistec de Res',
          description: 'A la Plancha / Encebollado / A la Mexicana',
          price: 120,
          extras: [],
          image: '/images/pechuga-bistec.png'
        },
        {
          name: 'Chile Relleno de Picadillo',
          description: 'Chile relleno de picadillo 100% carne Angus, bañado en caldillo de jitomate con papitas',
          price: 130,
          extras: ['Crema', 'Queso', 'Cebolla'],
          image: '/images/chile-relleno.png'
        },
        {
          name: 'Milanesa Luau',
          description: 'Milanesa de pollo rellena de bastones de zanahoria y queso crema philadelphia',
          price: 140,
          extras: ['Crema', 'Queso'],
          image: '/images/milanesa-luau.png'
        },
        {
          name: 'Milanesa de Res o de Pollo',
          description: 'Con papas a la francesa y ensalada verde con aguacate',
          price: 150,
          extras: [],
          image: '/images/milanesa-res-pollo.png'
        },
        {
          name: 'Brontoburgesa La Lonchera Inn',
          description: 'Hamburguesa de Sirloin con queso americano, lechuga, jitomate, cebollita morada, guacamole',
          price: 150,
          extras: ['Cebolla', 'Jalapeños', 'Guacamole extra'],
          image: '/images/brontoburgesa.png'
        },
      ]
    },
    {
      id: 'agua',
      title: '💧 Agua del Día',
      type: 'agua',
      description: 'Agua de Guayaba',
      options: [
        { name: 'Con azúcar' },
        { name: 'Sin azúcar' },
      ]
    },
    {
      id: 'postre',
      title: '🍮 Postre del Día',
      type: 'info-only',
      description: 'Dulce Carrucel de Gelatinas',
      options: [],
    },
  ]
}

export const initialOrder = {
  sopa:          '',
  sopaExtras:    [],
  segundo:       '',
  segundoExtras: [],
  fuerte:        '',
  fuerteExtras:  [],
  agua:          '',
  precio:        0,
  notas:         '',
  horaRecogida:  '',
}
