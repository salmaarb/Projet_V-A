import { Entity, Column } from "typeorm";


@Entity()
export class User {

  @Column({ primary: true })
  id: number;
  @Column()
  name: string;
  @Column() 
  email: string;
  @Column()
  number: string;
  @Column()
  date: Date;

  constructor(id: number, name: string, email: string, number: string, date: Date) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.number = number;
    this.date = date;
  }
}