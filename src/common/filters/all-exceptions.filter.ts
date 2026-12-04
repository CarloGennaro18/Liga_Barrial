import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

/**
 * Filtro global: captura CUALQUIER excepción y devuelve una respuesta JSON
 * con el mismo formato, sin importar el tipo de error.
 */
@Catch() // Captura TODAS las excepciones
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('ErrorHandler');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException ? exception.getResponse() : null;

    let message: string | string[] = 'Error interno del servidor';
    let errors: string[] | undefined;

    if (typeof exceptionResponse === 'string') {
      message = exceptionResponse;
    } else if (exceptionResponse && typeof exceptionResponse === 'object') {
      const r = exceptionResponse as Record<string, any>;
      if (Array.isArray(r.message)) {
        message = 'Errores de validación';
        errors = r.message;
      } else {
        message = r.message ?? message;
      }
    }

    // Log interno seguro (guarda el detalle completo sin enviarlo al cliente)
    if (status >= 500) {
      const trace = exception instanceof Error ? exception.stack : undefined;
      this.logger.error(
        `[${request.method}] ${request.url} - Error: ${exception}`,
        trace,
      );
    } else {
      // Logs de advertencia para errores del cliente (400, 401, 404, etc.)
      this.logger.warn(
        `[${request.method}] ${request.url} - Status: ${status}`,
      );
    }

    // Respuesta segura para el cliente (no expone stack trace)
    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message,
      ...(errors ? { errors } : {}),
    });
  }
}