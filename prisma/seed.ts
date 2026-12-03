import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

const PERMISOS = [
  { codigo: 'campeonatos:leer', descripcion: 'Ver campeonatos' },
  { codigo: 'campeonatos:administrar', descripcion: 'Administrar campeonatos' },
  { codigo: 'equipos:leer', descripcion: 'Ver equipos' },
  { codigo: 'equipos:administrar', descripcion: 'Administrar equipos' },
  { codigo: 'jugadores:leer', descripcion: 'Ver jugadores' },
  { codigo: 'jugadores:administrar', descripcion: 'Administrar jugadores' },
  { codigo: 'arbitros:leer', descripcion: 'Ver árbitros' },
  { codigo: 'arbitros:administrar', descripcion: 'Administrar árbitros' },
  { codigo: 'canchas:leer', descripcion: 'Ver canchas' },
  { codigo: 'canchas:administrar', descripcion: 'Administrar canchas' },
  { codigo: 'partidos:leer', descripcion: 'Ver partidos' },
  { codigo: 'partidos:administrar', descripcion: 'Administrar partidos' },
  { codigo: 'resultados:registrar', descripcion: 'Registrar resultados' },
  { codigo: 'tarjetas:leer', descripcion: 'Ver tarjetas' },
  { codigo: 'tarjetas:registrar', descripcion: 'Registrar tarjetas' },
  { codigo: 'tarjetas:administrar', descripcion: 'Administrar tarjetas' },
  { codigo: 'tabla:leer', descripcion: 'Ver tabla de posiciones' },
];

const ROLES = {
  ADMIN: PERMISOS.map((p) => p.codigo),
  ARBITRO: [
    'campeonatos:leer', 'equipos:leer', 'jugadores:leer', 'arbitros:leer',
    'canchas:leer', 'partidos:leer', 'resultados:registrar', 'tarjetas:leer',
    'tarjetas:registrar', 'tabla:leer'
  ],
  PUBLICO: PERMISOS.map((p) => p.codigo).filter((c) => c.endsWith(':leer')),
};

async function main() {
  console.log('🌱 1. Sembrando Permisos...');
  for (const p of PERMISOS) {
    await prisma.permiso.upsert({
      where: { codigo: p.codigo },
      update: { descripcion: p.descripcion },
      create: p,
    });
  }

  console.log('🌱 2. Sembrando Roles...');
  for (const [nombre, codigos] of Object.entries(ROLES)) {
    const rol = await prisma.rol.upsert({
      where: { nombre },
      update: {},
      create: { nombre, descripcion: `Rol ${nombre}` },
    });

    for (const codigo of codigos) {
      const permiso = await prisma.permiso.findUnique({ where: { codigo } });
      if (permiso) {
        await prisma.rolPermiso.upsert({
          where: { rolId_permisoId: { rolId: rol.id, permisoId: permiso.id } },
          update: {},
          create: { rolId: rol.id, permisoId: permiso.id },
        });
      }
    }
  }

  console.log('🌱 3. Creando Usuarios (Admin, Arbitro, Publico)...');
  const rolAdmin = await prisma.rol.findUnique({ where: { nombre: 'ADMIN' } });
  const rolArbitro = await prisma.rol.findUnique({ where: { nombre: 'ARBITRO' } });
  const rolPublico = await prisma.rol.findUnique({ where: { nombre: 'PUBLICO' } });

  // Admin
  await prisma.usuario.upsert({
    where: { email: 'admin@liga.com' },
    update: {},
    create: { email: 'admin@liga.com', password: await argon2.hash('admin12345'), rolId: rolAdmin!.id },
  });

  // Arbitro (Se vincula más abajo con la entidad Arbitro)
  const userArbitro = await prisma.usuario.upsert({
    where: { email: 'arbitro@liga.com' },
    update: {},
    create: { email: 'arbitro@liga.com', password: await argon2.hash('arbitro123'), rolId: rolArbitro!.id },
  });

  // Publico
  await prisma.usuario.upsert({
    where: { email: 'publico@liga.com' },
    update: {},
    create: { email: 'publico@liga.com', password: await argon2.hash('publico123'), rolId: rolPublico!.id },
  });

  console.log('🌱 4. Creando Datos de la Liga (Campeonato, Equipos, Jugadores, etc)...');
  
  // Limpiamos si ya existía para evitar duplicados
  await prisma.tarjeta.deleteMany();
  await prisma.partido.deleteMany();
  await prisma.jugador.deleteMany();
  await prisma.equipo.deleteMany();
  await prisma.campeonato.deleteMany();

  const camp = await prisma.campeonato.create({
    data: {
      nombre: 'Liga Barrial 2026', temporada: '2026', 
      fechaInicio: '2026-01-15', fechaFin: '2026-12-15', estado: 'en_curso'
    },
  });

  const cancha1 = await prisma.cancha.create({ data: { nombre: 'Central', direccion: 'Av. Principal', capacidad: 500 } });

  // Creamos el Arbitro y lo vinculamos al Usuario
  const arbitro1 = await prisma.arbitro.create({ data: { nombre: 'Carlos Perez', telefono: '70011111', categoria: 'principal', usuario: { connect: { id: userArbitro.id } } } });
  const arbitro2 = await prisma.arbitro.create({ data: { nombre: 'Luis Gomez', telefono: '70022222', categoria: 'principal' } });

  const eq1 = await prisma.equipo.create({ data: { nombre: 'Deportivo San Roque', representante: 'Juan', telefono: '7001', campeonatoId: camp.id } });
  const eq2 = await prisma.equipo.create({ data: { nombre: 'Real Potosi', representante: 'Pedro', telefono: '7002', campeonatoId: camp.id } });
  const eq3 = await prisma.equipo.create({ data: { nombre: 'Atletico Norte', representante: 'Maria', telefono: '7003', campeonatoId: camp.id } });

  const j1 = await prisma.jugador.create({ data: { nombre: 'Messi Jr', numeroCamiseta: 10, posicion: 'delantero', equipoId: eq1.id } });
  await prisma.jugador.create({ data: { nombre: 'Cristiano Jr', numeroCamiseta: 7, posicion: 'delantero', equipoId: eq2.id } });

  const p1 = await prisma.partido.create({
    data: {
      campeonatoId: camp.id, jornada: 1, equipoLocalId: eq1.id, equipoVisitanteId: eq2.id,
      arbitroId: arbitro1.id, canchaId: cancha1.id, fecha: '2026-02-01', hora: '18:00', estado: 'programado'
    },
  });

  const p2 = await prisma.partido.create({
    data: {
      campeonatoId: camp.id, jornada: 1, equipoLocalId: eq2.id, equipoVisitanteId: eq3.id,
      arbitroId: arbitro2.id, canchaId: cancha1.id, fecha: '2026-02-01', hora: '20:00', estado: 'programado'
    },
  });

  console.log('✅ Seed completado. ¡Todo listo para la demo!');
  console.log('--------------------------------------------------');
  console.log('CREDENCIALES:');
  console.log('Admin:   admin@liga.com / admin12345');
  console.log('Arbitro: arbitro@liga.com / arbitro123');
  console.log('Publico: publico@liga.com / publico123');
  console.log('--------------------------------------------------');
  console.log('IDs para probar en Swagger:');
  console.log(`Partido de Carlos (Propio): ${p1.id}`);
  console.log(`Partido de Luis (Ajeno):    ${p2.id}`);
  console.log(`Jugador de San Roque:       ${j1.id}`);
  console.log(`Campeonato ID:              ${camp.id}`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());