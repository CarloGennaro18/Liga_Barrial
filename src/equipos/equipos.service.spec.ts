import { Test, TestingModule } from '@nestjs/testing';
import { EquiposService } from './equipos.service';
import { PrismaService } from '../prisma/prisma.service';

describe('EquiposService (Unitario)', () => {
  let service: EquiposService;
  let prisma: PrismaService;

  // 1. ARRANGE: Creamos un Mock de Prisma
  // Esto evita que la prueba se conecte a la base de datos real
  const mockPrisma = {
    equipo: {
      findMany: jest.fn().mockResolvedValue([{ id: '1', nombre: 'Test' }]),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EquiposService,
        { provide: PrismaService, useValue: mockPrisma }, // Inyectamos el Mock
      ],
    }).compile();

    service = module.get<EquiposService>(EquiposService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('debe retornar un arreglo de equipos', async () => {
    // 2. ACT (Actuar): Llamamos al método que queremos probar
    const resultado = await service.findAll(); 
    
    // 3. ASSERT (Afirmar): Verificamos que el resultado sea el esperado
    expect(resultado).toEqual([{ id: '1', nombre: 'Test' }]); 
    
    // Verificamos que Prisma realmente haya sido llamado
    expect(prisma.equipo.findMany).toHaveBeenCalled();
  });
});