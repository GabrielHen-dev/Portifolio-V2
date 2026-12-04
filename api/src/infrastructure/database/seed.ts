// Carga inicial do currículo; roda apenas em banco vazio.

import { count } from 'drizzle-orm';
import { db } from './connection.js';
import { runMigrations } from './migrator.js';
import { projectSkills, projects, siteContent, siteTheme, skillCategories, skills, timelineEntries } from './schema.js';
import { CATEGORIES, CONTENT, PROJECTS, SKILLS, TIMELINE } from './seed-data.js';

async function seed(): Promise<void> {
  await runMigrations();

  const [existing] = await db.select({ value: count() }).from(skills);
  if ((existing?.value ?? 0) > 0) {
    console.log('[seed] o banco ja tem dados — nada a fazer.');
    return;
  }

  console.log('[seed] populando com os dados do curriculo...');

  await db.transaction(async (tx) => {
    const insertedCategories = await tx
      .insert(skillCategories)
      .values(CATEGORIES.map((cat, index) => ({ namePt: cat.pt, nameEn: cat.en, sortOrder: index })))
      .returning({ id: skillCategories.id, namePt: skillCategories.namePt });

    const categoryIdByKey = new Map(
      CATEGORIES.map((category) => [
        category.key,
        insertedCategories.find((inserted) => inserted.namePt === category.pt)!.id,
      ]),
    );

    const insertedSkills = await tx
      .insert(skills)
      .values(
        SKILLS.map((skill, index) => ({
          name: skill.name,
          icon: skill.icon,
          level: skill.level,
          categoryId: categoryIdByKey.get(skill.category)!,
          sortOrder: index,
        })),
      )
      .returning({ id: skills.id, name: skills.name });

    const skillIdByName = new Map(insertedSkills.map((s) => [s.name, s.id]));

    await tx.insert(timelineEntries).values(
      TIMELINE.map((entry, index) => ({
        ...entry,
        sortOrder: index,
      })),
    );

    for (const [index, project] of PROJECTS.entries()) {
      const [row] = await tx
        .insert(projects)
        .values({
          slug: project.slug,
          titlePt: project.titlePt,
          titleEn: project.titleEn,
          descriptionPt: project.descriptionPt,
          descriptionEn: project.descriptionEn,
          repoUrl: project.repoUrl,
          demoUrl: project.demoUrl,
          featured: project.featured,
          sortOrder: index,
        })
        .returning({ id: projects.id });

      if (!row) continue;

      const links = project.skills
        .map((name) => skillIdByName.get(name))
        .filter((id): id is string => Boolean(id))
        .map((skillId) => ({ projectId: row.id, skillId }));

      if (links.length > 0) await tx.insert(projectSkills).values(links);
    }

    await tx
      .insert(siteContent)
      .values(CONTENT.map((c) => ({ key: c.key, valuePt: c.pt, valueEn: c.en })))
      .onConflictDoNothing();

    await tx
      .insert(siteTheme)
      .values({ id: 'default', palette: 'redline', defaultMode: 'dark' })
      .onConflictDoNothing();
  });

  console.log(
    `[seed] pronto: ${SKILLS.length} tecnologias, ${TIMELINE.length} entradas de timeline, ${PROJECTS.length} projetos.`,
  );
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('[seed] falhou:', err);
    process.exit(1);
  });
