import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class {{EntityName}} {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;
}
