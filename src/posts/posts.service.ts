import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Post } from './entities/post.entity';
import { ObjectId } from 'mongodb';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post) private readonly repo: MongoRepository<Post>,
  ) {}

  async create(dto: CreatePostDto) {
    const entity: Partial<Post> = {
      title: dto.title,
      description: dto.description,
      createdAt: dto.createdAt,
      status: dto.status ?? true,
    };
    const created = this.repo.create(entity);
    return this.repo.save(created);
  }

  async findAll() {
    return this.repo.find({ order: { createdAt: 'desc' } });
  }

  async findOne(id: string) {
    const objectId = this.asObjectId(id);
    const doc = await this.repo.findOne({ where: { _id: objectId } });
    if (!doc) throw new NotFoundException('Post not found');
    return doc;
  }

  async update(id: string, dto: UpdatePostDto) {
    const objectId = this.asObjectId(id);
    const existing = await this.repo.findOne({ where: { _id: objectId } });
    if (!existing) throw new NotFoundException('Post not found');

    const toUpdate: Partial<Post> = {
      title: dto.title ?? existing.title,
      description: dto.description ?? existing.description,
      createdAt: dto.createdAt ?? existing.createdAt,
      status: dto.status ?? existing.status,
    };

    await this.repo.update({ _id: objectId } as any, toUpdate);
    return this.repo.findOne({ where: { _id: objectId } });
  }

  async remove(id: string) {
    const objectId = this.asObjectId(id);
    const existing = await this.repo.findOne({ where: { _id: objectId } });
    if (!existing) throw new NotFoundException('Post not found');
    await this.repo.delete({ _id: objectId } as any);
    return existing;
  }

  async summary() {
    const items = await this.repo.find({ order: { createdAt: 'desc' } });
    const total = await this.repo.count();
    const trueCount = await this.repo.count({ where: { status: true } });
    const falseCount = await this.repo.count({ where: { status: false } });
    return {
      items,
      total,
      byStatus: {
        true: trueCount,
        false: falseCount,
      },
    };
  }

  private asObjectId(id: string): ObjectId {
    try {
      return new ObjectId(id);
    } catch {
      throw new BadRequestException('Invalid id');
    }
  }
}
