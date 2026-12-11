import { defineField, defineType } from 'sanity'

export const proyectoType = defineType({
  name: 'proyecto',
  title: 'Proyecto',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      description: 'Número para ordenar en la grilla (menor = primero)',
    }),
    defineField({
      name: 'coverImage',
      title: 'Imagen de portada',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'images',
      title: 'Galería',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: {
        layout: 'grid',
      },
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'cliente',
      title: 'Inmobiliaria / cliente',
      type: 'string',
      description: 'Se muestra bajo el nombre del proyecto (ej. Inmobiliaria Paz)',
    }),
    defineField({
      name: 'location',
      title: 'Ubicación',
      type: 'string',
    }),
    defineField({
      name: 'year',
      title: 'Año',
      type: 'string',
    }),
    defineField({
      name: 'featured',
      title: 'Destacado en categoría',
      type: 'boolean',
      description: 'Aparece como proyecto destacado al filtrar por su categoría',
      initialValue: false,
    }),
    defineField({
      name: 'oculto',
      title: 'Ocultar en la web',
      type: 'boolean',
      description: 'Si está activo, el proyecto no aparece en la grilla ni en las categorías',
      initialValue: false,
    }),
    defineField({
      name: 'type',
      title: 'Tipo',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          'Corporativo',
          'Residencial',
          'Hotelería y Entretenimiento',
          'Azoteas y Terrazas',
          'Casas Playa',
          'Casas Sur',
          'Inmobiliarias',
        ],
      },
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'type',
      media: 'coverImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: Array.isArray(subtitle) ? subtitle.join(', ') : subtitle,
        media,
      };
    },
  },
})
