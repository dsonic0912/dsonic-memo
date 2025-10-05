import { MigrationBuilder } from 'node-pg-migrate';

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable("memo", {
        id: "id",
        title: { type: "varchar(255)", notNull: true },
        priority: { type: "varchar(255)", notNull: true },
        category: { type: "varchar(255)", notNull: true },
        description: { type: "text", notNull: true },
    });
    pgm.createIndex("memo", "id");
    pgm.createIndex("memo", "priority");
    pgm.createIndex("memo", "category");
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTable("memo");
}
