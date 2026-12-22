export type ItemCarta = { nombre: string; precio?: number; detalle?: string };
export type BloqueCarta = { titulo: string; nota?: string; items: ItemCarta[] };

export const formatoPrecio = (valor: number) => `$${valor.toLocaleString("es-AR")}`;

export const cafeteria: BloqueCarta[] = [
  {
    titulo: "Promos",
    nota: "Todas salen con una bebida caliente",
    items: [
      { nombre: "+ 2 facturas", precio: 6500 },
      { nombre: "+ Alfajor", precio: 6500 },
      { nombre: "+ Cookie", precio: 6500 },
      { nombre: "+ Medialuna jamón y queso", precio: 7000 },
      { nombre: "+ Scon con jamón y queso", precio: 8000 },
      { nombre: "+ Tostado jamón y queso", precio: 10000 },
      { nombre: "+ Tostadas con mermelada", precio: 10000 },
      { nombre: "+ Porción de pan dulce", precio: 11000 },
    ],
  },
  {
    titulo: "Bebidas calientes",
    items: [
      { nombre: "Café expresso", precio: 4000 },
      { nombre: "Té", precio: 4000 },
      { nombre: "Café con leche", precio: 4500 },
      { nombre: "Café sabor caramelo", precio: 4500 },
      { nombre: "Café sabor vainilla", precio: 4500 },
      { nombre: "Capuchino", precio: 4500 },
      { nombre: "Chocolate caliente", precio: 4500 },
      { nombre: "Café doble", precio: 5000 },
    ],
  },
  {
    titulo: "Bebidas frías",
    items: [
      { nombre: "Agua o gaseosa", precio: 3500 },
      { nombre: "Exprimido de naranja", precio: 5000 },
      { nombre: "Licuado mango y frutillas", precio: 5900 },
      { nombre: "Café frío con leche", precio: 5000, detalle: "Vainilla o caramelo" },
    ],
  },
  {
    titulo: "Dulce",
    items: [
      { nombre: "Factura o scone", precio: 1500 },
      { nombre: "Cookie", precio: 3000 },
      { nombre: "Alfajor", precio: 3000 },
      { nombre: "Roll de canela", precio: 3500 },
      { nombre: "Scon de queso", precio: 3500 },
      { nombre: "Alfajor grande", precio: 5000 },
      { nombre: "Tostadas con mermeladas", precio: 8000 },
      { nombre: "Porción de pan dulce", precio: 9000 },
    ],
  },
  {
    titulo: "Salado",
    items: [
      { nombre: "Medialuna jamón y queso", precio: 3500 },
      { nombre: "Scon con jamón y queso", precio: 5000 },
      { nombre: "Tostado jamón y queso", precio: 8000 },
      { nombre: "Sándwich jamón crudo y gruyere", precio: 10000 },
    ],
  },
  {
    titulo: "Empanadas",
    nota: "Carne · Jamón y queso · Verdura · Humita · Pollo",
    items: [
      { nombre: "Empanada (unidad)", precio: 2200 },
      { nombre: "3 empanadas + bebida", precio: 9000 },
      { nombre: "Docena de empanadas", precio: 24000 },
    ],
  },
];

export const menuDelDia = {
  precios: [
    { etiqueta: "Plato solo", precio: 13000 },
    { etiqueta: "+ Postre o bebida", precio: 16000 },
    { etiqueta: "+ Postre y bebida", precio: 19000 },
  ],
  bloques: [
    {
      titulo: "Minutas",
      items: [
        { nombre: "Milanesa con puré o papas fritas" },
        { nombre: "Pollo al verdeo con papas españolas" },
        { nombre: "Pollo grillado con puré o papas fritas" },
        { nombre: "Salteado de pollo y verduras" },
        { nombre: "Tortilla de papa" },
        { nombre: "Arroz con pollo" },
        { nombre: "Vitel toné con papas españolas" },
        { nombre: "Locro o callos a la madrileña" },
        { nombre: "Omelette jamón y queso con guarnición" },
      ],
    },
    {
      titulo: "Pastas",
      nota: "Salsas: fileto, rosa, crema o bolognesa",
      items: [
        { nombre: "Ravioles de verdura" },
        { nombre: "Fideos celíacos", detalle: "Sin TACC" },
        { nombre: "Ñoquis de espinaca" },
        { nombre: "Sorrentinos de calabaza" },
        { nombre: "Sorrentinos de jamón y queso" },
        { nombre: "Canelones de verdura o carne" },
      ],
    },
    {
      titulo: "Ensaladas y pizza",
      items: [
        { nombre: "César", detalle: "Lechuga fresca, pollo, queso reggianito y aderezo césar" },
        { nombre: "Ensalada Mediterránea", detalle: "Rúcula, jamón crudo, tomate y queso reggianito" },
        { nombre: "Ensalada MIO", detalle: "Atún, huevo, tomate, zanahoria y choclo" },
        { nombre: "Pizza MIO", detalle: "Mozzarella, salsa, jamón cocido y tomate" },
      ],
    },
    {
      titulo: "Postres",
      items: [
        { nombre: "Café" },
        { nombre: "Ensalada de frutas" },
        { nombre: "Flan" },
        { nombre: "Chocotorta" },
      ],
    },
  ] satisfies BloqueCarta[],
};
