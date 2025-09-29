import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity("admins")
export class Admin {
    @PrimaryGeneratedColumn("uuid")
    id:string

    @Column({type:"varchar" , nullable: false})
    login:string

    @Column({
        type: "varchar", nullable: false
    })
    password: string

    @CreateDateColumn({type:"timestamp"})
    createAt: Date

    @UpdateDateColumn({type: "timestamp"})
    updateAt: Date
}
