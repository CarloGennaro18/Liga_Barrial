import { PartialType } from '@nestjs/swagger'; 
import { CreateArbitroDto } from './create-arbitro.dto';

export class UpdateArbitroDto extends PartialType(CreateArbitroDto) {}