const propiedades_venta = [
  {
    nombre: "Apartamento de lujo en zona exclusiva",
    src: "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
    descripcion: "Apartamento de lujo en exclusiva zona residencial.",
    ubicacion: "123 Luxury Lane, Prestige Suburb, CA 45678",
    habitaciones: 4,
    banos: 4,
    costo: 5000,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Apartamento acogedor en la montaña",
    src: "https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
    descripcion: "Acogedor y con vistas a la montaña.",
    ubicacion: "789 Mountain Road, Summit Peaks, CA 23456",
    habitaciones: 2,
    banos: 1,
    costo: 1200,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Penthouse con terraza panorámica",
    src: "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
    descripcion: "Terraza amplia y vista espectacular.",
    ubicacion: "567 Skyline Avenue, Skyview City, CA 56789",
    habitaciones: 3,
    banos: 3,
    costo: 4500,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Dpto. céntrico remodelado",
    src: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1400&auto=format&fit=crop",
    descripcion: "Remodelado, excelente conectividad.",
    ubicacion: "45 Downtown St, City Center, CA 10010",
    habitaciones: 2,
    banos: 2,
    costo: 2500,
    smoke: false,
    pets: true,
  },
];

const propiedades_alquiler = [
  {
    nombre: "Apartamento en el centro de la ciudad",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1400&auto=format&fit=crop",
    descripcion: "2 habitaciones en el corazón de la ciudad.",
    ubicacion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    banos: 2,
    costo: 2000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Apartamento luminoso con vista al mar",
    src: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09?q=80&w=1400&auto=format&fit=crop",
    descripcion: "Hermosa vista al mar.",
    ubicacion: "456 Ocean Avenue, Seaside Town, CA 56789",
    habitaciones: 3,
    banos: 3,
    costo: 2500,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Condominio moderno en zona residencial",
    src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?q=80&w=1400&auto=format&fit=crop",
    descripcion: "Elegante y tranquilo.",
    ubicacion: "789 Green Street, Quiet Suburb, CA 11223",
    habitaciones: 2,
    banos: 2,
    costo: 2200,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Loft industrial con balcón",
    src: "https://plus.unsplash.com/premium_photo-1661964175219-36f300b0e833?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331",
    descripcion: "Estilo industrial, balcón amplio.",
    ubicacion: "90 Warehouse Ave, District, CA 90909",
    habitaciones: 1,
    banos: 1,
    costo: 1500,
    smoke: true,
    pets: false,
  },
];

const formatoPrecio = (n) => new Intl.NumberFormat("es-CL").format(n);

const etiquetasPermisos = ({ smoke, pets }) => {
  const fuma = smoke
    ? `<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>`
    : `<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>`;
  const mascotas = pets
    ? `<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>`
    : `<p class="text-danger"><i class="fa-solid fa-ban"></i> No se permiten mascotas</p>`;
  return fuma + mascotas;
};

const tarjetaProp = (p) => `
  <div class="col-md-4 mb-4">
    <div class="card h-100">
      <img src="${p.src}" class="card-img-top" alt="${p.nombre}" />
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${p.nombre}</h5>
        <p class="card-text">${p.descripcion}</p>
        <p><i class="fas fa-map-marker-alt"></i> ${p.ubicacion}</p>
        <p><i class="fas fa-bed"></i> ${p.habitaciones} Habitaciones |
           <i class="fas fa-bath"></i> ${p.banos} Baños</p>
        <p><i class="fas fa-dollar-sign"></i> ${formatoPrecio(p.costo)}</p>
        ${etiquetasPermisos(p)}
      </div>
    </div>
  </div>
`;

function renderPropiedades(lista, contenedorSelector, limite = null) {
  const cont = document.querySelector(contenedorSelector);
  if (!cont) return;
  const data = Array.isArray(lista)
    ? limite
      ? lista.slice(0, limite)
      : lista
    : [];
  cont.innerHTML = data.map(tarjetaProp).join("");
}
