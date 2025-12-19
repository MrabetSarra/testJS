import { Entity, ObjectIdColumn, ObjectId, Column, BeforeInsert } from 'typeorm';

@Entity('posts')
export class Post {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column()
  createdAt: Date;

  @Column({ default: true })
  status: boolean;

  @BeforeInsert()
  setDefaultsBeforeInsert() {
    if (this.status === undefined || this.status === null) {
      this.status = true;
    }
    if (!this.createdAt) {
      this.createdAt = new Date();
    }
  }
}
