import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, map } from 'rxjs';

function projectByStatus(item: any) {
  if (!item) return item;
  const plain = item.toObject?.() ?? item;
  if (plain.status === true) return plain;
  return { title: plain.title };
}

@Injectable()
export class StatusShapeInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        if (Array.isArray(data)) {
          return data.map(projectByStatus);
        }
        return projectByStatus(data);
      }),
    );
  }
}
