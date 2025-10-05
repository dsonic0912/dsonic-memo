import { MigrationBuilder } from 'node-pg-migrate';

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.sql(`
        INSERT INTO memo (id, title, priority, category, description) VALUES
        ('1', 'High Priority Memo', 'High', 'Work', 'This is a high priority memo'),
        ('2', 'Medium Priority Memo', 'Medium', 'Personal', 'This is a medium priority memo'),
        ('3', 'Low Priority Memo', 'Low', 'Ideas', 'This is a low priority memo')
    `);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.sql(`DELETE FROM memo`);
}
