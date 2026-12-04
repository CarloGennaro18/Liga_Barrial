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
  console.log('🌱 1. Sembrando Permisos y Roles (Sin cambios)...');
  for (const p of PERMISOS) {
    await prisma.permiso.upsert({
      where: { codigo: p.codigo },
      update: { descripcion: p.descripcion },
      create: p,
    });
  }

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

  console.log('🌱 2. Creando Usuarios (Credenciales intactas)...');
  const rolAdmin = await prisma.rol.findUnique({ where: { nombre: 'ADMIN' } });
  const rolArbitro = await prisma.rol.findUnique({ where: { nombre: 'ARBITRO' } });
  const rolPublico = await prisma.rol.findUnique({ where: { nombre: 'PUBLICO' } });

  await prisma.usuario.upsert({
    where: { email: 'admin@liga.com' },
    update: {},
    create: { email: 'admin@liga.com', password: await argon2.hash('admin12345'), rolId: rolAdmin!.id },
  });

  const userArbitro = await prisma.usuario.upsert({
    where: { email: 'arbitro@liga.com' },
    update: {},
    create: { email: 'arbitro@liga.com', password: await argon2.hash('arbitro123'), rolId: rolArbitro!.id },
  });

  await prisma.usuario.upsert({
    where: { email: 'publico@liga.com' },
    update: {},
    create: { email: 'publico@liga.com', password: await argon2.hash('publico123'), rolId: rolPublico!.id },
  });

  console.log('🌱 3. Limpiando datos de liga anteriores...');
  // IMPORTANTE: Se borran en orden por las claves foráneas
  await prisma.tarjeta.deleteMany();
  await prisma.partido.deleteMany();
  await prisma.jugador.deleteMany();
  await prisma.equipo.deleteMany();
  await prisma.arbitro.deleteMany();
  await prisma.cancha.deleteMany();
  await prisma.campeonato.deleteMany();

  console.log('🌱 4. Creando Campeonato, Canchas, Árbitros y Equipos...');
  
  const camp = await prisma.campeonato.create({
    data: {
      nombre: 'Liga Barrial 2026', temporada: '2026', 
      fechaInicio: '2026-01-15', fechaFin: '2026-12-15', estado: 'en_curso'
    },
  });

  const cancha1 = await prisma.cancha.create({ data: { nombre: 'Estadio Central', direccion: 'Av. Principal', capacidad: 1500 } });
  const cancha2 = await prisma.cancha.create({ data: { nombre: 'Cancha El Mirador', direccion: 'Calle 5', capacidad: 500 } });

  // Vinculamos arbitro1 al usuario para probar BOLA
  const arbitro1 = await prisma.arbitro.create({ data: { nombre: 'Carlos Perez', telefono: '70011111', categoria: 'principal', usuario: { connect: { id: userArbitro.id } } } });
  const arbitro2 = await prisma.arbitro.create({ data: { nombre: 'Luis Gomez', telefono: '70022222', categoria: 'principal' } });

  // Creamos 4 equipos para tener una liga más realista
  const eq1 = await prisma.equipo.create({ data: { nombre: 'Deportivo San Roque', representante: 'Juan', telefono: '7001', campeonatoId: camp.id } });
  const eq2 = await prisma.equipo.create({ data: { nombre: 'Real Potosi', representante: 'Pedro', telefono: '7002', campeonatoId: camp.id } });
  const eq3 = await prisma.equipo.create({ data: { nombre: 'Atletico Norte', representante: 'Maria', telefono: '7003', campeonatoId: camp.id } });
  const eq4 = await prisma.equipo.create({ data: { nombre: 'Independiente Sur', representante: 'Luis', telefono: '7004', campeonatoId: camp.id } });

  console.log('🌱 5. Registrando Jugadores (Goleadores y Defensas)...');
  
  const j1 = await prisma.jugador.create({ data: { nombre: 'Messi Jr', numeroCamiseta: 10, posicion: 'delantero', equipoId: eq1.id } });
  await prisma.jugador.create({ data: { nombre: 'Portero San Roque', numeroCamiseta: 1, posicion: 'portero', equipoId: eq1.id } });
  
  const j3 = await prisma.jugador.create({ data: { nombre: 'Cristiano Jr', numeroCamiseta: 7, posicion: 'delantero', equipoId: eq2.id } });
  await prisma.jugador.create({ data: { nombre: 'Defensa Potosi', numeroCamiseta: 4, posicion: 'defensa', equipoId: eq2.id } });
  
  await prisma.jugador.create({ data: { nombre: 'Neymar Jr', numeroCamiseta: 11, posicion: 'delantero', equipoId: eq3.id } });
  await prisma.jugador.create({ data: { nombre: 'Mbappe Jr', numeroCamiseta: 9, posicion: 'delantero', equipoId: eq4.id } });

  console.log('🌱 6. Creando Partidos, Resultados y Tarjetas...');

  // --- PARTIDOS JUGADOS (Con resultados para la tabla) ---
  
  // Jornada 1: San Roque (3) vs Real Potosi (1)
  const p1 = await prisma.partido.create({
    data: {
      campeonatoId: camp.id, jornada: 1, equipoLocalId: eq1.id, equipoVisitanteId: eq2.id,
      arbitroId: arbitro1.id, canchaId: cancha1.id, fecha: '2026-02-01', hora: '18:00', estado: 'jugado',
      golesLocal: 3, golesVisitante: 1,
      tarjetas: {
        create: [
          { jugadorId: j1.id, tipo: 'amarilla', minuto: 45, motivo: 'Falta táctica' },
          { jugadorId: j3.id, tipo: 'roja', minuto: 85, motivo: 'Agresión' }
        ]
      }
    },
  });

  // Jornada 1: Atletico Norte (2) vs Independiente (2)
  const p2 = await prisma.partido.create({
    data: {
      campeonatoId: camp.id, jornada: 1, equipoLocalId: eq3.id, equipoVisitanteId: eq4.id,
      arbitroId: arbitro2.id, canchaId: cancha2.id, fecha: '2026-02-01', hora: '20:00', estado: 'jugado',
      golesLocal: 2, golesVisitante: 2,
    },
  });

  // Jornada 2: San Roque (1) vs Atletico Norte (0)
  const p3 = await prisma.partido.create({
    data: {
      campeonatoId: camp.id, jornada: 2, equipoLocalId: eq1.id, equipoVisitanteId: eq3.id,
      arbitroId: arbitro1.id, canchaId: cancha1.id, fecha: '2026-02-08', hora: '18:00', estado: 'jugado',
      golesLocal: 1, golesVisitante: 0,
    },
  });

  // Jornada 2: Real Potosi (4) vs Independiente (1)
  const p4 = await prisma.partido.create({
    data: {
      campeonatoId: camp.id, jornada: 2, equipoLocalId: eq2.id, equipoVisitanteId: eq4.id,
      arbitroId: arbitro2.id, canchaId: cancha2.id, fecha: '2026-02-08', hora: '20:00', estado: 'jugado',
      golesLocal: 4, golesVisitante: 1,
    },
  });

  // --- PARTIDOS PROGRAMADOS (Para que el usuario los juegue en vivo en la demo) ---
  
  // Jornada 3: San Roque vs Independiente (PENDIENTE)
  const p5 = await prisma.partido.create({
    data: {
      campeonatoId: camp.id, jornada: 3, equipoLocalId: eq1.id, equipoVisitanteId: eq4.id,
      arbitroId: arbitro1.id, canchaId: cancha1.id, fecha: '2026-02-15', hora: '18:00', estado: 'programado',
    },
  });

  // Jornada 3: Real Potosi vs Atletico Norte (PENDIENTE)
  const p6 = await prisma.partido.create({
    data: {
      campeonatoId: camp.id, jornada: 3, equipoLocalId: eq2.id, equipoVisitanteId: eq3.id,
      arbitroId: arbitro2.id, canchaId: cancha2.id, fecha: '2026-02-15', hora: '20:00', estado: 'programado',
    },
  });

  console.log('✅ Seed expandido y completado.');
  console.log('--------------------------------------------------');
  console.log('CREDENCIALES:');
  console.log('Admin:   admin@liga.com / admin12345');
  console.log('Arbitro: arbitro@liga.com / arbitro123');
  console.log('Publico: publico@liga.com / publico123');
  console.log('--------------------------------------------------');
  console.log('IDs para probar en Swagger:');
  console.log(`Campeonato ID:              ${camp.id}`);
  console.log(`Partido PENDIENTE (Propio): ${p5.id} (Para que Carlos registre resultado)`);
  console.log(`Partido PENDIENTE (Ajeno):  ${p6.id} (Para probar BOLA, debe dar 404)`);
  console.log(`Jugador Messi Jr:           ${j1.id} (Para probar POST de tarjetas)`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());